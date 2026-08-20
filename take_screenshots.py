import asyncio
import os
from playwright.async_api import async_playwright

async def main():
    # Ensure screenshots directory exists
    os.makedirs('public/screenshots', exist_ok=True)
    
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1920, "height": 1080})
        
        print("Navigating to local dev server...")
        await page.goto("http://localhost:5173/")
        await page.wait_for_timeout(3000) # Wait for initial load and animations
        
        # 1. Capture Division Overview (Main Dashboard)
        print("Capturing Division Overview...")
        await page.screenshot(path="public/screenshots/division_overview.png")
        
        # 2. Capture Action Menu & Dead Loco Trigger (Clicking a train on the map)
        print("Triggering Train Action Menu...")
        train_icons = page.locator('.material-symbols-outlined', has_text='train')
        if await train_icons.count() > 0:
            await train_icons.nth(2).click(force=True) # Click the 3rd train
            await page.wait_for_timeout(1000)
            await page.screenshot(path="public/screenshots/action_menu.png")
            
            # Click "Delay Mitigation" -> Induce Delay
            delay_btn = page.locator('text="Induce Delay"')
            if await delay_btn.count() > 0:
                await delay_btn.click()
                await page.wait_for_timeout(500)
                await page.screenshot(path="public/screenshots/delay_action.png")
        
        # 3. Navigate to a Specific Section (DNR-PNBE)
        print("Navigating to DNR-PNBE Section...")
        section_tab = page.locator('text="DNR - PNBE"')
        if await section_tab.count() > 0:
            await section_tab.click()
            await page.wait_for_timeout(2000) # Wait for section data to load
            await page.screenshot(path="public/screenshots/section_console.png")
            
            # 4. Trigger AI Squeeze Advisory (Inject Rake)
            squeeze_btn = page.locator('text="Inject Rake"')
            if await squeeze_btn.count() > 0:
                await squeeze_btn.click()
                await page.wait_for_timeout(500)
                await page.screenshot(path="public/screenshots/squeeze_injected.png")
        
        await browser.close()
        print("Screenshots captured successfully!")

if __name__ == "__main__":
    asyncio.run(main())

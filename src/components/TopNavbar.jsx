import React, { useState, useEffect } from 'react';

const TopNavbar = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = time.toLocaleTimeString('en-GB', { hour12: false }) + ' IST';

  return (
    <header className="fixed top-0 w-full z-[100] h-16 bg-surface-container-lowest/80 backdrop-blur-xl border-b border-zinc-200">
      <div className="h-full w-full px-margin-page flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            alt="Logo"
            className="h-8 w-auto object-contain"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjrzYzbiKA2ER4mYrc4XhA2kfRSn_ppeCV8VtNq8tluKN-BiVZqWhhhDcmlGTD4UTpoBY_vvLDyCADPPjt435sRQfr1i2e7KWoi5PMDVMIeMyqQ1mdUe7ttOcdfIOu7_4uHEKGP_kuu_OlEWSVu7kwwo9xJ7XM2ON3wUdr_ACjyuF9vfCuPJgGJOnRlZ7WKIFC8D-lFxuT0UQwyB-mvb_KHmzW6V3ei_cDBRpqtTF1m_DC7EvalMBf"
          />
          <div className="flex flex-col">
            <span className="font-headline-sm text-headline-sm text-on-surface leading-none">Danapur ATCS</span>
            <span className="font-label-caps text-label-caps text-zinc-400">East Central Railway</span>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <div className="flex flex-col items-end">
            <span className="font-label-caps text-label-caps text-zinc-400">DIVISION PUNCTUALITY</span>
            <span className="font-table-num text-table-num text-secondary font-bold">94.2%</span>
          </div>
          <div className="h-8 w-[1px] bg-zinc-200"></div>
          <div className="flex flex-col items-end">
            <span className="font-label-caps text-label-caps text-zinc-400">OPERATIONAL CLOCK</span>
            <span className="font-table-num text-table-num text-on-surface">{timeString}</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center ml-2">
            <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;

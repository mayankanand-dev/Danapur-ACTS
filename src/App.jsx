import React, { useState } from 'react';
import TopNavbar from './components/TopNavbar';
import SectionSidebar from './components/SectionSidebar';
import DivisionOverview from './components/DivisionOverview';
import SectionConsole from './components/SectionConsole';
import StatsOverview from './components/StatsOverview';

function App() {
  const [activeSection, setActiveSection] = useState('division-overview');

  return (
    <div className="bg-background font-body-md text-on-background min-h-screen">
      <TopNavbar />
      <SectionSidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      
      <div className="pl-64 pt-16 w-full">
        <main className="min-h-[calc(100vh-64px)] w-full p-margin-page">
          {activeSection === 'division-overview' ? (
            <DivisionOverview />
          ) : activeSection === 'stats-overview' ? (
            <StatsOverview />
          ) : (
            <SectionConsole sectionId={activeSection} />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;

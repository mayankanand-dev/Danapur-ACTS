import React from 'react';

const sections = [
  { id: 'division-overview', label: 'Division Overview', icon: 'grid_view' },
  { id: 'stats-overview', label: 'Stats Overview', icon: 'monitoring' },
  { id: 'ddu-bxr', label: 'DDU - BXR', icon: 'route' },
  { id: 'bxr-ara', label: 'BXR - ARA', icon: 'route' },
  { id: 'ara-dnr', label: 'ARA - DNR', icon: 'route' },
  { id: 'dnr-pnbe', label: 'DNR - PNBE', icon: 'route' },
  { id: 'pnbe-fut', label: 'PNBE - FUT', icon: 'route' },
  { id: 'fut-bkp', label: 'FUT - BKP', icon: 'route' },
  { id: 'bkp-rgd', label: 'BKP - RGD', icon: 'route' },
];

const SectionSidebar = ({ activeSection, onSectionChange }) => {
  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-64px)] w-64 bg-surface-container-lowest border-r border-zinc-200 z-50 overflow-y-auto">
      <nav className="p-4 flex flex-col gap-1">
        {sections.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => onSectionChange(sec.id)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors w-full text-left ${
                isActive
                  ? 'bg-indigo-50 text-primary font-semibold'
                  : 'text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">{sec.icon}</span>
              <span className="font-body-md text-body-md">{sec.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default SectionSidebar;

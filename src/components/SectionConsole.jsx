import React, { useState } from 'react';
import trainsData from '../data/danapur_trains.json';
import squeezeData from '../data/squeeze_opportunities.json';
import topologyData from '../data/danapur_topology.json';

const SectionConsole = ({ sectionId }) => {
  const [squeezeExecuted, setSqueezeExecuted] = useState(false);
  const [delay, setDelay] = useState(5);
  const [speedRestr, setSpeedRestr] = useState(110);
  const [locoDead, setLocoDead] = useState(false);
  const [simulateImpact, setSimulateImpact] = useState(false);

  const activeTrains = trainsData.filter(t => t.section_id.toLowerCase() === sectionId.toLowerCase()) || [];
  const squeeze = squeezeData.find(s => s.section_id.toLowerCase() === sectionId.toLowerCase() && s.status === 'AVAILABLE');

  const executeSqueeze = () => {
    setSqueezeExecuted(true);
  };

  const handleSimulate = () => {
    setSimulateImpact(true);
    setTimeout(() => setSimulateImpact(false), 3000); // stay 3s to show impact
  };

  return (
    <div className="flex flex-col w-full h-full min-h-[calc(100vh-64px)] relative">
      <div className="absolute inset-0 w-full h-full pointer-events-none opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 100% 0%, var(--color-indigo-50) 0%, transparent 40%), radial-gradient(circle at 0% 100%, var(--color-emerald-50) 0%, transparent 40%)', mixBlendMode: 'multiply' }}></div>
      <div className="flex flex-col w-full pb-margin-page gap-margin-page z-10">
        
        {/* Section Multiplier Banner */}
        <div className="w-full flex justify-between items-center bg-indigo-50 rounded-lg p-4 shadow-sm border border-zinc-200">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase">Section Multiplier</span>
              <span className="font-headline-md text-headline-md text-on-surface flex items-baseline gap-2">
                1.33x
                <span className="font-body-sm text-body-sm text-zinc-600 font-normal">Throughput</span>
              </span>
            </div>
            <div className="h-10 w-px bg-zinc-200"></div>
            <div className="flex flex-col">
              <span className="font-label-caps text-label-caps text-emerald-700 tracking-widest uppercase">Squeeze Capacity</span>
              <span className="font-headline-sm text-headline-sm text-on-surface flex items-baseline gap-2">
                {squeezeExecuted ? '2 Slots' : '3 Slots'}
                <span className="font-table-num text-table-num text-zinc-600">({squeezeExecuted ? '44 Min' : '72 Min'})</span>
              </span>
            </div>
          </div>
          <button className="bg-primary hover:bg-surface-tint text-on-primary font-body-sm px-6 py-2 rounded-full transition-colors flex items-center gap-2 shadow-sm">
            <span className="material-symbols-outlined text-[18px]">bolt</span>
            Execute Optimal Plan
          </button>
        </div>

        {/* Dynamic Squeeze Slot Feed */}
        {!squeezeExecuted && squeeze && (
          <div className="w-full bg-emerald-50 border border-emerald-200 rounded-lg p-6 shadow-sm relative overflow-hidden flex flex-col md:flex-row items-center gap-6">
            <div className="absolute right-0 top-0 h-full w-1/3 pointer-events-none opacity-10">
              <svg className="h-full w-full object-cover" viewBox="0 0 100 100">
                <path className="text-secondary" d="M0 100 Q 50 50 100 100 V 0 H 0 Z" fill="currentColor"></path>
              </svg>
            </div>
            <div className="flex-shrink-0 bg-secondary text-on-secondary w-12 h-12 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined">merge</span>
            </div>
            <div className="flex-grow flex flex-col z-10">
              <span className="font-label-caps text-label-caps text-secondary font-bold uppercase tracking-wider mb-1">Recommended Action</span>
              <span className="font-headline-sm text-headline-sm text-on-surface mb-2">Slot BOXN-NTPC Coal Rake</span>
              <span className="font-body-md text-body-md text-zinc-600">Inject freight block during Vande Bharat / Rajdhani crossing window to maximize section utilization without punctuality hit.</span>
            </div>
            <div className="flex-shrink-0 flex items-center gap-4 bg-surface-container-lowest p-4 rounded-md border border-zinc-200 shadow-sm z-10">
              <div className="flex flex-col items-end">
                <span className="font-label-caps text-label-caps text-zinc-400">START</span>
                <span className="font-table-num text-table-num text-on-surface font-bold text-lg">{squeeze.window_start}</span>
              </div>
              <div className="w-4 border-t-2 border-dashed border-zinc-400"></div>
              <div className="flex flex-col items-start">
                <span className="font-label-caps text-label-caps text-zinc-400">END</span>
                <span className="font-table-num text-table-num text-on-surface font-bold text-lg">{squeeze.window_end}</span>
              </div>
            </div>
            <button onClick={executeSqueeze} className="bg-emerald-600 hover:bg-emerald-700 text-white font-body-sm px-6 py-2 rounded-full transition-colors flex items-center gap-2 shadow-sm z-10">
              <span className="material-symbols-outlined text-[18px]">add</span>
              Squeeze & Inject Rake
            </button>
          </div>
        )}

        {/* Interactive Track Schematic */}
        <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-zinc-200 p-card-padding flex flex-col h-56 w-full flex-shrink-0">
          <div className="flex items-center justify-between mb-4">
            <span className="font-headline-sm text-headline-sm text-on-surface">Interactive Track Schematic</span>
            <span className="px-3 py-1 bg-surface-container-low text-zinc-600 font-label-caps rounded-full">LIVE VIEW</span>
          </div>
          <div className="flex-1 w-full bg-surface-bright rounded-lg border border-zinc-200 relative overflow-hidden flex items-center p-8">
            
            {/* Realistic Railway Track */}
            <div className="absolute w-full h-3 left-0 top-1/2 -translate-y-1/2 flex items-center">
              <div className="absolute w-full h-[2px] bg-zinc-500 top-0"></div>
              <div className="absolute w-full h-[2px] bg-zinc-500 bottom-0"></div>
              <div className="absolute w-full h-[12px] bg-[repeating-linear-gradient(90deg,transparent,transparent_8px,#a1a1aa_8px,#a1a1aa_12px)]"></div>
            </div>

            <div className="flex justify-between w-full relative z-10">
              <div className="flex flex-col items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-indigo-50 border-2 border-primary relative">
                  <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
                </div>
                <span className="font-table-num text-table-num text-primary font-bold bg-surface-bright px-1">START</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-surface-container-lowest border-2 border-zinc-400"></div>
                <span className="font-table-num text-table-num text-zinc-600 bg-surface-bright px-1">LOOP 1</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-surface-container-lowest border-2 border-zinc-400"></div>
                <span className="font-table-num text-table-num text-zinc-600 bg-surface-bright px-1">LOOP 2</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-indigo-50 border-2 border-primary"></div>
                <span className="font-table-num text-table-num text-primary font-bold bg-surface-bright px-1">END</span>
              </div>
            </div>
            
            {activeTrains.map((train, idx) => {
               // Distribute positions based on length to prevent overlap
               const spacing = activeTrains.length > 1 ? 60 / (activeTrains.length - 1) : 0;
               const pos = 20 + (idx * spacing);
               
               const isRajdhaniSimulated = simulateImpact && train.train_type === 'RAJDHANI';

               return (
                 <div key={train.train_id} style={{ left: `${pos}%` }} className={`absolute top-1/2 -translate-y-1/2 ${idx % 2 === 0 ? '-mt-6' : 'translate-y-3'} ${train.train_type === 'VANDE_BHARAT' ? 'bg-primary' : train.train_type === 'RAJDHANI' ? 'bg-rose-600' : 'bg-slate-600'} text-white font-table-num text-[10px] px-2 py-1 rounded shadow-md transition-all duration-500 hover:scale-110 cursor-pointer flex items-center gap-1.5 z-20`}>
                  <span className="material-symbols-outlined text-[14px]">train</span>
                  <span className="font-semibold">{train.train_id}</span>
                  {isRajdhaniSimulated && <span className="absolute -top-3 -right-2 bg-amber-500 text-white rounded-full px-1 text-[8px] animate-bounce">+{delay}m</span>}
                 </div>
               )
            })}
            
            {squeezeExecuted && (
                <div style={{ left: `50%` }} className={`absolute top-1/2 -translate-y-1/2 -mt-6 bg-emerald-600 text-white font-table-num text-[10px] px-2 py-1 rounded shadow-md transition-all duration-500 flex items-center gap-1.5 z-20`}>
                  <span className="material-symbols-outlined text-[14px]">train</span>
                  <span className="font-semibold">BOXN-INJ</span>
                </div>
            )}

            {locoDead && (
                <div style={{ left: `75%` }} className={`absolute top-1/2 -translate-y-1/2 translate-y-3 bg-red-700 text-white font-table-num text-[10px] px-2 py-1 rounded shadow-md flex items-center gap-1.5 z-20 animate-pulse border-2 border-white`}>
                  <span className="material-symbols-outlined text-[14px]">warning</span>
                  <span className="font-semibold">DEAD LOCO</span>
                </div>
            )}
          </div>
        </div>

        <div className="flex flex-col xl:flex-row gap-6 h-full w-full">
          {/* Active Roster */}
          <div className="w-full xl:w-[70%] bg-surface-container-lowest rounded-xl border border-zinc-200 shadow-sm flex flex-col overflow-hidden">
            <div className="p-4 border-b border-zinc-200 bg-surface flex justify-between items-center">
              <h2 className="font-headline-sm text-headline-sm text-on-surface">Active Roster: {sectionId}</h2>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-surface-container-high text-zinc-600 font-label-caps rounded text-[10px] uppercase">Filter: All</span>
              </div>
            </div>
            <div className="w-full overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-bright text-zinc-400 border-b border-zinc-200">
                    <th className="font-label-caps px-4 py-3 font-semibold">Tr. No</th>
                    <th className="font-label-caps px-4 py-3 font-semibold">Type/Priority</th>
                    <th className="font-label-caps px-4 py-3 font-semibold">ETA ENTRY</th>
                    <th className="font-label-caps px-4 py-3 font-semibold">ETA EXIT</th>
                    <th className="font-label-caps px-4 py-3 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 font-body-sm bg-surface-container-lowest text-on-surface">
                  {activeTrains.map(train => {
                    const isRajdhaniSimulated = simulateImpact && train.train_type === 'RAJDHANI';
                    const isDelayed = train.current_status !== 'ON_TIME' || isRajdhaniSimulated;
                    
                    return (
                      <tr key={train.train_id} className="hover:bg-zinc-50 transition-colors group">
                        <td className="px-4 py-3 font-table-num font-medium flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${train.train_type === 'VANDE_BHARAT' ? 'bg-primary' : train.train_type === 'RAJDHANI' ? 'bg-rose-600' : 'bg-slate-500'}`}></div>
                          {train.train_id}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-col">
                            <span className="font-medium">{train.train_name}</span>
                            <span className="text-zinc-400 text-[11px]">P{train.priority_rank}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 font-table-num">{train.actual_entry}</td>
                        <td className="px-4 py-3 font-table-num">
                            {train.projected_exit}
                            {isRajdhaniSimulated && <span className="text-amber-600 ml-1 font-bold">+{delay}m</span>}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium ${isDelayed ? 'bg-amber-50 text-amber-700 border border-amber-100' : 'bg-emerald-50 text-emerald-700 border border-emerald-100'}`}>
                            {isRajdhaniSimulated ? 'DELAYED' : train.current_status.replace('_', ' ')}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                  
                  {squeezeExecuted && (
                    <tr className="hover:bg-zinc-50 transition-colors group bg-emerald-50/50">
                      <td className="px-4 py-3 font-table-num font-medium flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></div>
                        BOXN-INJ
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col">
                          <span className="font-medium text-emerald-700">Injected Freight</span>
                          <span className="text-zinc-400 text-[11px]">P6 Low</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-table-num">14:15</td>
                      <td className="px-4 py-3 font-table-num">14:43</td>
                      <td className="px-4 py-3 text-right">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">Squeezed</span>
                      </td>
                    </tr>
                  )}
                  {activeTrains.length === 0 && (
                      <tr><td colSpan="5" className="text-center py-4 text-zinc-400 font-body-sm italic">No active trains in this section.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column: Workbench */}
          <div className="w-full xl:w-[30%] flex flex-col gap-6">
            <div className="bg-surface-container-lowest rounded-xl border border-zinc-200 shadow-sm p-5 flex flex-col">
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4 flex items-center justify-between">
                What-If Workbench
                <span className="material-symbols-outlined text-zinc-400 text-[18px]">tune</span>
              </h3>
              
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <label className="font-body-sm text-body-sm text-on-surface">Rajdhani Delay Injector</label>
                    <span className="font-table-num text-table-num text-rose-600 font-bold">+{delay} min</span>
                  </div>
                  <input type="range" min="0" max="60" value={delay} onChange={(e) => setDelay(Number(e.target.value))} className="w-full h-1 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-primary" />
                </div>
                
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <label className="font-body-sm text-body-sm text-on-surface">Section Speed Restr.</label>
                    <span className="font-table-num text-table-num text-amber-600 font-bold">{speedRestr} km/h</span>
                  </div>
                  <input type="range" min="30" max="130" value={speedRestr} onChange={(e) => setSpeedRestr(Number(e.target.value))} className="w-full h-1 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-primary" />
                </div>
                
                <button onClick={() => setLocoDead(true)} className="mt-2 w-full py-2 bg-rose-50 text-rose-700 hover:bg-rose-100 font-body-sm font-semibold rounded-md transition-colors border border-rose-200">
                  Declare Dead Loco
                </button>

                <button onClick={handleSimulate} className={`mt-2 w-full py-2 ${simulateImpact ? 'bg-primary-fixed text-on-primary-fixed' : 'bg-primary text-on-primary'} font-body-sm rounded-md transition-colors flex justify-center items-center gap-2`}>
                  {simulateImpact ? <span className="material-symbols-outlined animate-spin text-[16px]">sync</span> : null}
                  Simulate Impact
                </button>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-xl border border-zinc-200 shadow-sm p-5 flex-grow flex flex-col">
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">psychology</span>
                AI Advisory
              </h3>
              
              <div className="flex flex-col gap-3 relative before:absolute before:inset-y-0 before:left-[11px] before:w-px before:bg-zinc-200">
                {locoDead && (
                  <div className="relative pl-8 pb-3">
                    <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-rose-100 border-2 border-surface-container-lowest flex items-center justify-center z-10">
                      <span className="material-symbols-outlined text-[12px] text-rose-700">warning</span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface leading-tight mb-1">Loco breakdown declared. Relief loco dispatched from Danapur Yard. ETA: 14 mins.</p>
                    <span className="font-label-caps text-label-caps text-zinc-400">LIVE</span>
                  </div>
                )}
                {simulateImpact && (
                  <div className="relative pl-8 pb-3 animate-pulse">
                    <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-amber-100 border-2 border-surface-container-lowest flex items-center justify-center z-10">
                      <span className="material-symbols-outlined text-[12px] text-amber-700">route</span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface leading-tight mb-1">Re-routing trains to accommodate +{delay}m delay. Recalculating slot priorities.</p>
                    <span className="font-label-caps text-label-caps text-zinc-400">JUST NOW</span>
                  </div>
                )}
                <div className="relative pl-8 pb-3">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-emerald-100 border-2 border-surface-container-lowest flex items-center justify-center z-10">
                    <span className="material-symbols-outlined text-[12px] text-emerald-700">check</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface leading-tight mb-1">Maintaining P1 priority for 22345 prevents cascading delays across adjacent DDU-BXR section.</p>
                  <span className="font-label-caps text-label-caps text-zinc-400">14:26:10 IST</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionConsole;

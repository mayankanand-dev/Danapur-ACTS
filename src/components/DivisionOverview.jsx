import React, { useState } from 'react';
import trainsData from '../data/danapur_trains.json';

const DivisionOverview = () => {
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [actionState, setActionState] = useState(null); // 'loading', 'success'
  const [overtakeState, setOvertakeState] = useState('active'); // 'active', 'loading', 'success', 'aborted', 'hidden'
  const [delayMitigationState, setDelayMitigationState] = useState('active');
  const [freightSqueezeState, setFreightSqueezeState] = useState('active');

  const handleDelayAction = (action) => {
    setDelayMitigationState('loading');
    setTimeout(() => {
      setDelayMitigationState(action === 'approve' ? 'success' : 'aborted');
      setTimeout(() => setDelayMitigationState('hidden'), 2000);
    }, 1200);
  };

  const handleSqueezeAction = () => {
    setFreightSqueezeState('loading');
    setTimeout(() => {
      setFreightSqueezeState('success');
      setTimeout(() => setFreightSqueezeState('hidden'), 2000);
    }, 1200);
  };

  const handleAction = (actionName) => {
    setActionState('loading');
    setTimeout(() => {
      setActionState('success');
      setTimeout(() => {
        setActionState(null);
        setSelectedTrain(null); // Go back to default view
      }, 1500);
    }, 1500);
  };

  const handleOvertakeAction = (action) => {
    setOvertakeState('loading');
    setTimeout(() => {
      setOvertakeState(action === 'force' ? 'success' : 'aborted');
      setTimeout(() => {
        setOvertakeState('hidden');
      }, 2000);
    }, 1200);
  };

  // Sections for the division-wide map with precise X/Y coordinates on the PDF image
  const sectionCoords = [
    { id: 'DDU', x: 2, y: 53 },
    { id: 'BXR', x: 31, y: 48 },
    { id: 'ARA', x: 50, y: 46 },
    { id: 'DNR', x: 58, y: 46 },
    { id: 'PNBE', x: 63, y: 46 },
    { id: 'FUT', x: 67, y: 46 },
    { id: 'BKP', x: 72, y: 49 },
    { id: 'MKA', x: 92, y: 34 },
    { id: 'RGD', x: 75, y: 70 }
  ];

  // Helper to place trains horizontally and vertically based on their section_id
  const getTrainPosition = (sectionId, idx, direction = 'UP') => {
    const parts = (sectionId || '').split('-');
    let startNode = sectionCoords.find(s => s.id === parts[0]);
    let endNode = sectionCoords.find(s => s.id === parts[1]);
    
    if (!startNode || !endNode) {
      const match = sectionCoords.find(s => (sectionId || '').includes(s.id));
      startNode = match || sectionCoords[0];
      const sIdx = sectionCoords.indexOf(startNode);
      endNode = sectionCoords[Math.min(sIdx + 1, sectionCoords.length - 1)];
    }

    // Distribute trains along the line segment
    const fraction = 0.2 + (idx % 4) * 0.2; 
    let left = startNode.x + (endNode.x - startNode.x) * fraction;
    let top = startNode.y + (endNode.y - startNode.y) * fraction;
    
    // Offset slightly for UP vs DN lines to prevent visual collision
    if (direction === 'UP') {
      top -= 1.5;
      left -= 0.5;
    } else {
      top += 1.5;
      left += 0.5;
    }
    
    return { left, top };
  };

  return (
    <div className="flex flex-col w-full h-full gap-gutter">
      {/* Top Metrics Row */}
      <div className="grid grid-cols-3 gap-gutter h-24 flex-shrink-0">
        <div className="bg-surface-container-lowest rounded-lg p-card-padding flex flex-col justify-between shadow-xs border border-zinc-200">
          <div className="flex justify-between items-start">
            <span className="font-label-caps text-zinc-500 tracking-wider">Avg Multiplier</span>
            <span className="material-symbols-outlined text-primary text-[18px]">trending_up</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="font-headline-lg text-on-surface">1.24x</span>
            <span className="font-table-num text-secondary mb-1">+0.04</span>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-lg p-card-padding flex flex-col justify-between shadow-xs border border-zinc-200">
          <div className="flex justify-between items-start">
            <span className="font-label-caps text-zinc-500 tracking-wider">Open Squeeze Slots</span>
            <span className="material-symbols-outlined text-indigo-500 text-[18px]">compress</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="font-headline-lg text-on-surface">12</span>
            <span className="font-body-sm text-zinc-400 mb-1">Across 7 sectors</span>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-lg p-card-padding flex flex-col justify-between shadow-xs border border-zinc-200">
          <div className="flex justify-between items-start">
            <span className="font-label-caps text-zinc-500 tracking-wider">Speed Variance</span>
            <span className="material-symbols-outlined text-error text-[18px]">speed</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="font-headline-lg text-on-surface">18.4</span>
            <span className="font-table-num text-zinc-400 mb-1">km/h</span>
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex flex-row gap-gutter flex-1 min-h-[600px]">
        {/* Left Column: Division Prime Chart & Critical Sections (70%) */}
        <div className="flex flex-col gap-gutter w-full lg:w-[70%]">
          {/* Division Prime Chart */}
          <div className="bg-surface-container-lowest border border-zinc-200 rounded-lg shadow-xs flex flex-col flex-1 overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-200 flex justify-between items-center bg-zinc-50/50 flex-shrink-0">
              <h2 className="font-headline-sm text-on-surface">Division Active Network</h2>
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  <button className="w-8 h-8 rounded-full hover:bg-zinc-200 flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-[20px] text-zinc-600">zoom_in</span>
                  </button>
                  <button className="w-8 h-8 rounded-full hover:bg-zinc-200 flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-[20px] text-zinc-600">zoom_out</span>
                  </button>
                  <button className="w-8 h-8 rounded-full hover:bg-zinc-200 flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-[20px] text-zinc-600">pan_tool</span>
                  </button>
                </div>
              </div>
            </div>
            
            <div className="flex-1 w-full bg-surface-bright rounded-lg border border-zinc-200 relative overflow-hidden flex items-center justify-center p-4">
              <div className="relative h-full shadow-sm rounded border border-zinc-200/50 bg-white" style={{ aspectRatio: '864/612' }}>
                <img src="/system-map.png" alt="Danapur System Map" className="absolute inset-0 w-full h-full opacity-90" />
                
                {/* Trains Overlay */}
                <div className="absolute inset-0 z-20">
                  {trainsData.map((train, idx) => {
                    const pos = getTrainPosition(train.section_id, idx);
                    const isSelected = selectedTrain === train.train_id;
                    
                    let colorClass = 'bg-slate-600';
                    if (train.train_type === 'VANDE_BHARAT') colorClass = 'bg-primary';
                    if (train.train_type === 'RAJDHANI') colorClass = 'bg-rose-600';
                    if (train.train_type === 'EXPRESS' || train.train_type === 'SUPERFAST') colorClass = 'bg-sky-600';
                    if (train.train_type === 'COMMUTER') colorClass = 'bg-amber-600';

                    return (
                      <div 
                        key={train.train_id} 
                        onClick={(e) => { e.stopPropagation(); setSelectedTrain(train.train_id); }}
                        style={{ left: `${pos.left}%`, top: `${pos.top}%` }} 
                        className={`absolute -translate-x-1/2 -translate-y-1/2 group ${colorClass} text-white font-table-num text-[10px] p-1.5 rounded-full shadow-md transition-all duration-300 cursor-pointer flex items-center justify-center ${isSelected ? 'scale-125 z-40 ring-2 ring-white ring-offset-1' : 'hover:scale-110 z-20'}`}
                      >
                        <span className="material-symbols-outlined text-[14px]">train</span>
                        <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-surface-container-highest border border-zinc-200 text-on-surface px-2 py-1.5 rounded shadow-lg whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-50 flex flex-col items-center">
                          <span className="font-bold text-[12px]">{train.train_id}</span>
                          <span className="font-medium text-[10px] text-zinc-500">{train.train_name}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          
          {/* Critical Sections Table */}
          <div className="bg-surface-container-lowest border border-zinc-200 rounded-lg shadow-xs flex-shrink-0">
            <div className="px-6 py-3 border-b border-zinc-200 bg-zinc-50/50">
              <h3 className="font-headline-sm text-on-surface text-[14px]">Critical Sections Squeeze Opportunities</h3>
            </div>
            <div className="px-6 pb-2">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="font-label-caps text-zinc-500 border-b border-zinc-200">
                    <th className="py-3 font-medium w-1/4">Sector</th>
                    <th className="py-3 font-medium w-1/4">Density</th>
                    <th className="py-3 font-medium w-1/4">Opps (Slots)</th>
                    <th className="py-3 font-medium w-1/4 text-right">Proj. Gain</th>
                  </tr>
                </thead>
                <tbody className="font-body-sm text-on-surface">
                  <tr className="border-b border-zinc-100 hover:bg-zinc-50 transition-colors">
                    <td className="py-3 font-medium text-zinc-700">DDU-BXR</td>
                    <td className="py-3"><span className="px-2 py-1 bg-rose-50 text-rose-600 rounded text-[10px] font-semibold">HIGH</span></td>
                    <td className="py-3 font-table-num text-zinc-600">4</td>
                    <td className="py-3 text-right font-table-num text-secondary font-medium">+12 min</td>
                  </tr>
                  <tr className="border-b border-zinc-100 hover:bg-zinc-50 transition-colors">
                    <td className="py-3 font-medium text-zinc-700">ARA-DNR</td>
                    <td className="py-3"><span className="px-2 py-1 bg-amber-50 text-amber-600 rounded text-[10px] font-semibold">MED</span></td>
                    <td className="py-3 font-table-num text-zinc-600">2</td>
                    <td className="py-3 text-right font-table-num text-secondary font-medium">+5 min</td>
                  </tr>
                  <tr className="hover:bg-zinc-50 transition-colors">
                    <td className="py-3 font-medium text-zinc-700">PNBE-FUT</td>
                    <td className="py-3"><span className="px-2 py-1 bg-emerald-50 text-secondary rounded text-[10px] font-semibold">LOW</span></td>
                    <td className="py-3 font-table-num text-zinc-600">6</td>
                    <td className="py-3 text-right font-table-num text-secondary font-medium">+22 min</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Workbench & Telemetry (30%) */}
        <div className="w-full lg:w-[30%] flex flex-col gap-gutter min-h-0">
          {/* Active Interventions / Action Panel */}
          <div className="bg-surface-container-lowest border border-zinc-200 rounded-lg shadow-xs flex-1 flex flex-col overflow-hidden relative min-h-[300px]">
            {selectedTrain ? (
              <>
                <div className="px-6 py-4 border-b border-zinc-200 flex justify-between items-center bg-primary/5 flex-shrink-0">
                  <div className="flex flex-col">
                     <h3 className="font-headline-sm text-primary text-[16px]">{selectedTrain}</h3>
                     <span className="font-label-caps text-zinc-500">MANUAL DIRECTIVE</span>
                  </div>
                  <button className="text-zinc-400 hover:text-zinc-600 bg-white rounded-full p-1 border border-zinc-200" onClick={() => setSelectedTrain(null)}>
                    <span className="material-symbols-outlined text-[16px] block">close</span>
                  </button>
                </div>
                <div className="p-6 space-y-3 overflow-y-auto relative">
                  
                  {actionState === 'loading' && (
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
                      <span className="material-symbols-outlined animate-spin text-primary mb-2 text-[20px]">sync</span>
                      <span className="font-body-sm font-semibold text-zinc-700">Sending to Locomotive...</span>
                    </div>
                  )}

                  {actionState === 'success' && (
                    <div className="absolute inset-0 bg-emerald-50 z-10 flex flex-col items-center justify-center">
                      <span className="material-symbols-outlined text-emerald-600 mb-2 text-[24px]">check_circle</span>
                      <span className="font-body-sm font-semibold text-emerald-800">Directive Acknowledged</span>
                    </div>
                  )}

                  <button onClick={() => handleAction('delay')} className="w-full py-3 px-4 bg-amber-50 text-amber-700 border border-amber-200 rounded-lg text-left hover:bg-amber-100 transition-colors flex items-center justify-between group">
                    <div>
                      <div className="font-medium text-[13px]">Induce Delay (Hold)</div>
                      <div className="text-[11px] text-amber-600/70 mt-0.5">Force stop at next signal</div>
                    </div>
                    <span className="material-symbols-outlined text-amber-400 group-hover:text-amber-500 transition-colors">front_hand</span>
                  </button>
                  <button onClick={() => handleAction('dead_loco')} className="w-full py-3 px-4 bg-rose-50 text-rose-700 border border-rose-200 rounded-lg text-left hover:bg-rose-100 transition-colors flex items-center justify-between group">
                    <div>
                      <div className="font-medium text-[13px]">Declare Dead Loco</div>
                      <div className="text-[11px] text-rose-600/70 mt-0.5">Triggers critical recovery sequence</div>
                    </div>
                    <span className="material-symbols-outlined text-rose-400 group-hover:text-rose-500 transition-colors">warning</span>
                  </button>
                  <button onClick={() => handleAction('squeeze')} className="w-full py-3 px-4 bg-zinc-50 text-zinc-700 border border-zinc-200 rounded-lg text-left hover:bg-zinc-100 transition-colors flex items-center justify-between group">
                    <div>
                      <div className="font-medium text-[13px]">Request Squeeze</div>
                      <div className="text-[11px] text-zinc-500 mt-0.5">Calculate minor acceleration</div>
                    </div>
                    <span className="material-symbols-outlined text-zinc-400 group-hover:text-zinc-500 transition-colors">compress</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="px-6 py-4 border-b border-zinc-200 bg-zinc-50/50 flex-shrink-0">
                  <h3 className="font-headline-sm text-on-surface text-[14px]">Active Interventions</h3>
                </div>
                <div className="p-6 flex-1 overflow-y-auto space-y-4">
                  {overtakeState !== 'hidden' && (
                    <div className="p-3 border border-indigo-100 bg-indigo-50/30 rounded-lg relative overflow-hidden transition-all duration-300 min-h-[100px]">
                      {overtakeState === 'loading' && (
                        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
                          <span className="material-symbols-outlined animate-spin text-primary mb-1 text-[20px]">sync</span>
                          <span className="font-body-sm font-semibold text-zinc-700">Processing...</span>
                        </div>
                      )}
                      {overtakeState === 'success' && (
                        <div className="absolute inset-0 bg-emerald-50 z-10 flex flex-col items-center justify-center">
                          <span className="material-symbols-outlined text-emerald-600 mb-1 text-[24px]">check_circle</span>
                          <span className="font-body-sm font-semibold text-emerald-800">Overtake Forced</span>
                        </div>
                      )}
                      {overtakeState === 'aborted' && (
                        <div className="absolute inset-0 bg-rose-50 z-10 flex flex-col items-center justify-center">
                          <span className="material-symbols-outlined text-rose-600 mb-1 text-[24px]">cancel</span>
                          <span className="font-body-sm font-semibold text-rose-800">Sequence Aborted</span>
                        </div>
                      )}
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-label-caps text-primary">OVERTAKE SEQUENCE</span>
                        <span className="font-table-num text-[10px] text-zinc-400">T-minus 4m</span>
                      </div>
                      <p className="text-body-sm text-on-surface leading-snug">VB-2244 overtaking FRT-992A at BXR Loop 2.</p>
                      <div className="mt-3 flex gap-2">
                        <button onClick={() => handleOvertakeAction('abort')} className="flex-1 py-1 px-2 bg-white border border-zinc-200 rounded text-[11px] font-medium text-zinc-600 hover:bg-zinc-50 transition-colors cursor-pointer">Abort</button>
                        <button onClick={() => handleOvertakeAction('force')} className="flex-1 py-1 px-2 bg-primary text-white rounded text-[11px] font-medium hover:bg-primary/90 transition-colors cursor-pointer">Force Exec</button>
                      </div>
                    </div>
                  )}

                  {delayMitigationState !== 'hidden' && (
                    <div className="p-3 border border-amber-100 bg-amber-50/30 rounded-lg relative overflow-hidden transition-all duration-300 min-h-[100px]">
                      {delayMitigationState === 'loading' && (
                        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
                          <span className="material-symbols-outlined animate-spin text-primary mb-1 text-[20px]">sync</span>
                          <span className="font-body-sm font-semibold text-zinc-700">Processing...</span>
                        </div>
                      )}
                      {delayMitigationState === 'success' && (
                        <div className="absolute inset-0 bg-emerald-50 z-10 flex flex-col items-center justify-center">
                          <span className="material-symbols-outlined text-emerald-600 mb-1 text-[24px]">check_circle</span>
                          <span className="font-body-sm font-semibold text-emerald-800">Approved</span>
                        </div>
                      )}
                      {delayMitigationState === 'aborted' && (
                        <div className="absolute inset-0 bg-rose-50 z-10 flex flex-col items-center justify-center">
                          <span className="material-symbols-outlined text-rose-600 mb-1 text-[24px]">cancel</span>
                          <span className="font-body-sm font-semibold text-rose-800">Ignored</span>
                        </div>
                      )}
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500"></div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-label-caps text-amber-600">DELAY MITIGATION</span>
                        <span className="font-table-num text-[10px] text-zinc-400">T-minus 12m</span>
                      </div>
                      <p className="text-body-sm text-on-surface leading-snug">13240 Kota-PNBE Exp re-routed via Main Line 2 to preserve +15m delay buffer.</p>
                      <div className="mt-3 flex gap-2">
                        <button onClick={() => handleDelayAction('ignore')} className="flex-1 py-1 px-2 bg-white border border-zinc-200 rounded text-[11px] font-medium text-zinc-600 hover:bg-zinc-50 transition-colors cursor-pointer">Ignore</button>
                        <button onClick={() => handleDelayAction('approve')} className="flex-1 py-1 px-2 bg-amber-500 text-white rounded text-[11px] font-medium hover:bg-amber-600 transition-colors cursor-pointer">Approve</button>
                      </div>
                    </div>
                  )}

                  {freightSqueezeState !== 'hidden' && (
                    <div className="p-3 border border-emerald-100 bg-emerald-50/30 rounded-lg relative overflow-hidden transition-all duration-300 min-h-[100px]">
                      {freightSqueezeState === 'loading' && (
                        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
                          <span className="material-symbols-outlined animate-spin text-primary mb-1 text-[20px]">sync</span>
                          <span className="font-body-sm font-semibold text-zinc-700">Calculating Slot...</span>
                        </div>
                      )}
                      {freightSqueezeState === 'success' && (
                        <div className="absolute inset-0 bg-emerald-50 z-10 flex flex-col items-center justify-center">
                          <span className="material-symbols-outlined text-emerald-600 mb-1 text-[24px]">check_circle</span>
                          <span className="font-body-sm font-semibold text-emerald-800">Rake Injected</span>
                        </div>
                      )}
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500"></div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-label-caps text-emerald-600">FREIGHT SQUEEZE</span>
                        <span className="font-table-num text-[10px] text-zinc-400">T-minus 22m</span>
                      </div>
                      <p className="text-body-sm text-on-surface leading-snug">Slot identified for BOXN-NTPC between 12309 and 12310 crossing window.</p>
                      <div className="mt-3 flex gap-2">
                        <button onClick={handleSqueezeAction} className="flex-1 py-1 px-2 bg-emerald-600 text-white rounded text-[11px] font-medium hover:bg-emerald-700 transition-colors cursor-pointer">Inject Rake</button>
                      </div>
                    </div>
                  )}

                  <div className="text-center py-6 text-zinc-400 font-body-sm italic">
                    Click a train on the Active Network chart to issue manual directives.
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Engine Telemetry */}
          <div className="bg-surface-container-lowest border border-zinc-200 rounded-lg shadow-xs p-card-padding flex-shrink-0">
            <h3 className="font-label-caps text-zinc-500 mb-4 tracking-wider">CP-SAT Engine Telemetry</h3>
            <div className="flex items-center justify-center mb-6">
              <div className="relative w-32 h-32 flex items-center justify-center rounded-full bg-zinc-50 border-4 border-zinc-200">
                <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent border-r-transparent animate-spin" style={{animationDuration: '3s'}}></div>
                <div className="absolute inset-0 rounded-full border-4 border-secondary border-b-transparent border-l-transparent animate-spin opacity-50" style={{animationDuration: '4s', animationDirection: 'reverse'}}></div>
                <div className="flex flex-col items-center">
                  <span className="font-headline-lg text-on-surface">42<span className="text-[14px] text-zinc-400">%</span></span>
                  <span className="font-label-caps text-zinc-500">LOAD</span>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-body-sm">
                <span className="text-zinc-500">Solver Status</span>
                <span className="text-secondary font-medium flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div> RUNNING</span>
              </div>
              <div className="flex justify-between items-center text-body-sm">
                <span className="text-zinc-500">Last Solution</span>
                <span className="font-table-num text-zinc-700">12s ago</span>
              </div>
              <div className="flex justify-between items-center text-body-sm">
                <span className="text-zinc-500">Memory Usage</span>
                <span className="font-table-num text-zinc-700">1.2 GB</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DivisionOverview;

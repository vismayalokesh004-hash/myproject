import React from 'react';
import { useDetection } from '../../context/DetectionContext';

export default function Reports() {
  const { history } = useDetection();

  const totalDetections = history.length;
  const avgLatency = totalDetections > 0 
    ? Math.round(history.reduce((acc, curr) => acc + curr.latency, 0) / totalDetections)
    : 0;

  return (
    <div className="flex flex-col gap-8 h-full">
      <header>
        <h1 className="text-4xl font-bold tracking-tight mb-2">
          <span className="text-white">Analysis </span>
          <span className="text-gradient">Reports</span>
        </h1>
        <p className="text-textMuted max-w-xl font-light">
          Detailed aggregate metrics based on session history.
        </p>
      </header>
      
      <div className="grid grid-cols-2 gap-6">
        <div className="glass-panel p-6 flex flex-col justify-center h-40 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
          <p className="text-xs text-textMuted uppercase tracking-widest font-mono mb-2">Total Processed Images</p>
          <div className="text-5xl font-bold text-white">{totalDetections}</div>
        </div>
        
        <div className="glass-panel p-6 flex flex-col justify-center h-40 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-secondary/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
          <p className="text-xs text-textMuted uppercase tracking-widest font-mono mb-2">Average Inference Latency</p>
          <div className="text-5xl font-bold text-white flex items-end gap-2">
            {avgLatency} <span className="text-xl text-textMuted font-medium mb-1">ms</span>
          </div>
        </div>
      </div>

      <div className="glass-panel flex-1 flex flex-col items-center justify-center min-h-[300px]">
        {totalDetections === 0 ? (
          <div className="text-textMuted font-mono text-sm opacity-50">INSUFFICIENT DATA FOR DISTRIBUTIONS</div>
        ) : (
          <div className="w-full h-full p-8 flex flex-col gap-4">
             <div className="text-sm font-semibold tracking-wider text-white">System Status</div>
             <div className="w-full bg-white/5 h-4 rounded-full overflow-hidden flex">
                <div className="bg-primary-gradient h-full w-[100%]"></div>
             </div>
             <div className="text-xs text-textMuted mt-1">100% Request Success Rate</div>
          </div>
        )}
      </div>
    </div>
  );
}

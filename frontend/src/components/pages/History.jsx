import React from 'react';
import { useDetection } from '../../context/DetectionContext';

export default function History() {
  const { history } = useDetection();

  return (
    <div className="flex flex-col gap-8 h-full">
      <header>
        <h1 className="text-4xl font-bold tracking-tight mb-2">
          <span className="text-white">Process </span>
          <span className="text-gradient">History</span>
        </h1>
        <p className="text-textMuted max-w-xl font-light">
          Review recent detection events and neural network inferences.
        </p>
      </header>
      
      <div className="glass-panel flex-1 p-6 overflow-y-auto">
        {history.length === 0 ? (
          <div className="border border-cardBorder rounded-xl p-4 flex justify-between items-center opacity-50">
             <div className="font-mono text-sm">EVENT ID: --</div>
             <div className="text-textMuted text-xs">NO RECENT HISTORY</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {history.map((record) => (
              <div key={record.id} className="border border-cardBorder rounded-xl p-4 flex flex-col gap-3 hover:bg-white/[0.02] transition-colors">
                <div className="flex justify-between items-center border-b border-cardBorder/50 pb-2">
                   <div className="font-mono text-xs text-primary">EVENT ID: {record.id.slice(-8)}</div>
                   <div className="text-textMuted text-xs font-mono">{record.timestamp}</div>
                </div>
                
                <div className="flex gap-4 h-32">
                  <div className="flex-1 rounded-lg overflow-hidden border border-white/5 bg-black/40 relative">
                    <div className="absolute top-0 left-0 bg-black/60 text-[8px] px-1 text-white font-mono z-10">SOURCE</div>
                    <img src={record.preview} alt="Source" className="w-full h-full object-cover opacity-80" />
                  </div>
                  <div className="flex-1 rounded-lg overflow-hidden border border-primary/20 bg-black/40 relative">
                    <div className="absolute top-0 left-0 bg-primary/80 text-[8px] px-1 text-black font-mono z-10">OUTPUT</div>
                    <img src={record.result} alt="Result" className="w-full h-full object-cover" />
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <div className="text-xs text-textMuted uppercase tracking-wider font-semibold">Latency</div>
                  <div className="text-sm font-medium">{record.latency}ms</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

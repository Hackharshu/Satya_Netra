import React, { useEffect, useState } from 'react';
import { Card, Badge, Button } from '../components/Widgets';
import { Camera, RefreshCw, Maximize2, Crosshair, AlertOctagon, AlertTriangle, MessageSquare, Bell, ShieldAlert, Smartphone } from 'lucide-react';

export const LiveScan: React.FC = () => {
  const [scanning, setScanning] = useState(false);
  const [fps, setFps] = useState(60);
  const [latency, setLatency] = useState(12);
  const [status, setStatus] = useState<'IDLE' | 'SCANNING' | 'DETECTED'>('IDLE');

  // Simulated metrics update
  useEffect(() => {
    const interval = setInterval(() => {
      setFps(Math.floor(Math.random() * (62 - 58) + 58));
      setLatency(Math.floor(Math.random() * (45 - 35) + 35));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleStartScan = () => {
    setScanning(true);
    setStatus('SCANNING');
    setTimeout(() => {
      setStatus('DETECTED');
    }, 2000);
  };

  const handleStopScan = () => {
    setScanning(false);
    setStatus('IDLE');
  };

  return (
    <div className="flex flex-col h-full gap-4 font-mono">
      {/* Top Bar */}
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <span className="w-2 h-6 bg-cyan"></span>
            Live Feed Analysis
          </h2>
          <div className="flex items-center gap-2 text-xs text-amber font-mono mt-1 pl-4">
             <AlertOctagon size={12} />
             <span>SIMULATION MODE • NO BACKEND CONNECTION</span>
          </div>
        </div>
        <div className="flex gap-2">
           {!scanning ? (
             <Button onClick={handleStartScan}>Start Feed Analysis</Button>
           ) : (
             <Button variant="danger" onClick={handleStopScan}>Terminate Feed</Button>
           )}
        </div>
      </div>

      {/* Main Content Area - Split Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
        
        {/* Video Feed Column */}
        <div className={`lg:col-span-2 bg-black relative rounded-sm border overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.8)] group flex flex-col transition-all duration-300 ${status === 'DETECTED' ? 'border-danger shadow-[0_0_30px_rgba(255,50,50,0.3)]' : 'border-white/10'}`}>
          
          {/* Main Video Layer */}
          <div className="relative flex-1 overflow-hidden">
            <img 
              src="https://picsum.photos/1200/800?grayscale" 
              alt="Surveillance Feed" 
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            {/* Overlay Grid */}
            <div className={`absolute inset-0 bg-[size:40px_40px] ${status === 'DETECTED' ? 'bg-[linear-gradient(rgba(255,50,50,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,50,50,0.05)_1px,transparent_1px)]' : 'bg-[linear-gradient(rgba(57,255,20,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,20,0.05)_1px,transparent_1px)]'}`}></div>

            {/* Scan Line Animation */}
            {scanning && (
              <div className={`absolute inset-x-0 h-1 shadow-[0_0_20px] animate-scan z-10 pointer-events-none ${status === 'DETECTED' ? 'bg-danger/80 shadow-danger' : 'bg-cyan/80 shadow-cyan'}`}></div>
            )}

            {/* HUD Elements */}
            <div className="absolute top-4 left-4 flex flex-col gap-2 z-20">
              <div className="bg-black/80 backdrop-blur border border-white/20 px-3 py-1 rounded-sm text-xs font-mono text-white flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${status === 'DETECTED' ? 'bg-danger animate-ping' : 'bg-cyan'}`}></span>
                CAM_01 • 1080p • RAW
              </div>
            </div>
            
            <div className="absolute top-4 right-4 z-20">
               <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase text-red-500 font-bold tracking-widest">REC</span>
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_red]"></div>
               </div>
            </div>

            {/* Center Crosshair or Detection Box */}
            {status === 'IDLE' && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-cyan/30">
                <Crosshair size={48} strokeWidth={1} />
              </div>
            )}

            {/* Red Alert Overlay Pulse */}
            {status === 'DETECTED' && (
              <div className="absolute inset-0 border-[10px] border-danger/30 animate-pulse pointer-events-none z-30">
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-red-500 shadow-[0_0_50px_rgba(255,0,0,0.5)]">
                    <div className="absolute -top-8 left-0 bg-red-500 text-black font-bold text-xs px-2 py-1 uppercase tracking-wider">
                      ANOMALY_DETECTED
                    </div>
                    <div className="absolute -bottom-8 right-0 text-red-500 font-mono font-bold text-lg bg-black/50 px-2">
                      98.4% FAKE
                    </div>
                 </div>
              </div>
            )}
          </div>

          {/* Bottom Metrics Bar */}
          <div className="h-12 bg-black/90 border-t border-white/10 flex items-center justify-between px-4 text-xs font-mono shrink-0">
             <div className="flex gap-6">
                <span className="text-gray-400">FPS: <span className="text-white">{fps}</span></span>
                <span className="text-gray-400">LATENCY: <span className={latency > 30 ? "text-warning" : "text-safe"}>{latency}ms</span></span>
                <span className="text-gray-400">PACKET_LOSS: <span className="text-safe">0.02%</span></span>
             </div>
             <div>
                {status === 'DETECTED' ? (
                   <span className="text-danger font-bold animate-pulse uppercase">Threat Level: CRITICAL</span>
                ) : (
                   <span className="text-gray-600 uppercase">System Nominal</span>
                )}
             </div>
          </div>
        </div>

        {/* Escalation & Alert Panel Column */}
        <div className="lg:col-span-1 flex flex-col gap-4 overflow-hidden">
           
           {/* Alert Feed Header */}
           <div className="bg-navyval border border-white/10 p-3 rounded-sm flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Bell size={14} className={status === 'DETECTED' ? 'text-danger animate-swing' : 'text-gray-500'} />
                Alert Feed
              </h3>
              <div className="text-[10px] text-gray-500">REAL-TIME</div>
           </div>

           {/* Dynamic Content Area */}
           <div className="flex-1 overflow-y-auto space-y-4 pr-1 custom-scrollbar relative">
              
              {status === 'DETECTED' ? (
                 <div className="space-y-4 animate-in slide-in-from-right duration-500">
                    
                    {/* Primary Alert Card */}
                    <div className="bg-danger/10 border-l-4 border-l-danger border-y border-r border-white/5 p-4 relative overflow-hidden">
                       <div className="absolute top-0 right-0 p-4 opacity-10">
                          <ShieldAlert size={80} className="text-danger" />
                       </div>
                       
                       <div className="flex items-center gap-2 mb-3">
                          <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                          </span>
                          <span className="text-danger font-bold text-xs uppercase tracking-widest">Automatic Escalation Initiated</span>
                       </div>

                       <h4 className="text-lg font-bold text-white mb-1">Manipulation Detected</h4>
                       <p className="text-xs text-danger/80 mb-4 font-mono">Stream ID: CAM_01 • Confidence: 98.4%</p>

                       <div className="space-y-2 mb-4">
                          <div className="flex items-center justify-between text-xs bg-black/40 p-2 rounded border border-danger/20">
                             <span className="text-gray-400">User Notification</span>
                             <Badge status="VERIFIED" /> 
                          </div>
                          <div className="flex items-center justify-between text-xs bg-black/40 p-2 rounded border border-danger/20">
                             <span className="text-gray-400">Admin Escalation</span>
                             <Badge status="VERIFIED" />
                          </div>
                       </div>
                       
                       <div className="text-[10px] text-gray-500 font-mono italic">
                          * Simulated Alert Logic Executed
                       </div>
                    </div>

                    {/* Notification Card */}
                    <Card className="border border-white/10 bg-navyval">
                       <div className="flex items-start gap-3">
                          <div className="p-2 bg-white/5 rounded-full">
                             <Bell size={16} className="text-white" />
                          </div>
                          <div className="flex-1">
                             <div className="text-xs font-bold text-cyan mb-1">SECURITY ALERT GENERATED</div>
                             <div className="text-xs text-gray-400 space-y-1">
                                <p><span className="text-gray-600 uppercase">Event:</span> Potential Deepfake Detected</p>
                                <p><span className="text-gray-600 uppercase">Time:</span> {new Date().toLocaleTimeString()}</p>
                                <p><span className="text-gray-600 uppercase">Priority:</span> P1 - CRITICAL</p>
                             </div>
                          </div>
                       </div>
                    </Card>

                    {/* Simulated SMS Preview */}
                    <div className="relative group perspective-1000">
                       <div className="bg-white text-black p-1 rounded-lg shadow-lg max-w-[280px] mx-auto transform rotate-1 transition-transform group-hover:rotate-0">
                          <div className="bg-gray-100 rounded border border-gray-300 overflow-hidden">
                             {/* Mock Phone Header */}
                             <div className="bg-gray-200 p-2 flex items-center justify-between text-[9px] text-gray-500 border-b border-gray-300">
                                <span>Messages</span>
                                <span className="font-bold text-black">now</span>
                             </div>
                             {/* Message Body */}
                             <div className="p-3">
                                <div className="flex items-start gap-2 mb-2">
                                   <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                                      <ShieldAlert size={12} className="text-gray-600"/>
                                   </div>
                                   <div className="text-[10px] font-bold text-gray-700 pt-1">TruthGuard AI</div>
                                </div>
                                <div className="bg-blue-500 text-white p-2 rounded-lg rounded-tl-none text-[10px] leading-relaxed shadow-sm">
                                   <strong>SATYA-NETRA ALERT:</strong><br/>
                                   Potential deepfake detected in monitored live stream. Immediate review recommended.<br/>
                                   <span className="opacity-75 text-[8px] mt-1 block">ID: #992-A • Tap to view evidence.</span>
                                </div>
                             </div>
                             <div className="bg-gray-50 p-1 text-[8px] text-center text-gray-400 uppercase tracking-wider">Simulated Text Alert Preview</div>
                          </div>
                       </div>
                    </div>
                 </div>
              ) : (
                 <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                    <ShieldAlert size={48} className="mb-4 text-gray-600" />
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider">System Passive</h4>
                    <p className="text-xs text-gray-600 mt-2 max-w-[200px]">Active monitoring in progress. Alerts will appear here automatically.</p>
                 </div>
              )}
           </div>

           {/* Disclaimer Footer */}
           <div className="p-2 border-t border-white/5 text-[9px] text-gray-600 text-center font-mono uppercase">
              All alerts shown are part of a simulated demo UI.
           </div>
        </div>
      </div>
    </div>
  );
};
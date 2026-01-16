import React, { useState, useRef } from 'react';
import { Card, Button } from '../components/Widgets';
import { Play, RotateCcw, MonitorPlay, AlertTriangle, FileVideo, Terminal, Upload, CheckCircle, FolderOpen } from 'lucide-react';
import { SCENARIOS } from '../constants';

export const Simulation: React.FC = () => {
  const [mode, setMode] = useState<'SCENARIO' | 'UPLOAD'>('SCENARIO');
  const [selectedScenario, setSelectedScenario] = useState(SCENARIOS[0].id);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  
  const [progress, setProgress] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [result, setResult] = useState<null | 'DETECTED' | 'CLEAN'>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0].name);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    // Mock file drop
    setUploadedFile("evidence_clip_04.mp4");
  };

  const runSimulation = () => {
    if (mode === 'UPLOAD' && !uploadedFile) return;

    setIsRunning(true);
    setProgress(0);
    setLogs([]);
    setResult(null);
    
    const sourceName = mode === 'SCENARIO' 
      ? SCENARIOS.find(s => s.id === selectedScenario)?.name 
      : `File: ${uploadedFile}`;

    const newLogs = [`> Initializing analysis sequence...`, `> Source: ${sourceName}`, `> Mount point: /dev/sdb1 [READ_ONLY]`];
    setLogs(newLogs);

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 5;
      setProgress(currentProgress);
      
      if (currentProgress === 20) setLogs(prev => [...prev, `> Decrypting media container...`]);
      if (currentProgress === 35) setLogs(prev => [...prev, `> Extracting keyframes (Interval: 500ms)...`]);
      if (currentProgress === 50) setLogs(prev => [...prev, `> Running DF-Net-v1 inference...`]);
      if (currentProgress === 70) setLogs(prev => [...prev, `> Analyzing spatial inconsistencies...`]);
      if (currentProgress === 85) setLogs(prev => [...prev, `> Cross-referencing acoustic signatures...`]);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setIsRunning(false);
        setLogs(prev => [...prev, `> Analysis Complete. Report generated.`]);
        
        // Mock result logic
        if (mode === 'UPLOAD') {
           setResult('DETECTED'); // Default to detected for upload demo
        } else {
           setResult(selectedScenario === '1' || selectedScenario === '2' ? 'DETECTED' : 'CLEAN');
        }
      }
    }, 100);
  };

  const reset = () => {
    setProgress(0);
    setLogs([]);
    setResult(null);
    setIsRunning(false);
    if (mode === 'UPLOAD') setUploadedFile(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full font-mono">
      <div className="space-y-6">
        <Card title="Simulation Configuration">
          <div className="space-y-6">
             {/* Mode Switcher */}
             <div className="flex p-1 bg-black/40 rounded border border-white/10">
               <button 
                 onClick={() => { setMode('SCENARIO'); reset(); }}
                 disabled={isRunning}
                 className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-sm transition-all ${mode === 'SCENARIO' ? 'bg-cyan text-black shadow-[0_0_10px_#39FF14]' : 'text-gray-500 hover:text-white'}`}
               >
                 Preset Scenario
               </button>
               <button 
                 onClick={() => { setMode('UPLOAD'); reset(); }}
                 disabled={isRunning}
                 className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-sm transition-all ${mode === 'UPLOAD' ? 'bg-cyan text-black shadow-[0_0_10px_#39FF14]' : 'text-gray-500 hover:text-white'}`}
               >
                 Custom Upload
               </button>
             </div>

             {mode === 'SCENARIO' ? (
               <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                 <label className="text-xs text-gray-400 uppercase tracking-wider block mb-2">Select Attack Scenario</label>
                 <select 
                   value={selectedScenario} 
                   onChange={(e) => setSelectedScenario(e.target.value)}
                   disabled={isRunning}
                   className="w-full bg-navyval border border-white/20 rounded-sm p-3 text-sm focus:border-cyan outline-none text-white appearance-none"
                 >
                   {SCENARIOS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                 </select>
                 <p className="text-[10px] text-gray-500 mt-2">
                   * Uses pre-loaded verified datasets for offline demonstration.
                 </p>
               </div>
             ) : (
               <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                  <div 
                    className={`border-2 border-dashed rounded-sm p-8 text-center transition-all duration-300 ${
                      isDragging 
                        ? 'border-cyan bg-cyan/10 scale-[1.02]' 
                        : uploadedFile 
                          ? 'border-safe bg-safe/5' 
                          : 'border-white/10 hover:border-cyan/50 hover:bg-white/5'
                    }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    {!uploadedFile ? (
                      <div className="flex flex-col items-center gap-3">
                         <div className="w-12 h-12 rounded-full bg-navyval border border-white/20 flex items-center justify-center">
                           <Upload className="text-gray-400" size={20} />
                         </div>
                         <div>
                           <p className="text-sm text-gray-300 font-bold uppercase tracking-wide">Drag Evidence File Here</p>
                           <p className="text-[10px] text-gray-500 mt-1">MP4, MKV, AVI, RAW (Max 500MB)</p>
                         </div>
                         <div className="text-[10px] text-gray-600 my-2">- OR -</div>
                         <Button variant="outline" className="h-8 text-xs" onClick={() => fileInputRef.current?.click()}>
                           <FolderOpen size={12} className="mr-2" /> Browse Files
                         </Button>
                         <input 
                           type="file" 
                           ref={fileInputRef} 
                           className="hidden" 
                           accept="video/*" 
                           onChange={handleFileSelect}
                         />
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <CheckCircle className="text-safe animate-bounce" size={32} />
                        <div className="text-safe font-bold text-sm break-all">{uploadedFile}</div>
                        <div className="text-[10px] text-gray-500 uppercase">Ready for Analysis</div>
                        <button onClick={() => setUploadedFile(null)} className="text-[10px] text-danger underline hover:text-white mt-2">Remove</button>
                      </div>
                    )}
                  </div>
               </div>
             )}

             <div className="flex gap-4 pt-4 border-t border-white/5">
               <Button onClick={runSimulation} disabled={isRunning || (mode === 'UPLOAD' && !uploadedFile)} className="flex-1">
                 <Play size={16} className="mr-2" /> {isRunning ? 'Processing...' : 'Start Simulation'}
               </Button>
               <Button variant="outline" onClick={reset} disabled={isRunning}>
                 <RotateCcw size={16} />
               </Button>
             </div>
          </div>
        </Card>

        {/* Terminal / Log Output */}
        <Card title="System Output" className="flex-1 min-h-[300px] bg-black font-mono">
           <div className="h-full flex flex-col">
              <div className="flex-1 overflow-y-auto space-y-2 p-2 text-xs text-green-400 custom-scrollbar">
                {logs.length === 0 && <span className="text-gray-600 italic">// Waiting for input...</span>}
                {logs.map((log, i) => (
                  <div key={i} className="animate-in fade-in duration-100">{log}</div>
                ))}
                {isRunning && <div className="animate-pulse">_</div>}
              </div>
           </div>
        </Card>
      </div>

      <div className="space-y-6">
        {/* Visualizer */}
        <Card className="h-[500px] relative bg-black flex items-center justify-center border-cyan/20 overflow-hidden">
           {/* Scanlines Effect */}
           <div className="absolute inset-0 pointer-events-none z-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_2px,3px_100%]"></div>

           {!isRunning && !result && (
             <div className="text-center text-gray-600">
               <MonitorPlay size={48} className="mx-auto mb-4 opacity-50" />
               <p className="text-sm uppercase tracking-wider">Visualizer Standby</p>
               <p className="text-xs text-gray-700 mt-2">Awaiting Data Stream</p>
             </div>
           )}

           {isRunning && (
             <div className="w-full max-w-xs text-center z-20">
               <div className="text-5xl font-bold text-cyan mb-4 text-glow font-mono">{progress}%</div>
               <div className="w-full bg-gray-900 h-2 rounded-sm overflow-hidden border border-white/10">
                 <div className="h-full bg-cyan transition-all duration-300 shadow-[0_0_10px_#39FF14]" style={{ width: `${progress}%` }}></div>
               </div>
               <div className="flex justify-between text-[10px] text-cyan mt-2 font-mono uppercase tracking-widest">
                 <span className="animate-pulse">Processing Data Blocks</span>
                 <span>{Math.floor(progress * 1.4)} MB / 140 MB</span>
               </div>
               
               {/* Decorative floating hex codes */}
               <div className="absolute top-10 left-10 text-[10px] text-green-900 font-mono opacity-50 text-left">
                  0x4A 0xF2 0x11<br/>
                  0x00 0x8B 0xCC<br/>
                  0xFF 0x12 0xA9
               </div>
             </div>
           )}

           {result && (
             <div className="text-center animate-in fade-in zoom-in duration-500 z-20 p-8 border border-white/10 bg-black/80 backdrop-blur-sm rounded-sm">
               {result === 'DETECTED' ? (
                 <>
                   <div className="mb-4 relative inline-block">
                     <AlertTriangle size={64} className="text-danger mx-auto relative z-10" />
                     <div className="absolute inset-0 bg-danger blur-[30px] opacity-40"></div>
                   </div>
                   <h2 className="text-3xl font-bold text-danger mb-2 font-mono tracking-tighter text-glow">MANIPULATION DETECTED</h2>
                   <div className="text-gray-400 font-mono text-sm border-t border-danger/30 pt-4 mt-4">
                     <div>Deepfake Probability: <span className="text-danger">99.8%</span></div>
                     <div>Artifacts: <span className="text-danger">Temporal, GAN-Residue</span></div>
                   </div>
                 </>
               ) : (
                 <>
                   <div className="mb-4 relative inline-block">
                     <FileVideo size={64} className="text-safe mx-auto relative z-10" />
                     <div className="absolute inset-0 bg-safe blur-[30px] opacity-40"></div>
                   </div>
                   <h2 className="text-3xl font-bold text-safe mb-2 font-mono tracking-tighter text-glow">MEDIA VERIFIED</h2>
                   <p className="text-gray-400 font-mono text-sm border-t border-safe/30 pt-4 mt-4">No anomalies found in stream signature.</p>
                 </>
               )}
             </div>
           )}
        </Card>
      </div>
    </div>
  );
};
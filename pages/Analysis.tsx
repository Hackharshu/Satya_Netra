import React from 'react';
import { Card, Badge, Button } from '../components/Widgets';
import { Download, Share2, AlertTriangle, FileText, Check, ShieldCheck, ChevronRight } from 'lucide-react';

export const Analysis: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-6 font-mono">
      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <h1 className="text-2xl font-bold text-white uppercase tracking-wider mb-1 flex items-center gap-3">
             <span className="w-3 h-3 bg-cyan shadow-[0_0_10px_#39FF14]"></span>
             Analysis Report: #REC-001
          </h1>
          <p className="text-sm text-gray-400">Generated on Oct 27, 2023 at 14:32:11 UTC</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Share2 size={16} className="mr-2" /> Share
          </Button>
          <Button>
            <Download size={16} className="mr-2" /> Export PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Content Column */}
        <div className="md:col-span-2 space-y-6">
            {/* Verdict Card */}
            <Card className="border-t-4 border-t-safe">
               <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-1/3 aspect-square bg-black rounded-sm border border-white/10 overflow-hidden relative group">
                     <img src="https://picsum.photos/400/400?grayscale" alt="Subject" className="w-full h-full object-cover opacity-80" />
                     {/* Heatmap Overlay Simulation */}
                     <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-safe/20 mix-blend-overlay"></div>
                     
                     {/* Bounding Box Info */}
                     <div className="absolute top-2 left-2 border border-safe/50 px-1 text-[8px] text-safe bg-black/50 backdrop-blur">
                        CONF: 0.99
                     </div>
                     <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 text-[10px] text-white font-mono rounded-sm border border-white/10">
                       FRAME: 1402
                     </div>
                  </div>
                  
                  <div className="flex-1 space-y-5">
                     <div className="flex justify-between items-start">
                         <div>
                           <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Final Verdict</h3>
                           <div className="text-4xl font-bold text-safe flex items-center gap-3 text-glow tracking-tight">
                             <Check size={36} />
                             VERIFIED REAL
                           </div>
                         </div>
                         <Badge status="VERIFIED" />
                     </div>

                     <div>
                       <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Confidence Score</h3>
                       <div className="flex items-end gap-2">
                         <span className="text-4xl font-mono text-white font-bold">98.4%</span>
                         <span className="text-xs text-gray-400 mb-2 uppercase tracking-wide">Authenticity Probability</span>
                       </div>
                       <div className="w-full bg-navyval border border-white/10 h-2 mt-2 rounded-full overflow-hidden">
                         <div className="h-full bg-safe w-[98.4%] shadow-[0_0_10px_#00FF41]"></div>
                       </div>
                     </div>

                     <div className="p-4 bg-white/5 rounded-sm border border-white/5">
                       <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-2 uppercase tracking-wider">
                         <FileText size={14} className="text-cyan"/> Analysis Summary
                       </h4>
                       <ul className="text-xs text-gray-300 space-y-2 list-disc list-inside">
                         <li>No temporal inconsistencies detected in facial landmarks.</li>
                         <li>Skin texture analysis consistent with biological patterns.</li>
                         <li>Lighting reflection on cornea matches environmental light source.</li>
                         <li>Audio waveform frequency matches visual lip movement.</li>
                       </ul>
                     </div>
                  </div>
               </div>
            </Card>
            
            {/* FIELD ADVISOR MODE - PRO FEATURE */}
            <Card className="border border-amber/30 bg-amber/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                    <ShieldCheck size={120} className="text-amber" />
                </div>
                
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4 border-b border-amber/20 pb-3">
                        <div className="p-2 bg-amber/10 rounded-sm border border-amber/30">
                            <ShieldCheck size={20} className="text-amber" />
                        </div>
                        <h3 className="text-lg font-bold text-amber uppercase tracking-widest">
                            Field Advisor Recommendation
                        </h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-4">
                            <div>
                                <div className="text-[10px] text-amber/60 uppercase tracking-wider mb-1">Model Confidence Band</div>
                                <div className="text-xl font-bold text-white flex items-center gap-2">
                                    0.98 <span className="text-sm font-normal text-safe">(High Reliability Zone)</span>
                                </div>
                            </div>
                            <div>
                                <div className="text-[10px] text-amber/60 uppercase tracking-wider mb-1">Risk Context</div>
                                <div className="text-sm text-white font-bold bg-black/20 p-2 rounded-sm border border-amber/10 inline-block">
                                    General Content Category Detected
                                </div>
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-[10px] text-amber/60 uppercase tracking-wider mb-2">Operational Guidance</div>
                            <ul className="space-y-2">
                                <li className="flex items-start gap-2 text-xs text-gray-300">
                                    <ChevronRight size={14} className="text-amber shrink-0 mt-0.5" />
                                    <span>Preserve media original hash as forensic evidence.</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-300">
                                    <ChevronRight size={14} className="text-amber shrink-0 mt-0.5" />
                                    <span>Initiate standard verification logging protocol.</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-300">
                                    <ChevronRight size={14} className="text-amber shrink-0 mt-0.5" />
                                    <span>Content cleared for internal dissemination pending supervisor review.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    
                    <div className="text-[10px] text-amber/40 border-t border-amber/10 pt-3 flex items-center gap-2">
                        <AlertTriangle size={12} />
                        <span>Guidance is protocol-driven and independent of model accuracy. Final operational decision remains with the authorized human operator.</span>
                    </div>
                </div>
            </Card>
        </div>

        {/* Metadata Sidebar */}
        <div className="space-y-6">
          <Card title="Source Metadata">
             <div className="space-y-3 text-xs font-mono">
               <div className="flex justify-between border-b border-white/5 pb-2">
                 <span className="text-gray-500">Format</span>
                 <span className="text-cyan">MP4 (H.264)</span>
               </div>
               <div className="flex justify-between border-b border-white/5 pb-2">
                 <span className="text-gray-500">Resolution</span>
                 <span className="text-cyan">1920x1080</span>
               </div>
               <div className="flex justify-between border-b border-white/5 pb-2">
                 <span className="text-gray-500">Duration</span>
                 <span className="text-cyan">00:02:14</span>
               </div>
               <div className="flex justify-between border-b border-white/5 pb-2">
                 <span className="text-gray-500">Size</span>
                 <span className="text-cyan">45.2 MB</span>
               </div>
               <div className="flex justify-between">
                 <span className="text-gray-500">Source IP</span>
                 <span className="text-cyan">192.168.1.42</span>
               </div>
               <div className="flex justify-between pt-2">
                 <span className="text-gray-500">Hash (SHA-256)</span>
                 <span className="text-gray-400 text-[10px]">a1b2...9f8e</span>
               </div>
             </div>
          </Card>

          <Card title="Model Telemetry">
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Inference Time</span>
                <span className="text-white">124ms</span>
              </div>
              <div className="flex items-center justify-between">
                 <span className="text-gray-400">GPU Usage</span>
                 <span className="text-white">34%</span>
              </div>
              <div className="flex items-center justify-between">
                 <span className="text-gray-400">VRAM Allocation</span>
                 <span className="text-white">4.2 GB</span>
              </div>
            </div>
          </Card>
          
          <div className="p-4 rounded-sm border border-cyan/20 bg-cyan/5">
             <div className="text-xs text-cyan uppercase tracking-wider mb-2 font-bold">Chain of Custody</div>
             <div className="relative pl-4 border-l border-cyan/30 space-y-4">
                <div className="relative">
                   <div className="absolute -left-[21px] top-1 w-2 h-2 rounded-full bg-cyan"></div>
                   <div className="text-[10px] text-gray-300">Ingested by COMMANDER_01</div>
                   <div className="text-[9px] text-gray-500">14:30:05 UTC</div>
                </div>
                <div className="relative">
                   <div className="absolute -left-[21px] top-1 w-2 h-2 rounded-full bg-cyan"></div>
                   <div className="text-[10px] text-gray-300">Analysis Complete</div>
                   <div className="text-[9px] text-gray-500">14:32:11 UTC</div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
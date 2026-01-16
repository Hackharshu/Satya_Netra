import React from 'react';
import { Card, Button } from '../components/Widgets';
import { HardDrive, Shield, User, Info } from 'lucide-react';

export const Settings: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold text-white uppercase tracking-wider">System Configuration</h1>

      <Card title="Device Information">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="space-y-4">
               <div className="flex justify-between border-b border-white/5 pb-2">
                 <span className="text-gray-400">Device ID</span>
                 <span className="font-mono text-white">TG-UNIT-442</span>
               </div>
               <div className="flex justify-between border-b border-white/5 pb-2">
                 <span className="text-gray-400">Operating System</span>
                 <span className="font-mono text-white">SatyaOS v2.4 (Linux Kernel)</span>
               </div>
               <div className="flex justify-between border-b border-white/5 pb-2">
                 <span className="text-gray-400">GPU Driver</span>
                 <span className="font-mono text-white">NVIDIA CUDA 12.1</span>
               </div>
            </div>
            <div className="flex items-center justify-center p-4 bg-white/5 rounded border border-white/10">
               <div className="text-center">
                  <HardDrive size={32} className="mx-auto mb-2 text-cyan" />
                  <div className="text-lg font-bold text-white">1.2 TB</div>
                  <div className="text-xs text-gray-500">Local Storage Available</div>
               </div>
            </div>
         </div>
      </Card>

      <Card title="Model Parameters">
        <div className="space-y-4">
           <div className="flex items-center justify-between p-4 bg-white/5 rounded">
              <div>
                <div className="font-bold text-white">Offline Mode</div>
                <div className="text-xs text-gray-400">Disable all external network calls for security.</div>
              </div>
              <div className="w-12 h-6 bg-cyan rounded-full relative cursor-not-allowed opacity-80">
                 <div className="absolute right-1 top-1 w-4 h-4 bg-navy rounded-full"></div>
              </div>
           </div>
           
           <div className="flex items-center justify-between p-4 bg-white/5 rounded">
              <div>
                <div className="font-bold text-white">Auto-Archive Evidence</div>
                <div className="text-xs text-gray-400">Automatically save analyzed frames with detection > 80%.</div>
              </div>
              <div className="w-12 h-6 bg-gray-600 rounded-full relative cursor-not-allowed">
                 <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
           </div>
        </div>
      </Card>

      <div className="bg-amber/10 border border-amber/20 p-4 rounded flex items-start gap-3">
         <Info className="text-amber mt-1 shrink-0" size={20} />
         <div>
           <h4 className="text-amber font-bold text-sm uppercase tracking-wider mb-1">Demo Environment Notice</h4>
           <p className="text-xs text-amber/80 leading-relaxed">
             This interface is running in a restricted demonstration mode. Configuration changes are disabled. 
             Backend API endpoints are mocked for presentation purposes.
           </p>
         </div>
      </div>
    </div>
  );
};

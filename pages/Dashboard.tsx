import React from 'react';
import { Card, Badge, Button } from '../components/Widgets';
import { Activity, Camera, Cpu, WifiOff, AlertTriangle, CheckCircle, Search, Bell, ShieldAlert, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MOCK_LOGS, HISTORY_DATA } from '../constants';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      {/* Left Column: System Status */}
      <div className="space-y-6">
        <Card title="System Diagnostics" className="h-auto">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-white/5 rounded border border-white/5">
              <div className="flex items-center gap-3">
                <Camera className="text-safe" size={20} />
                <span className="text-sm font-medium">Optical Sensor</span>
              </div>
              <span className="text-xs text-safe font-mono uppercase">Connected</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-white/5 rounded border border-white/5">
              <div className="flex items-center gap-3">
                <Cpu className="text-safe" size={20} />
                <span className="text-sm font-medium">Neural Engine</span>
              </div>
              <span className="text-xs text-safe font-mono uppercase">Standby</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-white/5 rounded border border-white/5">
              <div className="flex items-center gap-3">
                <WifiOff className="text-amber" size={20} />
                <span className="text-sm font-medium">Uplink Status</span>
              </div>
              <span className="text-xs text-amber font-mono uppercase">Offline Mode</span>
            </div>
          </div>
        </Card>

        <Card title="Active Model Info">
          <div className="flex items-center justify-between mb-4">
            <div className="text-3xl font-bold text-cyan">DF-Net<span className="text-sm text-gray-400 font-normal ml-1">v1.0</span></div>
            <div className="px-2 py-1 bg-cyan/10 text-cyan text-xs rounded border border-cyan/30">LITE</div>
          </div>
          <div className="space-y-2 text-xs text-gray-400 font-mono">
            <div className="flex justify-between">
              <span>Precision:</span>
              <span className="text-white">99.2%</span>
            </div>
            <div className="flex justify-between">
              <span>Latency:</span>
              <span className="text-white">45ms</span>
            </div>
            <div className="flex justify-between">
              <span>Architecture:</span>
              <span className="text-white">CNN-LSTM Hybrid</span>
            </div>
          </div>
        </Card>

        <Card title="System Logs" className="flex-1 min-h-[200px]">
          <div className="font-mono text-[10px] space-y-2 text-gray-400">
            {MOCK_LOGS.map((log, i) => (
              <div key={i} className="border-l-2 border-white/10 pl-2">
                <span className="text-cyan opacity-50">{new Date().toLocaleTimeString()}</span> {log}
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Middle/Right Column: Alert Monitor & Actions */}
      <div className="lg:col-span-2 space-y-6 flex flex-col">
        
        {/* Operator Alert Panel - PRO FEATURE */}
        <Card className="border-danger/30 bg-gradient-to-r from-navyval to-danger/5 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
                <h3 className="text-sm font-bold text-danger uppercase tracking-wider flex items-center gap-2">
                    <ShieldAlert size={16} /> Operator Alert Panel
                </h3>
                <span className="text-[10px] bg-danger/20 text-danger px-2 py-1 rounded border border-danger/20 animate-pulse">
                    LIVE MONITORING ACTIVE
                </span>
            </div>

            <div className="space-y-3">
                 {/* Latest Alert Item */}
                 <div className="flex items-start gap-4 p-4 bg-black/40 border border-danger/20 rounded-sm relative group hover:border-danger/50 transition-colors">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-danger"></div>
                    
                    <div className="p-2 bg-danger/10 rounded-full text-danger mt-1">
                       <AlertTriangle size={20} />
                    </div>
                    
                    <div className="flex-1">
                       <div className="flex justify-between items-start mb-1">
                          <div>
                              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                                  INCIDENT #992-A 
                                  <span className="text-[9px] text-gray-500 font-normal border border-gray-700 px-1 rounded">JUST NOW</span>
                              </h4>
                              <div className="text-xs text-danger font-bold uppercase tracking-wider mt-0.5">Deepfake Pattern Detected</div>
                          </div>
                          <Badge status="REVIEW" />
                       </div>
                       
                       <div className="grid grid-cols-2 gap-4 my-3 text-xs text-gray-400 font-mono bg-navyval p-2 rounded border border-white/5">
                          <div>SOURCE: <span className="text-white">Live Stream CAM_01</span></div>
                          <div>SEVERITY: <span className="text-danger font-bold">HIGH (Class A)</span></div>
                          <div>CONFIDENCE: <span className="text-cyan">98.4%</span></div>
                          <div>ESCALATION: <span className="text-white">Automated (SMS/Email)</span></div>
                       </div>
                       
                       <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2 text-[10px] text-amber">
                              <AlertTriangle size={10} />
                              <span>Human Review Required</span>
                          </div>
                          <button onClick={() => navigate('/analysis')} className="text-xs text-cyan flex items-center gap-1 hover:underline">
                             Investigate <ArrowRight size={12} />
                          </button>
                       </div>
                    </div>
                 </div>
            </div>
            
            <div className="text-[9px] text-gray-600 mt-2 text-right">
                * Alert panel simulates backend escalation logic.
            </div>
        </Card>

        {/* Hero Section / Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-br from-navyval to-navy border-cyan/20 flex flex-col justify-center text-center p-6">
                <div className="w-16 h-16 rounded-full bg-cyan/5 border-2 border-cyan/30 flex items-center justify-center mb-4 mx-auto">
                    <Search className="w-8 h-8 text-cyan" />
                </div>
                <h2 className="text-xl font-bold text-white mb-2 uppercase tracking-widest">Verification</h2>
                <div className="flex flex-col gap-3 mt-4">
                  <Button onClick={() => navigate('/live')} className="w-full">
                    <Camera className="mr-2" size={16} /> Live Scan
                  </Button>
                  <Button variant="outline" onClick={() => navigate('/simulation')} className="w-full">
                    <Activity className="mr-2" size={16} /> Simulation
                  </Button>
                </div>
            </Card>

            {/* Recent Activity Mini Table */}
            <Card title="Recent Verifications">
               <div className="overflow-x-auto">
                 <table className="w-full text-left text-sm text-gray-400">
                   <thead className="bg-white/5 text-xs uppercase font-medium text-gray-300">
                     <tr>
                       <th className="px-3 py-2">ID</th>
                       <th className="px-3 py-2">Result</th>
                       <th className="px-3 py-2 text-right">Conf.</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-white/5">
                     {HISTORY_DATA.slice(0, 3).map((item) => (
                       <tr key={item.id} className="hover:bg-white/5 transition-colors">
                         <td className="px-3 py-2 font-mono text-cyan text-xs">{item.id}</td>
                         <td className="px-3 py-2 scale-90 origin-left">
                           <Badge status={item.verdict as any} />
                         </td>
                         <td className="px-3 py-2 text-right font-mono text-white text-xs">{item.confidence}%</td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
               <div className="p-3 border-t border-white/5 text-center">
                 <button onClick={() => navigate('/history')} className="text-xs text-cyan hover:underline uppercase tracking-wider">View History</button>
               </div>
            </Card>
        </div>
      </div>
    </div>
  );
};
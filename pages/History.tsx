import React from 'react';
import { Card, Badge } from '../components/Widgets';
import { HISTORY_DATA } from '../constants';
import { Filter, Calendar } from 'lucide-react';

export const History: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white uppercase tracking-wider">Verification Log</h1>
        <div className="flex gap-2">
           <button className="flex items-center gap-2 px-3 py-2 bg-navyval border border-white/10 rounded text-xs text-gray-400 hover:text-white">
             <Calendar size={14} /> Date Range
           </button>
           <button className="flex items-center gap-2 px-3 py-2 bg-navyval border border-white/10 rounded text-xs text-gray-400 hover:text-white">
             <Filter size={14} /> Filter
           </button>
        </div>
      </div>

      <Card className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-400">
            <thead className="bg-white/5 text-xs uppercase font-medium text-gray-300 border-b border-white/10">
              <tr>
                <th className="px-6 py-4">Record ID</th>
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">Media Type</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Confidence</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {HISTORY_DATA.map((item) => (
                <tr key={item.id} className="hover:bg-white/5 transition-colors group cursor-pointer">
                  <td className="px-6 py-4 font-mono text-cyan group-hover:underline">{item.id}</td>
                  <td className="px-6 py-4 font-mono text-xs">{item.time}</td>
                  <td className="px-6 py-4">{item.type}</td>
                  <td className="px-6 py-4">
                    <Badge status={item.verdict as any} />
                  </td>
                  <td className="px-6 py-4 font-mono text-white">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-700 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${item.confidence > 90 ? 'bg-safe' : 'bg-warning'}`} 
                          style={{ width: `${item.confidence}%` }}
                        ></div>
                      </div>
                      {item.confidence}%
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-xs text-cyan hover:text-white uppercase tracking-wider">Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-white/10 flex justify-center">
           <span className="text-xs text-gray-600">Showing 5 of 124 records</span>
        </div>
      </Card>
    </div>
  );
};

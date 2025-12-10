import React, { useEffect, useRef, useState } from 'react';
import { LogEntry, Theme } from '../types';
import { Filter, AlertOctagon, Info, AlertTriangle } from 'lucide-react';

interface LiveLogProps {
  logs: LogEntry[];
  theme: Theme;
}

type FilterType = 'ALL' | 'CRITICAL' | 'HIGH' | 'MEDIUM';

export const LiveLog: React.FC<LiveLogProps> = ({ logs, theme }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<FilterType>('ALL');
  const isDark = theme === 'dark';

  const filteredLogs = logs.filter(log => {
    if (filter === 'ALL') return true;
    if (filter === 'CRITICAL') return log.riskLevel === 'CRITICAL';
    if (filter === 'HIGH') return log.riskLevel === 'HIGH' || log.riskLevel === 'CRITICAL';
    if (filter === 'MEDIUM') return log.riskLevel !== 'LOW';
    return true;
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [filteredLogs]);

  const containerClass = isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200";
  const headerClass = isDark ? "bg-slate-800/50 border-slate-700" : "bg-slate-50 border-slate-200";
  const textClass = isDark ? "text-slate-300" : "text-slate-700";
  const mutedTextClass = isDark ? "text-slate-500" : "text-slate-400";

  return (
    <div className={`border rounded-lg h-full flex flex-col overflow-hidden shadow-sm transition-colors ${containerClass}`}>
      <div className={`px-3 py-2 border-b flex justify-between items-center ${headerClass}`}>
        <div className="flex items-center gap-2">
          <h3 className={`text-sm font-semibold ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`}>LIVE LOGS</h3>
          <span className={`text-xs font-mono ${mutedTextClass}`}>{filteredLogs.length}</span>
        </div>
        <div className="flex gap-1">
          <button onClick={() => setFilter('ALL')} className={`p-1 rounded ${filter === 'ALL' ? (isDark ? 'bg-slate-700 text-white' : 'bg-slate-200 text-black') : mutedTextClass}`}>
            <Filter className="w-3 h-3" />
          </button>
          <button onClick={() => setFilter('CRITICAL')} className={`p-1 rounded ${filter === 'CRITICAL' ? 'bg-red-500/20 text-red-500' : mutedTextClass}`}>
            <AlertOctagon className="w-3 h-3" />
          </button>
          <button onClick={() => setFilter('HIGH')} className={`p-1 rounded ${filter === 'HIGH' ? 'bg-orange-500/20 text-orange-500' : mutedTextClass}`}>
            <AlertTriangle className="w-3 h-3" />
          </button>
        </div>
      </div>
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-2 font-mono text-xs space-y-0.5"
      >
        {filteredLogs.length === 0 && <p className={`italic text-center mt-10 ${mutedTextClass}`}>Waiting for data...</p>}
        {filteredLogs.map((log) => (
          <div key={log.id} className={`flex space-x-2 p-1 rounded transition-colors ${isDark ? 'hover:bg-slate-800/50' : 'hover:bg-slate-50'}`}>
            <span className={`${mutedTextClass} shrink-0 w-16`}>{log.timestamp.split(' ')[0]}</span>
            <span className={`shrink-0 w-16 font-bold text-center rounded px-1 ${
              log.riskLevel === 'CRITICAL' ? 'bg-red-900/30 text-red-500' :
              log.riskLevel === 'HIGH' ? 'bg-orange-900/30 text-orange-500' :
              log.riskLevel === 'MEDIUM' ? 'bg-yellow-900/30 text-yellow-500' : 
              isDark ? 'bg-green-900/30 text-green-500' : 'bg-green-100 text-green-600'
            }`}>
              {log.riskLevel}
            </span>
            <span className={`truncate flex-1 ${textClass}`}>{log.message.split('>>')[0]}</span>
            <span className={`shrink-0 ${mutedTextClass}`}>{log.category}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
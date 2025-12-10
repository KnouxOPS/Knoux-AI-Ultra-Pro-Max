import React from 'react';
import { Cpu, Zap, HardDrive, Thermometer } from 'lucide-react';
import { SystemMetrics, Theme } from '../types';

interface SystemMonitorProps {
  metrics: SystemMetrics;
  theme: Theme;
}

export const SystemMonitor: React.FC<SystemMonitorProps> = ({ metrics, theme }) => {
  const isDark = theme === 'dark';
  const cardClass = isDark ? "bg-slate-900 border-slate-800 text-slate-300" : "bg-white border-slate-200 text-slate-700";
  const labelClass = isDark ? "text-slate-500" : "text-slate-400";

  const renderBar = (value: number, color: string) => (
    <div className={`w-full h-1.5 rounded-full mt-2 ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
      <div 
        className={`h-full rounded-full transition-all duration-300 ${color}`} 
        style={{ width: `${value}%` }}
      />
    </div>
  );

  return (
    <div className={`border rounded-lg p-4 shadow-sm ${cardClass}`}>
      <h3 className={`text-xs font-bold uppercase mb-4 flex items-center gap-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
        <Zap className="w-3 h-3" /> Hardware Acceleration
      </h3>
      
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-xs">
            <span className={`flex items-center gap-1 ${labelClass}`}><Cpu className="w-3 h-3" /> CPU (ResNet-50)</span>
            <span className="font-mono font-bold">{metrics.cpuUsage}%</span>
          </div>
          {renderBar(metrics.cpuUsage, 'bg-blue-500')}
        </div>

        <div>
          <div className="flex justify-between text-xs">
            <span className={`flex items-center gap-1 ${labelClass}`}><Zap className="w-3 h-3" /> GPU (CUDA Core)</span>
            <span className="font-mono font-bold text-yellow-500">{metrics.gpuUsage}%</span>
          </div>
          {renderBar(metrics.gpuUsage, 'bg-yellow-500')}
        </div>

        <div>
          <div className="flex justify-between text-xs">
            <span className={`flex items-center gap-1 ${labelClass}`}><HardDrive className="w-3 h-3" /> VRAM Usage</span>
            <span className="font-mono font-bold">{metrics.ramUsage}%</span>
          </div>
          {renderBar(metrics.ramUsage, 'bg-purple-500')}
        </div>

        <div>
          <div className="flex justify-between text-xs">
            <span className={`flex items-center gap-1 ${labelClass}`}><Thermometer className="w-3 h-3" /> Temp</span>
            <span className={`font-mono font-bold ${metrics.temperature > 80 ? 'text-red-500' : 'text-green-500'}`}>
              {metrics.temperature}°C
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
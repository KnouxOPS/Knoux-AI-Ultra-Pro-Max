import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Theme } from '../types';

interface StatsCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
  subtext?: string;
  theme: Theme;
}

export const StatsCard: React.FC<StatsCardProps> = ({ label, value, icon: Icon, color, subtext, theme }) => {
  const isDark = theme === 'dark';
  const cardClass = isDark ? "bg-slate-900/50 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-800";
  const subtextClass = isDark ? "text-slate-500" : "text-slate-400";
  const labelClass = isDark ? "text-slate-400" : "text-slate-500";

  return (
    <div className={`border rounded-lg p-4 flex items-center space-x-4 shadow-sm backdrop-blur-sm transition-colors ${cardClass}`}>
      <div className={`p-3 rounded-full bg-opacity-20 ${color.replace('text-', 'bg-')}`}>
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
      <div>
        <p className={`text-xs uppercase tracking-wider font-semibold ${labelClass}`}>{label}</p>
        <h3 className="text-2xl font-bold">{value}</h3>
        {subtext && <p className={`text-xs ${subtextClass}`}>{subtext}</p>}
      </div>
    </div>
  );
};
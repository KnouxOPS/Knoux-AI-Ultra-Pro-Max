import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart, Pie, Legend
} from 'recharts';
import { ScanStats, TimePoint, Theme } from '../types';

interface ChartWrapperProps {
  theme: Theme;
  title: string;
  children: React.ReactNode;
}

const ChartWrapper: React.FC<ChartWrapperProps> = ({ theme, title, children }) => {
  const isDark = theme === 'dark';
  return (
    <div className="w-full h-full">
      <h4 className={`text-xs font-semibold mb-2 uppercase text-center ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{title}</h4>
      {children}
    </div>
  );
}

export const SpeedChart: React.FC<{ data: TimePoint[], theme: Theme }> = ({ data, theme }) => {
  const isDark = theme === 'dark';
  return (
    <ChartWrapper theme={theme} title="Processing Speed (Files/Sec)">
      <ResponsiveContainer width="100%" height="90%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorSpeed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#1e293b" : "#e2e8f0"} />
          <XAxis dataKey="time" hide />
          <YAxis stroke={isDark ? "#475569" : "#94a3b8"} fontSize={10} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: isDark ? '#0f172a' : '#ffffff', 
              borderColor: isDark ? '#334155' : '#e2e8f0', 
              color: isDark ? '#fff' : '#000' 
            }}
            itemStyle={{ color: '#06b6d4' }}
          />
          <Area type="monotone" dataKey="speed" stroke="#06b6d4" fillOpacity={1} fill="url(#colorSpeed)" isAnimationActive={false} />
        </AreaChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
};

export const CategoryPie: React.FC<{ stats: ScanStats, theme: Theme }> = ({ stats, theme }) => {
  const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6'];
  const isDark = theme === 'dark';

  const data = [
    { name: 'Full Nude', value: stats.fullNude },
    { name: 'Partial', value: stats.partialNude },
    { name: 'Violence', value: stats.violence },
    { name: 'Safe/Faces', value: stats.safe },
    { name: 'Docs', value: stats.docs },
    { name: 'Duplicates', value: stats.duplicates },
  ].filter(d => d.value > 0);

  if (data.length === 0) return <div className={`flex items-center justify-center h-full ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>No Data</div>;

  return (
    <ChartWrapper theme={theme} title="Content Distribution">
      <ResponsiveContainer width="100%" height="90%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={40}
            outerRadius={70}
            fill="#8884d8"
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ 
              backgroundColor: isDark ? '#0f172a' : '#ffffff', 
              borderColor: isDark ? '#334155' : '#e2e8f0', 
              borderRadius: '8px',
              color: isDark ? '#fff' : '#000'
            }} />
          <Legend verticalAlign="bottom" height={36} iconSize={8} wrapperStyle={{ fontSize: '10px', color: isDark ? '#94a3b8' : '#64748b' }}/>
        </PieChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
};

export const RiskHistogram: React.FC<{ stats: ScanStats, theme: Theme }> = ({ stats, theme }) => {
  const isDark = theme === 'dark';
  const data = [
    { name: 'High Risk', count: stats.fullNude + stats.violence },
    { name: 'Med Risk', count: stats.partialNude },
    { name: 'Sensitive', count: stats.docs },
    { name: 'Safe', count: stats.safe },
    { name: 'Dupes', count: stats.duplicates }
  ];

  return (
    <ChartWrapper theme={theme} title="Risk Histogram">
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#1e293b" : "#e2e8f0"} vertical={false} />
          <XAxis dataKey="name" stroke={isDark ? "#64748b" : "#94a3b8"} fontSize={10} tickLine={false} />
          <YAxis stroke={isDark ? "#64748b" : "#94a3b8"} fontSize={10} tickLine={false} />
          <Tooltip cursor={{fill: isDark ? '#1e293b' : '#f1f5f9'}} contentStyle={{ 
            backgroundColor: isDark ? '#0f172a' : '#ffffff', 
            borderColor: isDark ? '#334155' : '#e2e8f0',
            color: isDark ? '#fff' : '#000'
          }} />
          <Bar dataKey="count" fill="#8884d8" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={index === 0 ? '#ef4444' : index === 1 ? '#f97316' : index === 2 ? '#eab308' : index === 4 ? '#8b5cf6' : '#22c55e'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
};
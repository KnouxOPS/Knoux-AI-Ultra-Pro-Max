import React from 'react';
import { FilePreviewData, Theme } from '../types';
import { Eye, ShieldCheck, AlertTriangle } from 'lucide-react';

interface FilePreviewProps {
  data: FilePreviewData | null;
  theme: Theme;
}

export const FilePreview: React.FC<FilePreviewProps> = ({ data, theme }) => {
  const isDark = theme === 'dark';
  
  if (!data) {
    return (
      <div className={`h-full w-full flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-6 ${
        isDark ? 'border-slate-800 bg-slate-900/50 text-slate-600' : 'border-slate-300 bg-slate-50 text-slate-400'
      }`}>
        <Eye className="w-8 h-8 mb-2 opacity-50" />
        <p className="text-xs uppercase tracking-widest">Waiting for stream...</p>
      </div>
    );
  }

  // Generate a deterministic abstract pattern based on filename to simulate an "image"
  const hue = data.filename.length * 20 % 360;
  
  return (
    <div className={`h-full w-full border rounded-lg overflow-hidden relative flex flex-col shadow-lg ${
      isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'
    }`}>
      {/* Header */}
      <div className={`px-3 py-2 border-b flex justify-between items-center ${
        isDark ? 'border-slate-800 bg-slate-800/50' : 'border-slate-100 bg-slate-50'
      }`}>
        <div className="flex items-center gap-2 overflow-hidden">
          <div className={`w-2 h-2 rounded-full ${data.confidence > 0.8 ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
          <span className={`text-xs font-mono truncate ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {data.filename}
          </span>
        </div>
        <span className={`text-[10px] px-1.5 py-0.5 rounded ${
          isDark ? 'bg-slate-950 text-slate-400' : 'bg-slate-200 text-slate-600'
        }`}>
          {(data.confidence * 100).toFixed(1)}% CONF
        </span>
      </div>

      {/* Image Area (Simulated) */}
      <div className="flex-1 relative bg-slate-950 overflow-hidden group">
        {/* Fake Image Background */}
        <div 
          className="absolute inset-0 opacity-30" 
          style={{ 
            backgroundImage: `linear-gradient(${hue}deg, #1e293b 0%, ${isDark ? '#0f172a' : '#475569'} 100%)`,
            backgroundSize: 'cover'
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center text-slate-700 font-black text-6xl opacity-10 select-none">
            {data.type}
          </div>
        </div>

        {/* Bounding Boxes */}
        {data.boxes.map((box, idx) => (
          <div
            key={idx}
            className="absolute border-2 transition-all duration-300"
            style={{
              left: `${box.x}%`,
              top: `${box.y}%`,
              width: `${box.w}%`,
              height: `${box.h}%`,
              borderColor: box.color,
              boxShadow: `0 0 10px ${box.color}40`
            }}
          >
            <span 
              className="absolute -top-5 left-0 text-[9px] font-bold px-1 py-0.5 text-white whitespace-nowrap"
              style={{ backgroundColor: box.color }}
            >
              {box.label}
            </span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className={`px-3 py-2 border-t text-[10px] flex justify-between ${
        isDark ? 'border-slate-800 text-slate-500' : 'border-slate-100 text-slate-500'
      }`}>
        <span>Model: ResNet-50</span>
        <span className="font-mono">Processing: 12ms</span>
      </div>
    </div>
  );
};
import React, { useState } from 'react';
import { Theme } from '../types';
import { RefreshCw, Download, Check, Server, HardDrive, Cpu, Shield } from 'lucide-react';

interface SettingsViewProps {
  theme: Theme;
}

interface Model {
  id: string;
  name: string;
  version: string;
  status: 'up_to_date' | 'update_available';
  newVersion?: string;
  size: string;
  description: string;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ theme }) => {
  const isDark = theme === 'dark';
  const [checking, setChecking] = useState(false);
  const [updating, setUpdating] = useState<string | null>(null);
  const [lastCheck, setLastCheck] = useState<string>('Just now');
  
  const [models, setModels] = useState<Model[]>([
    { 
      id: 'nudenet', 
      name: 'NudeNet Classifier', 
      version: '2.0.1', 
      status: 'up_to_date', 
      size: '150MB',
      description: 'Primary detection engine for nudity content.'
    },
    { 
      id: 'resnet', 
      name: 'ResNet-50 (NSFW)', 
      version: '1.4.0', 
      status: 'update_available', 
      newVersion: '1.5.0', 
      size: '98MB',
      description: 'Deep convolutional neural network for general NSFW classification.'
    },
    { 
      id: 'face', 
      name: 'Dlib Face Recognition', 
      version: '19.24', 
      status: 'up_to_date', 
      size: '200MB',
      description: 'Face detection and clustering model.'
    },
    { 
      id: 'ocr', 
      name: 'Tesseract OCR Engine', 
      version: '5.3.0', 
      status: 'up_to_date', 
      size: '45MB',
      description: 'Optical Character Recognition for sensitive document text extraction.'
    },
    { 
      id: 'nlp', 
      name: 'BERT-Large (Sensitive)', 
      version: '2.1.0', 
      status: 'update_available', 
      newVersion: '2.2.0', 
      size: '1.2GB',
      description: 'Natural Language Processing model for context analysis.'
    },
  ]);

  const handleCheckUpdates = () => {
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
      setLastCheck(new Date().toLocaleTimeString());
    }, 2000);
  };

  const handleUpdate = (id: string) => {
    setUpdating(id);
    setTimeout(() => {
      setModels(prev => prev.map(m => m.id === id ? { ...m, status: 'up_to_date', version: m.newVersion || m.version, newVersion: undefined } : m));
      setUpdating(null);
    }, 3000);
  };

  return (
    <div className={`w-full h-full p-8 overflow-y-auto ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
      {/* Header */}
      <div className="mb-8 pb-6 border-b border-opacity-20 border-gray-500 flex justify-between items-end">
        <div>
           <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
             <Shield className="w-8 h-8 text-cyan-500" />
             AI Model Management
           </h2>
           <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
             Manage the neural networks and weights powering Knoux Shield. Keep models updated for highest accuracy.
           </p>
        </div>
        <div className="text-right">
           <p className="text-xs text-slate-500 mb-2">Last check: {lastCheck}</p>
           <button 
              onClick={handleCheckUpdates}
              disabled={checking}
              className={`px-4 py-2 rounded flex items-center gap-2 text-sm font-bold transition-all shadow-lg ${
                isDark 
                ? 'bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-slate-700' 
                : 'bg-white hover:bg-slate-50 text-cyan-600 border border-slate-200'
              }`}
           >
              <RefreshCw className={`w-4 h-4 ${checking ? 'animate-spin' : ''}`} />
              {checking ? 'Connecting to Registry...' : 'Check for Updates'}
           </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className={`p-4 rounded-lg border flex items-center gap-4 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="p-3 bg-blue-500/10 rounded-full text-blue-500"><Server className="w-6 h-6" /></div>
          <div>
            <div className="text-2xl font-bold">{models.length}</div>
            <div className="text-xs text-slate-500 uppercase font-bold">Active Models</div>
          </div>
        </div>
        <div className={`p-4 rounded-lg border flex items-center gap-4 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="p-3 bg-purple-500/10 rounded-full text-purple-500"><HardDrive className="w-6 h-6" /></div>
          <div>
            <div className="text-2xl font-bold">1.8 GB</div>
            <div className="text-xs text-slate-500 uppercase font-bold">Total Storage</div>
          </div>
        </div>
        <div className={`p-4 rounded-lg border flex items-center gap-4 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="p-3 bg-green-500/10 rounded-full text-green-500"><Cpu className="w-6 h-6" /></div>
          <div>
            <div className="text-2xl font-bold">CUDA 12.1</div>
            <div className="text-xs text-slate-500 uppercase font-bold">Acceleration</div>
          </div>
        </div>
      </div>

      {/* Models List */}
      <div className="grid gap-4">
        {models.map(model => (
           <div key={model.id} className={`p-5 border rounded-lg flex items-center justify-between transition-all hover:shadow-md ${isDark ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 hover:border-slate-300'}`}>
              <div className="flex items-start gap-4">
                 <div className={`mt-1 p-3 rounded-lg ${isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>
                    <Server className="w-6 h-6" />
                 </div>
                 <div>
                    <h3 className="font-bold text-lg">{model.name}</h3>
                    <p className={`text-sm mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{model.description}</p>
                    <div className="flex items-center gap-4 text-xs">
                       <span className={`px-2 py-1 rounded font-mono ${isDark ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>v{model.version}</span>
                       <span className={`flex items-center gap-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                          <HardDrive className="w-3 h-3" /> {model.size}
                       </span>
                    </div>
                 </div>
              </div>

              <div className="flex items-center gap-4">
                 {model.status === 'up_to_date' ? (
                    <div className={`flex items-center gap-2 text-sm font-bold px-4 py-2 rounded border ${isDark ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-green-50 text-green-600 border-green-100'}`}>
                       <Check className="w-4 h-4" /> Up to Date
                    </div>
                 ) : (
                    <div className="flex flex-col items-end gap-2">
                       <span className="text-xs text-yellow-500 font-bold bg-yellow-500/10 px-2 py-0.5 rounded">New Version v{model.newVersion} Available</span>
                       <button 
                         onClick={() => handleUpdate(model.id)}
                         disabled={updating !== null}
                         className={`px-5 py-2 rounded bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-bold flex items-center gap-2 disabled:opacity-50 transition-all shadow-lg shadow-cyan-500/20`}
                       >
                          {updating === model.id ? (
                             <RefreshCw className="w-4 h-4 animate-spin" />
                          ) : (
                             <Download className="w-4 h-4" />
                          )}
                          {updating === model.id ? 'Downloading...' : 'Update Now'}
                       </button>
                    </div>
                 )}
              </div>
           </div>
        ))}
      </div>
    </div>
  );
};
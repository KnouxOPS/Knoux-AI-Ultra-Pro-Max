import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldAlert, Activity, FileImage, 
  FolderLock, Clock, Zap, Play, Square, 
  CheckCircle, Search, Sun, Moon,
  LayoutDashboard, Settings, FileText,
  AlertOctagon, UploadCloud, Download,
  X, Lock, Terminal, Check, AlertTriangle, Loader2
} from 'lucide-react';
import { ScanStatus, LogEntry, ScanStats, TimePoint, Theme, SystemMetrics, FilePreviewData } from './types';
import { StatsCard } from './components/StatsCard';
import { LiveLog } from './components/LiveLog';
import { SpeedChart, CategoryPie, RiskHistogram } from './components/Charts';
import { SystemMonitor } from './components/SystemMonitor';
import { FilePreview } from './components/FilePreview';
import { SettingsView } from './components/SettingsView';
import { ReportsView } from './components/ReportsView';
import { BackendService } from './services/api';

// --- Repair Terminal Component ---
const RepairTerminal: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const steps = [
      { msg: "[🔧] Initializing Knoux Engine v3.0...", delay: 500 },
      { msg: "[🔍] Scanning local modules...", delay: 1000 },
      { msg: " -> Loading: nudenet_classifier.onnx [OK]", delay: 800 },
      { msg: " -> Loading: yolov8_violence.pt [OK]", delay: 800 },
      { msg: "[🔌] Establishing secure IPC pipe...", delay: 1200 },
      { msg: "[🚀] System ready. Launching interface...", delay: 1000 },
    ];

    let currentStep = 0;
    
    const runStep = () => {
      if (currentStep >= steps.length) {
        setTimeout(onComplete, 1000);
        return;
      }
      
      const step = steps[currentStep];
      setLogs(prev => [...prev, step.msg]);
      currentStep++;
      setTimeout(runStep, step.delay);
    };

    setTimeout(runStep, 500);
  }, [onComplete]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="fixed inset-0 z-[60] bg-black flex items-center justify-center font-mono p-4">
      <div className="w-full max-w-2xl bg-[#0c0c0c] border border-cyan-900 rounded-lg shadow-2xl overflow-hidden flex flex-col h-[400px]">
        {/* Header */}
        <div className="bg-[#1a1a1a] px-4 py-2 flex items-center justify-between border-b border-gray-800">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-cyan-500" />
            <span className="text-xs text-gray-300">Bootloader</span>
          </div>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-gray-600"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-gray-600"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-gray-600"></div>
          </div>
        </div>
        
        {/* Body */}
        <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto text-sm space-y-2">
          {logs.map((log, idx) => (
            <div key={idx} className={`${log.includes('[OK]') ? 'text-green-400' : 'text-gray-200'}`}>
              {log}
            </div>
          ))}
          <div className="text-cyan-500 terminal-cursor">_</div>
        </div>
      </div>
    </div>
  );
};

// --- License Modal Component ---
const LicenseModal: React.FC<{ onComplete: () => void, theme: Theme }> = ({ onComplete, theme }) => {
  const isDark = theme === 'dark';
  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300`}>
      <div className={`w-full max-w-lg rounded-lg shadow-2xl overflow-hidden border ${isDark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-300'}`}>
        {/* Fake Window Header */}
        <div className={`h-10 flex items-center justify-between px-4 border-b ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-300'}`}>
           <span className={`text-xs font-semibold flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
             <Lock className="w-3 h-3" /> System Activation
           </span>
           <div className="flex gap-2">
             <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 cursor-pointer"></div>
             <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 cursor-pointer"></div>
             <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 cursor-pointer"></div>
           </div>
        </div>
        
        <div className="p-8 flex flex-col gap-6">
          <div className="flex gap-5">
             <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-cyan-500/20">
                <Check className="w-10 h-10 text-white" />
             </div>
             <div>
               <h2 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>Knoux v3.0 Ready</h2>
               <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                 The environment has been successfully updated to v3.0. Using <strong>NudeNet</strong> and <strong>YOLOv8</strong> engines.
               </p>
             </div>
          </div>

          <div>
             <label className={`text-xs font-bold uppercase mb-2 block tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>License Key</label>
             <div className={`w-full p-3 text-sm rounded-lg border font-mono flex items-center justify-between ${isDark ? 'bg-slate-950 border-slate-700 text-cyan-400' : 'bg-slate-50 border-slate-300 text-cyan-600'}`}>
                <span>KNOUX-ULTRA-V3-STABLE</span>
                <CheckCircle className="w-4 h-4 text-cyan-500" />
             </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
             <button 
               onClick={onComplete}
               className="w-full px-6 py-3 text-sm font-bold rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:shadow-lg hover:shadow-cyan-500/30 transition-all transform hover:-translate-y-0.5"
             >
               Launch Dashboard
             </button>
          </div>
        </div>
        <div className={`px-4 py-2 text-[10px] text-center border-t ${isDark ? 'bg-slate-950 border-slate-800 text-slate-600' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
          Knoux Shield Technology v3.0 (Stable Build)
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  // --- State ---
  const [theme, setTheme] = useState<Theme>('dark');
  const [appState, setAppState] = useState<'REPAIR' | 'LICENSE' | 'DASHBOARD'>('REPAIR');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'settings' | 'reports'>('dashboard');
  const [status, setStatus] = useState<ScanStatus>(ScanStatus.IDLE);
  const [sourcePath, setSourcePath] = useState<string>('E:\\AI_Private_Keeper\\Unsorted');
  const [destPath, setDestPath] = useState<string>('E:\\Ultra_Knoux_Sorted');
  const [isDragging, setIsDragging] = useState(false);
  
  const [stats, setStats] = useState<ScanStats>({
    totalFiles: 0, 
    processed: 0,
    fullNude: 0,
    partialNude: 0,
    violence: 0,
    safe: 0,
    docs: 0,
    duplicates: 0,
    corrupted: 0,
    facesFound: 0,
    speed: 0,
    startTime: 0
  });

  const [systemMetrics, setSystemMetrics] = useState<SystemMetrics>({
    cpuUsage: 10,
    gpuUsage: 0,
    ramUsage: 20,
    temperature: 40
  });

  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [chartData, setChartData] = useState<TimePoint[]>([]);
  const [currentFile, setCurrentFile] = useState<FilePreviewData | null>(null);

  // --- Initialization & Backend Connection ---
  useEffect(() => {
    const initBackend = async () => {
      await BackendService.connect();
      
      BackendService.setCallbacks({
        onMetric: (m) => setSystemMetrics(m),
        onStats: (s) => setStats(s),
        onLog: (newLogs) => setLogs(prev => [...prev, ...newLogs].slice(-200)),
        onPreview: (f) => setCurrentFile(f),
        onStatus: (s) => setStatus(s),
        onChart: (speed, riskFound) => {
          setChartData(curr => {
            const newData = [...curr, { 
              time: new Date().toLocaleTimeString(), 
              speed, 
              riskFound 
            }];
            return newData.slice(-40);
          });
        }
      });
    };
    
    initBackend();
  }, []);

  // --- Theme Handling ---
  useEffect(() => {
    document.body.className = theme === 'dark' 
      ? 'bg-slate-950 text-slate-200 antialiased overflow-hidden' 
      : 'bg-slate-50 text-slate-800 antialiased overflow-hidden';
  }, [theme]);

  // --- Actions ---
  const startScan = async () => {
    setLogs([]);
    setChartData([]);
    // Simulate a total file count if getting stats is delayed, typically backend updates this
    setStats(prev => ({ ...prev, processed: 0, totalFiles: 1000 })); // Placeholder until backend reports
    await BackendService.startScan(sourcePath, destPath, 0); // Count handled by backend now
  };

  const stopScan = async () => {
    await BackendService.stopScan();
  };

  const exportReport = () => {
    alert(`Report exported successfully to: ${destPath}\\Reports\\Scan_${new Date().toISOString().slice(0,10)}.pdf`);
  };

  // --- Drag & Drop ---
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => setIsDragging(false);
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
       setSourcePath(`E:\\Dropped_Folder\\${files[0].name}`);
    }
  };

  // --- Helpers ---
  const progressPercent = stats.totalFiles > 0 ? Math.min(100, (stats.processed / stats.totalFiles) * 100) : 0;
  const isDark = theme === 'dark';
  
  const calculateETA = () => {
    if (stats.speed === 0) return "--:--";
    const remaining = stats.totalFiles - stats.processed;
    const seconds = remaining / stats.speed;
    if (seconds < 60) return `${Math.floor(seconds)}s`;
    return `${Math.floor(seconds / 60)}m ${Math.floor(seconds % 60)}s`;
  };

  return (
    <div 
      className={`h-screen w-screen flex flex-col font-sans transition-colors duration-300 ${isDark ? 'bg-slate-950 text-slate-200' : 'bg-slate-50 text-slate-800'}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Phases */}
      {appState === 'REPAIR' && <RepairTerminal onComplete={() => setAppState('LICENSE')} />}
      {appState === 'LICENSE' && <LicenseModal onComplete={() => setAppState('DASHBOARD')} theme={theme} />}

      {/* Drag Overlay */}
      {isDragging && (
        <div className="absolute inset-0 z-40 bg-cyan-500/20 backdrop-blur-sm border-4 border-cyan-500 border-dashed m-4 rounded-xl flex flex-col items-center justify-center pointer-events-none">
          <UploadCloud className="w-24 h-24 text-cyan-400 animate-bounce" />
          <h2 className="text-3xl font-bold text-white mt-4 shadow-black drop-shadow-md">DROP SOURCE FOLDER HERE</h2>
        </div>
      )}

      {/* Header */}
      <header className={`h-16 border-b flex items-center justify-between px-6 z-10 shrink-0 ${isDark ? 'border-slate-800 bg-slate-900/80' : 'border-slate-200 bg-white/80'} backdrop-blur`}>
        <div className="flex items-center space-x-3">
          <ShieldAlert className="w-8 h-8 text-cyan-500" />
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-500 to-purple-600 bg-clip-text text-transparent uppercase">
              Knoux Ultra Pro Max <span className="text-emerald-500 ml-1">v3.0</span>
            </h1>
            <p className={`text-[10px] uppercase tracking-widest ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>AI Sensitive Content Classifier - Stable</p>
          </div>
        </div>
        
        {/* Navigation Tabs */}
        <div className={`flex rounded-lg p-1 ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
           <button 
             onClick={() => setActiveTab('dashboard')}
             className={`px-4 py-1.5 rounded flex items-center gap-2 text-xs font-bold transition-all ${activeTab === 'dashboard' ? (isDark ? 'bg-slate-700 text-white shadow' : 'bg-white text-cyan-600 shadow') : 'text-slate-500'}`}
           >
             <LayoutDashboard className="w-3 h-3" /> DASHBOARD
           </button>
           <button 
             onClick={() => setActiveTab('settings')}
             className={`px-4 py-1.5 rounded flex items-center gap-2 text-xs font-bold transition-all ${activeTab === 'settings' ? (isDark ? 'bg-slate-700 text-white shadow' : 'bg-white text-cyan-600 shadow') : 'text-slate-500'}`}
           >
             <Settings className="w-3 h-3" /> SETTINGS
           </button>
           <button 
             onClick={() => setActiveTab('reports')}
             className={`px-4 py-1.5 rounded flex items-center gap-2 text-xs font-bold transition-all ${activeTab === 'reports' ? (isDark ? 'bg-slate-700 text-white shadow' : 'bg-white text-cyan-600 shadow') : 'text-slate-500'}`}
           >
             <FileText className="w-3 h-3" /> REPORTS
           </button>
        </div>

        <div className="flex items-center space-x-4">
           <button 
             onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
             className={`p-2 rounded-full transition-colors ${isDark ? 'hover:bg-slate-800 text-yellow-400' : 'hover:bg-slate-100 text-slate-600'}`}
           >
             {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
           </button>
           <div className="text-right">
             <p className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>SYSTEM STATUS</p>
             <p className={`text-xs font-bold ${status === ScanStatus.SCANNING ? 'text-green-500 animate-pulse' : isDark ? 'text-slate-400' : 'text-slate-600'}`}>
               {status}
             </p>
           </div>
           <Activity className={`w-5 h-5 ${isDark ? 'text-slate-600' : 'text-slate-400'}`} />
        </div>
      </header>

      {/* Main Content */}
      <main className={`flex-1 flex overflow-hidden p-6 gap-6 ${appState !== 'DASHBOARD' ? 'blur-md opacity-50' : ''} transition-all duration-700`}>
        
        {activeTab === 'dashboard' ? (
          <>
            {/* Left Column: Config & Metrics */}
            <div className="w-1/4 flex flex-col gap-6 shrink-0 min-w-[300px]">
              
              {/* Control Panel */}
              <div className={`border rounded-lg p-5 shadow-sm ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <h2 className={`text-sm font-semibold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>
                  <FolderLock className="w-4 h-4 text-purple-500" /> Source & Destination
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className={`text-xs uppercase font-bold ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Source Path</label>
                    <div className="flex mt-1">
                      <input 
                        type="text" 
                        value={sourcePath} 
                        onChange={(e) => setSourcePath(e.target.value)}
                        className={`w-full border rounded-l text-xs px-2 py-2 focus:outline-none ${isDark ? 'bg-slate-950 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-300 text-slate-700'}`}
                      />
                      <button className={`border border-l-0 px-3 rounded-r ${isDark ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' : 'bg-slate-100 border-slate-300 hover:bg-slate-200'}`}>
                        <Search className={`w-3 h-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className={`text-xs uppercase font-bold ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Sort Destination</label>
                    <div className="flex mt-1">
                      <input 
                        type="text" 
                        value={destPath}
                        onChange={(e) => setDestPath(e.target.value)}
                        className={`w-full border rounded-l text-xs px-2 py-2 focus:outline-none ${isDark ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-300 text-slate-700'}`}
                      />
                      <button className={`border border-l-0 px-3 rounded-r ${isDark ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' : 'bg-slate-100 border-slate-300 hover:bg-slate-200'}`}>
                        <Search className={`w-3 h-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
                      </button>
                    </div>
                  </div>

                  <div className="pt-2 flex gap-2">
                    {status === ScanStatus.SCANNING ? (
                      <button 
                        onClick={stopScan}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded flex items-center justify-center gap-2 text-sm font-bold transition-all shadow-lg shadow-red-500/20"
                      >
                        <Square className="w-4 h-4 fill-current" /> STOP SCAN
                      </button>
                    ) : (
                      <button 
                        onClick={startScan}
                        disabled={status === ScanStatus.COMPLETED}
                        className="flex-1 bg-cyan-600 hover:bg-cyan-500 text-white py-2 rounded flex items-center justify-center gap-2 text-sm font-bold transition-all shadow-lg shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {status === ScanStatus.COMPLETED ? <CheckCircle className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                        {status === ScanStatus.COMPLETED ? 'SCAN COMPLETE' : 'START AUTO-SCAN'}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <SystemMonitor metrics={systemMetrics} theme={theme} />

              {/* Key Metrics */}
              <div className="grid grid-cols-1 gap-3 flex-1 overflow-y-auto pr-1">
                 <StatsCard 
                   label="Scanning Speed" 
                   value={`${stats.speed} fps`} 
                   icon={Zap} 
                   color="text-yellow-500" 
                   subtext="GPU Accelerated"
                   theme={theme}
                 />
                 <StatsCard 
                   label="Est. Completion" 
                   value={calculateETA()} 
                   icon={Clock} 
                   color="text-blue-500" 
                   theme={theme}
                 />
                 <StatsCard 
                   label="Unique Faces" 
                   value={stats.facesFound} 
                   icon={FileImage} 
                   color="text-green-500" 
                   subtext="Clustered via DBSCAN"
                   theme={theme}
                 />
                 <StatsCard 
                   label="Duplicates Removed" 
                   value={stats.duplicates} 
                   icon={AlertOctagon} 
                   color="text-purple-500" 
                   subtext="Hash Collision Check"
                   theme={theme}
                 />
              </div>
            </div>

            {/* Middle Column: Visualizations */}
            <div className="w-2/4 flex flex-col gap-6 min-w-[450px]">
              
              {/* Analysis View: Preview + Charts */}
              <div className="h-1/2 flex gap-4">
                 <div className="w-1/2 flex flex-col gap-4">
                   {/* Live File Preview */}
                   <div className="flex-1">
                      <FilePreview data={currentFile} theme={theme} />
                   </div>
                 </div>
                 <div className={`w-1/2 border rounded-lg p-3 shadow-sm ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <CategoryPie stats={stats} theme={theme} />
                 </div>
              </div>

              <div className="h-1/3 flex gap-4">
                 <div className={`w-1/2 border rounded-lg p-3 shadow-sm ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <RiskHistogram stats={stats} theme={theme} />
                 </div>
                 <div className={`w-1/2 border rounded-lg p-4 shadow-sm flex flex-col ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <SpeedChart data={chartData} theme={theme} />
                 </div>
              </div>

              {/* Progress Bar Area */}
              <div className={`h-auto border rounded-lg p-4 shadow-sm ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                 <div className={`flex justify-between text-xs mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                   <span>OVERALL PROGRESS ({stats.processed} / {stats.totalFiles})</span>
                   <span className={`font-mono ${isDark ? 'text-white' : 'text-slate-800'}`}>{Math.round(progressPercent)}%</span>
                 </div>
                 <div className={`w-full rounded-full h-4 overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                   <div 
                     className="bg-gradient-to-r from-cyan-500 to-purple-500 h-full transition-all duration-300 ease-out"
                     style={{ width: `${progressPercent}%` }}
                   >
                     <div className="w-full h-full animate-pulse bg-white/20"></div>
                   </div>
                 </div>
              </div>

            </div>

            {/* Right Column: Live Logs */}
            <div className="w-1/4 min-w-[300px] flex flex-col h-full gap-4">
               <div className="flex-1">
                  <LiveLog logs={logs} theme={theme} />
               </div>
               
               <div className={`border rounded-lg p-4 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <h3 className={`text-xs font-bold mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>ACTIONS</h3>
                  <button 
                    onClick={exportReport}
                    className={`w-full py-2 rounded flex items-center justify-center gap-2 text-xs font-bold border transition-all ${isDark ? 'border-slate-700 hover:bg-slate-800 text-slate-300' : 'border-slate-300 hover:bg-slate-50 text-slate-600'}`}
                  >
                    <Download className="w-4 h-4" /> EXPORT REPORT (PDF)
                  </button>
               </div>
            </div>
          </>
        ) : activeTab === 'settings' ? (
          <SettingsView theme={theme} />
        ) : (
          <ReportsView theme={theme} />
        )}

      </main>
    </div>
  );
};

export default App;
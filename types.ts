export enum ScanStatus {
  IDLE = 'IDLE',
  SCANNING = 'SCANNING',
  COMPLETED = 'COMPLETED',
  PAUSED = 'PAUSED'
}

export type Theme = 'dark' | 'light';

export interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  category: string;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

export interface SystemMetrics {
  cpuUsage: number;
  gpuUsage: number;
  ramUsage: number;
  temperature: number;
}

export interface ScanStats {
  totalFiles: number;
  processed: number;
  fullNude: number;
  partialNude: number;
  violence: number;
  safe: number;
  docs: number;
  duplicates: number;
  corrupted: number;
  facesFound: number;
  speed: number; // files per second
  startTime: number;
}

export interface TimePoint {
  time: string;
  speed: number;
  riskFound: number;
}

export interface FilePreviewData {
  filename: string;
  type: string;
  confidence: number;
  boxes: Array<{x: number, y: number, w: number, h: number, label: string, color: string}>;
}

export interface Report {
  id: string;
  date: string;
  source: string;
  filesProcessed: number;
  threatsIdentified: number;
  duration: string;
  status: 'COMPLETED' | 'STOPPED' | 'FAILED';
  size: string;
}

// Electron IPC Interface
declare global {
  interface Window {
    electronAPI?: {
      startScan: (source: string, dest: string) => Promise<any>;
      stopScan: () => Promise<any>;
      getStats: () => Promise<ScanStats>;
      exportReport: (dest: string) => Promise<any>;
      onLiveLog: (callback: (data: any) => void) => void;
      onMetrics: (callback: (data: SystemMetrics) => void) => void;
    }
  }
}
import { ScanStats, SystemMetrics, LogEntry, FilePreviewData, ScanStatus } from '../types';

// Mock Data Constants for Web Simulation
const MOCK_FILENAMES = [
  'IMG_20230101.jpg', 'DCIM_4421.png', 'WhatsApp_Video_22.mp4', 
  'backup_photo_01.jpeg', 'ScreenShot_2024.png', 'private_doc.pdf', 
  'camera_upload_99.heic', 'hidden_folder_preview.jpg',
  'ID_Card_Front.jpg', 'Passport_Scan.pdf', 'Beach_Party_02.jpg'
];

type MetricCallback = (metrics: SystemMetrics) => void;
type StatsCallback = (stats: ScanStats) => void;
type LogCallback = (logs: LogEntry[]) => void;
type PreviewCallback = (file: FilePreviewData | null) => void;
type StatusCallback = (status: ScanStatus) => void;
type ChartCallback = (speed: number, riskFound: number) => void;

interface IBackendService {
  connect(): Promise<boolean>;
  startScan(sourcePath: string, destPath: string, totalFiles: number): Promise<void>;
  stopScan(): Promise<void>;
  setCallbacks(callbacks: any): void;
}

/**
 * SIMULATION SERVICE
 * Used when running in a browser environment (no Electron)
 */
class SimulationService implements IBackendService {
  private scanTimer: ReturnType<typeof setInterval> | null = null;
  private metricsTimer: ReturnType<typeof setInterval> | null = null;
  private currentStats: ScanStats | null = null;
  
  // Callbacks
  private callbacks: any = {};

  constructor() {
    this.startSystemMonitoring();
  }

  public async connect(): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 800));
    return true;
  }

  public async startScan(sourcePath: string, destPath: string, totalFiles: number): Promise<void> {
    // Reset Stats
    this.currentStats = {
      totalFiles, 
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
      startTime: Date.now()
    };
    
    if (this.callbacks.onStatus) this.callbacks.onStatus(ScanStatus.SCANNING);
    if (this.callbacks.onStats && this.currentStats) this.callbacks.onStats(this.currentStats);

    this.scanTimer = setInterval(() => {
      this.processScanBatch();
    }, 100);
  }

  public async stopScan(): Promise<void> {
    if (this.scanTimer) {
      clearInterval(this.scanTimer);
      this.scanTimer = null;
    }
    if (this.callbacks.onStatus) this.callbacks.onStatus(ScanStatus.IDLE);
    if (this.callbacks.onPreview) this.callbacks.onPreview(null);
  }

  public setCallbacks(callbacks: any) {
    this.callbacks = { ...this.callbacks, ...callbacks };
  }

  private startSystemMonitoring() {
    this.metricsTimer = setInterval(() => {
      if (this.callbacks.onMetric) {
        this.callbacks.onMetric({
          cpuUsage: Math.floor(40 + Math.random() * 30),
          gpuUsage: Math.floor(60 + Math.random() * 40),
          ramUsage: Math.floor(50 + Math.random() * 10),
          temperature: Math.floor(60 + Math.random() * 15)
        });
      }
    }, 1000);
  }

  private processScanBatch() {
    if (!this.currentStats) return;

    if (this.currentStats.processed >= this.currentStats.totalFiles) {
        this.stopScan();
        if (this.callbacks.onStatus) this.callbacks.onStatus(ScanStatus.COMPLETED);
        return;
    }

    const batchSize = Math.floor(Math.random() * 8) + 1; 
    const currentSpeed = Math.round(batchSize / 0.1); 

    const newLogs: LogEntry[] = [];
    let riskInBatch = 0;

    for (let i = 0; i < batchSize; i++) {
        if (this.currentStats.processed >= this.currentStats.totalFiles) break;

        this.currentStats.processed++;
        const rand = Math.random();
        let category = 'Other';
        let risk: LogEntry['riskLevel'] = 'LOW';
        let msg = 'Moved to /Safe_Faces';
        const fname = MOCK_FILENAMES[Math.floor(Math.random() * MOCK_FILENAMES.length)];
        const fileId = Math.random().toString(36).substr(2, 9);
        let previewData: FilePreviewData | null = null;

        if (rand > 0.96) {
           this.currentStats.fullNude++; category = 'Full_Nude'; risk = 'CRITICAL'; msg = 'DETECTED: High Nudity -> /Full_Nude';
           previewData = { 
             filename: fname, type: 'NUDE', confidence: 0.98,
             boxes: [{x: 20, y: 30, w: 40, h: 50, label: 'EXPLICIT', color: '#ef4444'}]
           };
           riskInBatch++;
        } else if (rand > 0.90) {
           this.currentStats.partialNude++; category = 'Partial_Nude'; risk = 'HIGH'; msg = 'DETECTED: Partial Exposure -> /Partial_Nude';
           previewData = { 
             filename: fname, type: 'PARTIAL', confidence: 0.85,
             boxes: [{x: 40, y: 20, w: 30, h: 40, label: 'SKIN', color: '#f97316'}]
           };
           riskInBatch++;
        } else if (rand > 0.87) {
           this.currentStats.violence++; category = 'Violence'; risk = 'HIGH'; msg = 'DETECTED: Violence/Gore -> /Violence';
           previewData = { 
             filename: fname, type: 'VIOLENCE', confidence: 0.92,
             boxes: [{x: 10, y: 10, w: 80, h: 80, label: 'WEAPON', color: '#ef4444'}]
           };
           riskInBatch++;
        } else if (rand > 0.80) {
           this.currentStats.docs++; category = 'Sensitive_Docs'; risk = 'MEDIUM'; msg = 'OCR: Sensitive Text -> /Sensitive_Docs';
           previewData = { 
             filename: fname, type: 'DOC', confidence: 0.99,
             boxes: [{x: 10, y: 40, w: 80, h: 20, label: 'IBAN/ID', color: '#eab308'}]
           };
        } else if (rand > 0.75) {
           this.currentStats.duplicates++; category = 'Duplicate'; risk = 'LOW'; msg = 'HASH MATCH: Duplicate Removed';
        } else {
           this.currentStats.safe++; category = 'Faces_Safe'; risk = 'LOW'; msg = 'Face Detected -> /Faces_Safe';
           this.currentStats.facesFound += Math.floor(Math.random() * 3);
           previewData = { 
             filename: fname, type: 'FACE', confidence: 0.99,
             boxes: [{x: 30, y: 20, w: 25, h: 25, label: 'FACE', color: '#22c55e'}]
           };
        }

        if (Math.random() > 0.6) { 
          newLogs.push({
            id: fileId,
            timestamp: new Date().toLocaleTimeString(),
            message: `${fname} >> ${msg}`,
            category,
            riskLevel: risk
          });
        }

        if (previewData && this.callbacks.onPreview) {
             if (Math.random() > 0.7) this.callbacks.onPreview(previewData);
        }
    }

    this.currentStats.speed = currentSpeed;
    
    if (this.callbacks.onStats) this.callbacks.onStats({...this.currentStats});
    if (this.callbacks.onLog && newLogs.length > 0) this.callbacks.onLog(newLogs);
    if (this.callbacks.onChart) this.callbacks.onChart(currentSpeed, riskInBatch);
  }
}

/**
 * HYBRID SERVICE
 * Detects if running in Electron. If so, uses IPC. If not, uses SimulationService.
 */
class HybridBackendService implements IBackendService {
  private service: IBackendService;
  private isElectron: boolean = false;
  private callbacks: any = {};

  constructor() {
    // Detect Electron via window.electronAPI
    if (typeof window !== 'undefined' && window.electronAPI) {
      this.isElectron = true;
      this.service = new ElectronBridgeService();
      console.log("[Knoux] Electron environment detected. Using IPC Bridge.");
    } else {
      this.service = new SimulationService();
      console.log("[Knoux] Web environment detected. Using Simulation Service.");
    }
  }

  public async connect() { return this.service.connect(); }
  public async startScan(src: string, dest: string, count: number) { return this.service.startScan(src, dest, count); }
  public async stopScan() { return this.service.stopScan(); }
  public setCallbacks(cb: any) { this.service.setCallbacks(cb); }
}

class ElectronBridgeService implements IBackendService {
  private callbacks: any = {};

  async connect(): Promise<boolean> {
    if (!window.electronAPI) return false;
    
    // Setup Listeners
    window.electronAPI.onLiveLog((data: any) => {
      // Map backend data to LogEntry
      const logs: LogEntry[] = [{
        id: data.id,
        timestamp: new Date().toLocaleTimeString(),
        message: `${data.filename} >> [${data.riskLevel}] ${data.category}`,
        category: data.category,
        riskLevel: data.riskLevel
      }];
      if (this.callbacks.onLog) this.callbacks.onLog(logs);
      
      // Also update preview if boxes exist
      if (data.boxes && this.callbacks.onPreview) {
        const preview: FilePreviewData = {
           filename: data.filename,
           type: data.category === 'Full_Nude' ? 'NUDE' : 'FACE',
           confidence: data.confidence,
           boxes: data.boxes.map((b: any) => ({
             x: b[0], y: b[1], w: b[2], h: b[3], 
             label: data.category, 
             color: data.riskLevel === 'CRITICAL' ? '#ef4444' : '#22c55e'
           }))
        };
        this.callbacks.onPreview(preview);
      }
    });

    window.electronAPI.onMetrics((metrics: SystemMetrics) => {
      if (this.callbacks.onMetric) this.callbacks.onMetric(metrics);
    });

    return true;
  }

  async startScan(src: string, dest: string, count: number): Promise<void> {
    if (this.callbacks.onStatus) this.callbacks.onStatus(ScanStatus.SCANNING);
    await window.electronAPI?.startScan(src, dest);
  }

  async stopScan(): Promise<void> {
    if (this.callbacks.onStatus) this.callbacks.onStatus(ScanStatus.IDLE);
    await window.electronAPI?.stopScan();
  }

  setCallbacks(callbacks: any) {
    this.callbacks = callbacks;
  }
}

export const BackendService = new HybridBackendService();

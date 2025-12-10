import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  startScan: (source: string, dest: string) => ipcRenderer.invoke('scan:start', source, dest),
  stopScan: () => ipcRenderer.invoke('scan:stop'),
  getStats: () => ipcRenderer.invoke('scan:stats'),
  exportReport: (dest: string) => ipcRenderer.invoke('report:export', dest),
  
  onLiveLog: (callback: (data: any) => void) => 
    ipcRenderer.on('scan:log', (_event, data) => callback(data)),
  onMetrics: (callback: (data: any) => void) => 
    ipcRenderer.on('system:metrics', (_event, data) => callback(data)),
});
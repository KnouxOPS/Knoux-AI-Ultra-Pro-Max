import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';
import { ScanEngine } from '../backend/scripts/scanWorker';
import { DatabaseManager } from '../backend/database/dbManager';

// Define __dirname for ESM environment
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Mock system monitor for simplicity in this generated file
const monitorSystem = (win: BrowserWindow | null) => {
  setInterval(() => {
    if (win) {
      win.webContents.send('system:metrics', {
        cpuUsage: Math.floor(Math.random() * 30) + 20,
        gpuUsage: Math.floor(Math.random() * 40) + 50,
        ramUsage: Math.floor(Math.random() * 10) + 40,
        temperature: Math.floor(Math.random() * 10) + 55,
      });
    }
  }, 1000);
};

let mainWindow: BrowserWindow | null;
let scanEngine: ScanEngine;

const db = new DatabaseManager();

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    titleBarStyle: 'hidden',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: false 
    }
  });

  const isDev = process.env.NODE_ENV === 'development';
  // In dev, assuming Vite runs on 5173
  mainWindow.loadURL(isDev ? 'http://localhost:5173' : `file://${path.join(__dirname, '../dist/index.html')}`);

  monitorSystem(mainWindow);
}

app.whenReady().then(() => {
  db.init();
  scanEngine = new ScanEngine(mainWindow!, db);
  createWindow();
});

ipcMain.handle('scan:start', async (_, source: string, dest: string) => {
  return scanEngine.start(source, dest);
});

ipcMain.handle('scan:stop', async () => {
  return scanEngine.stop();
});

ipcMain.handle('scan:stats', async () => {
  return db.getStats();
});

ipcMain.handle('report:export', async (_, dest: string) => {
  return scanEngine.generatePDFReport(dest);
});

app.on('window-all-closed', () => {
  // Fix process.platform type error by casting to any
  if ((process as any).platform !== 'darwin') app.quit();
});
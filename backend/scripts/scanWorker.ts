import { PythonShell } from 'python-shell';
import chokidar, { FSWatcher } from 'chokidar';
import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import { BrowserWindow, app } from 'electron';
import { DatabaseManager } from '../database/dbManager';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class ScanEngine {
  private watcher: FSWatcher | null = null;
  private isScanning = false;
  private pyshell: PythonShell | null = null;
  private destPath: string = '';

  constructor(private window: BrowserWindow, private db: DatabaseManager) {}

  async start(sourcePath: string, destPath: string) {
    if (this.isScanning) return;
    this.isScanning = true;
    this.destPath = destPath;

    // 1. Prepare Target Folders (Ensure they exist, though Python also checks)
    const categories = ['Full_Nude', 'Partial_Nude', 'Violence', 'Sensitive_Docs', 'Faces_Safe', 'Others'];
    categories.forEach(c => fs.ensureDirSync(path.join(destPath, c)));

    // 2. Start Python Engine
    const scriptPath = app.isPackaged 
      ? path.join((process as any).resourcesPath, 'backend/scripts/ai_inference.py')
      : path.join(__dirname, 'ai_inference.py');

    this.pyshell = new PythonShell(scriptPath, { 
      mode: 'json',
      pythonPath: 'python', // Ensure python is in PATH or specify full path
    });

    this.pyshell.on('message', async (result: any) => {
      await this.processResult(result);
    });

    this.pyshell.on('stderr', (stderr) => {
      console.log('Python Log:', stderr);
    });

    // 3. Start Watcher
    this.watcher = chokidar.watch(sourcePath, { ignored: /^\./, persistent: true });
    
    this.watcher.on('add', (filePath) => {
      if (!this.isScanning) return;
      // Send command structure expected by new ai_inference.py
      this.pyshell?.send({ 
        command: 'scan', 
        path: filePath, 
        dest: this.destPath 
      });
    });

    return { status: 'STARTED' };
  }

  async stop() {
    this.isScanning = false;
    if (this.watcher) {
        await this.watcher.close();
        this.watcher = null;
    }
    
    if (this.pyshell) {
        this.pyshell.send({ command: 'exit' });
        this.pyshell.end((err) => {
            if (err) console.error("Error closing python shell:", err);
        });
        this.pyshell = null;
    }
    return { status: 'STOPPED' };
  }

  private async processResult(data: any) {
    // Data format: { file, category, risk, confidence, boxes, final_path, error? }
    if (data.error) {
      console.error("Engine Error:", data.error);
      return;
    }

    const { file, category, risk, confidence, boxes, final_path } = data;
    const filename = path.basename(file || 'unknown');

    // 1. Save DB
    const fileRecord = {
        id: uuidv4(),
        filename,
        path: final_path,
        category,
        riskLevel: risk,
        confidence
    };
    this.db.insertFile(fileRecord);

    // 2. Update UI
    this.window.webContents.send('scan:log', {
        ...fileRecord,
        boxes
    });
  }

  async generatePDFReport(destPath: string) {
      // For now, this triggers a Backup instead of PDF generation as a placeholder for "Export"
      // In a real app, we'd use 'puppeteer' or 'pdfkit' here.
      
      const scriptPath = app.isPackaged 
      ? path.join((process as any).resourcesPath, 'backend/scripts/backup.py')
      : path.join(__dirname, 'backup.py');

      return new Promise((resolve) => {
          const pyshell = new PythonShell(scriptPath, { mode: 'json' });
          
          pyshell.send({
              source: this.destPath, // Backup the sorted folder
              dest: destPath
          });

          pyshell.on('message', (message) => {
              resolve(message);
          });

          pyshell.end((err) => {
              if (err) resolve({ success: false, error: err.message });
          });
      });
  }
}
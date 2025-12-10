import Database from 'better-sqlite3';
import path from 'path';
import { app } from 'electron';

export class DatabaseManager {
  private db: any;

  constructor() {
    // Ensure we have a valid path for the DB in userdata
    const dbPath = path.join(app.getPath('userData'), 'knouxDB.sqlite');
    this.db = new Database(dbPath);
  }

  init() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS files (
        id TEXT PRIMARY KEY,
        filename TEXT,
        path TEXT,
        category TEXT,
        riskLevel TEXT,
        confidence REAL,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
      );
      
      CREATE TABLE IF NOT EXISTS scan_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        filename TEXT,
        category TEXT,
        risk TEXT,
        path TEXT,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
      );
      
      CREATE TABLE IF NOT EXISTS scan_sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        total_files INTEGER,
        processed INTEGER,
        start_time INTEGER,
        end_time INTEGER
      );
    `);
  }

  insertFile(file: any) {
    // Insert into main files table
    const stmt = this.db.prepare(`
      INSERT INTO files (id, filename, path, category, riskLevel, confidence)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    stmt.run(file.id, file.filename, file.path, file.category, file.riskLevel, file.confidence);

    // Insert into audit log
    const logStmt = this.db.prepare(`
      INSERT INTO scan_logs (filename, category, risk, path)
      VALUES (?, ?, ?, ?)
    `);
    logStmt.run(file.filename, file.category, file.riskLevel, file.path);
  }

  getStats() {
    const stats = this.db.prepare(`
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN category = 'Full_Nude' THEN 1 ELSE 0 END) as nude,
        SUM(CASE WHEN category = 'Violence' THEN 1 ELSE 0 END) as violence,
        SUM(CASE WHEN category = 'Sensitive_Docs' THEN 1 ELSE 0 END) as docs
      FROM files
    `).get();
    return stats;
  }
}
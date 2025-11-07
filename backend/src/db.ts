import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';

const dbFile = path.resolve(process.cwd(), 'data', 'calendar.db');

export async function openDb() {
  const db = await open({
    filename: dbFile,
    driver: sqlite3.Database
  });
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password TEXT
    );
    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER,
      title TEXT,
      description TEXT,
      startISO TEXT,
      endISO TEXT,
      createdAt TEXT DEFAULT (datetime('now'))
    );
  `);
  return db;
}

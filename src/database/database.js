import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

export async function createDatabase(databasePath) {
  const resolvedPath = path.resolve(databasePath);
  fs.mkdirSync(path.dirname(resolvedPath), { recursive: true });

  const db = new DatabaseSync(resolvedPath);

  run(db, "PRAGMA foreign_keys = ON");
  run(
    db,
    `CREATE TABLE IF NOT EXISTS urls (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      original_url TEXT NOT NULL,
      short_code TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL,
      click_count INTEGER NOT NULL DEFAULT 0
    )`
  );

  return db;
}

export function run(db, sql, params = []) {
  const result = db.prepare(sql).run(...params);
  return {
    changes: Number(result.changes),
    lastID: result.lastInsertRowid,
  };
}

export function get(db, sql, params = []) {
  return db.prepare(sql).get(...params);
}

export function closeDatabase(db) {
  db.close();
}

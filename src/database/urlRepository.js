import { get, run } from "./database.js";

export async function insertUrl(db, originalUrl, shortCode) {
  const createdAt = new Date().toISOString();
  await run(
    db,
    `INSERT INTO urls (original_url, short_code, created_at, click_count)
     VALUES (?, ?, ?, 0)`,
    [originalUrl, shortCode, createdAt]
  );

  return get(db, "SELECT original_url, short_code, created_at, click_count FROM urls WHERE short_code = ?", [shortCode]);
}

export function findUrlByCode(db, shortCode) {
  return get(
    db,
    "SELECT original_url, short_code, created_at, click_count FROM urls WHERE short_code = ?",
    [shortCode]
  );
}

export function incrementClickCount(db, shortCode) {
  return run(db, "UPDATE urls SET click_count = click_count + 1 WHERE short_code = ?", [shortCode]);
}

import { findUrlByCode, incrementClickCount, insertUrl } from "../database/urlRepository.js";
import { generateShortCode } from "../utils/shortCode.js";

export async function createShortUrl(db, originalUrl) {
  const maxAttempts = 10;

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const shortCode = generateShortCode();

    try {
      return await insertUrl(db, originalUrl, shortCode);
    } catch (error) {
      if (
        error.code !== "ERR_SQLITE_CONSTRAINT_UNIQUE" &&
        error.code !== "ERR_SQLITE_CONSTRAINT_PRIMARYKEY" &&
        error.code !== "SQLITE_CONSTRAINT" &&
        error.code !== "SQLITE_CONSTRAINT_UNIQUE"
      ) {
        throw error;
      }
    }
  }

  throw new Error("Unable to generate a unique short code");
}

export async function resolveShortUrl(db, shortCode) {
  const url = await findUrlByCode(db, shortCode);
  if (!url) {
    return null;
  }

  await incrementClickCount(db, shortCode);
  return url;
}

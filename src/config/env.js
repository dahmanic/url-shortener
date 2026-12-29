import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: Number(process.env.PORT) || 3000,
  baseUrl: process.env.BASE_URL?.replace(/\/$/, ""),
  databasePath: process.env.DATABASE_PATH || "./data/url-shortener.db",
};

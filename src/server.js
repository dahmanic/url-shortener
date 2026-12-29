import { createApp } from "./app.js";
import { config } from "./config/env.js";
import { closeDatabase, createDatabase } from "./database/database.js";

async function start() {
  const db = await createDatabase(config.databasePath);
  const app = createApp(db, config.baseUrl);
  const server = app.listen(config.port, () => {
    console.log(`URL Shortener API listening on port ${config.port}`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await closeDatabase(db);
      process.exit(0);
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

start().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});

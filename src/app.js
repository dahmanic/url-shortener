import express from "express";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { createUrlRouter } from "./routes/urlRoutes.js";

export function createApp(db, baseUrl) {
  const app = express();

  app.use(express.json());
  app.use(createUrlRouter(db, baseUrl));
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

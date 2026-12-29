import express from "express";
import { createUrlController } from "../controllers/urlController.js";
import { shortenSchema } from "../validators/urlValidator.js";

export function createUrlRouter(db, baseUrl) {
  const router = express.Router();
  const controller = createUrlController(db, baseUrl);

  router.post("/api/shorten", (req, res, next) => {
    const parsed = shortenSchema.safeParse(req.body);
    if (!parsed.success) {
      const error = new Error(parsed.error.errors?.[0]?.message || "Invalid request body");
      error.status = 400;
      return next(error);
    }

    req.validatedBody = parsed.data;
    return controller.shorten(req, res).catch(next);
  });

  router.get("/:code", (req, res, next) => {
    controller.redirect(req, res, next).catch(next);
  });

  return router;
}

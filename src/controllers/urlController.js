import { createShortUrl, resolveShortUrl } from "../services/urlService.js";

export function createUrlController(db, baseUrl) {
  return {
    shorten: async (req, res) => {
      const result = await createShortUrl(db, req.validatedBody.url);
      const origin = baseUrl || `${req.protocol}://${req.get("host")}`;

      res.status(201).json({
        originalUrl: result.original_url,
        shortCode: result.short_code,
        shortUrl: `${origin}/${result.short_code}`,
      });
    },

    redirect: async (req, res, next) => {
      const result = await resolveShortUrl(db, req.params.code);
      if (!result) {
        const error = new Error("Short URL not found");
        error.status = 404;
        return next(error);
      }

      return res.redirect(302, result.original_url);
    },
  };
}

import { z } from "zod";

export const shortenSchema = z.object({
  url: z
    .string()
    .url("URL must be a valid HTTP or HTTPS URL")
    .refine((value) => {
      try {
        const protocol = new URL(value).protocol;
        return protocol === "http:" || protocol === "https:";
      } catch {
        return false;
      }
    }, "URL must use HTTP or HTTPS"),
});

import crypto from "node:crypto";

export function generateShortCode(length = 6) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const randomBytes = crypto.randomBytes(length);
  let code = "";

  for (const byte of randomBytes) {
    code += alphabet[byte % alphabet.length];
  }

  return code;
}

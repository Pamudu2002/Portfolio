import { put } from "@vercel/blob";
import { adminOnly } from "../../../lib/auth";

// Next's body parser turns everything into text, which would corrupt images.
export const config = { api: { bodyParser: false } };

// Vercel functions reject request bodies over 4.5 MB.
const MAX_SIZE = 4 * 1024 * 1024;

const extensions = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};

// Takes the raw image file as the request body and returns its public URL.
export default adminOnly(async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed." });

  const contentType = req.headers["content-type"];
  const extension = extensions[contentType];
  if (!extension) {
    return res.status(400).json({ error: "Use a PNG, JPG, WebP, GIF or AVIF image." });
  }

  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const file = Buffer.concat(chunks);
  if (file.length > MAX_SIZE) {
    return res.status(413).json({ error: "This image is over 4 MB." });
  }

  const blob = await put(`portfolio/image.${extension}`, file, {
    access: "public",
    addRandomSuffix: true,
    contentType,
  });
  res.status(200).json({ url: blob.url });
});

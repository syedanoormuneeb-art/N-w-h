import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const PORT = 3000;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB limit
const UPLOAD_ROOT = path.resolve(process.cwd(), 'uploads', 'references');

fs.mkdirSync(UPLOAD_ROOT, { recursive: true });

interface AllowedMimeInfo {
  ext: 'jpg' | 'png' | 'webp';
  mime: 'image/jpeg' | 'image/png' | 'image/webp';
}

const MIME_MAP: Record<string, AllowedMimeInfo> = {
  'image/jpeg': { ext: 'jpg', mime: 'image/jpeg' },
  'image/jpg': { ext: 'jpg', mime: 'image/jpeg' },
  'image/png': { ext: 'png', mime: 'image/png' },
  'image/webp': { ext: 'webp', mime: 'image/webp' },
};

const EXT_TO_MIME: Record<string, string> = {
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
};

function verifyImageMagicBytes(buffer: Buffer, ext: 'jpg' | 'png' | 'webp'): boolean {
  if (buffer.length < 12) return false;
  if (ext === 'jpg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (ext === 'png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47 &&
      buffer[4] === 0x0d &&
      buffer[5] === 0x0a &&
      buffer[6] === 0x1a &&
      buffer[7] === 0x0a
    );
  }
  if (ext === 'webp') {
    return (
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  return false;
}

function resolvePublicOrigin(req: express.Request): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && configured !== 'MY_APP_URL' && /^https?:\/\//i.test(configured)) {
    return configured.replace(/\/+$/, '');
  }
  const forwardedProto = req.get('x-forwarded-proto')?.split(',')[0]?.trim();
  const proto = forwardedProto || req.protocol || 'https';
  const host = req.get('x-forwarded-host')?.split(',')[0]?.trim() || req.get('host');
  return host ? `${proto}://${host}` : '';
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '9mb' }));

  // Upload reference image and generate accessible public URL
  app.post('/api/references', (req, res) => {
    try {
      const { imageDataUrl } = req.body as { imageDataUrl?: unknown };

      if (typeof imageDataUrl !== 'string' || !imageDataUrl.startsWith('data:image/')) {
        res.status(400).json({ error: 'Please provide a valid JPG, PNG, or WEBP image.' });
        return;
      }

      const match = /^data:(image\/[a-zA-Z0-9+.-]+);base64,([A-Za-z0-9+/=]+)$/.exec(imageDataUrl);
      if (!match) {
        res.status(400).json({ error: 'Invalid image encoding.' });
        return;
      }

      const rawMime = match[1].toLowerCase();
      const mimeInfo = MIME_MAP[rawMime];
      if (!mimeInfo) {
        res.status(415).json({ error: 'Only JPG, JPEG, PNG, and WEBP images are supported.' });
        return;
      }

      const buffer = Buffer.from(match[2], 'base64');
      if (buffer.length === 0 || buffer.length > MAX_IMAGE_BYTES) {
        res.status(413).json({
          error: 'Image is too large. Please upload an image under 5 MB.',
        });
        return;
      }

      if (!verifyImageMagicBytes(buffer, mimeInfo.ext)) {
        res.status(400).json({
          error: 'The uploaded file does not match a valid JPG, PNG, or WEBP image.',
        });
        return;
      }

      const randomHex = crypto.randomBytes(16).toString('hex');
      const fileName = `${randomHex}.${mimeInfo.ext}`;
      const targetPath = path.resolve(UPLOAD_ROOT, fileName);

      if (!targetPath.startsWith(UPLOAD_ROOT + path.sep)) {
        res.status(400).json({ error: 'Invalid storage path.' });
        return;
      }

      fs.writeFileSync(targetPath, buffer);

      const origin = resolvePublicOrigin(req);
      const relativePath = `/api/references/${fileName}`;
      const fullUrl = origin ? `${origin}${relativePath}` : relativePath;

      res.status(201).json({
        id: fileName,
        url: fullUrl,
        relativePath,
        mimeType: mimeInfo.mime,
        sizeBytes: buffer.length,
      });
    } catch {
      res.status(500).json({ error: 'Could not store reference image. Please try again.' });
    }
  });

  // Serve stored reference image securely
  app.get('/api/references/:fileId', (req, res) => {
    const { fileId } = req.params;
    const idMatch = /^([a-f0-9]{32})\.(jpg|png|webp)$/.exec(fileId);
    if (!idMatch) {
      res.status(404).json({ error: 'Reference image not found.' });
      return;
    }

    const ext = idMatch[2];
    const mime = EXT_TO_MIME[ext];
    const resolvedPath = path.resolve(UPLOAD_ROOT, fileId);

    if (!resolvedPath.startsWith(UPLOAD_ROOT + path.sep) || !fs.existsSync(resolvedPath)) {
      res.status(404).json({ error: 'Reference image not found.' });
      return;
    }

    res.setHeader('Content-Type', mime);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Security-Policy', "default-src 'none'; img-src 'self'");
    res.setHeader('Cache-Control', 'public, max-age=2592000, immutable');
    res.sendFile(resolvedPath);
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nōwæh server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();

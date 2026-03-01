import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { encryptBuffer } from '../utils/encryption.js';

const uploadDir = resolve('src/storage/uploads');
mkdirSync(uploadDir, { recursive: true });

export function saveEncryptedImage(photoId, imageBuffer) {
  const encrypted = encryptBuffer(imageBuffer);
  const filePath = resolve(uploadDir, `${photoId}.bin`);
  writeFileSync(filePath, encrypted);
  return filePath;
}

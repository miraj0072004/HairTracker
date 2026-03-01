import crypto from 'node:crypto';

const algorithm = 'aes-256-gcm';

function getKey() {
  const fallback = '0123456789abcdef0123456789abcdef';
  return Buffer.from((process.env.ENCRYPTION_KEY || fallback).slice(0, 32));
}

export function encryptBuffer(input) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(algorithm, getKey(), iv);
  const encrypted = Buffer.concat([cipher.update(input), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, encrypted]);
}

export function decryptBuffer(encryptedBlob) {
  const iv = encryptedBlob.subarray(0, 12);
  const tag = encryptedBlob.subarray(12, 28);
  const payload = encryptedBlob.subarray(28);
  const decipher = crypto.createDecipheriv(algorithm, getKey(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(payload), decipher.final()]);
}

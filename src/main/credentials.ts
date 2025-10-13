import crypto from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { app } from 'electron';
import keytar from 'keytar';

type CredentialRecord = {
  ciphertext: string;
};

type CredentialStoreFile = Record<string, CredentialRecord>;

const FALLBACK_FILE_NAME = 'credentials.dat';

const ensureDirectory = async (target: string) => {
  await fs.mkdir(target, { recursive: true });
};

const loadFallbackStore = async (filePath: string): Promise<CredentialStoreFile> => {
  try {
    const content = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(content) as CredentialStoreFile;
    return parsed ?? {};
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return {};
    }
    throw error;
  }
};

const saveFallbackStore = async (filePath: string, data: CredentialStoreFile) => {
  const body = JSON.stringify(data);
  await fs.writeFile(filePath, body, 'utf8');
};

const deriveKey = (namespace: string): Buffer => {
  return crypto.createHash('sha256').update(namespace).digest();
};

const encrypt = (key: Buffer, plaintext: string): string => {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  const payload = Buffer.concat([iv, tag, encrypted]).toString('base64');
  return payload;
};

const decrypt = (key: Buffer, payload: string): string => {
  const buffer = Buffer.from(payload, 'base64');
  const iv = buffer.subarray(0, 12);
  const tag = buffer.subarray(12, 28);
  const encrypted = buffer.subarray(28);
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  const plaintext = Buffer.concat([decipher.update(encrypted), decipher.final()]).toString('utf8');
  return plaintext;
};

export class CredentialManager {
  private readonly fallbackDirectory: string;
  private readonly fallbackFile: string;
  private readonly encryptionKey: Buffer;

  constructor(private readonly serviceName: string) {
    const userData = app.getPath('userData');
    this.fallbackDirectory = path.join(userData, 'SecureStorage');
    this.fallbackFile = path.join(this.fallbackDirectory, FALLBACK_FILE_NAME);
    const machineScope = `${os.hostname()}|${userData}|${process.platform}`;
    this.encryptionKey = deriveKey(machineScope);
  }

  static createCredentialId(baseUrl: string, username: string): string {
    try {
      const url = new URL(baseUrl);
      const normalized = `${url.origin}|${username.trim()}`;
      return crypto.createHash('sha256').update(normalized).digest('hex');
    } catch {
      const fallback = `${baseUrl}|${username.trim()}`;
      return crypto.createHash('sha256').update(fallback).digest('hex');
    }
  }

  async persist(credentialId: string, password: string): Promise<void> {
    let keytarStored = false;
    try {
      await keytar.setPassword(this.serviceName, credentialId, password);
      keytarStored = true;
    } catch (error) {
      console.warn('[CredentialManager] keytar setPassword failed', error);
    }

    try {
      await this.saveFallback(credentialId, password);
    } catch (error) {
      console.warn('[CredentialManager] Failed to persist fallback credential', error);
      if (!keytarStored) {
        throw error;
      }
    }
  }

  async retrieve(credentialId: string): Promise<string | null> {
    try {
      const value = await keytar.getPassword(this.serviceName, credentialId);
      if (value) {
        return value;
      }
    } catch (error) {
      console.warn('[CredentialManager] keytar getPassword failed, attempting fallback', error);
    }

    return this.readFallback(credentialId);
  }

  async clear(credentialId: string): Promise<void> {
    try {
      await keytar.deletePassword(this.serviceName, credentialId);
    } catch (error) {
      console.warn('[CredentialManager] keytar deletePassword failed', error);
    }

    await this.removeFallback(credentialId);
  }

  private async saveFallback(credentialId: string, password: string) {
    await ensureDirectory(this.fallbackDirectory);
    const store = await loadFallbackStore(this.fallbackFile);
    const ciphertext = encrypt(this.encryptionKey, password);
    store[credentialId] = { ciphertext };
    await saveFallbackStore(this.fallbackFile, store);
  }

  private async readFallback(credentialId: string): Promise<string | null> {
    try {
      const store = await loadFallbackStore(this.fallbackFile);
      const record = store[credentialId];
      if (!record?.ciphertext) {
        return null;
      }
      return decrypt(this.encryptionKey, record.ciphertext);
    } catch (error) {
      console.warn('[CredentialManager] Failed to read fallback credential', error);
      return null;
    }
  }

  private async removeFallback(credentialId: string) {
    try {
      const store = await loadFallbackStore(this.fallbackFile);
      if (store[credentialId]) {
        delete store[credentialId];
        await saveFallbackStore(this.fallbackFile, store);
      }
    } catch (error) {
      console.warn('[CredentialManager] Failed to delete fallback credential', error);
    }
  }
}

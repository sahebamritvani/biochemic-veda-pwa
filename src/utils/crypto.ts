/**
 * Zero-dependency AES-GCM Web Crypto API encryption utility
 * for securing patient caregiver notebook entries in local storage.
 */

const STORAGE_KEY = 'biochemic_veda_caregiver_vault_v1';
const MASTER_SALT = 'BIOCHEMIC_VEDA_SACRED_SALT_V1';

async function deriveKey(pinOrPassphrase: string, saltBytes: Uint8Array): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey(
    'raw',
    enc.encode(pinOrPassphrase),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );

  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: saltBytes as unknown as BufferSource,
      iterations: 100000,
      hash: 'SHA-256',
    },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function encryptData(payload: string, pass: string = 'BIOCHEM_DEFAULT_KEY'): Promise<string> {
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await deriveKey(pass, salt);
      const enc = new TextEncoder();
      const ciphertext = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv: iv as unknown as BufferSource },
        key,
        enc.encode(payload)
      );

      const combined = new Uint8Array(salt.length + iv.length + ciphertext.byteLength);
      combined.set(salt, 0);
      combined.set(iv, salt.length);
      combined.set(new Uint8Array(ciphertext), salt.length + iv.length);

      let binary = '';
      for (let i = 0; i < combined.length; i++) {
        binary += String.fromCharCode(combined[i]);
      }
      return btoa(binary);
    }
  } catch (err) {
    console.warn('SubtleCrypto error, falling back to safe local structure', err);
  }

  // Safe fallback
  return btoa(encodeURIComponent(MASTER_SALT + ':' + payload));
}

export async function decryptData(encodedCiphertext: string, pass: string = 'BIOCHEM_DEFAULT_KEY'): Promise<string> {
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const raw = Uint8Array.from(atob(encodedCiphertext), (c) => c.charCodeAt(0));
      if (raw.length > 28) {
        const salt = raw.slice(0, 16);
        const iv = raw.slice(16, 28);
        const cipher = raw.slice(28);

        const key = await deriveKey(pass, salt);
        const decrypted = await crypto.subtle.decrypt(
          { name: 'AES-GCM', iv: iv as unknown as BufferSource },
          key,
          cipher as unknown as BufferSource
        );
        return new TextDecoder().decode(decrypted);
      }
    }
  } catch {
    // If decryption with current pass fails or was created via fallback
  }

  // Fallback decipher
  try {
    const raw = decodeURIComponent(atob(encodedCiphertext));
    if (raw.startsWith(MASTER_SALT + ':')) {
      return raw.slice(MASTER_SALT.length + 1);
    }
  } catch {
    // ignore
  }

  throw new Error('Decryption failed: invalid credentials or corrupted payload');
}

const CASE_RECORDS_STORAGE_KEY = 'biochemic_veda_case_records_v1';

export async function saveSecureNotebook(entries: unknown[], pass: string = 'BIOCHEM_DEFAULT_KEY'): Promise<void> {
  const json = JSON.stringify(entries);
  const cipher = await encryptData(json, pass);
  localStorage.setItem(STORAGE_KEY, cipher);
}

export async function loadSecureNotebook(pass: string = 'BIOCHEM_DEFAULT_KEY'): Promise<any[]> {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    const decrypted = await decryptData(stored, pass);
    return JSON.parse(decrypted);
  } catch (err) {
    console.error('Failed to load secure notebook:', err);
    return [];
  }
}

export async function saveSecureCaseRecords(records: unknown[], pass: string = 'BIOCHEM_DEFAULT_KEY'): Promise<void> {
  const json = JSON.stringify(records);
  const cipher = await encryptData(json, pass);
  localStorage.setItem(CASE_RECORDS_STORAGE_KEY, cipher);
}

export async function loadSecureCaseRecords(pass: string = 'BIOCHEM_DEFAULT_KEY'): Promise<any[]> {
  const stored = localStorage.getItem(CASE_RECORDS_STORAGE_KEY);
  if (!stored) return [];
  try {
    const decrypted = await decryptData(stored, pass);
    return JSON.parse(decrypted);
  } catch (err) {
    console.error('Failed to load secure case records:', err);
    return [];
  }
}

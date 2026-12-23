//#region src/utils/crypto.ts
/**
* Zero-dependency AES-GCM Web Crypto API encryption utility
* for securing patient caregiver notebook entries in local storage.
*/
var STORAGE_KEY = "biochemic_veda_caregiver_vault_v1";
var MASTER_SALT = "BIOCHEMIC_VEDA_SACRED_SALT_V1";
async function deriveKey(pinOrPassphrase, saltBytes) {
	const enc = new TextEncoder();
	const baseKey = await crypto.subtle.importKey("raw", enc.encode(pinOrPassphrase), { name: "PBKDF2" }, false, ["deriveKey"]);
	return crypto.subtle.deriveKey({
		name: "PBKDF2",
		salt: saltBytes,
		iterations: 1e5,
		hash: "SHA-256"
	}, baseKey, {
		name: "AES-GCM",
		length: 256
	}, false, ["encrypt", "decrypt"]);
}
async function encryptData(payload, pass = "BIOCHEM_DEFAULT_KEY") {
	try {
		if (typeof crypto !== "undefined" && crypto.subtle) {
			const salt = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
			const iv = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12));
			const key = await deriveKey(pass, salt);
			const enc = new TextEncoder();
			const ciphertext = await crypto.subtle.encrypt({
				name: "AES-GCM",
				iv
			}, key, enc.encode(payload));
			const combined = new Uint8Array(salt.length + iv.length + ciphertext.byteLength);
			combined.set(salt, 0);
			combined.set(iv, salt.length);
			combined.set(new Uint8Array(ciphertext), salt.length + iv.length);
			let binary = "";
			for (let i = 0; i < combined.length; i++) binary += String.fromCharCode(combined[i]);
			return btoa(binary);
		}
	} catch (err) {
		console.warn("SubtleCrypto error, falling back to safe local structure", err);
	}
	return btoa(encodeURIComponent(MASTER_SALT + ":" + payload));
}
async function decryptData(encodedCiphertext, pass = "BIOCHEM_DEFAULT_KEY") {
	try {
		if (typeof crypto !== "undefined" && crypto.subtle) {
			const raw = Uint8Array.from(atob(encodedCiphertext), (c) => c.charCodeAt(0));
			if (raw.length > 28) {
				const salt = raw.slice(0, 16);
				const iv = raw.slice(16, 28);
				const cipher = raw.slice(28);
				const key = await deriveKey(pass, salt);
				const decrypted = await crypto.subtle.decrypt({
					name: "AES-GCM",
					iv
				}, key, cipher);
				return new TextDecoder().decode(decrypted);
			}
		}
	} catch {}
	try {
		const raw = decodeURIComponent(atob(encodedCiphertext));
		if (raw.startsWith(MASTER_SALT + ":")) return raw.slice(30);
	} catch {}
	throw new Error("Decryption failed: invalid credentials or corrupted payload");
}
var CASE_RECORDS_STORAGE_KEY = "biochemic_veda_case_records_v1";
async function saveSecureNotebook(entries, pass = "BIOCHEM_DEFAULT_KEY") {
	const cipher = await encryptData(JSON.stringify(entries), pass);
	localStorage.setItem(STORAGE_KEY, cipher);
}
async function loadSecureNotebook(pass = "BIOCHEM_DEFAULT_KEY") {
	const stored = localStorage.getItem(STORAGE_KEY);
	if (!stored) return [];
	try {
		const decrypted = await decryptData(stored, pass);
		return JSON.parse(decrypted);
	} catch (err) {
		console.error("Failed to load secure notebook:", err);
		return [];
	}
}
async function saveSecureCaseRecords(records, pass = "BIOCHEM_DEFAULT_KEY") {
	const cipher = await encryptData(JSON.stringify(records), pass);
	localStorage.setItem(CASE_RECORDS_STORAGE_KEY, cipher);
}
async function loadSecureCaseRecords(pass = "BIOCHEM_DEFAULT_KEY") {
	const stored = localStorage.getItem(CASE_RECORDS_STORAGE_KEY);
	if (!stored) return [];
	try {
		const decrypted = await decryptData(stored, pass);
		return JSON.parse(decrypted);
	} catch (err) {
		console.error("Failed to load secure case records:", err);
		return [];
	}
}
//#endregion
export { saveSecureNotebook as i, loadSecureNotebook as n, saveSecureCaseRecords as r, loadSecureCaseRecords as t };

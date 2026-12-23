import { t as TISSUE_SALTS } from "./saltsData-BwgCH-IM.js";
var admin_overrides_default = {
	version: 1,
	updatedAt: "2026-12-21T10:02:02.948Z"
};
//#endregion
//#region src/utils/adminOverrides.ts
var ADMIN_OVERRIDES_STORAGE_KEY = "biochem_admin_overrides_v1";
function normalizeOverrides(raw) {
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
	return raw;
}
function loadLocalPreviewOverrides() {
	try {
		const raw = localStorage.getItem(ADMIN_OVERRIDES_STORAGE_KEY);
		if (!raw) return null;
		return normalizeOverrides(JSON.parse(raw));
	} catch {
		return null;
	}
}
function saveLocalPreviewOverrides(payload) {
	const clean = {
		...payload,
		version: 1,
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	localStorage.setItem(ADMIN_OVERRIDES_STORAGE_KEY, JSON.stringify(clean));
}
function clearLocalPreviewOverrides() {
	try {
		localStorage.removeItem(ADMIN_OVERRIDES_STORAGE_KEY);
	} catch {}
}
/**
* Priority order:
* 1. Local browser preview (`localStorage`)
* 2. Bundled `src/data/admin_overrides.json`
* 3. Hardcoded default records (`saltsData.ts`)
*/
function getActiveAdminOverrides() {
	const bundled = normalizeOverrides(admin_overrides_default);
	const local = loadLocalPreviewOverrides();
	if (!local) return bundled;
	return {
		version: local.version ?? bundled.version ?? 1,
		updatedAt: local.updatedAt ?? bundled.updatedAt,
		salts: {
			...bundled.salts || {},
			...local.salts || {}
		},
		customAnnouncements: {
			...bundled.customAnnouncements || {},
			...local.customAnnouncements || {}
		}
	};
}
function getMergedTissueSalts() {
	const overrides = getActiveAdminOverrides();
	if (!overrides.salts) return TISSUE_SALTS;
	return TISSUE_SALTS.map((salt) => {
		const patch = overrides.salts?.[salt.id];
		if (!patch) return salt;
		return {
			...salt,
			tagline: {
				...salt.tagline,
				...patch.tagline || {}
			},
			psychologicalMindProfile: {
				...salt.psychologicalMindProfile,
				...patch.psychologicalMindProfile || {}
			},
			physiologicalAffinity: {
				...salt.physiologicalAffinity,
				...patch.physiologicalAffinity || {}
			},
			ayurvedicDoshicAffinity: {
				...salt.ayurvedicDoshicAffinity,
				...patch.ayurvedicDoshicAffinity || {}
			},
			guidingSymptoms: {
				en: patch.guidingSymptoms?.en ?? salt.guidingSymptoms.en,
				hi: patch.guidingSymptoms?.hi ?? salt.guidingSymptoms.hi,
				pa: patch.guidingSymptoms?.pa ?? salt.guidingSymptoms.pa
			}
		};
	});
}
//#endregion
export { saveLocalPreviewOverrides as i, getActiveAdminOverrides as n, getMergedTissueSalts as r, clearLocalPreviewOverrides as t };

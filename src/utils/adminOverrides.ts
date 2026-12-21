import bundledOverrides from '../data/admin_overrides.json';
import { TissueSalt } from '../types';
import { TISSUE_SALTS } from '../data/saltsData';

export const ADMIN_OVERRIDES_STORAGE_KEY = 'biochem_admin_overrides_v1';

export interface AdminSaltOverride {
  tagline?: Partial<TissueSalt['tagline']>;
  psychologicalMindProfile?: Partial<TissueSalt['psychologicalMindProfile']>;
  physiologicalAffinity?: Partial<TissueSalt['physiologicalAffinity']>;
  ayurvedicDoshicAffinity?: Partial<TissueSalt['ayurvedicDoshicAffinity']>;
  guidingSymptoms?: Partial<TissueSalt['guidingSymptoms']>;
  clinicalNotes?: {
    en?: string;
    hi?: string;
    pa?: string;
  };
}

export interface AdminOverridesPayload {
  version?: number;
  updatedAt?: string;
  salts?: Record<string, AdminSaltOverride>;
  customAnnouncements?: {
    en?: string;
    hi?: string;
    pa?: string;
  };
}

function normalizeOverrides(raw: unknown): AdminOverridesPayload {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {};
  }
  return raw as AdminOverridesPayload;
}

export function loadLocalPreviewOverrides(): AdminOverridesPayload | null {
  try {
    const raw = localStorage.getItem(ADMIN_OVERRIDES_STORAGE_KEY);
    if (!raw) return null;
    return normalizeOverrides(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function saveLocalPreviewOverrides(payload: AdminOverridesPayload): void {
  const clean: AdminOverridesPayload = {
    ...payload,
    version: 1,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(ADMIN_OVERRIDES_STORAGE_KEY, JSON.stringify(clean));
}

export function clearLocalPreviewOverrides(): void {
  try {
    localStorage.removeItem(ADMIN_OVERRIDES_STORAGE_KEY);
  } catch {
    // ignore
  }
}

/**
 * Priority order:
 * 1. Local browser preview (`localStorage`)
 * 2. Bundled `src/data/admin_overrides.json`
 * 3. Hardcoded default records (`saltsData.ts`)
 */
export function getActiveAdminOverrides(): AdminOverridesPayload {
  const bundled = normalizeOverrides(bundledOverrides);
  const local = loadLocalPreviewOverrides();
  if (!local) return bundled;

  return {
    version: local.version ?? bundled.version ?? 1,
    updatedAt: local.updatedAt ?? bundled.updatedAt,
    salts: {
      ...(bundled.salts || {}),
      ...(local.salts || {}),
    },
    customAnnouncements: {
      ...(bundled.customAnnouncements || {}),
      ...(local.customAnnouncements || {}),
    },
  };
}

export function getMergedTissueSalts(): TissueSalt[] {
  const overrides = getActiveAdminOverrides();
  if (!overrides.salts) return TISSUE_SALTS;

  return TISSUE_SALTS.map((salt) => {
    const patch = overrides.salts?.[salt.id];
    if (!patch) return salt;
    return {
      ...salt,
      tagline: {
        ...salt.tagline,
        ...(patch.tagline || {}),
      },
      psychologicalMindProfile: {
        ...salt.psychologicalMindProfile,
        ...(patch.psychologicalMindProfile || {}),
      },
      physiologicalAffinity: {
        ...salt.physiologicalAffinity,
        ...(patch.physiologicalAffinity || {}),
      },
      ayurvedicDoshicAffinity: {
        ...salt.ayurvedicDoshicAffinity,
        ...(patch.ayurvedicDoshicAffinity || {}),
      },
      guidingSymptoms: {
        en: patch.guidingSymptoms?.en ?? salt.guidingSymptoms.en,
        hi: patch.guidingSymptoms?.hi ?? salt.guidingSymptoms.hi,
        pa: patch.guidingSymptoms?.pa ?? salt.guidingSymptoms.pa,
      },
    };
  });
}

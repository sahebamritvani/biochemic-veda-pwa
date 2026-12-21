import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Lock,
  Save,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  UploadCloud,
  CheckCircle2,
  AlertTriangle,
  Eye,
  EyeOff,
  Loader2,
} from 'lucide-react';
import { Language } from '../types';
import { TISSUE_SALTS } from '../data/saltsData';
import {
  AdminOverridesPayload,
  AdminSaltOverride,
  clearLocalPreviewOverrides,
  getActiveAdminOverrides,
  saveLocalPreviewOverrides,
} from '../utils/adminOverrides';

interface VaultAdminProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onOverridesUpdated?: () => void;
}

const ADMIN_PIN = '7777';
const MAX_FAILED_ATTEMPTS = 3;
const LOCKOUT_MS = 60_000;
const LOCKOUT_STORAGE_KEY = 'biochem_admin_lockout_until';
const GITHUB_TOKEN_STORAGE_KEY = 'biochem_github_pat';

function encodeUtf8Base64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export const VaultAdmin: React.FC<VaultAdminProps> = ({
  isOpen,
  onClose,
  lang,
  onOverridesUpdated,
}) => {
  const [pinInput, setPinInput] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutUntil, setLockoutUntil] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(LOCKOUT_STORAGE_KEY) || '0');
      return Number.isFinite(saved) ? saved : 0;
    } catch {
      return 0;
    }
  });
  const [nowTs, setNowTs] = useState(() => Date.now());
  const [pinError, setPinError] = useState<string | null>(null);

  // Salt Override Editor State
  const [selectedSaltId, setSelectedSaltId] = useState<string>(TISSUE_SALTS[0].id);
  const [draftOverrides, setDraftOverrides] = useState<AdminOverridesPayload>(() =>
    getActiveAdminOverrides()
  );
  const [editLang, setEditLang] = useState<Language>(lang);
  const [statusNotice, setStatusNotice] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);

  // Collapsible GitHub Direct Publish Section
  const [githubOpen, setGithubOpen] = useState(false);
  const [ghOwner, setGhOwner] = useState('sahebamritvani');
  const [ghRepo, setGhRepo] = useState('biochemic-veda-pwa');
  const [ghBranch, setGhBranch] = useState('main');
  const [ghPath, setGhPath] = useState('src/data/admin_overrides.json');
  const [ghToken, setGhToken] = useState<string>(() => {
    try {
      return localStorage.getItem(GITHUB_TOKEN_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [showToken, setShowToken] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setDraftOverrides(getActiveAdminOverrides());
    setEditLang(lang);
    setPinError(null);
    setStatusNotice(null);
  }, [isOpen, lang]);

  useEffect(() => {
    if (lockoutUntil <= Date.now()) return;
    const timer = window.setInterval(() => {
      const current = Date.now();
      setNowTs(current);
      if (current >= lockoutUntil) {
        setLockoutUntil(0);
        try {
          localStorage.removeItem(LOCKOUT_STORAGE_KEY);
        } catch {
          // ignore
        }
      }
    }, 500);
    return () => window.clearInterval(timer);
  }, [lockoutUntil]);

  if (!isOpen || typeof document === 'undefined') return null;

  const isLockedOut = lockoutUntil > nowTs;
  const remainingSec = Math.max(0, Math.ceil((lockoutUntil - nowTs) / 1000));

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLockedOut) return;

    if (pinInput.trim() === ADMIN_PIN) {
      setIsUnlocked(true);
      setFailedAttempts(0);
      setPinError(null);
      setPinInput('');
      return;
    }

    const nextFailures = failedAttempts + 1;
    setFailedAttempts(nextFailures);
    setPinInput('');
    if (nextFailures >= MAX_FAILED_ATTEMPTS) {
      const until = Date.now() + LOCKOUT_MS;
      setLockoutUntil(until);
      setNowTs(Date.now());
      setFailedAttempts(0);
      try {
        localStorage.setItem(LOCKOUT_STORAGE_KEY, String(until));
      } catch {
        // ignore
      }
      setPinError('Too many wrong attempts. Locked for 60 seconds.');
    } else {
      setPinError(`Incorrect PIN (${nextFailures}/${MAX_FAILED_ATTEMPTS}).`);
    }
  };

  const baseSalt = TISSUE_SALTS.find((s) => s.id === selectedSaltId) || TISSUE_SALTS[0];
  const currentPatch: AdminSaltOverride = draftOverrides.salts?.[baseSalt.id] || {};

  const currentTagline =
    currentPatch.tagline?.[editLang] ?? baseSalt.tagline[editLang];
  const currentMind =
    currentPatch.psychologicalMindProfile?.[editLang] ??
    baseSalt.psychologicalMindProfile[editLang];
  const currentPhysio =
    currentPatch.physiologicalAffinity?.[editLang] ??
    baseSalt.physiologicalAffinity[editLang];
  const currentAyur =
    currentPatch.ayurvedicDoshicAffinity?.[editLang] ??
    baseSalt.ayurvedicDoshicAffinity[editLang];
  const currentSymptomsText = (
    currentPatch.guidingSymptoms?.[editLang] ?? baseSalt.guidingSymptoms[editLang]
  ).join('\n');

  const updateSaltField = (
    field:
      | 'tagline'
      | 'psychologicalMindProfile'
      | 'physiologicalAffinity'
      | 'ayurvedicDoshicAffinity',
    value: string
  ) => {
    setDraftOverrides((prev) => ({
      ...prev,
      salts: {
        ...(prev.salts || {}),
        [baseSalt.id]: {
          ...(prev.salts?.[baseSalt.id] || {}),
          [field]: {
            ...(prev.salts?.[baseSalt.id]?.[field] || {}),
            [editLang]: value,
          },
        },
      },
    }));
  };

  const updateSymptomsText = (rawText: string) => {
    const lines = rawText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    setDraftOverrides((prev) => ({
      ...prev,
      salts: {
        ...(prev.salts || {}),
        [baseSalt.id]: {
          ...(prev.salts?.[baseSalt.id] || {}),
          guidingSymptoms: {
            ...(prev.salts?.[baseSalt.id]?.guidingSymptoms || {}),
            [editLang]: lines,
          },
        },
      },
    }));
  };

  const handleSaveLocalPreview = () => {
    try {
      saveLocalPreviewOverrides(draftOverrides);
      onOverridesUpdated?.();
      setStatusNotice({
        type: 'success',
        text: 'Local preview overrides applied cleanly in this browser.',
      });
    } catch {
      setStatusNotice({
        type: 'error',
        text: 'Failed to save local preview overrides.',
      });
    }
  };

  const handleResetLocalPreview = () => {
    clearLocalPreviewOverrides();
    setDraftOverrides(getActiveAdminOverrides());
    onOverridesUpdated?.();
    setStatusNotice({
      type: 'info',
      text: 'Local preview cleared. Active data now matches bundled defaults.',
    });
  };

  const handleSaveTokenLocal = (tokenVal: string) => {
    setGhToken(tokenVal);
    try {
      if (tokenVal.trim()) {
        localStorage.setItem(GITHUB_TOKEN_STORAGE_KEY, tokenVal.trim());
      } else {
        localStorage.removeItem(GITHUB_TOKEN_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  };

  const handlePublishToGitHub = async () => {
    const cleanToken = ghToken.trim();
    const cleanOwner = ghOwner.trim();
    const cleanRepo = ghRepo.trim();
    const cleanBranch = ghBranch.trim() || 'main';
    const cleanPath = ghPath.trim() || 'src/data/admin_overrides.json';

    if (!cleanToken) {
      setStatusNotice({
        type: 'error',
        text: 'Please enter a valid GitHub Personal Access Token (ghp_...) first.',
      });
      return;
    }

    setIsPublishing(true);
    setStatusNotice(null);

    try {
      const cleanPayload: AdminOverridesPayload = {
        ...draftOverrides,
        version: 1,
        updatedAt: new Date().toISOString(),
      };
      const jsonString = JSON.stringify(cleanPayload, null, 2) + '\n';
      const contentBase64 = encodeUtf8Base64(jsonString);
      const apiUrl = `https://api.github.com/repos/${encodeURIComponent(cleanOwner)}/${encodeURIComponent(cleanRepo)}/contents/${cleanPath
        .split('/')
        .map((seg) => encodeURIComponent(seg))
        .join('/')}`;

      const headers = {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${cleanToken}`,
        'X-GitHub-Api-Version': '2022-11-28',
      };

      let currentSha: string | undefined;
      const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(cleanBranch)}`, {
        method: 'GET',
        headers,
      });

      if (getRes.ok) {
        const meta = (await getRes.json()) as { sha?: string };
        currentSha = meta.sha;
      } else if (getRes.status !== 404) {
        const errBody = await getRes.json().catch(() => ({}));
        throw new Error(
          typeof errBody?.message === 'string'
            ? `GitHub read failed (${getRes.status}): ${errBody.message}`
            : `GitHub read failed (${getRes.status})`
        );
      }

      const putRes = await fetch(apiUrl, {
        method: 'PUT',
        headers: {
          ...headers,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: `chore(admin): sync admin_overrides.json (${new Date().toISOString()})`,
          content: contentBase64,
          branch: cleanBranch,
          ...(currentSha ? { sha: currentSha } : {}),
        }),
      });

      if (!putRes.ok) {
        const errBody = await putRes.json().catch(() => ({}));
        throw new Error(
          typeof errBody?.message === 'string'
            ? `GitHub commit failed (${putRes.status}): ${errBody.message}`
            : `GitHub commit failed (${putRes.status})`
        );
      }

      saveLocalPreviewOverrides(cleanPayload);
      onOverridesUpdated?.();
      setStatusNotice({
        type: 'success',
        text: `Committed to ${cleanOwner}/${cleanRepo} (${cleanBranch}:${cleanPath}).`,
      });
    } catch (err) {
      setStatusNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'GitHub sync failed.',
      });
    } finally {
      setIsPublishing(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[130] bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[92vh] rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xl flex flex-col overflow-hidden text-[var(--text-main)]">
        {/* Header */}
        <div className="px-4 py-3 border-b border-[var(--border-color)] flex items-center justify-between bg-[var(--bg-card-sub)]">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-amber-600" />
            <h2 className="text-sm sm:text-base font-bold font-serif">
              Clinical Data Manager
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {!isUnlocked ? (
            <form onSubmit={handlePinSubmit} className="max-w-xs mx-auto py-8 space-y-4 text-center">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center mx-auto text-amber-700 dark:text-amber-300">
                <Lock className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold">Enter Administrator PIN</h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Access is restricted to authorized maintainers.
                </p>
              </div>
              <input
                type="password"
                inputMode="numeric"
                maxLength={8}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                disabled={isLockedOut}
                placeholder="••••"
                autoFocus
                className="w-full text-center tracking-[0.4em] font-mono text-lg py-2.5 px-4 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] focus:outline-none focus:border-amber-500"
              />
              {isLockedOut && (
                <div className="text-xs text-rose-700 dark:text-rose-400 font-semibold">
                  Locked out. Retry in {remainingSec}s.
                </div>
              )}
              {pinError && !isLockedOut && (
                <div className="text-xs text-rose-700 dark:text-rose-400 font-semibold">
                  {pinError}
                </div>
              )}
              <button
                type="submit"
                disabled={isLockedOut || !pinInput.trim()}
                className="w-full min-h-[44px] rounded-xl bg-[var(--accent-primary)] text-white text-xs font-bold disabled:opacity-45 cursor-pointer"
              >
                Unlock Editor
              </button>
            </form>
          ) : (
            <>
              {statusNotice && (
                <div
                  className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                    statusNotice.type === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-300'
                      : statusNotice.type === 'error'
                      ? 'bg-rose-500/10 border-rose-500/40 text-rose-800 dark:text-rose-300'
                      : 'bg-amber-500/10 border-amber-500/40 text-amber-800 dark:text-amber-300'
                  }`}
                >
                  {statusNotice.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span className="leading-relaxed">{statusNotice.text}</span>
                </div>
              )}

              {/* Salt Selector + Language Switch */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                    Select Tissue Salt
                  </label>
                  <select
                    value={selectedSaltId}
                    onChange={(e) => setSelectedSaltId(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-semibold"
                  >
                    {TISSUE_SALTS.map((salt) => (
                      <option key={salt.id} value={salt.id}>
                        #{salt.number} {salt.latinName} ({salt.chemicalFormula})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                    Language Layer
                  </label>
                  <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
                    {(['hi', 'pa', 'en'] as Language[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setEditLang(code)}
                        className={`min-h-[32px] rounded-lg text-xs font-bold uppercase cursor-pointer ${
                          editLang === code
                            ? 'bg-amber-600 text-white'
                            : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Editable Fields */}
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                    Tagline ({editLang.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    value={currentTagline}
                    onChange={(e) => updateSaltField('tagline', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                    Psychological / Mind Profile ({editLang.toUpperCase()})
                  </label>
                  <textarea
                    rows={2}
                    value={currentMind}
                    onChange={(e) =>
                      updateSaltField('psychologicalMindProfile', e.target.value)
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                    Physiological Affinity ({editLang.toUpperCase()})
                  </label>
                  <textarea
                    rows={2}
                    value={currentPhysio}
                    onChange={(e) =>
                      updateSaltField('physiologicalAffinity', e.target.value)
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                    Ayurvedic Doshic Affinity ({editLang.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    value={currentAyur}
                    onChange={(e) =>
                      updateSaltField('ayurvedicDoshicAffinity', e.target.value)
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                    Guiding Symptoms (One per line · {editLang.toUpperCase()})
                  </label>
                  <textarea
                    rows={4}
                    value={currentSymptomsText}
                    onChange={(e) => updateSymptomsText(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]"
                  />
                </div>
              </div>

              {/* Local Preview Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveLocalPreview}
                  className="min-h-[42px] px-4 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Local Preview</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetLocalPreview}
                  className="min-h-[42px] px-4 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Local Preview</span>
                </button>
              </div>

              {/* Collapsible Publish to GitHub (Permanent Sync) */}
              <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setGithubOpen((v) => !v)}
                  className="w-full min-h-[48px] px-3.5 py-2.5 flex items-center justify-between text-xs font-bold cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <UploadCloud className="w-4 h-4 text-amber-600" />
                    <span>Publish to GitHub (Permanent Sync)</span>
                  </span>
                  {githubOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>

                {githubOpen && (
                  <div className="p-3.5 pt-1 border-t border-[var(--border-color)] space-y-3 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[11px] text-[var(--text-muted)] mb-1">
                          Owner
                        </label>
                        <input
                          type="text"
                          value={ghOwner}
                          onChange={(e) => setGhOwner(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[var(--text-muted)] mb-1">
                          Repository
                        </label>
                        <input
                          type="text"
                          value={ghRepo}
                          onChange={(e) => setGhRepo(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[var(--text-muted)] mb-1">
                          Branch
                        </label>
                        <input
                          type="text"
                          value={ghBranch}
                          onChange={(e) => setGhBranch(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[var(--text-muted)] mb-1">
                          File Path
                        </label>
                        <input
                          type="text"
                          value={ghPath}
                          readOnly
                          onChange={(e) => setGhPath(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] text-[var(--text-muted)] mb-1">
                        GitHub Personal Access Token (ghp_...)
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type={showToken ? 'text' : 'password'}
                          value={ghToken}
                          onChange={(e) => handleSaveTokenLocal(e.target.value)}
                          placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                          className="flex-1 px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => setShowToken((v) => !v)}
                          className="min-w-[40px] min-h-[38px] rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center justify-center cursor-pointer"
                          aria-label={showToken ? 'Hide token' : 'Show token'}
                        >
                          {showToken ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={isPublishing}
                      onClick={handlePublishToGitHub}
                      className="w-full min-h-[44px] px-4 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55"
                    >
                      {isPublishing ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Committing to GitHub...</span>
                        </>
                      ) : (
                        <>
                          <UploadCloud className="w-4 h-4" />
                          <span>Commit & Sync to GitHub</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default VaultAdmin;

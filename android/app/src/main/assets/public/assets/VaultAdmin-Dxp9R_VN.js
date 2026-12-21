import { n as ChevronDown, t as ChevronUp } from "./chevron-up-B1c0z4zt.js";
import { t as CircleCheck } from "./circle-check-DxSTF2Dg.js";
import { t as Lock } from "./lock-CZNvT_0u.js";
import { t as RotateCcw } from "./rotate-ccw-06EYZHTo.js";
import { t as Save } from "./save-6PekrfBN.js";
import { t as TriangleAlert } from "./triangle-alert-DGE7Bt4S.js";
import { C as require_react_dom, S as createLucideIcon, T as __toESM, f as LoaderCircle, m as Eye, n as X, t as require_jsx_runtime, w as require_react } from "./index-D1FZvBxr.js";
import { t as TISSUE_SALTS } from "./saltsData-BwgCH-IM.js";
import { i as saveLocalPreviewOverrides, n as getActiveAdminOverrides, t as clearLocalPreviewOverrides } from "./adminOverrides-CzkJwmeQ.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CloudUpload = createLucideIcon("cloud-upload", [
	["path", {
		d: "M12 13v8",
		key: "1l5pq0"
	}],
	["path", {
		d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",
		key: "1pljnt"
	}],
	["path", {
		d: "m8 17 4-4 4 4",
		key: "1quai1"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var EyeOff = createLucideIcon("eye-off", [
	["path", {
		d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
		key: "ct8e1f"
	}],
	["path", {
		d: "M14.084 14.158a3 3 0 0 1-4.242-4.242",
		key: "151rxh"
	}],
	["path", {
		d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
		key: "13bj9a"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}]
]);
//#endregion
//#region src/components/VaultAdmin.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
var ADMIN_PIN = "7777";
var MAX_FAILED_ATTEMPTS = 3;
var LOCKOUT_MS = 6e4;
var LOCKOUT_STORAGE_KEY = "biochem_admin_lockout_until";
var GITHUB_TOKEN_STORAGE_KEY = "biochem_github_pat";
function encodeUtf8Base64(text) {
	const bytes = new TextEncoder().encode(text);
	let binary = "";
	for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
	return btoa(binary);
}
var VaultAdmin = ({ isOpen, onClose, lang, onOverridesUpdated }) => {
	const [pinInput, setPinInput] = (0, import_react.useState)("");
	const [isUnlocked, setIsUnlocked] = (0, import_react.useState)(false);
	const [failedAttempts, setFailedAttempts] = (0, import_react.useState)(0);
	const [lockoutUntil, setLockoutUntil] = (0, import_react.useState)(() => {
		try {
			const saved = Number(localStorage.getItem(LOCKOUT_STORAGE_KEY) || "0");
			return Number.isFinite(saved) ? saved : 0;
		} catch {
			return 0;
		}
	});
	const [nowTs, setNowTs] = (0, import_react.useState)(() => Date.now());
	const [pinError, setPinError] = (0, import_react.useState)(null);
	const [selectedSaltId, setSelectedSaltId] = (0, import_react.useState)(TISSUE_SALTS[0].id);
	const [draftOverrides, setDraftOverrides] = (0, import_react.useState)(() => getActiveAdminOverrides());
	const [editLang, setEditLang] = (0, import_react.useState)(lang);
	const [statusNotice, setStatusNotice] = (0, import_react.useState)(null);
	const [githubOpen, setGithubOpen] = (0, import_react.useState)(false);
	const [ghOwner, setGhOwner] = (0, import_react.useState)("sahebamritvani");
	const [ghRepo, setGhRepo] = (0, import_react.useState)("biochemic-veda-pwa");
	const [ghBranch, setGhBranch] = (0, import_react.useState)("main");
	const [ghPath, setGhPath] = (0, import_react.useState)("src/data/admin_overrides.json");
	const [ghToken, setGhToken] = (0, import_react.useState)(() => {
		try {
			return localStorage.getItem(GITHUB_TOKEN_STORAGE_KEY) || "";
		} catch {
			return "";
		}
	});
	const [showToken, setShowToken] = (0, import_react.useState)(false);
	const [isPublishing, setIsPublishing] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		setDraftOverrides(getActiveAdminOverrides());
		setEditLang(lang);
		setPinError(null);
		setStatusNotice(null);
	}, [isOpen, lang]);
	(0, import_react.useEffect)(() => {
		if (lockoutUntil <= Date.now()) return;
		const timer = window.setInterval(() => {
			const current = Date.now();
			setNowTs(current);
			if (current >= lockoutUntil) {
				setLockoutUntil(0);
				try {
					localStorage.removeItem(LOCKOUT_STORAGE_KEY);
				} catch {}
			}
		}, 500);
		return () => window.clearInterval(timer);
	}, [lockoutUntil]);
	if (!isOpen || typeof document === "undefined") return null;
	const isLockedOut = lockoutUntil > nowTs;
	const remainingSec = Math.max(0, Math.ceil((lockoutUntil - nowTs) / 1e3));
	const handlePinSubmit = (e) => {
		e.preventDefault();
		if (isLockedOut) return;
		if (pinInput.trim() === ADMIN_PIN) {
			setIsUnlocked(true);
			setFailedAttempts(0);
			setPinError(null);
			setPinInput("");
			return;
		}
		const nextFailures = failedAttempts + 1;
		setFailedAttempts(nextFailures);
		setPinInput("");
		if (nextFailures >= MAX_FAILED_ATTEMPTS) {
			const until = Date.now() + LOCKOUT_MS;
			setLockoutUntil(until);
			setNowTs(Date.now());
			setFailedAttempts(0);
			try {
				localStorage.setItem(LOCKOUT_STORAGE_KEY, String(until));
			} catch {}
			setPinError("Too many wrong attempts. Locked for 60 seconds.");
		} else setPinError(`Incorrect PIN (${nextFailures}/${MAX_FAILED_ATTEMPTS}).`);
	};
	const baseSalt = TISSUE_SALTS.find((s) => s.id === selectedSaltId) || TISSUE_SALTS[0];
	const currentPatch = draftOverrides.salts?.[baseSalt.id] || {};
	const currentTagline = currentPatch.tagline?.[editLang] ?? baseSalt.tagline[editLang];
	const currentMind = currentPatch.psychologicalMindProfile?.[editLang] ?? baseSalt.psychologicalMindProfile[editLang];
	const currentPhysio = currentPatch.physiologicalAffinity?.[editLang] ?? baseSalt.physiologicalAffinity[editLang];
	const currentAyur = currentPatch.ayurvedicDoshicAffinity?.[editLang] ?? baseSalt.ayurvedicDoshicAffinity[editLang];
	const currentSymptomsText = (currentPatch.guidingSymptoms?.[editLang] ?? baseSalt.guidingSymptoms[editLang]).join("\n");
	const updateSaltField = (field, value) => {
		setDraftOverrides((prev) => ({
			...prev,
			salts: {
				...prev.salts || {},
				[baseSalt.id]: {
					...prev.salts?.[baseSalt.id] || {},
					[field]: {
						...prev.salts?.[baseSalt.id]?.[field] || {},
						[editLang]: value
					}
				}
			}
		}));
	};
	const updateSymptomsText = (rawText) => {
		const lines = rawText.split("\n").map((line) => line.trim()).filter(Boolean);
		setDraftOverrides((prev) => ({
			...prev,
			salts: {
				...prev.salts || {},
				[baseSalt.id]: {
					...prev.salts?.[baseSalt.id] || {},
					guidingSymptoms: {
						...prev.salts?.[baseSalt.id]?.guidingSymptoms || {},
						[editLang]: lines
					}
				}
			}
		}));
	};
	const handleSaveLocalPreview = () => {
		try {
			saveLocalPreviewOverrides(draftOverrides);
			onOverridesUpdated?.();
			setStatusNotice({
				type: "success",
				text: "Local preview overrides applied cleanly in this browser."
			});
		} catch {
			setStatusNotice({
				type: "error",
				text: "Failed to save local preview overrides."
			});
		}
	};
	const handleResetLocalPreview = () => {
		clearLocalPreviewOverrides();
		setDraftOverrides(getActiveAdminOverrides());
		onOverridesUpdated?.();
		setStatusNotice({
			type: "info",
			text: "Local preview cleared. Active data now matches bundled defaults."
		});
	};
	const handleSaveTokenLocal = (tokenVal) => {
		setGhToken(tokenVal);
		try {
			if (tokenVal.trim()) localStorage.setItem(GITHUB_TOKEN_STORAGE_KEY, tokenVal.trim());
			else localStorage.removeItem(GITHUB_TOKEN_STORAGE_KEY);
		} catch {}
	};
	const handlePublishToGitHub = async () => {
		const cleanToken = ghToken.trim();
		const cleanOwner = ghOwner.trim();
		const cleanRepo = ghRepo.trim();
		const cleanBranch = ghBranch.trim() || "main";
		const cleanPath = ghPath.trim() || "src/data/admin_overrides.json";
		if (!cleanToken) {
			setStatusNotice({
				type: "error",
				text: "Please enter a valid GitHub Personal Access Token (ghp_...) first."
			});
			return;
		}
		setIsPublishing(true);
		setStatusNotice(null);
		try {
			const cleanPayload = {
				...draftOverrides,
				version: 1,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			const contentBase64 = encodeUtf8Base64(JSON.stringify(cleanPayload, null, 2) + "\n");
			const apiUrl = `https://api.github.com/repos/${encodeURIComponent(cleanOwner)}/${encodeURIComponent(cleanRepo)}/contents/${cleanPath.split("/").map((seg) => encodeURIComponent(seg)).join("/")}`;
			const headers = {
				Accept: "application/vnd.github+json",
				Authorization: `Bearer ${cleanToken}`,
				"X-GitHub-Api-Version": "2022-11-28"
			};
			let currentSha;
			const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(cleanBranch)}`, {
				method: "GET",
				headers
			});
			if (getRes.ok) currentSha = (await getRes.json()).sha;
			else if (getRes.status !== 404) {
				const errBody = await getRes.json().catch(() => ({}));
				throw new Error(typeof errBody?.message === "string" ? `GitHub read failed (${getRes.status}): ${errBody.message}` : `GitHub read failed (${getRes.status})`);
			}
			const putRes = await fetch(apiUrl, {
				method: "PUT",
				headers: {
					...headers,
					"Content-Type": "application/json"
				},
				body: JSON.stringify({
					message: `chore(admin): sync admin_overrides.json (${(/* @__PURE__ */ new Date()).toISOString()})`,
					content: contentBase64,
					branch: cleanBranch,
					...currentSha ? { sha: currentSha } : {}
				})
			});
			if (!putRes.ok) {
				const errBody = await putRes.json().catch(() => ({}));
				throw new Error(typeof errBody?.message === "string" ? `GitHub commit failed (${putRes.status}): ${errBody.message}` : `GitHub commit failed (${putRes.status})`);
			}
			saveLocalPreviewOverrides(cleanPayload);
			onOverridesUpdated?.();
			setStatusNotice({
				type: "success",
				text: `Committed to ${cleanOwner}/${cleanRepo} (${cleanBranch}:${cleanPath}).`
			});
		} catch (err) {
			setStatusNotice({
				type: "error",
				text: err instanceof Error ? err.message : "GitHub sync failed."
			});
		} finally {
			setIsPublishing(false);
		}
	};
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[130] bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4",
		onClick: (e) => {
			if (e.target === e.currentTarget) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-2xl max-h-[92vh] rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xl flex flex-col overflow-hidden text-[var(--text-main)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-3 border-b border-[var(--border-color)] flex items-center justify-between bg-[var(--bg-card-sub)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm sm:text-base font-bold font-serif",
						children: "Clinical Data Manager"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "min-w-[40px] min-h-[40px] rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer",
					"aria-label": "Close",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 overflow-y-auto p-4 space-y-4",
				children: !isUnlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handlePinSubmit,
					className: "max-w-xs mx-auto py-8 space-y-4 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center mx-auto text-amber-700 dark:text-amber-300",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-6 h-6" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold",
								children: "Enter Administrator PIN"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[var(--text-muted)]",
								children: "Access is restricted to authorized maintainers."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							inputMode: "numeric",
							maxLength: 8,
							value: pinInput,
							onChange: (e) => setPinInput(e.target.value),
							disabled: isLockedOut,
							placeholder: "••••",
							autoFocus: true,
							className: "w-full text-center tracking-[0.4em] font-mono text-lg py-2.5 px-4 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] focus:outline-none focus:border-amber-500"
						}),
						isLockedOut && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-rose-700 dark:text-rose-400 font-semibold",
							children: [
								"Locked out. Retry in ",
								remainingSec,
								"s."
							]
						}),
						pinError && !isLockedOut && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-rose-700 dark:text-rose-400 font-semibold",
							children: pinError
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: isLockedOut || !pinInput.trim(),
							className: "w-full min-h-[44px] rounded-xl bg-[var(--accent-primary)] text-white text-xs font-bold disabled:opacity-45 cursor-pointer",
							children: "Unlock Editor"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					statusNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `p-3 rounded-xl border text-xs flex items-start gap-2 ${statusNotice.type === "success" ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-300" : statusNotice.type === "error" ? "bg-rose-500/10 border-rose-500/40 text-rose-800 dark:text-rose-300" : "bg-amber-500/10 border-amber-500/40 text-amber-800 dark:text-amber-300"}`,
						children: [statusNotice.type === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0 mt-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "leading-relaxed",
							children: statusNotice.text
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-semibold text-[var(--text-muted)] mb-1",
								children: "Select Tissue Salt"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: selectedSaltId,
								onChange: (e) => setSelectedSaltId(e.target.value),
								className: "w-full min-h-[42px] px-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-semibold",
								children: TISSUE_SALTS.map((salt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: salt.id,
									children: [
										"#",
										salt.number,
										" ",
										salt.latinName,
										" (",
										salt.chemicalFormula,
										")"
									]
								}, salt.id))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-semibold text-[var(--text-muted)] mb-1",
							children: "Language Layer"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-1 p-1 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]",
							children: [
								"hi",
								"pa",
								"en"
							].map((code) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditLang(code),
								className: `min-h-[32px] rounded-lg text-xs font-bold uppercase cursor-pointer ${editLang === code ? "bg-amber-600 text-white" : "text-[var(--text-muted)]"}`,
								children: code
							}, code))
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-[11px] font-semibold text-[var(--text-muted)] mb-1",
								children: [
									"Tagline (",
									editLang.toUpperCase(),
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: currentTagline,
								onChange: (e) => updateSaltField("tagline", e.target.value),
								className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-[11px] font-semibold text-[var(--text-muted)] mb-1",
								children: [
									"Psychological / Mind Profile (",
									editLang.toUpperCase(),
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 2,
								value: currentMind,
								onChange: (e) => updateSaltField("psychologicalMindProfile", e.target.value),
								className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-[11px] font-semibold text-[var(--text-muted)] mb-1",
								children: [
									"Physiological Affinity (",
									editLang.toUpperCase(),
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 2,
								value: currentPhysio,
								onChange: (e) => updateSaltField("physiologicalAffinity", e.target.value),
								className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-[11px] font-semibold text-[var(--text-muted)] mb-1",
								children: [
									"Ayurvedic Doshic Affinity (",
									editLang.toUpperCase(),
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: currentAyur,
								onChange: (e) => updateSaltField("ayurvedicDoshicAffinity", e.target.value),
								className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-[11px] font-semibold text-[var(--text-muted)] mb-1",
								children: [
									"Guiding Symptoms (One per line · ",
									editLang.toUpperCase(),
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 4,
								value: currentSymptomsText,
								onChange: (e) => updateSymptomsText(e.target.value),
								className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]"
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleSaveLocalPreview,
							className: "min-h-[42px] px-4 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Local Preview" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleResetLocalPreview,
							className: "min-h-[42px] px-4 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-semibold flex items-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset Local Preview" })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setGithubOpen((v) => !v),
							className: "w-full min-h-[48px] px-3.5 py-2.5 flex items-center justify-between text-xs font-bold cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "w-4 h-4 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Publish to GitHub (Permanent Sync)" })]
							}), githubOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4" })]
						}), githubOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 pt-1 border-t border-[var(--border-color)] space-y-3 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] text-[var(--text-muted)] mb-1",
											children: "Owner"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: ghOwner,
											onChange: (e) => setGhOwner(e.target.value),
											className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] font-mono"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] text-[var(--text-muted)] mb-1",
											children: "Repository"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: ghRepo,
											onChange: (e) => setGhRepo(e.target.value),
											className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] font-mono"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] text-[var(--text-muted)] mb-1",
											children: "Branch"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: ghBranch,
											onChange: (e) => setGhBranch(e.target.value),
											className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] font-mono"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] text-[var(--text-muted)] mb-1",
											children: "File Path"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: ghPath,
											readOnly: true,
											onChange: (e) => setGhPath(e.target.value),
											className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] font-mono"
										})] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] text-[var(--text-muted)] mb-1",
									children: "GitHub Personal Access Token (ghp_...)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: showToken ? "text" : "password",
										value: ghToken,
										onChange: (e) => handleSaveTokenLocal(e.target.value),
										placeholder: "ghp_xxxxxxxxxxxxxxxxxxxx",
										className: "flex-1 px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] font-mono"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowToken((v) => !v),
										className: "min-w-[40px] min-h-[38px] rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center justify-center cursor-pointer",
										"aria-label": showToken ? "Hide token" : "Show token",
										children: showToken ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isPublishing,
									onClick: handlePublishToGitHub,
									className: "w-full min-h-[44px] px-4 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55",
									children: isPublishing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Committing to GitHub..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Commit & Sync to GitHub" })] })
								})
							]
						})]
					})
				] })
			})]
		})
	}), document.body);
};
//#endregion
export { VaultAdmin, VaultAdmin as default };

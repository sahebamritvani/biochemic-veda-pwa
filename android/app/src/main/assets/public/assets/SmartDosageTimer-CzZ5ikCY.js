import { t as BookmarkPlus } from "./bookmark-plus-BCM4NKFM.js";
import { t as Play } from "./play-Ckejz_sQ.js";
import { t as RotateCcw } from "./rotate-ccw-06EYZHTo.js";
import { S as createLucideIcon, T as __toESM, t as require_jsx_runtime, w as require_react, y as Check } from "./index-D1FZvBxr.js";
import { t as TISSUE_SALTS } from "./saltsData-BwgCH-IM.js";
import { i as saveSecureNotebook, n as loadSecureNotebook } from "./crypto-B0uzFsvM.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Coffee = createLucideIcon("coffee", [
	["path", {
		d: "M10 2v2",
		key: "7u0qdc"
	}],
	["path", {
		d: "M14 2v2",
		key: "6buw04"
	}],
	["path", {
		d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",
		key: "pwadti"
	}],
	["path", {
		d: "M6 2v2",
		key: "colzsn"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Timer = createLucideIcon("timer", [
	["line", {
		x1: "10",
		x2: "14",
		y1: "2",
		y2: "2",
		key: "14vaq8"
	}],
	["line", {
		x1: "12",
		x2: "15",
		y1: "14",
		y2: "11",
		key: "17fdiu"
	}],
	["circle", {
		cx: "12",
		cy: "14",
		r: "8",
		key: "1e1u0o"
	}]
]);
//#endregion
//#region src/components/SmartDosageTimer.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var SmartDosageTimer = ({ lang, playChime, onLogged }) => {
	const [selectedSaltId, setSelectedSaltId] = (0, import_react.useState)("ferr-phos");
	const [phase, setPhase] = (0, import_react.useState)("idle");
	const [secondsLeft, setSecondsLeft] = (0, import_react.useState)(45);
	const [loggedNotice, setLoggedNotice] = (0, import_react.useState)(false);
	const timerRef = (0, import_react.useRef)(null);
	const stopTimer = () => {
		if (timerRef.current !== null) {
			window.clearInterval(timerRef.current);
			timerRef.current = null;
		}
	};
	(0, import_react.useEffect)(() => {
		return () => stopTimer();
	}, []);
	const startPhase = (nextPhase, durationSeconds) => {
		stopTimer();
		setPhase(nextPhase);
		setSecondsLeft(durationSeconds);
		playChime?.();
		timerRef.current = window.setInterval(() => {
			setSecondsLeft((prev) => {
				if (prev <= 1) {
					stopTimer();
					playChime?.();
					setPhase(nextPhase === "dissolve" ? "done" : "idle");
					return 0;
				}
				return prev - 1;
			});
		}, 1e3);
	};
	const handleReset = () => {
		stopTimer();
		setPhase("idle");
		setSecondsLeft(45);
	};
	const handleOneTapLog = async () => {
		try {
			const salt = TISSUE_SALTS.find((s) => s.id === selectedSaltId);
			const entry = {
				id: "dose_" + Date.now(),
				patientName: lang === "hi" ? "दैनिक खुराक लॉग" : lang === "pa" ? "ਰੋਜ਼ਾਨਾ ਖੁਰਾਕ" : "Daily Dose Log",
				age: 30,
				gender: "Adult",
				primaryComplaint: `Smart Timer Dose: ${salt ? salt.latinName : selectedSaltId}`,
				saltId: selectedSaltId,
				potency: "6X",
				frequency: "Logged dose",
				dosageInstructions: "Dissolved sublingually (45s timer); 15 min spacing from food/tea/coffee.",
				followUpNotes: `Logged via Smart Dosage Timer at ${(/* @__PURE__ */ new Date()).toLocaleTimeString()}`,
				consultationDate: (/* @__PURE__ */ new Date()).toLocaleDateString(lang === "hi" ? "hi-IN" : lang === "pa" ? "pa-IN" : "en-US", {
					year: "numeric",
					month: "short",
					day: "numeric"
				}),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
				doseLogs: [{
					timestamp: (/* @__PURE__ */ new Date()).toISOString(),
					note: "45s dissolve completed"
				}]
			};
			const existing = await loadSecureNotebook() || [];
			await saveSecureNotebook([entry, ...existing]);
			setLoggedNotice(true);
			playChime?.();
			onLogged?.();
			setTimeout(() => setLoggedNotice(false), 3e3);
		} catch {}
	};
	const formatTime = (s) => {
		const mins = Math.floor(s / 60);
		const secs = s % 60;
		return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
	};
	const t = {
		en: {
			heading: "Smart Dosage & Spacing Timer",
			sub: "45-sec sublingual dissolve with 528 Hz chime + 15-min food/tea/coffee gap",
			startDissolve: "Start 45s Dissolve",
			startSpacing: "15m Food/Tea Gap",
			reset: "Reset",
			logBtn: "1-Tap Log Dose",
			logged: "Logged!",
			dissolveLabel: "Let tablets dissolve slowly under the tongue...",
			spacingLabel: "Wait before tea, coffee, mint, or meals...",
			doneLabel: "Dissolve complete! Now wait 15 min before food or tea."
		},
		hi: {
			heading: "स्मार्ट खुराक एवं अंतराल टाइमर",
			sub: "४५ सेकंड जीभ के नीचे घोलने का टाइमर (528 Hz घंटी) + १५ मिनट भोजन/चाय अंतराल",
			startDissolve: "४५ से. घोलें",
			startSpacing: "१५ मि. अंतराल",
			reset: "रीसेट",
			logBtn: "१-टैप लॉग करें",
			logged: "दर्ज हुआ!",
			dissolveLabel: "गोलियों को जीभ के नीचे धीरे-धीरे घुलने दें...",
			spacingLabel: "चाय, कॉफी, पुदीना या भोजन से पूर्व प्रतीक्षा करें...",
			doneLabel: "खुराक पूरी हुई! अब १५ मिनट भोजन/चाय न लें।"
		},
		pa: {
			heading: "ਸਮਾਰਟ ਖੁਰਾਕ ਤੇ ਵਕਫਾ ਟਾਈਮਰ",
			sub: "45 ਸਕਿੰਟ ਜੀਭ ਹੇਠ ਘੋਲਣ ਦਾ ਟਾਈਮਰ + 15 ਮਿੰਟ ਚਾਹ/ਖਾਣਾ ਵਕਫਾ",
			startDissolve: "45 ਸਕਿੰਟ ਘੋਲੋ",
			startSpacing: "15 ਮਿ. ਵਕਫਾ",
			reset: "ਰੀਸੈੱਟ",
			logBtn: "1-ਟੈਪ ਲੌਗ",
			logged: "ਦਰਜ ਹੋਇਆ!",
			dissolveLabel: "ਗੋਲੀਆਂ ਨੂੰ ਜੀਭ ਹੇਠ ਹੌਲੀ-ਹੌਲੀ ਘੁਲਣ ਦਿਓ...",
			spacingLabel: "ਚਾਹ, ਕੌਫੀ ਜਾਂ ਖਾਣੇ ਤੋਂ ਪਹਿਲਾਂ ਉਡੀਕ ਕਰੋ...",
			doneLabel: "ਪੂਰਾ ਹੋਇਆ! ਹੁਣ 15 ਮਿੰਟ ਖਾਣਾ/ਚਾਹ ਨਾ ਲਓ।"
		}
	}[lang];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": t.heading,
		className: "rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-4 space-y-3 mb-4 no-print",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "text-sm sm:text-base font-bold font-serif text-[var(--text-main)] flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.heading })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-[var(--text-muted)] mt-0.5",
					children: t.sub
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xl sm:text-2xl font-mono font-bold tabular-nums text-amber-800 dark:text-amber-300 shrink-0",
					children: formatTime(secondsLeft)
				})]
			}),
			phase !== "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-3 py-2",
				children: phase === "dissolve" ? t.dissolveLabel : phase === "spacing" ? t.spacingLabel : t.doneLabel
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row gap-2 items-stretch sm:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					value: selectedSaltId,
					onChange: (e) => setSelectedSaltId(e.target.value),
					"aria-label": "Select salt for dose timer",
					className: "min-h-[42px] px-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs text-[var(--text-main)] flex-1",
					children: TISSUE_SALTS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
						value: s.id,
						children: [
							"#",
							s.number,
							" ",
							s.latinName
						]
					}, s.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => startPhase("dissolve", 45),
							className: "min-h-[42px] px-3 rounded-xl bg-[var(--accent-primary)] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.startDissolve })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => startPhase("spacing", 900),
							className: "min-h-[42px] px-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-xs font-semibold flex items-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coffee, { className: "w-3.5 h-3.5 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.startSpacing })]
						}),
						phase !== "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleReset,
							className: "min-h-[42px] px-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)] text-xs flex items-center cursor-pointer",
							"aria-label": t.reset,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleOneTapLog,
							className: `min-h-[42px] px-3 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${loggedNotice ? "bg-emerald-700 text-white" : "bg-amber-500/15 text-amber-900 dark:text-amber-200 border border-amber-500/30"}`,
							children: [loggedNotice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPlus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: loggedNotice ? t.logged : t.logBtn })]
						})
					]
				})]
			})
		]
	});
};
//#endregion
export { SmartDosageTimer };

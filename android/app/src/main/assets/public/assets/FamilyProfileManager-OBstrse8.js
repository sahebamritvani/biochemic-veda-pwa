import { t as Calendar } from "./calendar-Dq3s_614.js";
import { n as EmergencySafetyBanner } from "./EmergencySafetyBanner-BscKGa67.js";
import { t as Plus } from "./plus-BklZ2PwQ.js";
import { t as Printer } from "./printer-MbREwc0T.js";
import { t as Trash2 } from "./trash-2-BVXWwK4N.js";
import { C as createLucideIcon, E as require_react, O as __toESM, b as Check, t as require_jsx_runtime, u as ShieldCheck, x as BookOpen } from "./index-BnaN3X8C.js";
import { t as TISSUE_SALTS } from "./saltsData-BwgCH-IM.js";
import { i as calculateZodiacSaltFromDob } from "./holisticSaltsData-Dy0TqMZT.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Users = createLucideIcon("users", [
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["path", {
		d: "M16 3.128a4 4 0 0 1 0 7.744",
		key: "16gr8j"
	}],
	["path", {
		d: "M22 21v-2a4 4 0 0 0-3-3.87",
		key: "kshegd"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}]
]);
//#endregion
//#region src/components/FamilyProfileManager.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var STORAGE_KEY = "biochemic_family_profiles_v1";
var ACTIVE_KEY = "biochemic_active_family_member_id";
function getDefaultDosageByGroup(group, lang) {
	return {
		infant: {
			en: "Infant (0–2 yrs): 1–2 tablets FULLY DISSOLVED in boiled, cooled water (never dry!). Consult pediatrician.",
			hi: "शिशु (०–२ वर्ष): १–२ गोलियां उबालकर ठंडे किए स्वच्छ पानी में पूर्णतः घोलकर ही दें (सूखी गोली कभी न दें)।",
			pa: "ਸ਼ਿਸ਼ੂ (0–2 ਸਾਲ): 1–2 ਗੋਲੀਆਂ ਉਬਾਲ ਕੇ ਠੰਢੇ ਕੀਤੇ ਪਾਣੀ ਵਿੱਚ ਪੂਰੀ ਤਰ੍ਹਾਂ ਘੋਲ ਕੇ ਹੀ ਦਿਓ।"
		},
		child: {
			en: "Child (2–12 yrs): 2 tablets (dissolved in warm water for ages 2–5), 2–3 times daily.",
			hi: "बालक (२–१२ वर्ष): २ गोलियां (२–५ वर्ष हेतु पानी में घोलकर), दिन में २–३ बार।",
			pa: "ਬੱਚੇ (2–12 ਸਾਲ): 2 ਗੋਲੀਆਂ (2–5 ਸਾਲ ਲਈ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ), ਦਿਨ ਵਿੱਚ 2–3 ਵਾਰ।"
		},
		adult: {
			en: "Adult (13–59 yrs): 4 tablets dissolved slowly under tongue or in warm water, 3 times daily.",
			hi: "वयस्क (१३–५९ वर्ष): ४ गोलियां जीभ के नीचे घोलें या गुनगुने पानी में, दिन में ३ बार।",
			pa: "ਬਾਲਗ (13–59 ਸਾਲ): 4 ਗੋਲੀਆਂ ਜੀਭ ਹੇਠਾਂ ਜਾਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ, ਦਿਨ ਵਿੱਚ 3 ਵਾਰ।"
		},
		senior: {
			en: "Senior (60+ yrs): 3–4 tablets dissolved gently in warm water, 2–3 times daily. Review with physician alongside regular meds.",
			hi: "वरिष्ठ (६०+ वर्ष): ३–४ गोलियां गुनगुने पानी में घोलकर दिन में २–३ बार। नियमित दवाओं के साथ डॉक्टर से जांच कराएं।",
			pa: "ਬਜ਼ੁਰਗ (60+ ਸਾਲ): 3–4 ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ, ਦਿਨ ਵਿੱਚ 2–3 ਵਾਰ।"
		}
	}[group][lang];
}
var FamilyProfileManager = ({ lang, onNavigateVault, playChime }) => {
	const [members, setMembers] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem(STORAGE_KEY);
			if (saved) {
				const parsed = JSON.parse(saved);
				if (Array.isArray(parsed) && parsed.length > 0) return parsed;
			}
		} catch {}
		return [{
			id: "mem_default",
			name: "Primary Member",
			ageGroup: "adult",
			ageYears: 32
		}];
	});
	const [activeId, setActiveId] = (0, import_react.useState)(() => {
		try {
			return localStorage.getItem(ACTIVE_KEY) || "mem_default";
		} catch {
			return "mem_default";
		}
	});
	const [showAdd, setShowAdd] = (0, import_react.useState)(false);
	const [newName, setNewName] = (0, import_react.useState)("");
	const [newGroup, setNewGroup] = (0, import_react.useState)("adult");
	const [newAge, setNewAge] = (0, import_react.useState)("30");
	const [newDob, setNewDob] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
			localStorage.setItem(ACTIVE_KEY, activeId);
		} catch {}
	}, [members, activeId]);
	const activeMember = members.find((m) => m.id === activeId) || members[0];
	const zodiacMatch = activeMember?.dob ? calculateZodiacSaltFromDob(activeMember.dob) : null;
	const birthSalt = zodiacMatch ? TISSUE_SALTS.find((s) => s.id === zodiacMatch.saltId) : null;
	const t = {
		en: {
			heading: "Multi-Member Family Profiles",
			sub: "Quickly switch between Infant, Child, Adult, and Senior members for age-appropriate dosage guidance",
			addBtn: "Add Member",
			namePh: "Member name (e.g., Aarav, Maa, Dadaji)",
			saveBtn: "Save Member",
			cancelBtn: "Cancel",
			activeLabel: "Active Dosage Guidance:",
			birthSaltLabel: "Traditional DOB Cell Salt:",
			printBtn: "Print / Save Practitioner Summary PDF",
			printNote: "Private locked Caregiver Journal entries are excluded automatically for your privacy.",
			groups: {
				infant: "Infant (0–2)",
				child: "Child (2–12)",
				adult: "Adult (13–59)",
				senior: "Senior (60+)"
			}
		},
		hi: {
			heading: "परिवार सदस्य प्रोफाइल (Multi-Member)",
			sub: "शिशु, बालक, वयस्क और वरिष्ठ सदस्यों के लिए आयु-अनुसार सुरक्षित मात्रा मार्गदर्शन",
			addBtn: "सदस्य जोड़ें",
			namePh: "सदस्य का नाम (जैसे आरव, माताजी, दादाजी)",
			saveBtn: "सहेजें",
			cancelBtn: "रद्द करें",
			activeLabel: "सक्रिय आयु-अनुसार मात्रा संदर्भ:",
			birthSaltLabel: "जन्मतिथि अनुसार जन्म लवण:",
			printBtn: "चिकित्सक सारांश प्रिंट / PDF सहेजें",
			printNote: "आपकी गोपनीयता हेतु लॉक की गई निजी दैनिकी प्रविष्टियां इसमें शामिल नहीं होतीं।",
			groups: {
				infant: "शिशु (0–2)",
				child: "बालक (2–12)",
				adult: "वयस्क (13–59)",
				senior: "वरिष्ठ (60+)"
			}
		},
		pa: {
			heading: "ਪਰਿਵਾਰਕ ਮੈਂਬਰ ਪ੍ਰੋਫਾਈਲ",
			sub: "ਸ਼ਿਸ਼ੂ, ਬੱਚੇ, ਬਾਲਗ ਤੇ ਬਜ਼ੁਰਗਾਂ ਲਈ ਉਮਰ ਅਨੁਸਾਰ ਸੁਰੱਖਿਅਤ ਖੁਰਾਕ ਜਾਣਕਾਰੀ",
			addBtn: "ਮੈਂਬਰ ਸ਼ਾਮਲ ਕਰੋ",
			namePh: "ਨਾਮ (ਜਿਵੇਂ ਆਰਵ, ਮਾਤਾ ਜੀ, ਦਾਦਾ ਜੀ)",
			saveBtn: "ਸੇਵ ਕਰੋ",
			cancelBtn: "ਰੱਦ ਕਰੋ",
			activeLabel: "ਉਮਰ ਅਨੁਸਾਰ ਖੁਰਾਕ ਜਾਣਕਾਰੀ:",
			birthSaltLabel: "ਜਨਮ ਤਾਰੀਖ ਅਨੁਸਾਰ ਜਨਮ ਲੂਣ:",
			printBtn: "ਡਾਕਟਰੀ ਸਾਰ ਪ੍ਰਿੰਟ / PDF ਸੇਵ ਕਰੋ",
			printNote: "ਤੁਹਾਡੀ ਨਿੱਜਤਾ ਲਈ ਲੌਕ ਕੀਤੀਆਂ ਡਾਇਰੀ ਐਂਟਰੀਆਂ ਸ਼ਾਮਲ ਨਹੀਂ ਕੀਤੀਆਂ ਜਾਂਦੀਆਂ।",
			groups: {
				infant: "ਸ਼ਿਸ਼ੂ (0–2)",
				child: "ਬੱਚੇ (2–12)",
				adult: "ਬਾਲਗ (13–59)",
				senior: "ਬਜ਼ੁਰਗ (60+)"
			}
		}
	}[lang];
	const handleAddMember = () => {
		if (!newName.trim()) return;
		const member = {
			id: "mem_" + Date.now(),
			name: newName.trim().slice(0, 40),
			ageGroup: newGroup,
			ageYears: Math.max(0, Number(newAge) || 0),
			dob: newDob || void 0
		};
		setMembers((prev) => [...prev, member]);
		setActiveId(member.id);
		setNewName("");
		setNewDob("");
		setShowAdd(false);
		playChime?.();
	};
	const handleDelete = (id) => {
		if (members.length <= 1) return;
		const updated = members.filter((m) => m.id !== id);
		setMembers(updated);
		if (activeId === id) setActiveId(updated[0].id);
		playChime?.();
	};
	const handlePrintSummary = () => {
		playChime?.();
		window.print();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": t.heading,
		className: "rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-4 sm:p-5 space-y-4 mb-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-color)] pb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "text-base font-bold font-serif text-[var(--text-main)] flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.heading })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[var(--text-muted)] mt-0.5",
					children: t.sub
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setShowAdd((v) => !v),
					className: "self-start min-h-[40px] px-3 rounded-xl bg-[var(--accent-primary)] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer no-print",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.addBtn })]
				})]
			}),
			showAdd && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2.5 no-print",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: newName,
						onChange: (e) => setNewName(e.target.value),
						placeholder: t.namePh,
						className: "w-full min-h-[42px] px-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs text-[var(--text-main)]"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: newGroup,
								onChange: (e) => setNewGroup(e.target.value),
								className: "min-h-[42px] px-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs text-[var(--text-main)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "infant",
										children: t.groups.infant
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "child",
										children: t.groups.child
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "adult",
										children: t.groups.adult
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "senior",
										children: t.groups.senior
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 0,
								max: 120,
								value: newAge,
								onChange: (e) => setNewAge(e.target.value),
								placeholder: "Age",
								className: "min-h-[42px] px-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs text-[var(--text-main)]"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								value: newDob,
								onChange: (e) => setNewDob(e.target.value),
								className: "min-h-[42px] px-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs text-[var(--text-main)]"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleAddMember,
							className: "min-h-[40px] px-4 rounded-xl bg-[var(--accent-primary)] text-white text-xs font-semibold cursor-pointer",
							children: t.saveBtn
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowAdd(false),
							className: "min-h-[40px] px-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)] text-xs font-semibold cursor-pointer",
							children: t.cancelBtn
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: members.map((m) => {
					const active = m.id === activeMember.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setActiveId(m.id);
								playChime?.();
							},
							className: `min-h-[40px] px-3 rounded-xl text-xs font-semibold border flex items-center gap-1.5 cursor-pointer transition-colors ${active ? "bg-amber-500/20 border-amber-600 text-[var(--text-main)]" : "bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-muted)]"}`,
							children: [
								active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-amber-700 dark:text-amber-300" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: m.name }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] opacity-75",
									children: ["· ", t.groups[m.ageGroup]]
								})
							]
						}), members.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => handleDelete(m.id),
							className: "min-h-[40px] w-8 rounded-xl text-rose-600 hover:bg-rose-500/10 flex items-center justify-center cursor-pointer no-print",
							"aria-label": "Remove member",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
						})]
					}, m.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2 text-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-bold text-[var(--text-main)]",
						children: [
							activeMember.name,
							" · ",
							t.groups[activeMember.ageGroup],
							" (",
							activeMember.ageYears,
							" yrs)"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-semibold text-amber-800 dark:text-amber-300",
						children: [t.activeLabel, " "]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[var(--text-main)]",
						children: getDefaultDosageByGroup(activeMember.ageGroup, lang)
					})] }),
					zodiacMatch && birthSalt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 pt-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-amber-700" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold",
								children: t.birthSaltLabel
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								zodiacMatch.symbol,
								" ",
								zodiacMatch.signName[lang],
								" → #",
								birthSalt.number,
								" ",
								birthSalt.latinName
							] }),
							onNavigateVault && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onNavigateVault("pothi", birthSalt.id),
								className: "text-[var(--accent-primary)] font-semibold hover:underline flex items-center gap-1 cursor-pointer no-print",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "पोथी" : lang === "pa" ? "ਪੋਥੀ" : "Pothi" })]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmergencySafetyBanner, {
				lang,
				compact: true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 no-print",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: handlePrintSummary,
					className: "min-h-[44px] px-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-main)] flex items-center justify-center gap-2 cursor-pointer hover:border-amber-500",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4 text-amber-700 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.printBtn })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[11px] text-[var(--text-muted)] flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5 text-emerald-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.printNote })]
				})]
			})
		]
	});
};
//#endregion
export { FamilyProfileManager };

import { n as Activity, t as Wind } from "./wind-B_pxRDNP.js";
import { t as ArrowRight } from "./arrow-right-JK8Fh-Oa.js";
import { t as Award } from "./award-DDGdXrn2.js";
import { t as ChevronRight } from "./chevron-right-DXniFMYx.js";
import { t as CircleCheck } from "./circle-check-DgafJFg9.js";
import { t as Funnel } from "./funnel-WdEuAfq7.js";
import { t as Plus } from "./plus-2uOKyiFS.js";
import { t as RotateCcw } from "./rotate-ccw-DiS5S30D.js";
import { t as Search } from "./search-DhJ-TMW_.js";
import { t as Utensils } from "./utensils-DW3x8zhM.js";
import { t as Zap } from "./zap-FeaW0T0u.js";
import { C as createLucideIcon, E as __toESM, T as require_react, b as Check, c as Sparkles, n as X, t as require_jsx_runtime } from "./index-CF2k89tm.js";
import { t as TISSUE_SALTS } from "./saltsData-BwgCH-IM.js";
import { t as REPERTORY_CATEGORIES } from "./repertoryData-BnQJwLad.js";
import { h as resolvePatientDemographics, o as formatDosageForLang, s as formatFrequencyForLang } from "./caseRecordFormatting-YQlV2Mrs.js";
import { i as saveSecureNotebook, n as loadSecureNotebook } from "./crypto-q37ymXg0.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Brain = createLucideIcon("brain", [
	["path", {
		d: "M12 18V5",
		key: "adv99a"
	}],
	["path", {
		d: "M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4",
		key: "1e3is1"
	}],
	["path", {
		d: "M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5",
		key: "1gqd8o"
	}],
	["path", {
		d: "M17.997 5.125a4 4 0 0 1 2.526 5.77",
		key: "iwvgf7"
	}],
	["path", {
		d: "M18 18a4 4 0 0 0 2-7.464",
		key: "efp6ie"
	}],
	["path", {
		d: "M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517",
		key: "1gq6am"
	}],
	["path", {
		d: "M6 18a4 4 0 0 1-2-7.464",
		key: "k1g0md"
	}],
	["path", {
		d: "M6.003 5.125a4 4 0 0 0-2.526 5.77",
		key: "q97ue3"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Circle = createLucideIcon("circle", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Feather = createLucideIcon("feather", [
	["path", {
		d: "M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z",
		key: "18jl4k"
	}],
	["path", {
		d: "M16 8 2 22",
		key: "vp34q"
	}],
	["path", {
		d: "M17.5 15H9",
		key: "1oz8nu"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Smile = createLucideIcon("smile", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M8 14s1.5 2 4 2 4-2 4-2",
		key: "1y1vjs"
	}],
	["line", {
		x1: "9",
		x2: "9.01",
		y1: "9",
		y2: "9",
		key: "yxxnd0"
	}],
	["line", {
		x1: "15",
		x2: "15.01",
		y1: "9",
		y2: "9",
		key: "1p4y9e"
	}]
]);
//#endregion
//#region src/components/VaultRepertory.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var VaultRepertory = ({ lang, onNavigateVault, playChime }) => {
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("mind_head");
	const [selectedSymptomIds, setSelectedSymptomIds] = (0, import_react.useState)(["tm_1"]);
	const [searchFilter, setSearchFilter] = (0, import_react.useState)("");
	const [quickAddedSaltId, setQuickAddedSaltId] = (0, import_react.useState)(null);
	const handleQuickAddPrescription = async (salt, matchedLabels) => {
		try {
			const existing = await loadSecureNotebook();
			const { patientName, age, gender, prakriti } = resolvePatientDemographics(lang);
			const fallbackSummary = lang === "hi" ? "प्रमुख रिपर्टरी लक्षण मेल" : lang === "pa" ? "ਮੁੱਖ ਰਿਪਰਟਰੀ ਲੱਛਣ ਮੇਲ" : "Repertory Keynote Match";
			const symptomsSummary = matchedLabels.length > 0 ? matchedLabels.slice(0, 3).join(", ") : fallbackSummary;
			const complaintPrefix = lang === "hi" ? "लक्षण रिपर्टरी संकेत" : lang === "pa" ? "ਰਿਪਰਟਰੀ ਸੰਕੇਤ" : "Repertory Indication";
			const followUpText = lang === "hi" ? `लक्षण रिपर्टरी द्वारा स्वतः अनुशंसित (${matchedLabels.length} प्रमुख लक्षण मेल)` : lang === "pa" ? `ਲੱਛਣ ਰਿਪਰਟਰੀ ਵੱਲੋਂ ਸੁਝਾਇਆ ਗਿਆ (${matchedLabels.length} ਮੁੱਖ ਲੱਛਣ ਮੇਲ)` : `Auto-recommended by Symptom Repertory (${matchedLabels.length} keynotes match)`;
			const updated = [{
				id: "rx_" + Date.now(),
				patientName,
				age,
				gender,
				primaryComplaint: `${complaintPrefix}: ${symptomsSummary}`,
				saltId: salt.id,
				potency: "6X",
				frequency: formatFrequencyForLang("TDS (3 times daily)", lang),
				dosageInstructions: formatDosageForLang("4 tablets dissolved in 1/2 cup warm water before meals", lang),
				followUpNotes: followUpText,
				consultationDate: (/* @__PURE__ */ new Date()).toLocaleDateString(lang === "hi" ? "hi-IN" : lang === "pa" ? "pa-IN" : "en-US", {
					year: "numeric",
					month: "short",
					day: "numeric"
				}),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
				prakriti
			}, ...Array.isArray(existing) ? existing : []];
			await saveSecureNotebook(updated);
			setQuickAddedSaltId(salt.id);
			playChime?.();
			setTimeout(() => setQuickAddedSaltId(null), 3500);
		} catch (err) {
			console.error("Failed to quick add from repertory:", err);
		}
	};
	const toggleSymptom = (id) => {
		setSelectedSymptomIds((prev) => {
			const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
			playChime?.();
			return next;
		});
	};
	const clearAllSymptoms = () => {
		setSelectedSymptomIds([]);
		playChime?.();
	};
	const getCategoryIcon = (iconName) => {
		switch (iconName) {
			case "Brain": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "w-4 h-4" });
			case "Smile": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smile, { className: "w-4 h-4" });
			case "Wind": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wind, { className: "w-4 h-4" });
			case "Utensils": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Utensils, { className: "w-4 h-4" });
			case "Activity": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-4 h-4" });
			default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feather, { className: "w-4 h-4" });
		}
	};
	const rankedSalts = (0, import_react.useMemo)(() => {
		if (selectedSymptomIds.length === 0) return [];
		const scores = {};
		TISSUE_SALTS.forEach((salt) => {
			scores[salt.id] = {
				totalScore: 0,
				matchCount: 0,
				matchedLabels: []
			};
		});
		for (const cat of REPERTORY_CATEGORIES) for (const sym of cat.symptoms) if (selectedSymptomIds.includes(sym.id)) {
			for (const [saltId, weight] of Object.entries(sym.saltWeights)) if (scores[saltId]) {
				scores[saltId].totalScore += weight;
				scores[saltId].matchCount += 1;
				scores[saltId].matchedLabels.push(sym.label[lang]);
			}
		}
		const maxScore = Math.max(...Object.values(scores).map((s) => s.totalScore), 1);
		return Object.entries(scores).map(([saltId, data]) => {
			const salt = TISSUE_SALTS.find((s) => s.id === saltId);
			const percentage = Math.min(100, Math.round(data.totalScore / maxScore * 100));
			return {
				salt,
				totalScore: data.totalScore,
				matchCount: data.matchCount,
				percentage,
				matchedLabels: data.matchedLabels
			};
		}).filter((r) => r.totalScore > 0).sort((a, b) => b.totalScore - a.totalScore);
	}, [selectedSymptomIds, lang]);
	const topSaltResult = rankedSalts[0];
	const labels = {
		en: {
			title: "Intelligent Repertory Indicator",
			sub: "त्वरित लक्षण संकेतक चक्र ✦ Real-Time Symptom Scoring Engine",
			selectedCount: "Selected Symptoms",
			clearAll: "Clear All",
			centerpieceTitle: "Dominant Tissue Salt Centerpiece",
			matchStrength: "Match Affinity",
			keyAffinity: "Primary Biological Affinity",
			standardDose: "Constitutional Prescription",
			symptomChecklist: "Clinical Symptoms Checklist",
			runnerUps: "Complementary Tissue Salts",
			prescribeAction: "Prescribe in Patient Notebook",
			viewInPothi: "Examine in Digital Pothi",
			selectPrompt: "Select symptoms across bodily regions above to compute the highest affinity tissue remedy."
		},
		hi: {
			title: "त्वरित लक्षण संकेतक चक्र",
			sub: "बहु-स्तरीय लक्षण अन्वेषक ✦ रीयल-टाइम बायोकेमिक विश्लेषक",
			selectedCount: "चयनित लक्षण",
			clearAll: "सभी हटाएं",
			centerpieceTitle: "सर्वोच्च समीपी लवण (केंद्रबिंदु)",
			matchStrength: "लक्षण समानता",
			keyAffinity: "शारीरिक प्रभाव क्षेत्र",
			standardDose: "संवैधानिक सेवन विधि",
			symptomChecklist: "लक्षण सूची",
			runnerUps: "सहयोगी ऊतक लवण",
			prescribeAction: "दैनिकी में पर्चा लिखें",
			viewInPothi: "डिजिटल पोथी में देखें",
			selectPrompt: "शरीर के विभिन्न अंगों के लक्षण चुनें, जिससे सर्वाधिक उपयुक्त लवण की गणना हो सके।"
		},
		pa: {
			title: "ਤੇਜ਼ ਲੱਛਣ ਸੰਕੇਤਕ ਚੱਕਰ",
			sub: "ਸਰੀਰਕ ਲੱਛਣ ਫਿਲਟਰ ✦ ਰੀਅਲ-ਟਾਈਮ ਲੂਣ ਵਿਸ਼ਲੇਸ਼ਕ",
			selectedCount: "ਚੁਣੇ ਹੋਏ ਲੱਛਣ",
			clearAll: "ਸਭ ਹਟਾਓ",
			centerpieceTitle: "ਮੁੱਖ ਮੇਲ ਖਾਂਦਾ ਜੈਵਿਕ ਲੂਣ",
			matchStrength: "ਸਮਰੂਪਤਾ ਅਨੁਪਾਤ",
			keyAffinity: "ਮੁੱਖ ਪ੍ਰਭਾਵ ਖੇਤਰ",
			standardDose: "ਸਿਫਾਰਿਸ਼ ਕੀਤੀ ਖੁਰਾਕ",
			symptomChecklist: "ਲੱਛਣ ਸੂਚੀ",
			runnerUps: "ਹੋਰ ਸਹਾਇਕ ਲੂਣ",
			prescribeAction: "ਡਾਇਰੀ ਚ ਦਰਜ ਕਰੋ",
			viewInPothi: "ਪੋਥੀ ਚ ਖੋਲ੍ਹੋ",
			selectPrompt: "ਉੱਪਰ ਦਿੱਤੇ ਅੰਗਾਂ ਚੋਂ ਲੱਛਣ ਚੁਣੋ ਤਾਂ ਜੋ ਸਭ ਤੋਂ ਢੁੱਕਵਾਂ ਲੂਣ ਲੱਭਿਆ ਜਾ ਸਕੇ।"
		}
	}[lang];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full pb-16 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/images/biochemic-lotus-mortar-3d.png",
							alt: "Biochemic Remedy Finder",
							className: "w-11 h-11 rounded-full border border-amber-500/45 bg-transparent object-contain shrink-0 drop-shadow-xs"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base sm:text-lg font-black font-serif text-[var(--text-main)]",
							children: labels.title
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[var(--text-muted)] mt-0.5",
						children: labels.sub
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 self-start sm:self-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-800 dark:text-amber-200 border border-amber-500/30",
							children: [
								labels.selectedCount,
								": ",
								selectedSymptomIds.length
							]
						}), selectedSymptomIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: clearAllSymptoms,
							className: "px-2.5 py-1 rounded-full text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-rose-300 flex items-center gap-1 cursor-pointer transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.clearAll })]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: searchFilter,
							onChange: (e) => setSearchFilter(e.target.value),
							placeholder: lang === "hi" ? "सभी शारीरिक प्रणालियों के लक्षण खोजें (जैसे बुखार, सिरदर्द, ऐंठन, अपच)..." : lang === "pa" ? "ਸਾਰੇ ਅੰਗਾਂ ਦੇ ਲੱਛਣ ਖੋਜੋ (ਜਿਵੇਂ ਬੁਖਾਰ, ਸਿਰਦਰਦ, ਐਸਿਡਿਟੀ)..." : "Search symptoms across all bodily systems (e.g. fever, cramp, headache, acidity)...",
							className: "w-full pl-9 pr-8 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] placeholder-[var(--text-muted)]/70 focus:outline-hidden focus:ring-1 focus:ring-amber-500"
						}),
						searchFilter && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setSearchFilter(""),
							className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer",
							children: "✕"
						})
					]
				}), selectedSymptomIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-[11px] text-[var(--text-muted)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-amber-800 dark:text-amber-300",
							children: lang === "hi" ? "सक्रिय चयनित लक्षण (टैप करके हटाएं):" : lang === "pa" ? "ਚੁਣੇ ਹੋਏ ਲੱਛਣ:" : "Active Selected Keynotes (Tap to remove):"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: clearAllSymptoms,
							className: "text-[10px] text-rose-600 hover:underline font-bold cursor-pointer",
							children: labels.clearAll
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1.5",
						children: selectedSymptomIds.map((id) => {
							let symLabel = id;
							for (const cat of REPERTORY_CATEGORIES) {
								const found = cat.symptoms.find((s) => s.id === id);
								if (found) {
									symLabel = found.label[lang];
									break;
								}
							}
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								onClick: () => toggleSymptom(id),
								className: "inline-flex items-center gap-1 px-2.5 py-0.8 text-[11px] font-medium rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-900 dark:text-amber-200 hover:bg-amber-500/25 cursor-pointer transition-all active:scale-95",
								title: "Click to remove",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: symLabel }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3 text-amber-700 dark:text-amber-300" })]
							}, id);
						})
					})]
				})]
			}),
			!searchFilter.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-2 overflow-x-auto pb-1.5 custom-scrollbar px-0.5",
				children: REPERTORY_CATEGORIES.map((cat) => {
					const isSelected = activeCategory === cat.id;
					const selectedInCat = cat.symptoms.filter((s) => selectedSymptomIds.includes(s.id)).length;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => {
							setActiveCategory(cat.id);
							playChime?.();
						},
						className: `shrink-0 px-3 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-2 cursor-pointer ${isSelected ? "bg-teal-800 text-white border-teal-800 shadow-sm scale-102 ring-1 ring-teal-400" : "bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-color)] hover:border-teal-600"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: isSelected ? "text-amber-300" : "text-teal-600",
								children: getCategoryIcon(cat.iconName)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cat.name[lang] }),
							selectedInCat > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-4 h-4 rounded-full bg-amber-400 text-teal-950 text-[10px] font-black flex items-center justify-center",
								children: selectedInCat
							})
						]
					}, cat.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between pb-2 border-b border-[var(--border-color)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: searchFilter.trim() ? `${labels.symptomChecklist} (Search Filter)` : labels.symptomChecklist })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] text-[var(--text-muted)]",
						children: "Tap to toggle matching symptoms"
					})]
				}), (() => {
					let visibleSymptoms = [];
					if (searchFilter.trim()) {
						const query = searchFilter.toLowerCase().trim();
						for (const cat of REPERTORY_CATEGORIES) for (const sym of cat.symptoms) if (sym.label.en.toLowerCase().includes(query) || sym.label.hi.toLowerCase().includes(query) || sym.label.pa.toLowerCase().includes(query)) visibleSymptoms.push({
							id: sym.id,
							label: sym.label,
							catName: cat.name
						});
					} else {
						const currentCat = REPERTORY_CATEGORIES.find((c) => c.id === activeCategory);
						if (currentCat) visibleSymptoms = currentCat.symptoms.map((s) => ({
							id: s.id,
							label: s.label,
							catName: currentCat.name
						}));
					}
					if (visibleSymptoms.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[var(--text-muted)] py-4 text-center italic",
						children: lang === "hi" ? "कोई मिलता-जुलता लक्षण नहीं मिला। अन्य शब्द खोजें।" : "No matching symptoms found. Try another search term."
					});
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
						children: visibleSymptoms.map((symptom) => {
							const isChecked = selectedSymptomIds.includes(symptom.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => toggleSymptom(symptom.id),
								className: `p-3 rounded-xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${isChecked ? "bg-amber-500/10 border-amber-500 shadow-xs ring-1 ring-amber-400" : "bg-[var(--bg-card-sub)] border-[var(--border-color)] hover:border-amber-300"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-0.5 shrink-0",
									children: isChecked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-amber-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "w-4 h-4 text-[var(--text-muted)]" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-xs leading-relaxed ${isChecked ? "font-bold text-[var(--text-main)]" : "text-[var(--text-main)]"}`,
										children: symptom.label[lang]
									}), searchFilter.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-block mt-1 text-[9px] font-bold text-teal-700 bg-teal-50 dark:bg-teal-950/40 px-1.5 py-0.2 rounded border border-teal-200",
										children: symptom.catName[lang]
									})]
								})]
							}, symptom.id);
						})
					});
				})()]
			}),
			topSaltResult ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 sm:p-5 rounded-3xl bg-gradient-to-br from-amber-500/15 via-[var(--bg-card)] to-amber-700/10 border-2 border-amber-500/40 shadow-md relative overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between pb-3 border-b border-amber-500/20",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-4 h-4 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-200",
								children: labels.centerpieceTitle
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1 px-3 py-1 rounded-full bg-amber-600 text-white font-mono font-bold text-xs shadow-xs",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [topSaltResult.percentage, "% Match"] })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-4 flex flex-col items-center text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "w-28 h-28 rounded-2xl p-1.5 bg-white shadow-sm border border-amber-300/40 relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: topSaltResult.salt.svgPath,
										alt: topSaltResult.salt.latinName,
										className: "w-full h-full object-contain"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute -bottom-2 bg-amber-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs",
										children: ["#", topSaltResult.salt.number]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-3 text-base font-black font-serif text-[var(--text-main)]",
									children: topSaltResult.salt.latinName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-mono font-bold text-amber-700 dark:text-amber-300",
									children: topSaltResult.salt.chemicalFormula
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[var(--text-muted)] font-medium mt-0.5",
									children: topSaltResult.salt.commonName[lang]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-8 space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-bold text-[var(--text-muted)] uppercase",
										children: labels.keyAffinity
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[var(--text-main)] mt-0.5 leading-relaxed",
										children: topSaltResult.salt.physiologicalAffinity[lang]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-bold text-amber-800 dark:text-amber-300 uppercase",
										children: labels.standardDose
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-[var(--text-main)] mt-0.5",
										children: topSaltResult.salt.constitutionalDosageGuide.potency6X[lang]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-[var(--text-muted)]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Matches " }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-[var(--text-main)]",
											children: topSaltResult.matchCount
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: " active clinical keynotes in this case profile." })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2 pt-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => handleQuickAddPrescription(topSaltResult.salt, topSaltResult.matchedLabels),
											className: "px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-xs flex items-center gap-1.5 transition-all cursor-pointer active:scale-95",
											children: quickAddedSaltId === topSaltResult.salt.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "✓ पर्चे में दर्ज हुआ!" : "✓ Added to Rx Book!" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-3.5 h-3.5 text-amber-200" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "⚡ सीधे पर्चे में जोड़ें" : "⚡ Quick Add to Rx Book" })] })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => onNavigateVault("notebook", topSaltResult.salt.id),
											className: "px-3.5 py-2 rounded-xl text-xs font-bold bg-teal-800 hover:bg-teal-900 text-white shadow-xs flex items-center gap-1.5 transition-all cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.prescribeAction }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3.5 h-3.5" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => onNavigateVault("pothi", topSaltResult.salt.id),
											className: "px-3.5 py-2 rounded-xl text-xs font-bold bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-color)] hover:border-amber-400 flex items-center gap-1.5 transition-all cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.viewInPothi }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
										})
									]
								})
							]
						})]
					})]
				}), rankedSalts.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] px-1",
						children: labels.runnerUps
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
						children: rankedSalts.slice(1, 4).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs flex flex-col justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 rounded-lg p-0.5 bg-amber-500/10 border border-amber-500/20 shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: item.salt.svgPath,
											alt: item.salt.latinName,
											className: "w-full h-full object-contain"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] font-mono font-bold text-amber-700",
											children: ["#", item.salt.number]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-mono text-[var(--text-muted)]",
											children: item.salt.chemicalFormula
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
										className: "text-xs font-bold text-[var(--text-main)] truncate max-w-[110px]",
										children: item.salt.latinName
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-mono font-bold text-amber-700 dark:text-amber-400",
									children: [item.percentage, "%"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 pt-1 border-t border-[var(--border-color)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => handleQuickAddPrescription(item.salt, item.matchedLabels),
									className: "flex-1 py-1 px-1.5 rounded-lg text-[10.5px] font-bold bg-amber-500/10 hover:bg-amber-500/20 text-amber-800 dark:text-amber-200 border border-amber-500/20 flex items-center justify-center gap-1 cursor-pointer transition-colors",
									children: quickAddedSaltId === item.salt.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Added" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add Rx" })] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => onNavigateVault("notebook", item.salt.id),
									className: "py-1 px-2 rounded-lg text-[10.5px] font-bold bg-[var(--bg-card-sub)] hover:bg-teal-50 dark:hover:bg-teal-950/40 text-teal-800 dark:text-teal-300 border border-[var(--border-color)] cursor-pointer transition-colors",
									children: "Detail"
								})]
							})]
						}, item.salt.id))
					})]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-8 rounded-3xl bg-[var(--bg-card)] border border-dashed border-[var(--border-color)] text-center text-xs text-[var(--text-muted)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-6 h-6 mx-auto text-amber-500 mb-2 opacity-60" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-xs mx-auto leading-relaxed",
					children: labels.selectPrompt
				})]
			})
		]
	});
};
//#endregion
export { VaultRepertory };

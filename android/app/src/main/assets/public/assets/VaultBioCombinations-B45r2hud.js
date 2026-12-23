import { t as ChevronRight } from "./chevron-right-CjoS8kX0.js";
import { t as Funnel } from "./funnel-CVVaXmwt.js";
import { t as Search } from "./search-to5EWeD9.js";
import { t as Zap } from "./zap-D-D4lg0g.js";
import { E as require_react, O as __toESM, b as Check, t as require_jsx_runtime } from "./index-BnaN3X8C.js";
import { t as TISSUE_SALTS } from "./saltsData-BwgCH-IM.js";
import { t as BIO_COMBINATIONS } from "./bioCombinationsData-B_Layywi.js";
import { d as formatSaltLabel, h as resolvePatientDemographics, s as formatFrequencyForLang } from "./caseRecordFormatting-YQlV2Mrs.js";
import { i as saveSecureNotebook, n as loadSecureNotebook } from "./crypto-q37ymXg0.js";
//#region src/components/VaultBioCombinations.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var VaultBioCombinations = ({ lang, onNavigateVault, playChime }) => {
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)("all");
	const [quickAddedCode, setQuickAddedCode] = (0, import_react.useState)(null);
	const categories = [
		{
			id: "all",
			label: {
				en: "All 28 Formulations",
				hi: "सभी २८ योग",
				pa: "ਸਾਰੇ ੨੮ ਫਾਰਮੂਲੇ"
			}
		},
		{
			id: "digestive",
			label: {
				en: "Digestive & Liver",
				hi: "पाचन, गैस व उदर",
				pa: "ਪਾਚਨ ਤੇ ਪੇਟ"
			}
		},
		{
			id: "respiratory",
			label: {
				en: "Cold & Cough",
				hi: "जुकाम, खांसी व श्वास",
				pa: "ਖੰਘ ਤੇ ਜ਼ੁਕਾਮ"
			}
		},
		{
			id: "nervous",
			label: {
				en: "Nerves & Headache",
				hi: "स्नायु, सिरदर्द व अनिद्रा",
				pa: "ਸਿਰਦਰਦ ਤੇ ਨਸਾਂ"
			}
		},
		{
			id: "fevers",
			label: {
				en: "Fevers",
				hi: "ज्वर व बुखार",
				pa: "ਬੁਖਾਰ"
			}
		},
		{
			id: "pediatric",
			label: {
				en: "Children & Teething",
				hi: "बाल रोग व दांत",
				pa: "ਬੱਚਿਆਂ ਦੇ ਰੋਗ"
			}
		},
		{
			id: "skin_musculoskeletal",
			label: {
				en: "Skin & Joints",
				hi: "चर्म रोग व गठिया",
				pa: "ਚਮੜੀ ਤੇ ਜੋੜ"
			}
		},
		{
			id: "general",
			label: {
				en: "Vitality & Tonics",
				hi: "ओज, धातु व टॉनिक",
				pa: "ਤਾਕਤ ਤੇ ਟਾਨਿਕ"
			}
		}
	];
	const filteredCombinations = BIO_COMBINATIONS.filter((bc) => {
		if (selectedCategory !== "all" && bc.category !== selectedCategory) return false;
		if (!searchQuery.trim()) return true;
		const q = searchQuery.toLowerCase().trim();
		return bc.code.toLowerCase().includes(q) || bc.number.toString() === q || bc.title.en.toLowerCase().includes(q) || bc.title.hi.toLowerCase().includes(q) || bc.title.pa.toLowerCase().includes(q) || bc.indications[lang].some((ind) => ind.toLowerCase().includes(q)) || bc.composition.some((c) => c.saltId.toLowerCase().includes(q));
	});
	const handleQuickAddPrescription = async (bc) => {
		try {
			const { patientName, age: patientAge, gender: patientGender, prakriti: patientPrakriti } = resolvePatientDemographics(lang);
			const bcPrefix = lang === "hi" ? "बायो-कॉम्बिनेशन" : lang === "pa" ? "ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ" : "Bio-Combination";
			const compPrefix = lang === "hi" ? "संरचना" : lang === "pa" ? "ਬਣਤਰ" : "Composition";
			const compText = bc.composition.map((c) => `${formatSaltLabel(c.saltId, lang)} ${c.potency}`).join(", ");
			const updated = [{
				id: "bc_case_" + Date.now(),
				patientName,
				age: patientAge,
				gender: patientGender,
				primaryComplaint: bc.title[lang],
				saltId: bc.composition[0]?.saltId || "calc-phos",
				potency: "3X",
				frequency: formatFrequencyForLang("TDS (3 times daily)", lang),
				dosageInstructions: bc.dosage[lang],
				followUpNotes: `${bcPrefix} ${bc.code}: ${bc.title[lang]}. ${compPrefix}: ${compText}`,
				consultationDate: (/* @__PURE__ */ new Date()).toLocaleDateString(lang === "hi" ? "hi-IN" : lang === "pa" ? "pa-IN" : "en-US", {
					year: "numeric",
					month: "short",
					day: "numeric"
				}),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
				prakriti: patientPrakriti,
				customClinicalNotes: bc.clinicalNote[lang]
			}, ...await loadSecureNotebook() || []];
			await saveSecureNotebook(updated);
			setQuickAddedCode(bc.code);
			playChime?.();
			setTimeout(() => setQuickAddedCode(null), 3e3);
		} catch (err) {
			console.warn("Quick add error:", err);
		}
	};
	const labels = {
		en: {
			vaultTitle: "Bio-Combinations Codex (BC 1 to BC 28)",
			vaultSub: "Standard Classical Schüssler Synergy Formulations ✦ 28 Master Combinations",
			searchPlaceholder: "Search by condition (e.g. Anemia, Fever, Colic), salt, or BC-1...",
			composition: "Synergistic Mineral Composition:",
			indications: "Clinical Indications:",
			dosage: "Standard Dosage Regimen:",
			clinicalRationale: "Cellular Synergy Principle:",
			quickAdd: "⚡ Quick Add to Rx Book",
			quickAdded: "✓ Added to Rx Book!",
			openSaltInPothi: "Examine in 12 Pothi"
		},
		hi: {
			vaultTitle: "बायो-कॉम्बिनेशन महा-संहिता (BC 1 से BC 28)",
			vaultSub: "प्रामाणिक शुस्लर मिश्रित लवण योग ✦ २८ शास्त्रीय रोग-निवारक कॉम्बिनेशन्स",
			searchPlaceholder: "रोग (जैसे बुखार, सिरदर्द, गैस), लवण या BC-1 खोजें...",
			composition: "संयुक्त लवण संरचना (Composition):",
			indications: "प्रमुख रोग लक्षण व उपयोग:",
			dosage: "मानक सेवन विधि व मात्रा:",
			clinicalRationale: "कोशिकीय संतुलन क्रिया-विधि:",
			quickAdd: "⚡ पर्चे में दर्ज करें (Quick Add)",
			quickAdded: "✓ पर्चे में दर्ज हुआ!",
			openSaltInPothi: "पोथी में लवण देखें"
		},
		pa: {
			vaultTitle: "ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਮਹਾਂ-ਸੰਹਿਤਾ (BC 1 ਤੋਂ BC 28)",
			vaultSub: "ਪ੍ਰਮਾਣਿਤ ਸ਼ੂਸਲਰ ਮਿਸ਼ਰਤ ਲੂਣ ਯੋਗ ✦ ੨੮ ਰੋਗ-ਨਿਵਾਰਕ ਸੁਮੇਲ",
			searchPlaceholder: "ਰੋਗ (ਜਿਵੇਂ ਬੁਖਾਰ, ਦਰਦ, ਗੈਸ) ਜਾਂ BC-1 ਖੋਜੋ...",
			composition: "ਮਿਸ਼ਰਤ ਲੂਣ ਫਾਰਮੂਲਾ:",
			indications: "ਮੁੱਖ ਲੱਛਣ ਤੇ ਵਰਤੋਂ:",
			dosage: "ਸੇਵਨ ਵਿਧੀ ਤੇ ਖੁਰਾਕ:",
			clinicalRationale: "ਸੈੱਲ ਮੁਰੰਮਤ ਸਿਧਾਂਤ:",
			quickAdd: "⚡ ਪਰਚੇ ਚ ਸ਼ਾਮਲ ਕਰੋ",
			quickAdded: "✓ ਪਰਚੇ ਚ ਦਰਜ ਹੋ ਗਿਆ!",
			openSaltInPothi: "ਪੋਥੀ ਚ ਦੇਖੋ"
		}
	}[lang];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full pb-16 space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-3.5 sm:p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs relative overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "p-1.5 rounded-xl bg-amber-500/10 text-amber-700 text-base",
							children: "🧪"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base sm:text-lg font-black font-serif text-[var(--text-main)]",
							children: labels.vaultTitle
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[var(--text-muted)] mt-0.5",
						children: labels.vaultSub
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "self-start sm:self-auto px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/25",
						children: lang === "hi" ? "२८ योग उपलब्ध" : lang === "pa" ? "੨੮ ਫਾਰਮੂਲੇ ਉਪਲਬਧ" : "28 Formulations Available"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: searchQuery,
						onChange: (e) => setSearchQuery(e.target.value),
						placeholder: labels.searchPlaceholder,
						className: "w-full pl-9 pr-8 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] placeholder-[var(--text-muted)]/70 focus:outline-hidden focus:ring-1 focus:ring-amber-500"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "w-3.5 h-3.5 text-amber-600 shrink-0" }), categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							setSelectedCategory(cat.id);
							playChime?.();
						},
						className: `px-2.5 py-1 rounded-full text-[10.5px] font-semibold whitespace-nowrap cursor-pointer transition-all ${selectedCategory === cat.id ? "bg-amber-700 text-white shadow-xs font-bold" : "bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)] border border-[var(--border-color)]"}`,
						children: cat.label[lang]
					}, cat.id))]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-1 md:grid-cols-2 gap-3.5",
			children: filteredCombinations.map((bc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs hover:border-amber-400 transition-all flex flex-col justify-between space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 border-b border-[var(--border-color)] pb-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2.5 py-0.5 rounded-full text-xs font-mono font-black bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-2xs",
								children: bc.code
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-mono text-[var(--text-muted)]",
								children: lang === "hi" ? `योग #${bc.number}` : lang === "pa" ? `ਫਾਰਮੂਲਾ #${bc.number}` : `Formula #${bc.number}`
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-bold font-serif text-[var(--text-main)] leading-snug",
							children: bc.title[lang]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-wider",
							children: labels.composition
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: bc.composition.map((comp, cIdx) => {
								const s = TISSUE_SALTS.find((salt) => salt.id === comp.saltId);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => onNavigateVault("pothi", comp.saltId),
									className: "px-2 py-0.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-900 dark:text-amber-200 border border-amber-500/25 text-[10.5px] font-serif font-bold flex items-center gap-1 cursor-pointer transition-colors",
									title: s?.latinName || comp.saltId,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s ? s.latinName : comp.saltId }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-[9.5px] opacity-80",
										children: comp.potency
									})]
								}, cIdx);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-wider",
							children: labels.indications
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-1 text-xs text-[var(--text-main)]",
							children: bc.indications[lang].map((ind, iIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-1.5 leading-relaxed",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-amber-600 shrink-0 mt-0.5",
									children: "▪"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ind })]
							}, iIdx))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-1 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[11px] font-semibold text-amber-800 dark:text-amber-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold",
								children: [labels.dosage, " "]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bc.dosage[lang] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[10.5px] text-[var(--text-muted)] italic leading-normal",
							children: [
								"\"",
								bc.clinicalNote[lang],
								"\""
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-2 border-t border-[var(--border-color)] flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => handleQuickAddPrescription(bc),
							className: `px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs active:scale-95 ${quickAddedCode === bc.code ? "bg-emerald-700 text-white" : "bg-amber-500/15 text-amber-800 dark:text-amber-200 hover:bg-amber-500/25 border border-amber-500/30"}`,
							children: quickAddedCode === bc.code ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.quickAdded })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-3.5 h-3.5 text-amber-600 fill-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.quickAdd })] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => onNavigateVault("pothi", bc.composition[0]?.saltId),
							className: "px-2.5 py-1 text-xs font-bold text-amber-800 dark:text-amber-300 hover:underline flex items-center gap-1 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.openSaltInPothi }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
						})]
					})
				]
			}, bc.code))
		})]
	});
};
//#endregion
export { VaultBioCombinations };

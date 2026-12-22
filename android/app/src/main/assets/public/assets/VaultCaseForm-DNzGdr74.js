import { n as ChevronDown, t as ChevronUp } from "./chevron-up-DHaVM7Mb.js";
import { t as ChevronLeft } from "./chevron-left-pBnILrMR.js";
import { t as ChevronRight } from "./chevron-right-DXniFMYx.js";
import { t as FileText } from "./file-text-C57BBkaz.js";
import { t as Plus } from "./plus-2uOKyiFS.js";
import { t as Printer } from "./printer-BrV8wdFb.js";
import { t as Save } from "./save-OPdFGrFX.js";
import { t as Trash2 } from "./trash-2-D3HzpZV3.js";
import { t as TriangleAlert } from "./triangle-alert-FT5VRxt4.js";
import { t as UserCheck } from "./user-check-CJgSIujH.js";
import { C as createLucideIcon, E as __toESM, T as require_react, b as Check, c as Sparkles, n as X, t as require_jsx_runtime, u as ShieldCheck, w as require_react_dom, x as BookOpen } from "./index-CF2k89tm.js";
import { c as formatGenderForLang, d as formatSaltLabel, f as formatThirstTypeForLang, h as resolvePatientDemographics, i as formatClinicalTextForLang, l as formatPatientNameForLang, o as formatDosageForLang, s as formatFrequencyForLang } from "./caseRecordFormatting-YQlV2Mrs.js";
import { i as saveSecureNotebook, n as loadSecureNotebook, r as saveSecureCaseRecords, t as loadSecureCaseRecords } from "./crypto-q37ymXg0.js";
import { r as getMergedTissueSalts } from "./adminOverrides-CzkJwmeQ.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FilePlus2 = createLucideIcon("file-plus-2", [
	["path", {
		d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",
		key: "1pf5j1"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "M3 15h6",
		key: "4e2qda"
	}],
	["path", {
		d: "M6 12v6",
		key: "1u72j0"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FolderOpen = createLucideIcon("folder-open", [["path", {
	d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
	key: "usdka0"
}]]);
//#endregion
//#region src/data/caseFormOptions.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var TONGUE_COATING_OPTIONS = [
	{
		id: "clean_red",
		label: {
			en: "Clean / Red",
			hi: "साफ़ / लाल (Clean / Red)",
			pa: "ਸਾਫ਼ / ਲਾਲ (Clean / Red)"
		},
		saltIds: ["ferr-phos"],
		saltBadge: "Ferr Phos"
	},
	{
		id: "white_milky",
		label: {
			en: "White / Milky (Kali Mur)",
			hi: "सफेद / दूधिया परत — Kali Mur",
			pa: "ਚਿੱਟੀ / ਦੁੱਧ ਵਰਗੀ ਤਹਿ — Kali Mur"
		},
		saltIds: ["kali-mur"],
		saltBadge: "Kali Mur"
	},
	{
		id: "yellow_slimy",
		label: {
			en: "Yellow / Slimy (Kali Sulph)",
			hi: "पीली / चिपचिपी — Kali Sulph",
			pa: "ਪੀਲੀ / ਚਿਪਚਿਪੀ — Kali Sulph"
		},
		saltIds: ["kali-sulph"],
		saltBadge: "Kali Sulph"
	},
	{
		id: "golden_creamy",
		label: {
			en: "Golden-Yellow / Creamy (Nat Phos)",
			hi: "सुनहरी-पीली / मलाईदार — Nat Phos",
			pa: "ਸੁਨਹਿਰੀ-ਪੀਲੀ / ਮਲਾਈਦਾਰ — Nat Phos"
		},
		saltIds: ["nat-phos"],
		saltBadge: "Nat Phos"
	},
	{
		id: "brown_dirty",
		label: {
			en: "Brown / Dirty",
			hi: "भूरी / मैली परत (Kali Phos / Nat Sulph)",
			pa: "ਭੂਰੀ / ਮੈਲੀ ਤਹਿ (Kali Phos / Nat Sulph)"
		},
		saltIds: ["kali-phos", "nat-sulph"],
		saltBadge: "Kali Phos · Nat Sulph"
	},
	{
		id: "mapped_cracked",
		label: {
			en: "Mapped / Cracked",
			hi: "नक्शेदार / फटी जीभ (Calc Fluor / Nat Mur)",
			pa: "ਨਕਸ਼ੇਦਾਰ / ਫਟੀ ਜੀਭ (Calc Fluor / Nat Mur)"
		},
		saltIds: ["calc-fluor", "nat-mur"],
		saltBadge: "Calc Fluor · Nat Mur"
	}
];
var TONGUE_MOISTURE_OPTIONS = [
	{
		id: "dry",
		label: {
			en: "Dry",
			hi: "सूखी (Dry)",
			pa: "ਸੁੱਕੀ (Dry)"
		},
		saltIds: ["kali-phos", "nat-mur"],
		saltBadge: "Nat Mur · Kali Phos"
	},
	{
		id: "moist",
		label: {
			en: "Moist",
			hi: "नम (Moist)",
			pa: "ਨਮ (Moist)"
		},
		saltIds: []
	},
	{
		id: "frothy_bubbly",
		label: {
			en: "Frothy / Bubbly (Nat Mur)",
			hi: "झागदार / बुलबुलों वाली — Nat Mur",
			pa: "ਝੱਗਦਾਰ / ਬੁਲਬੁਲਿਆਂ ਵਾਲੀ — Nat Mur"
		},
		saltIds: ["nat-mur"],
		saltBadge: "Nat Mur"
	}
];
var DISCHARGE_TYPE_OPTIONS = [
	{
		id: "sputum",
		label: {
			en: "Sputum",
			hi: "बलगम (Sputum)",
			pa: "ਬਲਗ਼ਮ (Sputum)"
		},
		saltIds: []
	},
	{
		id: "nasal",
		label: {
			en: "Nasal",
			hi: "नाक का स्राव (Nasal)",
			pa: "ਨੱਕ ਦਾ ਵਹਾਅ (Nasal)"
		},
		saltIds: []
	},
	{
		id: "leucorrhoea",
		label: {
			en: "Leucorrhoea",
			hi: "श्वेत प्रदर (Leucorrhoea)",
			pa: "ਸਫ਼ੈਦ ਪਾਣੀ (Leucorrhoea)"
		},
		saltIds: []
	},
	{
		id: "pus_ulcer",
		label: {
			en: "Pus / Ulcer",
			hi: "मवाद / घाव (Pus / Ulcer)",
			pa: "ਪੀਪ / ਜ਼ਖ਼ਮ (Pus / Ulcer)"
		},
		saltIds: ["silicea", "calc-sulph"],
		saltBadge: "Silicea · Calc Sulph"
	},
	{
		id: "stool",
		label: {
			en: "Stool",
			hi: "मल (Stool)",
			pa: "ਮਲ (Stool)"
		},
		saltIds: []
	}
];
var DISCHARGE_APPEARANCE_OPTIONS = [
	{
		id: "watery_clear",
		label: {
			en: "Watery / Clear (Nat Mur)",
			hi: "पानी जैसा / पारदर्शी — Nat Mur",
			pa: "ਪਾਣੀ ਵਰਗਾ / ਸਾਫ਼ — Nat Mur"
		},
		saltIds: ["nat-mur"],
		saltBadge: "Nat Mur"
	},
	{
		id: "thick_white",
		label: {
			en: "Thick White (Kali Mur)",
			hi: "गाढ़ा सफेद — Kali Mur",
			pa: "ਗਾੜ੍ਹਾ ਚਿੱਟਾ — Kali Mur"
		},
		saltIds: ["kali-mur"],
		saltBadge: "Kali Mur"
	},
	{
		id: "yellow_green",
		label: {
			en: "Yellow-Green (Kali Sulph / Nat Sulph)",
			hi: "पीला-हरा — Kali Sulph / Nat Sulph",
			pa: "ਪੀਲਾ-ਹਰਾ — Kali Sulph / Nat Sulph"
		},
		saltIds: ["kali-sulph", "nat-sulph"],
		saltBadge: "Kali Sulph · Nat Sulph"
	},
	{
		id: "thick_yellow_creamy",
		label: {
			en: "Thick Yellow / Creamy (Calc Sulph)",
			hi: "गाढ़ा पीला / मलाईदार — Calc Sulph",
			pa: "ਗਾੜ੍ਹਾ ਪੀਲਾ / ਮਲਾਈਦਾਰ — Calc Sulph"
		},
		saltIds: ["calc-sulph"],
		saltBadge: "Calc Sulph"
	},
	{
		id: "blood_streaked",
		label: {
			en: "Blood-streaked (Ferr Phos)",
			hi: "रक्त मिश्रित / लाल धारी — Ferr Phos",
			pa: "ਖੂਨ ਦੀਆਂ ਧਾਰੀਆਂ ਵਾਲਾ — Ferr Phos"
		},
		saltIds: ["ferr-phos"],
		saltBadge: "Ferr Phos"
	},
	{
		id: "offensive_fetid",
		label: {
			en: "Offensive / Fetid (Kali Phos)",
			hi: "दुर्गंधयुक्त / सड़ा हुआ — Kali Phos",
			pa: "ਬਦਬੂਦਾਰ — Kali Phos"
		},
		saltIds: ["kali-phos", "silicea"],
		saltBadge: "Kali Phos · Silicea"
	}
];
var FACIAL_COMPLEXION_OPTIONS = [
	{
		id: "pale_waxy",
		label: {
			en: "Pale / Waxy",
			hi: "पीलापन / मोमी चेहरा (Calc Phos / Kali Phos)",
			pa: "ਪੀਲਾ / ਮੋਮ ਵਰਗਾ ਚਿਹਰਾ (Calc Phos / Kali Phos)"
		},
		saltIds: ["calc-phos", "kali-phos"],
		saltBadge: "Calc Phos · Kali Phos"
	},
	{
		id: "flushed_red",
		label: {
			en: "Flushed / Red",
			hi: "लाल / तमतमाया चेहरा (Ferr Phos)",
			pa: "ਲਾਲ / ਤਪਿਆ ਚਿਹਰਾ (Ferr Phos)"
		},
		saltIds: ["ferr-phos"],
		saltBadge: "Ferr Phos"
	},
	{
		id: "ear_lobes_red_pale",
		label: {
			en: "Ear-lobes Red / Pale",
			hi: "कान की लो लाल / फीकी (Ferr Phos / Calc Phos)",
			pa: "ਕੰਨ ਦੀਆਂ ਲੋਆਂ ਲਾਲ / ਫਿੱਕੀਆਂ (Ferr Phos / Calc Phos)"
		},
		saltIds: ["ferr-phos", "calc-phos"],
		saltBadge: "Ferr Phos · Calc Phos"
	}
];
var SKIN_TEXTURE_OPTIONS = [
	{
		id: "dry_scaly",
		label: {
			en: "Dry / Scaly",
			hi: "रूखी / पपड़ीदार त्वचा (Kali Sulph / Nat Mur)",
			pa: "ਖੁਸ਼ਕ / ਛਿੱਲੜ ਵਾਲੀ ਚਮੜੀ (Kali Sulph / Nat Mur)"
		},
		saltIds: ["kali-sulph", "nat-mur"],
		saltBadge: "Kali Sulph · Nat Mur"
	},
	{
		id: "cracked_fissured",
		label: {
			en: "Cracked / Fissured (Calc Fluor)",
			hi: "दरारें / फटी त्वचा — Calc Fluor",
			pa: "ਤ੍ਰੇੜਾਂ / ਫਟੀ ਚਮੜੀ — Calc Fluor"
		},
		saltIds: ["calc-fluor"],
		saltBadge: "Calc Fluor"
	},
	{
		id: "suppurating_boils",
		label: {
			en: "Suppurating / Boils (Silicea)",
			hi: "फोड़े / पके घाव — Silicea",
			pa: "ਫੋੜੇ / ਪੱਕੇ ਜ਼ਖ਼ਮ — Silicea"
		},
		saltIds: ["silicea", "calc-sulph"],
		saltBadge: "Silicea · Calc Sulph"
	},
	{
		id: "sweaty_head_feet",
		label: {
			en: "Sweaty Head / Feet",
			hi: "सिर व पैरों में पसीना (Silicea / Calc Phos)",
			pa: "ਸਿਰ ਤੇ ਪੈਰਾਂ ਵਿੱਚ ਪਸੀਨਾ (Silicea / Calc Phos)"
		},
		saltIds: ["silicea", "calc-phos"],
		saltBadge: "Silicea · Calc Phos"
	}
];
var THERMAL_REACTION_OPTIONS = [
	{
		id: "chilly",
		label: {
			en: "Chilly",
			hi: "ठंड लगने वाला (Chilly — Silicea / Calc Phos)",
			pa: "ਠੰਢ ਲੱਗਣ ਵਾਲਾ (Chilly — Silicea / Calc Phos)"
		},
		saltIds: [
			"silicea",
			"calc-phos",
			"mag-phos"
		],
		saltBadge: "Silicea · Calc Phos"
	},
	{
		id: "hot",
		label: {
			en: "Hot",
			hi: "गर्मी अधिक लगना (Hot — Kali Sulph / Ferr Phos)",
			pa: "ਗਰਮੀ ਜ਼ਿਆਦਾ ਲੱਗਣਾ (Hot — Kali Sulph / Ferr Phos)"
		},
		saltIds: [
			"kali-sulph",
			"ferr-phos",
			"nat-mur"
		],
		saltBadge: "Kali Sulph · Nat Mur"
	},
	{
		id: "sensitive_drafts_damp",
		label: {
			en: "Sensitive to Drafts / Dampness (Nat Sulph)",
			hi: "ठंडी हवा व सीलन से संवेदनशील — Nat Sulph",
			pa: "ਹਵਾ ਤੇ ਸਿੱਲ੍ਹ ਪ੍ਰਤੀ ਸੰਵੇਦਨਸ਼ੀਲ — Nat Sulph"
		},
		saltIds: ["nat-sulph", "calc-phos"],
		saltBadge: "Nat Sulph · Calc Phos"
	}
];
var AGGRAVATION_OPTIONS = [
	{
		id: "cold",
		label: {
			en: "< Cold",
			hi: "< ठंड से वृद्धि",
			pa: "< ਠੰਢ ਨਾਲ ਵਾਧਾ"
		},
		saltIds: [
			"silicea",
			"mag-phos",
			"calc-phos"
		],
		saltBadge: "Silicea · Mag Phos"
	},
	{
		id: "heat",
		label: {
			en: "< Heat",
			hi: "< गर्मी / धूप से वृद्धि",
			pa: "< ਗਰਮੀ / ਧੁੱਪ ਨਾਲ ਵਾਧਾ"
		},
		saltIds: ["kali-sulph", "nat-mur"],
		saltBadge: "Kali Sulph · Nat Mur"
	},
	{
		id: "night",
		label: {
			en: "< Night",
			hi: "< रात में वृद्धि",
			pa: "< ਰਾਤ ਨੂੰ ਵਾਧਾ"
		},
		saltIds: [
			"ferr-phos",
			"silicea",
			"kali-sulph"
		],
		saltBadge: "Ferr Phos · Silicea"
	},
	{
		id: "motion",
		label: {
			en: "< Motion",
			hi: "< चलने-फिरने से वृद्धि",
			pa: "< ਤੁਰਨ-ਫਿਰਨ ਨਾਲ ਵਾਧਾ"
		},
		saltIds: ["ferr-phos", "kali-mur"],
		saltBadge: "Ferr Phos · Kali Mur"
	},
	{
		id: "rest",
		label: {
			en: "< Rest",
			hi: "< आराम / शुरुआत में वृद्धि",
			pa: "< ਆਰਾਮ ਕਰਨ ਨਾਲ ਵਾਧਾ"
		},
		saltIds: ["calc-fluor", "kali-phos"],
		saltBadge: "Calc Fluor · Kali Phos"
	},
	{
		id: "damp_weather",
		label: {
			en: "< Damp weather",
			hi: "< नमी / बरसात से वृद्धि",
			pa: "< ਸਿੱਲ੍ਹ / ਮੀਂਹ ਨਾਲ ਵਾਧਾ"
		},
		saltIds: ["nat-sulph", "calc-phos"],
		saltBadge: "Nat Sulph · Calc Phos"
	}
];
var AMELIORATION_OPTIONS = [
	{
		id: "warmth",
		label: {
			en: "> Warmth",
			hi: "> गर्माहट से आराम",
			pa: "> ਗਰਮਾਇਸ਼ ਨਾਲ ਆਰਾਮ"
		},
		saltIds: [
			"mag-phos",
			"silicea",
			"calc-fluor"
		],
		saltBadge: "Mag Phos · Silicea"
	},
	{
		id: "pressure_rubbing",
		label: {
			en: "> Pressure / Rubbing (Mag Phos)",
			hi: "> दबाने व मालिश से आराम — Mag Phos",
			pa: "> ਦਬਾਉਣ ਤੇ ਮਾਲਿਸ਼ ਨਾਲ ਆਰਾਮ — Mag Phos"
		},
		saltIds: ["mag-phos"],
		saltBadge: "Mag Phos"
	},
	{
		id: "open_air",
		label: {
			en: "> Open air",
			hi: "> खुली व ताज़ी हवा से आराम",
			pa: "> ਖੁੱਲ੍ਹੀ ਤੇ ਤਾਜ਼ੀ ਹਵਾ ਨਾਲ ਆਰਾਮ"
		},
		saltIds: ["kali-sulph"],
		saltBadge: "Kali Sulph"
	},
	{
		id: "motion",
		label: {
			en: "> Motion",
			hi: "> हल्की गति से आराम",
			pa: "> ਹਲਕੀ ਹਿਲਜੁਲ ਨਾਲ ਆਰਾਮ"
		},
		saltIds: ["calc-fluor", "kali-phos"],
		saltBadge: "Calc Fluor · Kali Phos"
	}
];
var TEMPERAMENT_OPTIONS = [
	{
		id: "irritable",
		label: {
			en: "Irritable",
			hi: "चिड़चिड़ापन (Irritable)",
			pa: "ਚਿੜਚਿੜਾਪਨ (Irritable)"
		},
		saltIds: ["nat-sulph", "kali-phos"],
		saltBadge: "Nat Sulph · Kali Phos"
	},
	{
		id: "anxious_nervous",
		label: {
			en: "Anxious / Nervous (Kali Phos)",
			hi: "चिंता / घबराहट — Kali Phos",
			pa: "ਚਿੰਤਾ / ਘਬਰਾਹਟ — Kali Phos"
		},
		saltIds: ["kali-phos"],
		saltBadge: "Kali Phos"
	},
	{
		id: "sluggish_lethargic",
		label: {
			en: "Sluggish / Lethargic",
			hi: "सुस्ती / आलस्य (Sluggish)",
			pa: "ਸੁਸਤੀ / ਆਲਸ (Sluggish)"
		},
		saltIds: ["nat-sulph", "calc-phos"],
		saltBadge: "Nat Sulph"
	},
	{
		id: "weepy",
		label: {
			en: "Weepy / Tearful",
			hi: "भावुक / रोने की प्रवृत्ति",
			pa: "ਭਾਵੁਕ / ਰੋਣ ਦੀ ਪ੍ਰਵਿਰਤੀ"
		},
		saltIds: [
			"kali-sulph",
			"nat-mur",
			"kali-phos"
		],
		saltBadge: "Kali Sulph · Nat Mur"
	}
];
function analyzeCaseIndicators(record) {
	const buckets = [
		{
			selected: Array.isArray(record.tongueCoating) ? record.tongueCoating : [],
			catalog: TONGUE_COATING_OPTIONS
		},
		{
			selected: Array.isArray(record.tongueMoisture) ? record.tongueMoisture : [],
			catalog: TONGUE_MOISTURE_OPTIONS
		},
		{
			selected: Array.isArray(record.dischargeType) ? record.dischargeType : [],
			catalog: DISCHARGE_TYPE_OPTIONS
		},
		{
			selected: Array.isArray(record.dischargeAppearance) ? record.dischargeAppearance : [],
			catalog: DISCHARGE_APPEARANCE_OPTIONS
		},
		{
			selected: Array.isArray(record.facialComplexion) ? record.facialComplexion : [],
			catalog: FACIAL_COMPLEXION_OPTIONS
		},
		{
			selected: Array.isArray(record.skinTexture) ? record.skinTexture : [],
			catalog: SKIN_TEXTURE_OPTIONS
		},
		{
			selected: Array.isArray(record.thermalReaction) ? record.thermalReaction : [],
			catalog: THERMAL_REACTION_OPTIONS
		},
		{
			selected: Array.isArray(record.aggravations) ? record.aggravations : [],
			catalog: AGGRAVATION_OPTIONS
		},
		{
			selected: Array.isArray(record.ameliorations) ? record.ameliorations : [],
			catalog: AMELIORATION_OPTIONS
		},
		{
			selected: Array.isArray(record.temperaments) ? record.temperaments : [],
			catalog: TEMPERAMENT_OPTIONS
		}
	];
	const matchMap = /* @__PURE__ */ new Map();
	for (const bucket of buckets) for (const selId of bucket.selected) {
		const opt = bucket.catalog.find((c) => c.id === selId);
		if (!opt || opt.saltIds.length === 0) continue;
		for (const sId of opt.saltIds) {
			const list = matchMap.get(sId) || [];
			if (!list.some((item) => item.id === opt.id)) list.push(opt);
			matchMap.set(sId, list);
		}
	}
	return Array.from(matchMap.entries()).map(([saltId, matchedIndicators]) => ({
		saltId,
		score: matchedIndicators.length,
		matchedIndicators
	})).sort((a, b) => b.score - a.score);
}
var CASE_FORM_SAFETY_DISCLAIMER = {
	en: "Medical Safety Notice: This Biochemic Case Record Form is intended strictly for personal wellness tracking and qualified practitioner documentation. It does NOT constitute medical diagnosis and must NEVER replace emergency hospital care or a licensed doctor’s prescribed treatment. Seek immediate emergency medical attention for chest pain, breathing difficulty, high persistent fever, trauma, or sudden neurological symptoms.",
	hi: "चिकित्सा सुरक्षा चेतावनी: यह बायोकेमिक रोगी केस प्रपत्र केवल व्यक्तिगत स्वास्थ्य ट्रैकिंग और योग्य चिकित्सक के दस्तावेज़ीकरण हेतु है। यह किसी चिकित्सकीय निदान का विकल्प नहीं है और कभी भी आपातकालीन अस्पताल सेवा या डॉक्टर द्वारा निर्धारित उपचार का स्थान नहीं ले सकता। सीने में दर्द, सांस लेने में कठिनाई, तेज बुखार या गंभीर आपात स्थिति में तुरंत अस्पताल जाएं।",
	pa: "ਮੈਡੀਕਲ ਸੁਰੱਖਿਆ ਚੇਤਾਵਨੀ: ਇਹ ਬਾਇਓਕੈਮਿਕ ਕੇਸ ਰਿਕਾਰਡ ਫਾਰਮ ਕੇਵਲ ਨਿੱਜੀ ਸਿਹਤ ਰਿਕਾਰਡ ਅਤੇ ਯੋਗ ਪ੍ਰੈਕਟੀਸ਼ਨਰ ਦੇ ਦਸਤਾਵੇਜ਼ਾਂ ਲਈ ਹੈ। ਇਹ ਕਿਸੇ ਡਾਕਟਰੀ ਜਾਂਚ ਦਾ ਬਦਲ ਨਹੀਂ ਹੈ ਅਤੇ ਨਾ ਹੀ ਕਦੇ ਐਮਰਜੈਂਸੀ ਹਸਪਤਾਲ ਦੇਖਭਾਲ ਜਾਂ ਡਾਕਟਰ ਦੇ ਇਲਾਜ ਦੀ ਥਾਂ ਲੈ ਸਕਦਾ ਹੈ। ਛਾਤੀ ਵਿੱਚ ਦਰਦ, ਸਾਹ ਦੀ ਤਕਲੀਫ਼ ਜਾਂ ਗੰਭੀਰ ਹਾਲਤ ਵਿੱਚ ਤੁਰੰਤ ਡਾਕਟਰੀ ਸਹਾਇਤਾ ਲਓ।"
};
//#endregion
//#region src/components/CaseFormA4PrintSheet.tsx
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
var CaseFormA4PrintSheet = ({ mode, record, lang, onClose, onSwitchMode }) => {
	const isBlank = mode === "blank";
	const tissueSalts = getMergedTissueSalts();
	const matchedSalts = isBlank ? [] : analyzeCaseIndicators(record);
	(0, import_react.useEffect)(() => {
		document.body.classList.add("case-form-printing");
		return () => {
			document.body.classList.remove("case-form-printing");
		};
	}, []);
	const labels = {
		en: {
			sheetTitle: "BIOCHEMIC VEDA — BIOCHEMIC CASE RECORD FORM",
			sheetSub: "Dr. W. H. Schüssler 12 Cellular Tissue Salts Documentation Sheet",
			sacredLine: "Satyanaam · Satguru · Saheb Bandagi",
			filledBadge: "Filled Case Record (A4)",
			blankBadge: "Blank Printable Form (A4)",
			printBtn: "Print / Save A4 PDF",
			switchBlank: "Switch to Blank Form",
			switchFilled: "Switch to Filled Form",
			close: "Close",
			sec1: "1. Patient Demographics",
			date: "Date",
			caseNo: "Case / Reg. No.",
			name: "Patient Full Name",
			ageSex: "Age / Sex",
			marital: "Marital Status",
			occupation: "Occupation",
			addressPhone: "Address & Phone",
			sec2: "2. Chief Complaints Table",
			colLoc: "Location & Affected Tissue",
			colSens: "Sensation / Character",
			colDur: "Duration",
			colMod: "Modalities (< Aggr. / > Amel.)",
			colConc: "Concomitants",
			sec3: "3. History of Present Illness, Past History & Family History",
			onset: "Onset & Course",
			past: "Past Illnesses / Surgeries / Trauma",
			meds: "Previous / Current Medications",
			family: "Family Chronic Tendencies",
			sec4: "4. Biochemic Constitutional & Tissue Indicators",
			tongueCoat: "Tongue Color & Coating",
			tongueMoist: "Tongue Moisture",
			discType: "Discharge Type",
			discApp: "Discharge Appearance",
			faceComp: "Facial Complexion",
			skinTex: "Skin Texture",
			thermal: "Thermal Reaction",
			aggr: "Aggravation (<)",
			amel: "Amelioration (>)",
			sec5: "5. Physical Generals",
			appetite: "Appetite & Cravings",
			aversions: "Aversions",
			thirst: "Thirst",
			stoolUrine: "Stool & Urine",
			sleepDreams: "Sleep & Dreams",
			menstrual: "Menstrual / Obstetric History",
			sec6: "6. Mental & Nervous State",
			temperament: "Temperament",
			mentalNotes: "Brain-fag / Exhaustion Notes",
			sec7: "7. Clinical Examination & Vitals",
			bp: "BP (mmHg)",
			pulse: "Pulse (/min)",
			temp: "Temp (°F)",
			weight: "Weight (kg)",
			systemic: "Systemic Examination",
			sec8: "8. Biochemic Analysis & Regimen Summary",
			matchedSalts: "Suggested Tissue Salt Indicators (from Sec. 4 & 6)",
			potencyNotes: "Potency / Bio-Combination Regimen Notes",
			dietAdvice: "Diet & Lifestyle Regimen Advice",
			signature: "Practitioner / Caregiver Signature",
			footerDate: "Document Generated Date & Stamp"
		},
		hi: {
			sheetTitle: "बायोकेमिक वेद — बायोकेमिक रोगी केस प्रपत्र",
			sheetSub: "डॉ. शुस्लर १२ ऊतक लवण प्रलेखन पत्रक (A4)",
			sacredLine: "सत्यनाम · सतगुरु · साहेब बंदगी",
			filledBadge: "भरा हुआ केस प्रपत्र (A4)",
			blankBadge: "खाली प्रिंट करने योग्य फॉर्म (A4)",
			printBtn: "प्रिंट / A4 PDF सेव करें",
			switchBlank: "खाली फॉर्म देखें",
			switchFilled: "भरा हुआ फॉर्म देखें",
			close: "बंद करें",
			sec1: "१. रोगी का परिचय",
			date: "दिनांक",
			caseNo: "केस / पंजीकरण सं.",
			name: "रोगी का पूरा नाम",
			ageSex: "आयु / लिंग",
			marital: "वैवाहिक स्थिति",
			occupation: "व्यवसाय",
			addressPhone: "पता और फ़ोन नं.",
			sec2: "२. मुख्य शिकायतें",
			colLoc: "स्थान व प्रभावित ऊतक",
			colSens: "अनुभूति / लक्षण प्रकृति",
			colDur: "अवधि",
			colMod: "वृद्धि (<) व राहत (>)",
			colConc: "सहवर्ती लक्षण",
			sec3: "३. रोग का इतिहास, पूर्व व पारिवारिक इतिहास",
			onset: "रोग आरंभ व प्रगति",
			past: "पूर्व रोग / सर्जरी / चोट",
			meds: "पूर्व / वर्तमान औषधियां",
			family: "पारिवारिक दीर्घकालिक प्रवृत्तियां",
			sec4: "४. बायोकेमिक संवैधानिक एवं ऊतक संकेतक",
			tongueCoat: "जीभ का रंग व परत",
			tongueMoist: "जीभ की नमी",
			discType: "स्राव का प्रकार",
			discApp: "स्राव का स्वरूप",
			faceComp: "मुखाकृति व रंगत",
			skinTex: "त्वचा की बनावट",
			thermal: "तापीय प्रतिक्रिया",
			aggr: "रोग वृद्धि (<)",
			amel: "रोग राहत (>)",
			sec5: "५. शारीरिक सामान्य लक्षण",
			appetite: "भूख व विशेष इच्छाएं",
			aversions: "अरुचि / नापसंद",
			thirst: "प्यास",
			stoolUrine: "मल व मूत्र",
			sleepDreams: "नींद व स्वप्न",
			menstrual: "मासिक धर्म / प्रसूति इतिहास",
			sec6: "६. मानसिक एवं स्नायु स्थिति",
			temperament: "स्वभाव",
			mentalNotes: "मानसिक थकान टिप्पणी",
			sec7: "७. क्लिनिकल परीक्षण एवं वाइटल्स",
			bp: "रक्तचाप (mmHg)",
			pulse: "नाड़ी (/min)",
			temp: "तापमान (°F)",
			weight: "वजन (kg)",
			systemic: "प्रणालीगत परीक्षण",
			sec8: "८. बायोकेमिक विश्लेषण एवं उपचार सारांश",
			matchedSalts: "संभावित ऊतक लवण संकेतक (खंड ४ व ६ से)",
			potencyNotes: "पोटेंसी / बायो-कॉम्बिनेशन टिप्पणी",
			dietAdvice: "आहार एवं जीवनशैली परामर्श",
			signature: "चिकित्सक / देखभालकर्ता हस्ताक्षर",
			footerDate: "दिनांक व मुहर"
		},
		pa: {
			sheetTitle: "ਬਾਇਓਕੈਮਿਕ ਵੇਦ — ਬਾਇਓਕੈਮਿਕ ਕੇਸ ਰਿਕਾਰਡ ਫਾਰਮ",
			sheetSub: "ਡਾ. ਸ਼ੂਸਲਰ ੧੨ ਟਿਸ਼ੂ ਲੂਣ ਦਸਤਾਵੇਜ਼ ਪੱਤਰ (A4)",
			sacredLine: "ਸਤਯਨਾਮ · ਸਤਗੁਰੂ · ਸਾਹੇਬ ਬੰਦਗੀ",
			filledBadge: "ਭਰਿਆ ਕੇਸ ਰਿਕਾਰਡ (A4)",
			blankBadge: "ਖਾਲੀ ਪ੍ਰਿੰਟ ਫਾਰਮ (A4)",
			printBtn: "ਪ੍ਰਿੰਟ / A4 PDF ਸੇਵ ਕਰੋ",
			switchBlank: "ਖਾਲੀ ਫਾਰਮ ਦੇਖੋ",
			switchFilled: "ਭਰਿਆ ਫਾਰਮ ਦੇਖੋ",
			close: "ਬੰਦ ਕਰੋ",
			sec1: "੧. ਮਰੀਜ਼ ਦੀ ਜਾਣਕਾਰੀ",
			date: "ਮਿਤੀ",
			caseNo: "ਕੇਸ / ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਨੰ.",
			name: "ਮਰੀਜ਼ ਦਾ ਪੂਰਾ ਨਾਮ",
			ageSex: "ਉਮਰ / ਲਿੰਗ",
			marital: "ਵਿਆਹੁਤਾ ਸਥਿਤੀ",
			occupation: "ਕਿੱਤਾ",
			addressPhone: "ਪਤਾ ਅਤੇ ਫ਼ੋਨ ਨੰ.",
			sec2: "੨. ਮੁੱਖ ਤਕਲੀਫ਼ਾਂ ਦੀ ਸਾਰਣੀ",
			colLoc: "ਥਾਂ ਤੇ ਪ੍ਰਭਾਵਿਤ ਟਿਸ਼ੂ",
			colSens: "ਅਹਿਸਾਸ / ਲੱਛਣ",
			colDur: "ਸਮਾਂ ਮਿਆਦ",
			colMod: "ਵਾਧਾ (<) ਤੇ ਰਾਹਤ (>)",
			colConc: "ਨਾਲ ਦੇ ਲੱਛਣ",
			sec3: "੩. ਮੌਜੂਦਾ, ਪਿਛਲਾ ਅਤੇ ਪਰਿਵਾਰਕ ਇਤਿਹਾਸ",
			onset: "ਸ਼ੁਰੂਆਤ ਤੇ ਪ੍ਰਕਿਰਿਆ",
			past: "ਪੁਰਾਣੀਆਂ ਬਿਮਾਰੀਆਂ / ਸਰਜਰੀ / ਸੱਟ",
			meds: "ਪੁਰਾਣੀਆਂ / ਮੌਜੂਦਾ ਦਵਾਈਆਂ",
			family: "ਪਰਿਵਾਰਕ ਪੁਰਾਣੀਆਂ ਪ੍ਰਵਿਰਤੀਆਂ",
			sec4: "੪. ਬਾਇਓਕੈਮਿਕ ਸੰਵਿਧਾਨਕ ਅਤੇ ਟਿਸ਼ੂ ਸੰਕੇਤ",
			tongueCoat: "ਜੀਭ ਦਾ ਰੰਗ ਤੇ ਤਹਿ",
			tongueMoist: "ਜੀਭ ਦੀ ਨਮੀ",
			discType: "ਰਿਸਾਅ ਦੀ ਕਿਸਮ",
			discApp: "ਰਿਸਾਅ ਦਾ ਸਰੂਪ",
			faceComp: "ਚਿਹਰੇ ਦਾ ਰੰਗ",
			skinTex: "ਚਮੜੀ ਦੀ ਬਣਤਰ",
			thermal: "ਤਾਪਮਾਨ ਪ੍ਰਤੀਕਿਰਿਆ",
			aggr: "ਵਾਧਾ (<)",
			amel: "ਰਾਹਤ (>)",
			sec5: "੫. ਸਰੀਰਕ ਆਮ ਲੱਛਣ",
			appetite: "ਭੁੱਖ ਤੇ ਖਾਣ ਦੀ ਇੱਛਾ",
			aversions: "ਨਾਪਸੰਦ",
			thirst: "ਪਿਆਸ",
			stoolUrine: "ਮਲ ਅਤੇ ਪਿਸ਼ਾਬ",
			sleepDreams: "ਨੀਂਦ ਤੇ ਸੁਪਨੇ",
			menstrual: "ਮਾਹਵਾਰੀ / ਪ੍ਰਸੂਤੀ ਇਤਿਹਾਸ",
			sec6: "੬. ਮਾਨਸਿਕ ਅਤੇ ਨਸਾਂ ਦੀ ਸਥਿਤੀ",
			temperament: "ਸੁਭਾਅ",
			mentalNotes: "ਦਿਮਾਗੀ ਥਕਾਵਟ ਨੋਟਸ",
			sec7: "੭. ਕਲੀਨਿਕਲ ਜਾਂਚ ਅਤੇ ਵਾਈਟਲਜ਼",
			bp: "ਬੀ.ਪੀ. (mmHg)",
			pulse: "ਨਬਜ਼ (/min)",
			temp: "ਤਾਪਮਾਨ (°F)",
			weight: "ਭਾਰ (kg)",
			systemic: "ਸਿਸਟਮਿਕ ਜਾਂਚ",
			sec8: "੮. ਬਾਇਓਕੈਮਿਕ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਸਲਾਹ",
			matchedSalts: "ਸੁਝਾਏ ਟਿਸ਼ੂ ਲੂਣ (ਭਾਗ ੪ ਤੇ ੬ ਤੋਂ)",
			potencyNotes: "ਪੋਟੈਂਸੀ / ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਨੋਟਸ",
			dietAdvice: "ਖੁਰਾਕ ਤੇ ਜੀਵਨਸ਼ੈਲੀ ਸਲਾਹ",
			signature: "ਪ੍ਰੈਕਟੀਸ਼ਨਰ / ਦੇਖਭਾਲਕਰਤਾ ਦੇ ਦਸਤਖਤ",
			footerDate: "ਮਿਤੀ ਤੇ ਮੋਹਰ"
		}
	}[lang];
	const renderCheckList = (options, selected) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap gap-x-3 gap-y-1 text-[10px] leading-snug text-stone-800",
		children: options.map((opt) => {
			const checked = !isBlank && selected.includes(opt.id);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-[11px]",
					children: checked ? "☑" : "☐"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: checked ? "font-bold text-black underline" : "",
					children: opt.label[lang]
				})]
			}, opt.id);
		})
	});
	const complaintRows = isBlank ? Array.from({ length: 4 }, (_, i) => ({
		id: `blank_${i}`,
		locationTissue: "",
		sensationCharacter: "",
		duration: "",
		modalities: "",
		concomitants: ""
	})) : Array.isArray(record.complaints) && record.complaints.length > 0 ? record.complaints : [{
		id: "empty_1",
		locationTissue: "—",
		sensationCharacter: "—",
		duration: "—",
		modalities: "—",
		concomitants: "—"
	}];
	const blankLine = (text) => isBlank || !text?.trim() ? "\xA0" : text;
	if (typeof document === "undefined") return null;
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "a4-print-portal fixed inset-0 z-[130] bg-black/75 backdrop-blur-xs flex flex-col items-center overflow-y-auto p-3 sm:p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "no-print sticky top-0 z-10 w-full max-w-[210mm] mb-3 p-2.5 rounded-2xl bg-white border border-stone-300 shadow-lg flex flex-wrap items-center justify-between gap-2 text-stone-900",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300",
					children: isBlank ? labels.blankBadge : labels.filledBadge
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onSwitchMode(isBlank ? "filled" : "blank"),
						className: "px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-100 hover:bg-stone-200 border border-stone-300 flex items-center gap-1.5 cursor-pointer",
						children: [isBlank ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePlus2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBlank ? labels.switchFilled : labels.switchBlank })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => window.print(),
						className: "px-4 py-1.5 rounded-xl text-xs font-bold bg-teal-800 hover:bg-teal-900 text-white flex items-center gap-1.5 shadow-sm cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.printBtn })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onClose,
						className: "px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-200 hover:bg-stone-300 text-stone-800 flex items-center gap-1 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.close })]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "a4-sheet w-full max-w-[210mm] bg-white text-stone-900 p-5 sm:p-7 rounded-lg shadow-2xl border border-stone-300 space-y-3 text-[11px] leading-snug",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-b-2 border-teal-900 pb-2.5 flex items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/images/biochemic-lotus-mortar-3d.png",
							alt: "Biochemic Veda",
							className: "w-14 h-14 object-contain shrink-0"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[9px] font-bold tracking-wider text-amber-800 uppercase",
									children: labels.sacredLine
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-base sm:text-lg font-serif font-black text-teal-950 tracking-wide",
									children: labels.sheetTitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-stone-600",
									children: labels.sheetSub
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-right text-[10px] font-mono space-y-0.5 shrink-0 min-w-36",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-bold",
							children: [labels.date, ": "]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block min-w-20 border-b border-stone-400",
							children: blankLine(record.date)
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-bold",
							children: [labels.caseNo, ": "]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block min-w-20 border-b border-stone-400",
							children: blankLine(record.caseRegNo)
						})] })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "a4-avoid-break border border-stone-300 rounded p-2 space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-[11px] font-bold uppercase tracking-wider text-teal-950 border-b border-stone-200 pb-0.5",
						children: labels.sec1
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10.5px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-bold text-stone-600",
									children: [labels.name, ": "]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-block w-full border-b border-dotted border-stone-500 min-h-4 font-semibold",
									children: isBlank ? "\xA0" : record.patientName?.trim() ? formatPatientNameForLang(record.patientName, lang) : "\xA0"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-600",
								children: [labels.ageSex, ": "]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block w-full border-b border-dotted border-stone-500 min-h-4",
								children: isBlank ? "\xA0" : `${record.age?.trim() || "—"} / ${record.sex?.trim() ? formatGenderForLang(record.sex, lang) : "—"}`
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-600",
								children: [labels.marital, ": "]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block w-full border-b border-dotted border-stone-500 min-h-4",
								children: blankLine(record.maritalStatus)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-600",
								children: [labels.occupation, ": "]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block w-full border-b border-dotted border-stone-500 min-h-4",
								children: blankLine(record.occupation)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-1 sm:col-span-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-bold text-stone-600",
									children: [labels.addressPhone, ": "]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-block w-full border-b border-dotted border-stone-500 min-h-4",
									children: blankLine(record.addressPhone)
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "a4-avoid-break border border-stone-300 rounded p-2 space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-[11px] font-bold uppercase tracking-wider text-teal-950 border-b border-stone-200 pb-0.5",
						children: labels.sec2
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full border-collapse text-[10px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "bg-stone-100 text-stone-800",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-stone-300 px-1.5 py-1 text-left w-[20%]",
									children: labels.colLoc
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-stone-300 px-1.5 py-1 text-left w-[24%]",
									children: labels.colSens
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-stone-300 px-1.5 py-1 text-left w-[12%]",
									children: labels.colDur
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-stone-300 px-1.5 py-1 text-left w-[24%]",
									children: labels.colMod
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-stone-300 px-1.5 py-1 text-left w-[20%]",
									children: labels.colConc
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: complaintRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-stone-300 px-1.5 py-1.5 min-h-6 align-top",
								children: isBlank ? "\xA0" : row.locationTissue || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-stone-300 px-1.5 py-1.5 align-top",
								children: isBlank ? "\xA0" : row.sensationCharacter || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-stone-300 px-1.5 py-1.5 align-top",
								children: isBlank ? "\xA0" : row.duration || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-stone-300 px-1.5 py-1.5 align-top",
								children: isBlank ? "\xA0" : row.modalities || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-stone-300 px-1.5 py-1.5 align-top",
								children: isBlank ? "\xA0" : row.concomitants || "—"
							})
						] }, row.id)) })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "a4-avoid-break border border-stone-300 rounded p-2 space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-[11px] font-bold uppercase tracking-wider text-teal-950 border-b border-stone-200 pb-0.5",
						children: labels.sec3
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[10px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.onset, ": "]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "border-b border-dotted border-stone-400 min-h-5",
								children: blankLine(record.onsetAndCourse)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.past, ": "]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "border-b border-dotted border-stone-400 min-h-5",
								children: blankLine(record.pastHistory)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.meds, ": "]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "border-b border-dotted border-stone-400 min-h-5",
								children: blankLine(record.currentMedications)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.family, ": "]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "border-b border-dotted border-stone-400 min-h-5",
								children: blankLine(record.familyHistory)
							})] })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "a4-avoid-break border border-stone-300 rounded p-2 space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-[11px] font-bold uppercase tracking-wider text-teal-950 border-b border-stone-200 pb-0.5",
						children: labels.sec4
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1 text-[10px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.tongueCoat, ": "]
							}), renderCheckList(TONGUE_COATING_OPTIONS, record.tongueCoating)] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.tongueMoist, ": "]
							}), renderCheckList(TONGUE_MOISTURE_OPTIONS, record.tongueMoisture)] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.discType, ": "]
							}), renderCheckList(DISCHARGE_TYPE_OPTIONS, record.dischargeType)] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.discApp, ": "]
							}), renderCheckList(DISCHARGE_APPEARANCE_OPTIONS, record.dischargeAppearance)] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.faceComp, ": "]
							}), renderCheckList(FACIAL_COMPLEXION_OPTIONS, record.facialComplexion)] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.skinTex, ": "]
							}), renderCheckList(SKIN_TEXTURE_OPTIONS, record.skinTexture)] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.thermal, ": "]
							}), renderCheckList(THERMAL_REACTION_OPTIONS, record.thermalReaction)] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.aggr, ": "]
							}), renderCheckList(AGGRAVATION_OPTIONS, record.aggravations)] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.amel, ": "]
							}), renderCheckList(AMELIORATION_OPTIONS, record.ameliorations)] })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "a4-avoid-break grid grid-cols-1 sm:grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border border-stone-300 rounded p-2 space-y-1 text-[10px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-[11px] font-bold uppercase tracking-wider text-teal-950 border-b border-stone-200 pb-0.5",
								children: labels.sec5
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.appetite, ": "]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "border-b border-dotted border-stone-400 inline-block w-full min-h-4",
								children: blankLine(record.appetiteCravings)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.aversions, ": "]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "border-b border-dotted border-stone-400 inline-block w-full min-h-4",
								children: blankLine(record.aversions)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.thirst, ": "]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "border-b border-dotted border-stone-400 inline-block w-full min-h-4",
								children: isBlank ? lang === "hi" ? "☐ प्यास रहित   ☐ अत्यधिक ठंडा   ☐ गुनगुना" : lang === "pa" ? "☐ ਬਿਨਾਂ ਪਿਆਸ   ☐ ਬਹੁਤ ਠੰਢਾ   ☐ ਕੋਸਾ" : "☐ Thirstless   ☐ Excessive Cold   ☐ Warm" : [formatThirstTypeForLang(record.thirstType, lang), record.thirstNotes].filter(Boolean).join(" — ") || "—"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.stoolUrine, ": "]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "border-b border-dotted border-stone-400 inline-block w-full min-h-4",
								children: blankLine(record.stoolUrine)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.sleepDreams, ": "]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "border-b border-dotted border-stone-400 inline-block w-full min-h-4",
								children: blankLine(record.sleepDreams)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.menstrual, ": "]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "border-b border-dotted border-stone-400 inline-block w-full min-h-4",
								children: blankLine(record.menstrualObstetric)
							})] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border border-stone-300 rounded p-2 space-y-1.5 text-[10px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-[11px] font-bold uppercase tracking-wider text-teal-950 border-b border-stone-200 pb-0.5",
								children: labels.sec6
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700 block mb-0.5",
								children: [labels.temperament, ":"]
							}), renderCheckList(TEMPERAMENT_OPTIONS, record.temperaments)] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-stone-700",
								children: [labels.mentalNotes, ": "]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "border-b border-dotted border-stone-400 min-h-12 mt-0.5",
								children: blankLine(record.mentalNotes)
							})] })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "a4-avoid-break border border-stone-300 rounded p-2 space-y-1.5 text-[10px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-[11px] font-bold uppercase tracking-wider text-teal-950 border-b border-stone-200 pb-0.5",
							children: labels.sec7
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-4 gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-stone-300 rounded px-2 py-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-stone-600 block text-[9px]",
										children: labels.bp
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono font-semibold",
										children: isBlank ? "\xA0" : record.bp || "—"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-stone-300 rounded px-2 py-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-stone-600 block text-[9px]",
										children: labels.pulse
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono font-semibold",
										children: isBlank ? "\xA0" : record.pulse || "—"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-stone-300 rounded px-2 py-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-stone-600 block text-[9px]",
										children: labels.temp
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono font-semibold",
										children: isBlank ? "\xA0" : record.temp || "—"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-stone-300 rounded px-2 py-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-stone-600 block text-[9px]",
										children: labels.weight
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono font-semibold",
										children: isBlank ? "\xA0" : record.weight || "—"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-bold text-stone-700",
							children: [labels.systemic, ": "]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "border-b border-dotted border-stone-400 min-h-6",
							children: blankLine(record.systemicExam)
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "a4-avoid-break border border-stone-300 rounded p-2 space-y-1.5 text-[10px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-[11px] font-bold uppercase tracking-wider text-teal-950 border-b border-stone-200 pb-0.5",
							children: labels.sec8
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-bold text-stone-700",
							children: [labels.matchedSalts, ": "]
						}), isBlank ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "border-b border-dotted border-stone-400 min-h-5",
							children: "\xA0"
						}) : matchedSalts.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5 mt-0.5",
							children: matchedSalts.slice(0, 6).map((m) => {
								const s = tissueSalts.find((salt) => salt.id === m.saltId);
								if (!s) return null;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-1.5 py-0.5 rounded border border-teal-800/40 bg-teal-50 font-semibold text-teal-950",
									children: [
										"#",
										s.number,
										" ",
										formatSaltLabel(s.id, lang),
										" (",
										m.score,
										")"
									]
								}, m.saltId);
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "—" })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-bold text-stone-700",
							children: [labels.potencyNotes, ": "]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "border-b border-dotted border-stone-400 min-h-8",
							children: blankLine(formatClinicalTextForLang(record.potencyBioCombNotes, lang))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-bold text-stone-700",
							children: [labels.dietAdvice, ": "]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "border-b border-dotted border-stone-400 min-h-8",
							children: blankLine(formatClinicalTextForLang(record.dietRegimenAdvice, lang))
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "a4-avoid-break p-2 rounded border border-amber-700/50 bg-amber-50/70 text-[9px] text-stone-800 leading-relaxed",
					children: CASE_FORM_SAFETY_DISCLAIMER[lang]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "a4-avoid-break pt-5 flex items-end justify-between text-[10px] text-stone-700",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-t border-stone-500 pt-1 min-w-44 text-center",
						children: labels.footerDate
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-t border-stone-500 pt-1 min-w-48 text-center font-semibold",
						children: labels.signature
					})]
				})
			]
		})]
	}), document.body);
};
//#endregion
//#region src/components/VaultCaseForm.tsx
function createEmptyComplaintRow() {
	return {
		id: `cmp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
		locationTissue: "",
		sensationCharacter: "",
		duration: "",
		modalities: "",
		concomitants: ""
	};
}
function createFreshCaseRecord() {
	const now = /* @__PURE__ */ new Date();
	const isoDate = now.toISOString().slice(0, 10);
	const shortCode = `BV-${now.getFullYear().toString().slice(-2)}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}`;
	return {
		id: `case_${Date.now()}`,
		createdAt: now.toISOString(),
		updatedAt: now.toISOString(),
		date: isoDate,
		caseRegNo: shortCode,
		patientName: "",
		age: "",
		sex: "",
		maritalStatus: "",
		occupation: "",
		addressPhone: "",
		complaints: [createEmptyComplaintRow()],
		onsetAndCourse: "",
		pastHistory: "",
		currentMedications: "",
		familyHistory: "",
		tongueCoating: [],
		tongueMoisture: [],
		dischargeType: [],
		dischargeAppearance: [],
		facialComplexion: [],
		skinTexture: [],
		thermalReaction: [],
		aggravations: [],
		ameliorations: [],
		appetiteCravings: "",
		aversions: "",
		thirstType: "",
		thirstNotes: "",
		stoolUrine: "",
		sleepDreams: "",
		menstrualObstetric: "",
		temperaments: [],
		mentalNotes: "",
		bp: "",
		pulse: "",
		temp: "",
		weight: "",
		systemicExam: "",
		potencyBioCombNotes: "",
		dietRegimenAdvice: ""
	};
}
var VaultCaseForm = ({ lang, onNavigateVault, playChime, initialCaseId, assistantCasePrefill }) => {
	const [record, setRecord] = (0, import_react.useState)(() => createFreshCaseRecord());
	const [savedRecords, setSavedRecords] = (0, import_react.useState)([]);
	const [openSections, setOpenSections] = (0, import_react.useState)({
		1: true,
		2: true,
		3: false,
		4: false,
		5: false,
		6: false,
		7: false,
		8: true
	});
	const [showSavedDrawer, setShowSavedDrawer] = (0, import_react.useState)(false);
	const [confirmDeleteId, setConfirmDeleteId] = (0, import_react.useState)(null);
	const [saveToast, setSaveToast] = (0, import_react.useState)(null);
	const [journalLogged, setJournalLogged] = (0, import_react.useState)(false);
	const [printPreviewMode, setPrintPreviewMode] = (0, import_react.useState)(null);
	const tissueSalts = (0, import_react.useMemo)(() => getMergedTissueSalts(), []);
	const analyzedSalts = (0, import_react.useMemo)(() => analyzeCaseIndicators(record), [record]);
	const familyProfiles = (0, import_react.useMemo)(() => {
		const list = [];
		try {
			const famRaw = localStorage.getItem("biochemic_family_profiles_v1");
			if (famRaw) {
				const parsed = JSON.parse(famRaw);
				if (Array.isArray(parsed)) parsed.forEach((m) => {
					if (m && m.name) list.push(m);
				});
			}
			const primaryRaw = localStorage.getItem("biochem_patient_profile");
			if (primaryRaw) {
				const p = JSON.parse(primaryRaw);
				if (p?.name && !list.some((m) => m.name === p.name)) list.unshift({
					id: "primary_profile",
					name: p.name,
					ageYears: p.age,
					gender: p.gender,
					notes: p.primaryComplaints || p.notes
				});
			}
		} catch {}
		return list;
	}, []);
	(0, import_react.useEffect)(() => {
		let active = true;
		loadSecureCaseRecords().then((loaded) => {
			if (!active || !Array.isArray(loaded)) return;
			setSavedRecords(loaded);
			if (initialCaseId) {
				const found = loaded.find((item) => item.id === initialCaseId);
				if (found) setRecord(found);
			}
		});
		return () => {
			active = false;
		};
	}, [initialCaseId]);
	const lastAppliedPrefillTsRef = import_react.useRef(null);
	(0, import_react.useEffect)(() => {
		if (!assistantCasePrefill || assistantCasePrefill.timestamp === lastAppliedPrefillTsRef.current) return;
		lastAppliedPrefillTsRef.current = assistantCasePrefill.timestamp;
		const demo = resolvePatientDemographics(lang);
		const hasCustomProfileName = typeof window !== "undefined" && Boolean((() => {
			try {
				return JSON.parse(localStorage.getItem("biochem_patient_profile") || "{}")?.name?.trim();
			} catch {
				return "";
			}
		})());
		const hasCustomProfileAge = typeof window !== "undefined" && Boolean((() => {
			try {
				const p = JSON.parse(localStorage.getItem("biochem_patient_profile") || "{}");
				return p?.age !== void 0 && p?.age !== null && String(p.age).trim() !== "";
			} catch {
				return "";
			}
		})());
		setRecord((prev) => {
			const fresh = createFreshCaseRecord();
			const firstRow = createEmptyComplaintRow();
			firstRow.locationTissue = assistantCasePrefill.chiefComplaint;
			firstRow.modalities = assistantCasePrefill.modalitiesText || "";
			return {
				...fresh,
				patientName: prev.patientName.trim() || (hasCustomProfileName ? demo.patientName : ""),
				age: prev.age.trim() || (hasCustomProfileAge ? String(demo.age) : ""),
				sex: prev.sex.trim() || (demo.gender ? formatGenderForLang(demo.gender, lang) : ""),
				complaints: [firstRow],
				onsetAndCourse: assistantCasePrefill.onsetAndCourse || "",
				tongueCoating: assistantCasePrefill.tongueCoating || [],
				dischargeAppearance: assistantCasePrefill.dischargeAppearance || [],
				ameliorations: assistantCasePrefill.ameliorations || [],
				aggravations: assistantCasePrefill.aggravations || [],
				potencyBioCombNotes: assistantCasePrefill.potencyBioCombNotes,
				dietRegimenAdvice: assistantCasePrefill.dietRegimenAdvice,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			};
		});
		setOpenSections({
			1: true,
			2: true,
			3: false,
			4: true,
			5: false,
			6: false,
			7: false,
			8: true
		});
		showStatus(lang === "hi" ? "✓ वेद सहायक के निष्कर्ष से केस प्रपत्र भर दिया गया!" : lang === "pa" ? "✓ ਵੇਦ ਸਹਾਇਕ ਦੀ ਰਿਪੋਰਟ ਨਾਲ ਕੇਸ ਫਾਰਮ ਭਰ ਦਿੱਤਾ ਗਿਆ!" : "✓ Case Record Form auto-filled from Veda Assistant!");
		playChime?.();
	}, [
		assistantCasePrefill,
		lang,
		playChime
	]);
	const showStatus = (msg) => {
		setSaveToast(msg);
		setTimeout(() => setSaveToast(null), 3e3);
	};
	const toggleSection = (num) => {
		setOpenSections((prev) => ({
			...prev,
			[num]: !prev[num]
		}));
		playChime?.();
	};
	const expandAll = (expand) => {
		const next = {};
		for (let i = 1; i <= 8; i++) next[i] = expand;
		setOpenSections(next);
		playChime?.();
	};
	const goToStepSection = (target) => {
		setOpenSections((prev) => ({
			...prev,
			[target]: true
		}));
		playChime?.();
	};
	const applyFamilyAutoFill = (member) => {
		setRecord((prev) => ({
			...prev,
			patientName: member.name || prev.patientName,
			age: member.ageYears !== void 0 && member.ageYears !== null ? String(member.ageYears) : prev.age,
			sex: member.gender || member.ageGroup ? formatGenderForLang(member.gender || member.ageGroup, lang) : prev.sex,
			pastHistory: member.notes && !prev.pastHistory ? member.notes : prev.pastHistory,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		}));
		playChime?.();
		showStatus(lang === "hi" ? `✓ ${member.name} का विवरण भरा गया` : lang === "pa" ? `✓ ${member.name} ਦੀ ਜਾਣਕਾਰੀ ਭਰੀ ਗਈ` : `✓ Auto-filled details for ${member.name}`);
	};
	const toggleMultiOption = (field, optionId) => {
		setRecord((prev) => {
			const current = prev[field];
			const next = current.includes(optionId) ? current.filter((item) => item !== optionId) : [...current, optionId];
			return {
				...prev,
				[field]: next,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			};
		});
	};
	const updateComplaintRow = (rowId, key, value) => {
		setRecord((prev) => ({
			...prev,
			complaints: prev.complaints.map((r) => r.id === rowId ? {
				...r,
				[key]: value
			} : r),
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		}));
	};
	const addComplaintRow = () => {
		setRecord((prev) => ({
			...prev,
			complaints: [...prev.complaints, createEmptyComplaintRow()]
		}));
		playChime?.();
	};
	const removeComplaintRow = (rowId) => {
		setRecord((prev) => {
			const remaining = prev.complaints.filter((r) => r.id !== rowId);
			return {
				...prev,
				complaints: remaining.length > 0 ? remaining : [createEmptyComplaintRow()]
			};
		});
		playChime?.();
	};
	const handleSaveCaseRecord = async () => {
		const nowIso = (/* @__PURE__ */ new Date()).toISOString();
		const recordToSave = {
			...record,
			patientName: record.patientName.trim() || formatPatientNameForLang("Unnamed Case Record", lang),
			sex: record.sex ? formatGenderForLang(record.sex, lang) : "",
			updatedAt: nowIso
		};
		const updatedList = savedRecords.findIndex((r) => r.id === recordToSave.id) >= 0 ? savedRecords.map((r) => r.id === recordToSave.id ? recordToSave : r) : [recordToSave, ...savedRecords];
		setRecord(recordToSave);
		setSavedRecords(updatedList);
		await saveSecureCaseRecords(updatedList);
		playChime?.();
		showStatus(lang === "hi" ? "✓ एन्क्रिप्टेड जर्नल में केस सुरक्षित किया गया!" : lang === "pa" ? "✓ ਸੁਰੱਖਿਅਤ ਡਾਇਰੀ ਵਿੱਚ ਕੇਸ ਸਾਂਭਿਆ ਗਿਆ!" : "✓ Case record saved to encrypted local storage!");
	};
	const handleLogToJournal = async () => {
		const topSaltId = analyzedSalts[0]?.saltId || "calc-phos";
		const topSalt = tissueSalts.find((s) => s.id === topSaltId);
		const defaultEvaluation = lang === "hi" ? "बायोकेमिक केस मूल्यांकन" : lang === "pa" ? "ਬਾਇਓਕੈਮਿਕ ਕੇਸ ਮੁਲਾਂਕਣ" : "Biochemic Case Evaluation";
		const complaintSummary = record.complaints.map((c) => [c.locationTissue, c.sensationCharacter].filter(Boolean).join(": ")).filter(Boolean).join(" | ") || defaultEvaluation;
		const caseFallbackName = formatPatientNameForLang("Case Record Patient", lang);
		const { patientName, age, gender, prakriti } = resolvePatientDemographics(lang, {
			patientName: record.patientName,
			age: record.age,
			gender: record.sex
		}, caseFallbackName);
		const regPrefix = lang === "hi" ? "केस पंजीकरण" : lang === "pa" ? "ਕੇਸ ਰਜਿਸਟ੍ਰੇਸ਼ਨ" : "Case Reg";
		const datePrefix = lang === "hi" ? "दिनांक" : lang === "pa" ? "ਮਿਤੀ" : "Date";
		const bpPrefix = lang === "hi" ? "रक्तचाप" : lang === "pa" ? "ਬੀ.ਪੀ." : "BP";
		const pulsePrefix = lang === "hi" ? "नाड़ी" : lang === "pa" ? "ਨਬਜ਼" : "Pulse";
		const tempPrefix = lang === "hi" ? "तापमान" : lang === "pa" ? "ਤਾਪਮਾਨ" : "Temp";
		const mentalPrefix = lang === "hi" ? "मानसिक स्थिति" : lang === "pa" ? "ਮਾਨਸਿਕ ਸਥਿਤੀ" : "Mental";
		const newEntry = {
			id: `case_rx_${Date.now()}`,
			patientName,
			age,
			gender,
			primaryComplaint: `[${record.caseRegNo}] ${complaintSummary}`,
			saltId: topSalt?.id || "calc-phos",
			potency: "6X",
			frequency: formatFrequencyForLang("TDS (3 times daily)", lang),
			dosageInstructions: record.potencyBioCombNotes.trim() || formatDosageForLang("4 tablets dissolved in warm water before meals (per Case Record)", lang),
			followUpNotes: record.dietRegimenAdvice.trim() || `${regPrefix}: ${record.caseRegNo} | ${datePrefix}: ${record.date}`,
			consultationDate: (/* @__PURE__ */ new Date()).toLocaleDateString(lang === "hi" ? "hi-IN" : lang === "pa" ? "pa-IN" : "en-US", {
				year: "numeric",
				month: "short",
				day: "numeric"
			}),
			updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
			prakriti,
			customClinicalNotes: [
				record.bp ? `${bpPrefix}: ${record.bp}` : "",
				record.pulse ? `${pulsePrefix}: ${record.pulse}` : "",
				record.temp ? `${tempPrefix}: ${record.temp}` : "",
				record.mentalNotes ? `${mentalPrefix}: ${record.mentalNotes}` : ""
			].filter(Boolean).join(" • ")
		};
		const existing = await loadSecureNotebook() || [];
		await saveSecureNotebook([newEntry, ...Array.isArray(existing) ? existing : []]);
		setJournalLogged(true);
		playChime?.();
		setTimeout(() => setJournalLogged(false), 3500);
	};
	const handleLoadSavedRecord = (item) => {
		setRecord(item);
		setShowSavedDrawer(false);
		playChime?.();
		showStatus(lang === "hi" ? `✓ ${item.patientName} का केस खोला गया` : lang === "pa" ? `✓ ${item.patientName} ਦਾ ਕੇਸ ਖੋਲ੍ਹਿਆ ਗਿਆ` : `✓ Loaded case record for ${item.patientName}`);
	};
	const handleDeleteSavedRecord = async (id) => {
		const updated = savedRecords.filter((r) => r.id !== id);
		setSavedRecords(updated);
		setConfirmDeleteId(null);
		await saveSecureCaseRecords(updated);
		if (record.id === id) setRecord(createFreshCaseRecord());
		playChime?.();
	};
	const handleStartFresh = () => {
		setRecord(createFreshCaseRecord());
		setOpenSections({
			1: true,
			2: true,
			3: false,
			4: false,
			5: false,
			6: false,
			7: false,
			8: true
		});
		playChime?.();
		showStatus(lang === "hi" ? "✓ नया खाली केस प्रपत्र तैयार है" : lang === "pa" ? "✓ ਨਵਾਂ ਖਾਲੀ ਕੇਸ ਫਾਰਮ ਤਿਆਰ ਹੈ" : "✓ Started fresh case record form");
	};
	const handleExportPdf = (mode) => {
		setPrintPreviewMode(mode);
		playChime?.();
		setTimeout(() => {
			try {
				window.print();
			} catch {}
		}, 180);
	};
	const t = {
		en: {
			title: "Biochemic Case Record Form",
			subtitle: "8-Section Holistic Schüssler Case-Taking & A4 PDF Sheet",
			exportFilled: "Export Filled Case Sheet (A4 PDF)",
			exportBlank: "Download Blank Printable Form (A4 PDF)",
			saveBtn: "Save Case Record",
			freshBtn: "Start Fresh Form",
			savedBtn: "Saved Cases",
			logJournalBtn: "Log Summary to Journal",
			logJournalDone: "✓ Logged to Journal!",
			expandAll: "Expand All 8",
			collapseAll: "Collapse All",
			autofillTitle: "1-Tap Auto-Fill from Family Profiles:",
			noRecords: "No saved case records yet. Fill out the form and tap \"Save Case Record\".",
			confirmDel: "Confirm",
			cancel: "Cancel",
			prevSec: "Previous Section",
			nextSec: "Next Section",
			sec1: "1. Patient Demographics",
			sec2: "2. Chief Complaints Table",
			sec3: "3. History of Present Illness, Past & Family History",
			sec4: "4. Biochemic Constitutional & Tissue Indicators",
			sec5: "5. Physical Generals",
			sec6: "6. Mental & Nervous State",
			sec7: "7. Clinical Examination & Vitals",
			sec8: "8. Biochemic Analysis & Regimen Summary",
			date: "Date",
			caseNo: "Case / Reg. No.",
			patientName: "Patient Full Name",
			age: "Age",
			sex: "Sex",
			sexOptions: [
				"Male",
				"Female",
				"Other",
				"Child"
			],
			maritalStatus: "Marital Status",
			occupation: "Occupation",
			addressPhone: "Address & Phone",
			addRow: "+ Add Complaint Row",
			locTissue: "Location & Affected Tissue",
			sensation: "Sensation / Character",
			duration: "Duration",
			modalities: "Modalities (< Aggr. / > Amel.)",
			concomitants: "Concomitants",
			onset: "Onset & Course",
			pastHist: "Past Illnesses / Surgeries / Trauma",
			meds: "Previous / Current Medications",
			familyHist: "Family Chronic Tendencies",
			tongueCoat: "Tongue Examination — Color & Coating",
			tongueMoist: "Tongue Moisture",
			discType: "Discharges & Excretions — Type",
			discApp: "Discharges — Appearance",
			faceComp: "Facial Diagnosis & Complexion",
			skinTex: "Skin Texture & Signs",
			thermal: "Thermal Reaction",
			aggr: "Aggravation (< Worse By)",
			amel: "Amelioration (> Better By)",
			appetite: "Appetite & Cravings",
			aversions: "Aversions",
			thirst: "Thirst Pattern",
			thirstOpts: [
				"Normal",
				"Thirstless",
				"Excessive Cold",
				"Excessive Warm"
			],
			thirstNotes: "Thirst Details",
			stoolUrine: "Stool & Urine",
			sleepDreams: "Sleep & Dreams",
			menstrual: "Menstrual / Obstetric History",
			temperament: "Temperament Indicators",
			mentalNotes: "Brain-fag / Nervous Exhaustion Notes",
			bp: "BP (mmHg)",
			pulse: "Pulse (/min)",
			temp: "Temp (°F)",
			weight: "Weight (kg)",
			systemic: "Systemic Examination",
			analysisHead: "Auto-Highlighted Tissue Salt Indicators (from Section 4 & 6)",
			analysisEmpty: "Check any tongue, discharge, facial, thermal, modality, or temperament boxes in Sections 4 & 6 to auto-highlight matching Schüssler Tissue Salts.",
			matchesLabel: "indicators matched",
			potencyNotes: "Potency / Bio-Combination Regimen Notes",
			dietNotes: "Diet & Regimen Advice"
		},
		hi: {
			title: "बायोकेमिक रोगी केस प्रपत्र",
			subtitle: "८-चरणीय संपूर्ण शुस्लर केस-टेकिंग एवं A4 प्रिंट शीट",
			exportFilled: "भरा केस प्रपत्र डाउनलोड (A4 PDF)",
			exportBlank: "खाली प्रिंट फॉर्म डाउनलोड (A4 PDF)",
			saveBtn: "केस सुरक्षित करें",
			freshBtn: "नया प्रपत्र शुरू करें",
			savedBtn: "सहेजे गए केस",
			logJournalBtn: "दैनिकी (Journal) में दर्ज करें",
			logJournalDone: "✓ दैनिकी में दर्ज हुआ!",
			expandAll: "सभी ८ खोलें",
			collapseAll: "सभी बंद करें",
			autofillTitle: "परिवार प्रोफ़ाइल से १-टैप ऑटो-फ़िल:",
			noRecords: "अभी कोई केस प्रपत्र सुरक्षित नहीं है। नीचे प्रपत्र भरकर \"केस सुरक्षित करें\" दबाएं।",
			confirmDel: "हटाएं",
			cancel: "रद्द",
			prevSec: "पिछला खंड",
			nextSec: "अगला खंड",
			sec1: "१. रोगी का परिचय",
			sec2: "२. मुख्य शिकायतें तालिका",
			sec3: "३. रोग का इतिहास, पूर्व व पारिवारिक इतिहास",
			sec4: "४. बायोकेमिक संवैधानिक एवं ऊतक संकेतक",
			sec5: "५. शारीरिक सामान्य लक्षण",
			sec6: "६. मानसिक एवं स्नायु स्थिति",
			sec7: "७. क्लिनिकल परीक्षण एवं वाइटल्स",
			sec8: "८. बायोकेमिक विश्लेषण एवं उपचार सारांश",
			date: "दिनांक",
			caseNo: "केस / पंजीकरण नं.",
			patientName: "रोगी का पूरा नाम",
			age: "आयु",
			sex: "लिंग",
			sexOptions: [
				"पुरुष",
				"महिला",
				"अन्य",
				"बालक"
			],
			maritalStatus: "वैवाहिक स्थिति",
			occupation: "व्यवसाय",
			addressPhone: "पता और फ़ोन नं.",
			addRow: "+ नई शिकायत पंक्ति जोड़ें",
			locTissue: "स्थान व प्रभावित ऊतक",
			sensation: "अनुभूति / लक्षण प्रकृति",
			duration: "अवधि",
			modalities: "वृद्धि (<) व राहत (>)",
			concomitants: "सहवर्ती लक्षण",
			onset: "रोग आरंभ व प्रगति",
			pastHist: "पूर्व रोग / सर्जरी / चोट",
			meds: "पूर्व / वर्तमान औषधियां",
			familyHist: "पारिवारिक दीर्घकालिक प्रवृत्तियां",
			tongueCoat: "जीभ परीक्षण — रंग व परत",
			tongueMoist: "जीभ की नमी",
			discType: "स्राव का प्रकार",
			discApp: "स्राव का स्वरूप व रंग",
			faceComp: "मुखाकृति व रंगत",
			skinTex: "त्वचा की बनावट व चिह्न",
			thermal: "तापीय प्रतिक्रिया",
			aggr: "रोग वृद्धि (<)",
			amel: "रोग राहत (>)",
			appetite: "भूख व विशेष इच्छाएं",
			aversions: "अरुचि / नापसंद",
			thirst: "प्यास का स्वरूप",
			thirstOpts: [
				"सामान्य",
				"प्यास रहित",
				"अत्यधिक ठंडा पानी",
				"गुनगुना / गर्म पानी"
			],
			thirstNotes: "प्यास विवरण",
			stoolUrine: "मल व मूत्र विवरण",
			sleepDreams: "नींद व स्वप्न",
			menstrual: "मासिक धर्म / प्रसूति इतिहास",
			temperament: "मानसिक स्वभाव",
			mentalNotes: "मानसिक थकान टिप्पणी",
			bp: "रक्तचाप (mmHg)",
			pulse: "नाड़ी (/min)",
			temp: "तापमान (°F)",
			weight: "वजन (kg)",
			systemic: "प्रणालीगत परीक्षण",
			analysisHead: "स्वतः-पहचाने गए ऊतक लवण संकेतक (खंड ४ व ६ के आधार पर)",
			analysisEmpty: "खंड ४ और ६ में जीभ, स्राव, चेहरा, तापमान, या मानसिक संकेतक चुनते ही यहाँ उपयुक्त शूस्लर ऊतक लवण स्वतः उभर आएंगे।",
			matchesLabel: "संकेतक मेल खाते हैं",
			potencyNotes: "पोटेंसी / बायो-कॉम्बिनेशन टिप्पणी",
			dietNotes: "आहार एवं जीवनशैली परामर्श"
		},
		pa: {
			title: "ਬਾਇਓਕੈਮਿਕ ਕੇਸ ਰਿਕਾਰਡ ਫਾਰਮ",
			subtitle: "੮-ਭਾਗਾਂ ਵਾਲਾ ਸੰਪੂਰਨ ਸ਼ੂਸਲਰ ਕੇਸ ਫਾਰਮ ਅਤੇ A4 PDF",
			exportFilled: "ਭਰਿਆ ਕੇਸ ਫਾਰਮ ਡਾਊਨਲੋਡ (A4 PDF)",
			exportBlank: "ਖਾਲੀ ਪ੍ਰਿੰਟ ਫਾਰਮ ਡਾਊਨਲੋਡ (A4 PDF)",
			saveBtn: "ਕੇਸ ਸੁਰੱਖਿਅਤ ਕਰੋ",
			freshBtn: "ਨਵਾਂ ਫਾਰਮ ਸ਼ੁਰੂ ਕਰੋ",
			savedBtn: "ਸੰਭਾਲੇ ਕੇਸ",
			logJournalBtn: "ਡਾਇਰੀ ਵਿੱਚ ਦਰਜ ਕਰੋ",
			logJournalDone: "✓ ਡਾਇਰੀ ਵਿੱਚ ਦਰਜ ਹੋ ਗਿਆ!",
			expandAll: "ਸਾਰੇ ੮ ਖੋਲ੍ਹੋ",
			collapseAll: "ਸਾਰੇ ਬੰਦ ਕਰੋ",
			autofillTitle: "ਪਰਿਵਾਰ ਪ੍ਰੋਫਾਈਲ ਤੋਂ ੧-ਟੈਪ ਆਟੋ-ਭਰੋ:",
			noRecords: "ਅਜੇ ਕੋਈ ਕੇਸ ਰਿਕਾਰਡ ਸੰਭਾਲਿਆ ਨਹੀਂ ਗਿਆ। ਫਾਰਮ ਭਰ ਕੇ ਸੁਰੱਖਿਅਤ ਕਰੋ।",
			confirmDel: "ਹਟਾਓ",
			cancel: "ਰੱਦ ਕਰੋ",
			prevSec: "ਪਿਛਲਾ ਭਾਗ",
			nextSec: "ਅਗਲਾ ਭਾਗ",
			sec1: "੧. ਮਰੀਜ਼ ਦੀ ਜਾਣਕਾਰੀ",
			sec2: "੨. ਮੁੱਖ ਤਕਲੀਫ਼ਾਂ ਦੀ ਸਾਰਣੀ",
			sec3: "੩. ਮੌਜੂਦਾ, ਪਿਛਲਾ ਅਤੇ ਪਰਿਵਾਰਕ ਇਤਿਹਾਸ",
			sec4: "੪. ਬਾਇਓਕੈਮਿਕ ਸੰਵਿਧਾਨਕ ਅਤੇ ਟਿਸ਼ੂ ਸੰਕੇਤ",
			sec5: "੫. ਸਰੀਰਕ ਆਮ ਲੱਛਣ",
			sec6: "੬. ਮਾਨਸਿਕ ਅਤੇ ਨਸਾਂ ਦੀ ਸਥਿਤੀ",
			sec7: "੭. ਕਲੀਨਿਕਲ ਜਾਂਚ ਅਤੇ ਵਾਈਟਲਜ਼",
			sec8: "੮. ਬਾਇਓਕੈਮਿਕ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਸਲਾਹ",
			date: "ਮਿਤੀ",
			caseNo: "ਕੇਸ / ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਨੰ.",
			patientName: "ਮਰੀਜ਼ ਦਾ ਪੂਰਾ ਨਾਮ",
			age: "ਉਮਰ",
			sex: "ਲਿੰਗ",
			sexOptions: [
				"ਪੁਰਸ਼",
				"ਔਰਤ",
				"ਹੋਰ",
				"ਬੱਚਾ"
			],
			maritalStatus: "ਵਿਆਹੁਤਾ ਸਥਿਤੀ",
			occupation: "ਕਿੱਤਾ",
			addressPhone: "ਪਤਾ ਅਤੇ ਫ਼ੋਨ ਨੰ.",
			addRow: "+ ਨਵੀਂ ਤਕਲੀਫ਼ ਲਾਈਨ ਜੋੜੋ",
			locTissue: "ਥਾਂ ਤੇ ਪ੍ਰਭਾਵਿਤ ਟਿਸ਼ੂ",
			sensation: "ਅਹਿਸਾਸ / ਲੱਛਣ",
			duration: "ਸਮਾਂ ਮਿਆਦ",
			modalities: "ਵਾਧਾ (<) ਤੇ ਰਾਹਤ (>)",
			concomitants: "ਨਾਲ ਦੇ ਲੱਛਣ",
			onset: "ਸ਼ੁਰੂਆਤ ਤੇ ਪ੍ਰਕਿਰਿਆ",
			pastHist: "ਪੁਰਾਣੀਆਂ ਬਿਮਾਰੀਆਂ / ਸਰਜਰੀ / ਸੱਟ",
			meds: "ਪੁਰਾਣੀਆਂ / ਮੌਜੂਦਾ ਦਵਾਈਆਂ",
			familyHist: "ਪਰਿਵਾਰਕ ਪੁਰਾਣੀਆਂ ਪ੍ਰਵਿਰਤੀਆਂ",
			tongueCoat: "ਜੀਭ ਦੀ ਜਾਂਚ — ਰੰਗ ਤੇ ਤਹਿ",
			tongueMoist: "ਜੀਭ ਦੀ ਨਮੀ",
			discType: "ਰਿਸਾਅ ਦੀ ਕਿਸਮ",
			discApp: "ਰਿਸਾਅ ਦਾ ਸਰੂਪ ਤੇ ਰੰਗ",
			faceComp: "ਚਿਹਰੇ ਦਾ ਰੰਗ ਤੇ ਰੂਪ",
			skinTex: "ਚਮੜੀ ਦੀ ਬਣਤਰ ਤੇ ਨਿਸ਼ਾਨ",
			thermal: "ਤਾਪਮਾਨ ਪ੍ਰਤੀਕਿਰਿਆ",
			aggr: "ਵਾਧਾ (<)",
			amel: "ਰਾਹਤ (>)",
			appetite: "ਭੁੱਖ ਤੇ ਖਾਣ ਦੀਆਂ ਇੱਛਾਵਾਂ",
			aversions: "ਨਾਪਸੰਦ / ਪਰਹੇਜ਼",
			thirst: "ਪਿਆਸ",
			thirstOpts: [
				"ਆਮ",
				"ਬਿਨਾਂ ਪਿਆਸ",
				"ਬਹੁਤ ਠੰਢਾ ਪਾਣੀ",
				"ਕੋਸਾ / ਗਰਮ ਪਾਣੀ"
			],
			thirstNotes: "ਪਿਆਸ ਵੇਰਵਾ",
			stoolUrine: "ਮਲ ਅਤੇ ਪਿਸ਼ਾਬ",
			sleepDreams: "ਨੀਂਦ ਤੇ ਸੁਪਨੇ",
			menstrual: "ਮਾਹਵਾਰੀ / ਪ੍ਰਸੂਤੀ ਇਤਿਹਾਸ",
			temperament: "ਮਾਨਸਿਕ ਸੁਭਾਅ",
			mentalNotes: "ਦਿਮਾਗੀ ਥਕਾਵਟ ਨੋਟਸ",
			bp: "ਬੀ.ਪੀ. (mmHg)",
			pulse: "ਨਬਜ਼ (/min)",
			temp: "ਤਾਪਮਾਨ (°F)",
			weight: "ਭਾਰ (kg)",
			systemic: "ਸਿਸਟਮਿਕ ਜਾਂਚ",
			analysisHead: "ਆਪਣੇ-ਆਪ ਚੁਣੇ ਟਿਸ਼ੂ ਲੂਣ ਸੰਕੇਤ (ਭਾਗ ੪ ਤੇ ੬ ਤੋਂ)",
			analysisEmpty: "ਭਾਗ ੪ ਅਤੇ ੬ ਵਿੱਚ ਜੀਭ, ਰਿਸਾਅ, ਚਿਹਰਾ, ਤਾਪਮਾਨ ਜਾਂ ਮਾਨਸਿਕ ਸੰਕੇਤ ਚੁਣਨ ਤੇ ਇੱਥੇ ਢੁਕਵੇਂ ਟਿਸ਼ੂ ਲੂਣ ਆਪਣੇ-ਆਪ ਦਿਖਾਈ ਦੇਣਗੇ।",
			matchesLabel: "ਸੰਕੇਤ ਮੇਲ ਖਾਂਦੇ ਹਨ",
			potencyNotes: "ਪੋਟੈਂਸੀ / ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਨੋਟਸ",
			dietNotes: "ਖੁਰਾਕ ਤੇ ਜੀਵਨਸ਼ੈਲੀ ਸਲਾਹ"
		}
	}[lang];
	const sectionCompletion = (0, import_react.useMemo)(() => {
		return {
			1: Boolean(record.patientName.trim() || record.age.trim() || record.addressPhone.trim()),
			2: record.complaints.some((c) => c.locationTissue.trim() || c.sensationCharacter.trim()),
			3: Boolean(record.onsetAndCourse.trim() || record.pastHistory.trim() || record.currentMedications.trim() || record.familyHistory.trim()),
			4: record.tongueCoating.length + record.tongueMoisture.length + record.dischargeType.length + record.dischargeAppearance.length + record.facialComplexion.length + record.skinTexture.length + record.thermalReaction.length + record.aggravations.length + record.ameliorations.length > 0,
			5: Boolean(record.appetiteCravings.trim() || record.thirstType.trim() || record.stoolUrine.trim() || record.sleepDreams.trim()),
			6: record.temperaments.length > 0 || Boolean(record.mentalNotes.trim()),
			7: Boolean(record.bp.trim() || record.pulse.trim() || record.temp.trim() || record.weight.trim() || record.systemicExam.trim()),
			8: Boolean(analyzedSalts.length > 0 || record.potencyBioCombNotes.trim() || record.dietRegimenAdvice.trim())
		};
	}, [record, analyzedSalts]);
	const renderCheckboxGroup = (title, field, options) => {
		const selected = record[field];
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-bold text-[var(--text-main)]",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-1.5",
				children: options.map((opt) => {
					const active = selected.includes(opt.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => toggleMultiOption(field, opt.id),
						className: `min-h-[36px] px-2.5 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 border cursor-pointer transition-all text-left ${active ? "bg-teal-800 text-white border-teal-700 shadow-xs font-bold" : "bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-500"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `w-3.5 h-3.5 rounded flex items-center justify-center border text-[10px] shrink-0 ${active ? "bg-amber-400 border-amber-300 text-teal-950 font-black" : "border-[var(--text-muted)]"}`,
							children: active ? "✓" : ""
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.label[lang] })]
					}, opt.id);
				})
			})]
		});
	};
	const renderSectionHeader = (num, title) => {
		const isOpen = openSections[num];
		const done = sectionCompletion[num];
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => toggleSection(num),
			className: "w-full p-3.5 sm:p-4 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[var(--bg-card-sub)]/60 transition-colors",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2.5 min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${done ? "bg-emerald-600 text-white" : "bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30"}`,
					children: done ? "✓" : num
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm sm:text-base font-bold font-serif text-[var(--text-main)] truncate",
					children: title
				})]
			}), isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-4 h-4 text-[var(--text-muted)] shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4 text-[var(--text-muted)] shrink-0" })]
		});
	};
	const renderStepFooter = (num) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pt-3 mt-2 border-t border-[var(--border-color)] flex items-center justify-between gap-2",
		children: [num > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => goToStepSection(num - 1),
			className: "px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-semibold flex items-center gap-1 cursor-pointer hover:border-amber-500",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.prevSec })]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), num < 8 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => goToStepSection(num + 1),
			className: "px-3 py-1.5 rounded-xl bg-amber-600/15 border border-amber-500/40 text-amber-900 dark:text-amber-200 text-xs font-bold flex items-center gap-1 cursor-pointer hover:bg-amber-600/25",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.nextSec }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full pb-16 space-y-4",
		children: [
			saveToast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed top-20 left-1/2 -translate-x-1/2 z-[110] px-4 py-2 rounded-2xl bg-teal-900 text-white text-xs font-bold shadow-2xl border border-amber-300",
				children: saveToast
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/images/biochemic-lotus-mortar-3d.png",
								alt: "Biochemic Veda",
								className: "w-12 h-12 rounded-full border border-amber-500/45 bg-transparent object-contain shrink-0 drop-shadow-xs"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base sm:text-lg font-black font-serif text-[var(--text-main)]",
								children: t.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[var(--text-muted)]",
								children: t.subtitle
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowSavedDrawer((v) => !v),
								className: "px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-xs font-bold flex items-center gap-1.5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									t.savedBtn,
									" (",
									savedRecords.length,
									")"
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleStartFresh,
								className: "px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-teal-500 text-xs font-bold flex items-center gap-1.5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePlus2, { className: "w-3.5 h-3.5 text-teal-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.freshBtn })]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-[var(--border-color)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleSaveCaseRecord,
								className: "min-h-[42px] px-3 py-2 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.saveBtn })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleExportPdf("filled"),
								className: "min-h-[42px] px-3 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.exportFilled })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleExportPdf("blank"),
								className: "min-h-[42px] px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-amber-500/40 hover:border-amber-600 text-[var(--text-main)] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.exportBlank })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 pt-1 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 overflow-x-auto pb-0.5",
							children: [
								1,
								2,
								3,
								4,
								5,
								6,
								7,
								8
							].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => goToStepSection(n),
								className: `w-7 h-7 rounded-lg text-[11px] font-bold border cursor-pointer shrink-0 transition-colors ${sectionCompletion[n] ? "bg-emerald-600 text-white border-emerald-600" : openSections[n] ? "bg-amber-600 text-white border-amber-600" : "bg-[var(--bg-card-sub)] text-[var(--text-muted)] border-[var(--border-color)]"}`,
								children: n
							}, n))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => expandAll(true),
									className: "text-[11px] font-bold text-amber-700 dark:text-amber-300 hover:underline cursor-pointer",
									children: t.expandAll
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[var(--text-muted)]",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => expandAll(false),
									className: "text-[11px] font-bold text-[var(--text-muted)] hover:underline cursor-pointer",
									children: t.collapseAll
								})
							]
						})]
					}),
					showSavedDrawer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-bold flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [t.savedBtn, " (AES-256 Encrypted)"] })]
							})
						}), savedRecords.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--text-muted)]",
							children: t.noRecords
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-1.5 max-h-60 overflow-y-auto",
							children: savedRecords.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleLoadSavedRecord(item),
									className: "text-left flex-1 min-w-0 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-bold text-[var(--text-main)] truncate",
										children: [
											formatPatientNameForLang(item.patientName, lang),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono text-[10px] text-amber-700 dark:text-amber-300",
												children: [
													"(",
													item.caseRegNo,
													")"
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-[var(--text-muted)]",
										children: [
											item.date,
											" · ",
											item.complaints?.[0]?.locationTissue || "—"
										]
									})]
								}), confirmDeleteId === item.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleDeleteSavedRecord(item.id),
										className: "px-2 py-1 rounded-lg bg-rose-600 text-white text-[10px] font-bold cursor-pointer",
										children: t.confirmDel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setConfirmDeleteId(null),
										className: "px-2 py-1 rounded-lg bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[10px] font-bold cursor-pointer",
										children: t.cancel
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setConfirmDeleteId(item.id),
									className: "p-1.5 text-[var(--text-muted)] hover:text-rose-600 cursor-pointer shrink-0",
									"aria-label": "Delete case record",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
								})]
							}, item.id))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3 rounded-2xl bg-amber-500/12 border border-amber-600/40 flex items-start gap-2.5 text-xs text-[var(--text-main)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "leading-relaxed font-medium",
					children: CASE_FORM_SAFETY_DISCLAIMER[lang]
				})]
			}),
			familyProfiles.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs font-bold text-teal-800 dark:text-teal-300 flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.autofillTitle })]
				}), familyProfiles.map((member) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => applyFamilyAutoFill(member),
					className: "px-2.5 py-1 rounded-full bg-teal-800/10 hover:bg-teal-800 hover:text-white border border-teal-700/30 text-xs font-semibold text-teal-900 dark:text-teal-200 transition-colors cursor-pointer",
					children: [
						"⚡ ",
						member.name,
						" ",
						member.ageYears ? `(${member.ageYears}y)` : ""
					]
				}, member.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs overflow-hidden",
				children: [renderSectionHeader(1, t.sec1), openSections[1] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 pt-1 border-t border-[var(--border-color)] space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
									children: t.date
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "date",
									value: record.date,
									onChange: (e) => setRecord({
										...record,
										date: e.target.value
									}),
									className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
									children: t.caseNo
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: record.caseRegNo,
									onChange: (e) => setRecord({
										...record,
										caseRegNo: e.target.value
									}),
									className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-mono"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
									children: t.patientName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: record.patientName,
									onChange: (e) => setRecord({
										...record,
										patientName: e.target.value
									}),
									placeholder: t.patientName,
									className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
									children: t.age
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: record.age,
									onChange: (e) => setRecord({
										...record,
										age: e.target.value
									}),
									placeholder: "e.g. 38 yrs",
									className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
									children: t.sex
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: record.sex ? formatGenderForLang(record.sex, lang) : "",
									onChange: (e) => setRecord({
										...record,
										sex: e.target.value
									}),
									className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "—"
										}),
										t.sexOptions.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: opt,
											children: opt
										}, opt)),
										record.sex && !t.sexOptions.includes(formatGenderForLang(record.sex, lang)) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: formatGenderForLang(record.sex, lang),
											children: formatGenderForLang(record.sex, lang)
										})
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
									children: t.maritalStatus
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: record.maritalStatus,
									onChange: (e) => setRecord({
										...record,
										maritalStatus: e.target.value
									}),
									className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
									children: t.occupation
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: record.occupation,
									onChange: (e) => setRecord({
										...record,
										occupation: e.target.value
									}),
									className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
							children: t.addressPhone
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: record.addressPhone,
							onChange: (e) => setRecord({
								...record,
								addressPhone: e.target.value
							}),
							className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
						})] }),
						renderStepFooter(1)
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs overflow-hidden",
				children: [renderSectionHeader(2, t.sec2), openSections[2] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 pt-2 border-t border-[var(--border-color)] space-y-3",
					children: [
						record.complaints.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-bold text-amber-800 dark:text-amber-300 font-mono",
										children: ["#", idx + 1]
									}), record.complaints.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => removeComplaintRow(row.id),
										className: "p-1 rounded-lg text-[var(--text-muted)] hover:text-rose-600 cursor-pointer",
										"aria-label": "Remove complaint row",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: row.locationTissue,
											onChange: (e) => updateComplaintRow(row.id, "locationTissue", e.target.value),
											placeholder: t.locTissue,
											className: "px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-xs"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: row.sensationCharacter,
											onChange: (e) => updateComplaintRow(row.id, "sensationCharacter", e.target.value),
											placeholder: t.sensation,
											className: "px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-xs"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: row.duration,
											onChange: (e) => updateComplaintRow(row.id, "duration", e.target.value),
											placeholder: t.duration,
											className: "px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-xs"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: row.modalities,
										onChange: (e) => updateComplaintRow(row.id, "modalities", e.target.value),
										placeholder: t.modalities,
										className: "px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-xs"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: row.concomitants,
										onChange: (e) => updateComplaintRow(row.id, "concomitants", e.target.value),
										placeholder: t.concomitants,
										className: "px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-xs"
									})]
								})
							]
						}, row.id)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: addComplaintRow,
							className: "px-3 py-2 rounded-xl bg-amber-500/15 border border-amber-500/35 text-xs font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5 cursor-pointer hover:bg-amber-500/25",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.addRow })]
						}),
						renderStepFooter(2)
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs overflow-hidden",
				children: [renderSectionHeader(3, t.sec3), openSections[3] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 pt-2 border-t border-[var(--border-color)] space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
								children: t.onset
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 2,
								value: record.onsetAndCourse,
								onChange: (e) => setRecord({
									...record,
									onsetAndCourse: e.target.value
								}),
								className: "w-full p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
								children: t.pastHist
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 2,
								value: record.pastHistory,
								onChange: (e) => setRecord({
									...record,
									pastHistory: e.target.value
								}),
								className: "w-full p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
								children: t.meds
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 2,
								value: record.currentMedications,
								onChange: (e) => setRecord({
									...record,
									currentMedications: e.target.value
								}),
								className: "w-full p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
								children: t.familyHist
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 2,
								value: record.familyHistory,
								onChange: (e) => setRecord({
									...record,
									familyHistory: e.target.value
								}),
								className: "w-full p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
							})] })
						]
					}), renderStepFooter(3)]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs overflow-hidden",
				children: [renderSectionHeader(4, t.sec4), openSections[4] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 pt-2 border-t border-[var(--border-color)] space-y-2.5",
					children: [
						renderCheckboxGroup(t.tongueCoat, "tongueCoating", TONGUE_COATING_OPTIONS),
						renderCheckboxGroup(t.tongueMoist, "tongueMoisture", TONGUE_MOISTURE_OPTIONS),
						renderCheckboxGroup(t.discType, "dischargeType", DISCHARGE_TYPE_OPTIONS),
						renderCheckboxGroup(t.discApp, "dischargeAppearance", DISCHARGE_APPEARANCE_OPTIONS),
						renderCheckboxGroup(t.faceComp, "facialComplexion", FACIAL_COMPLEXION_OPTIONS),
						renderCheckboxGroup(t.skinTex, "skinTexture", SKIN_TEXTURE_OPTIONS),
						renderCheckboxGroup(t.thermal, "thermalReaction", THERMAL_REACTION_OPTIONS),
						renderCheckboxGroup(t.aggr, "aggravations", AGGRAVATION_OPTIONS),
						renderCheckboxGroup(t.amel, "ameliorations", AMELIORATION_OPTIONS),
						renderStepFooter(4)
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs overflow-hidden",
				children: [renderSectionHeader(5, t.sec5), openSections[5] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 pt-2 border-t border-[var(--border-color)] space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
									children: t.appetite
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: record.appetiteCravings,
									onChange: (e) => setRecord({
										...record,
										appetiteCravings: e.target.value
									}),
									className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
									children: t.aversions
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: record.aversions,
									onChange: (e) => setRecord({
										...record,
										aversions: e.target.value
									}),
									className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
									children: t.thirst
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: record.thirstType,
									onChange: (e) => setRecord({
										...record,
										thirstType: e.target.value
									}),
									className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "—"
									}), t.thirstOpts.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: opt,
										children: opt
									}, opt))]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
									children: t.thirstNotes
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: record.thirstNotes,
									onChange: (e) => setRecord({
										...record,
										thirstNotes: e.target.value
									}),
									className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
									children: t.stoolUrine
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: record.stoolUrine,
									onChange: (e) => setRecord({
										...record,
										stoolUrine: e.target.value
									}),
									className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
									children: t.sleepDreams
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: record.sleepDreams,
									onChange: (e) => setRecord({
										...record,
										sleepDreams: e.target.value
									}),
									className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
							children: t.menstrual
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: record.menstrualObstetric,
							onChange: (e) => setRecord({
								...record,
								menstrualObstetric: e.target.value
							}),
							className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
						})] }),
						renderStepFooter(5)
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs overflow-hidden",
				children: [renderSectionHeader(6, t.sec6), openSections[6] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 pt-2 border-t border-[var(--border-color)] space-y-3",
					children: [
						renderCheckboxGroup(t.temperament, "temperaments", TEMPERAMENT_OPTIONS),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
							children: t.mentalNotes
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							value: record.mentalNotes,
							onChange: (e) => setRecord({
								...record,
								mentalNotes: e.target.value
							}),
							className: "w-full p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
						})] }),
						renderStepFooter(6)
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs overflow-hidden",
				children: [renderSectionHeader(7, t.sec7), openSections[7] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 pt-2 border-t border-[var(--border-color)] space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
									children: t.bp
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: record.bp,
									onChange: (e) => setRecord({
										...record,
										bp: e.target.value
									}),
									placeholder: "120/80",
									className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-mono"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
									children: t.pulse
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: record.pulse,
									onChange: (e) => setRecord({
										...record,
										pulse: e.target.value
									}),
									placeholder: "72",
									className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-mono"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
									children: t.temp
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: record.temp,
									onChange: (e) => setRecord({
										...record,
										temp: e.target.value
									}),
									placeholder: "98.6",
									className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-mono"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
									children: t.weight
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: record.weight,
									onChange: (e) => setRecord({
										...record,
										weight: e.target.value
									}),
									placeholder: "64",
									className: "w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-mono"
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
							children: t.systemic
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							value: record.systemicExam,
							onChange: (e) => setRecord({
								...record,
								systemicExam: e.target.value
							}),
							className: "w-full p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
						})] }),
						renderStepFooter(7)
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl bg-[var(--bg-card)] border-2 border-amber-500/35 shadow-sm overflow-hidden",
				children: [renderSectionHeader(8, t.sec8), openSections[8] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 pt-2 border-t border-[var(--border-color)] space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
								className: "text-xs font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.analysisHead })]
							}), analyzedSalts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[var(--text-muted)]",
								children: t.analysisEmpty
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
								children: analyzedSalts.slice(0, 6).map((match) => {
									const salt = tissueSalts.find((s) => s.id === match.saltId);
									if (!salt) return null;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs font-black font-serif text-[var(--text-main)]",
													children: [
														"#",
														salt.number,
														" ",
														salt.latinName,
														" (",
														salt.chemicalFormula,
														")"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600 text-white shrink-0",
													children: [
														match.score,
														" ",
														t.matchesLabel
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-amber-800 dark:text-amber-300 font-medium",
												children: salt.commonName[lang]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex flex-wrap gap-1",
												children: match.matchedIndicators.map((ind) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "px-1.5 py-0.5 rounded bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[10px] text-[var(--text-muted)]",
													children: ["✓ ", ind.label[lang]]
												}, ind.id))
											}),
											onNavigateVault && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => onNavigateVault("pothi", salt.id),
												className: "text-[10.5px] font-bold text-teal-800 dark:text-teal-300 hover:underline inline-flex items-center gap-1 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "पोथी में देखें" : lang === "pa" ? "ਪੋਥੀ ਵਿੱਚ ਦੇਖੋ" : "Open in Pothi" })]
											})
										]
									}, match.saltId);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
							children: t.potencyNotes
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							value: record.potencyBioCombNotes,
							onChange: (e) => setRecord({
								...record,
								potencyBioCombNotes: e.target.value
							}),
							placeholder: "e.g. Kali Mur 6X + Ferr Phos 6X TDS, or BC-6...",
							className: "w-full p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-bold text-[var(--text-muted)] block mb-1",
							children: t.dietNotes
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							value: record.dietRegimenAdvice,
							onChange: (e) => setRecord({
								...record,
								dietRegimenAdvice: e.target.value
							}),
							className: "w-full p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-color)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleLogToJournal,
								className: `px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${journalLogged ? "bg-emerald-700 text-white" : "bg-teal-800/15 hover:bg-teal-800 hover:text-white text-teal-900 dark:text-teal-200 border border-teal-700/35"}`,
								children: [journalLogged ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: journalLogged ? t.logJournalDone : t.logJournalBtn })]
							}), renderStepFooter(8)]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleSaveCaseRecord,
							className: "min-h-[44px] px-3 py-2 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.saveBtn })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleExportPdf("filled"),
							className: "min-h-[44px] px-3 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.exportFilled })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleExportPdf("blank"),
							className: "min-h-[44px] px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-amber-500/40 hover:border-amber-600 text-[var(--text-main)] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.exportBlank })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3 rounded-xl bg-amber-500/12 border border-amber-600/40 flex items-start gap-2.5 text-[11px] text-[var(--text-main)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "leading-relaxed",
						children: CASE_FORM_SAFETY_DISCLAIMER[lang]
					})]
				})]
			}),
			printPreviewMode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CaseFormA4PrintSheet, {
				mode: printPreviewMode,
				record,
				lang,
				onClose: () => setPrintPreviewMode(null),
				onSwitchMode: (nextMode) => setPrintPreviewMode(nextMode)
			})
		]
	});
};
//#endregion
export { VaultCaseForm };

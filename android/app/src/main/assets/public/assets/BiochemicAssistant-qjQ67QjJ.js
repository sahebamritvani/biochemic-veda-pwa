import { t as ArrowRight } from "./arrow-right-DnOlQhja.js";
import { t as BookmarkPlus } from "./bookmark-plus-D891F8-I.js";
import { i as Camera, n as FACIAL_SIGNS, r as MessageSquareHeart, t as TONGUE_SIGNS } from "./tongueSignsData-Fg3dFehn.js";
import { n as MicOff, t as Mic } from "./mic-CJg_iyhw.js";
import { t as EMERGENCY_COPY } from "./EmergencySafetyBanner-BscKGa67.js";
import { t as RotateCcw } from "./rotate-ccw-FqiVxVZe.js";
import { t as TriangleAlert } from "./triangle-alert-DUyo1wQa.js";
import { C as createLucideIcon, E as require_react, O as __toESM, T as require_react_dom, b as Check, c as Sparkles, d as ShieldAlert, m as Layers, n as X, p as LoaderCircle, r as WifiOff, t as require_jsx_runtime, v as ClipboardList, x as BookOpen } from "./index-BnaN3X8C.js";
import { t as TISSUE_SALTS } from "./saltsData-BwgCH-IM.js";
import { t as BIO_COMBINATIONS } from "./bioCombinationsData-B_Layywi.js";
import { t as REPERTORY_CATEGORIES } from "./repertoryData-BnQJwLad.js";
import { n as HOLISTIC_SALTS_DATA } from "./holisticSaltsData-Dy0TqMZT.js";
import { B as PREGNANCY_MONTH_GUIDES, E as BIOCHEMIC_HISTORY, F as FIVE_ELEMENTS_HERBS_DATA, I as FOUR_STAGE_SYSTEM, L as MIND_MAP_MNEMONICS, N as formatHistoryReplyText, P as DAILY_REGIMEN_8_SLOTS, S as SIX_HEALING_SOUNDS, T as YIN_YANG_MASTER_PRINCIPLE, a as EXTENDED_CRAVINGS_BATCH3, b as SEVEN_GOLDEN_HABITS, d as INNER_SMILE_5_STEPS, f as JEEVAN_GHADI_24H_CLOCK, k as NEW_ERA_COMBINATIONS, n as BIOPLASMA_NOTE, p as JEEVAN_GHADI_DISCLAIMER, r as DIGITAL_REELS_ADDICTION_REPERTORY, t as AGE_GROUP_SALTS_GUIDE, u as HOT_8_MAG_PHOS_NOTE, w as YIN_YANG_FIXED_PAIRS, y as SEASONS_SALTS_GUIDE } from "./holisticAtlasBatch3Data-CTi0jx06.js";
import { _ as TEN_ORIGIN_THEORY_STAGES, d as MASTER_CRAVINGS_CATEGORIES, g as TEN_GOLDEN_RULES, m as POTENCY_SELECTION_TIERS, p as POTENCY_DISCLAIMER, r as CRAVING_FINAL_REMINDER, t as CLINICAL_SUMMARY_12, y as TRIDOSHA_AND_DHATU_MAP } from "./tenOriginAndChartsData-Dy3CT13p.js";
import { d as formatSaltLabel, p as getShortSaltCommonName } from "./caseRecordFormatting-YQlV2Mrs.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var GripHorizontal = createLucideIcon("grip-horizontal", [
	["circle", {
		cx: "12",
		cy: "9",
		r: "1",
		key: "124mty"
	}],
	["circle", {
		cx: "19",
		cy: "9",
		r: "1",
		key: "1ruzo2"
	}],
	["circle", {
		cx: "5",
		cy: "9",
		r: "1",
		key: "1a8b28"
	}],
	["circle", {
		cx: "12",
		cy: "15",
		r: "1",
		key: "1e56xg"
	}],
	["circle", {
		cx: "19",
		cy: "15",
		r: "1",
		key: "1a92ep"
	}],
	["circle", {
		cx: "5",
		cy: "15",
		r: "1",
		key: "5r1jwy"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ScanEye = createLucideIcon("scan-eye", [
	["path", {
		d: "M3 7V5a2 2 0 0 1 2-2h2",
		key: "aa7l1z"
	}],
	["path", {
		d: "M17 3h2a2 2 0 0 1 2 2v2",
		key: "4qcy5o"
	}],
	["path", {
		d: "M21 17v2a2 2 0 0 1-2 2h-2",
		key: "6vwrx8"
	}],
	["path", {
		d: "M7 21H5a2 2 0 0 1-2-2v-2",
		key: "ioqczr"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "1",
		key: "41hilf"
	}],
	["path", {
		d: "M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0",
		key: "11ak4c"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Send = createLucideIcon("send", [["path", {
	d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
	key: "1ffxy3"
}], ["path", {
	d: "m21.854 2.147-10.94 10.939",
	key: "12cjpa"
}]]);
//#endregion
//#region src/utils/biochemicAssistantEngine.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var RED_FLAG_PATTERNS = [
	"chest pain",
	"heart attack",
	"can't breathe",
	"cannot breathe",
	"breathing trouble",
	"shortness of breath",
	"unconscious",
	"fainted",
	"104",
	"105",
	"seizure",
	"pregnancy bleeding",
	"heavy bleeding",
	"severe infection",
	"suicidal",
	"सीने में दर्द",
	"सांस नहीं",
	"सांस की तकलीफ",
	"बेहोश",
	"104°",
	"गंभीर संक्रमण",
	"ਛਾਤੀ ਵਿੱਚ ਦਰਦ",
	"ਸਾਹ ਨਹੀਂ",
	"ਬੇਹੋਸ਼"
];
var KEYWORD_RULES = [
	{
		domain: "respiratory_fever",
		keywords: [
			"fever",
			"bukhar",
			"bukhaar",
			"tap",
			"temperature",
			"chill",
			"thand",
			"बुखार",
			"ताप",
			"ਬੁਖਾਰ"
		],
		salts: {
			"ferr-phos": 6,
			"kali-mur": 3,
			"nat-sulph": 2,
			"kali-phos": 2
		},
		bcs: {
			"BC-11": 7,
			"BC-6": 2
		}
	},
	{
		domain: "respiratory_fever",
		keywords: [
			"cold",
			"cough",
			"coryza",
			"sneez",
			"sardi",
			"zukam",
			"jukam",
			"khansi",
			"khasi",
			"sinus",
			"phlegm",
			"balgam",
			"chest",
			"asthma",
			"wheez",
			"breath",
			"saans",
			"sans",
			"सर्दी",
			"जुकाम",
			"खांसी",
			"बलगम",
			"दमा",
			"सांस",
			"ਜ਼ੁਕਾਮ",
			"ਖੰਘ",
			"ਦਮਾ"
		],
		salts: {
			"ferr-phos": 4,
			"kali-mur": 4,
			"kali-sulph": 3,
			"nat-mur": 3,
			"nat-sulph": 3
		},
		bcs: {
			"BC-5": 5,
			"BC-6": 6,
			"BC-2": 4
		}
	},
	{
		domain: "respiratory_fever",
		keywords: [
			"tonsil",
			"throat",
			"gala",
			"kharash",
			"hoarse",
			"swallow",
			"गला",
			"टॉन्सिल",
			"ਗਲਾ"
		],
		salts: {
			"ferr-phos": 5,
			"kali-mur": 5,
			"calc-fluor": 2
		},
		bcs: {
			"BC-10": 7,
			"BC-6": 2
		}
	},
	{
		domain: "head_nerves",
		keywords: [
			"headache",
			"migraine",
			"head",
			"sar dard",
			"sir dard",
			"sardard",
			"sirdard",
			"chakkar",
			"dizziness",
			"vertigo",
			"सिरदर्द",
			"सिर दर्द",
			"माइग्रेन",
			"चक्कर",
			"ਸਿਰਦਰਦ",
			"ਚੱਕਰ"
		],
		salts: {
			"kali-phos": 5,
			"nat-mur": 4,
			"mag-phos": 4,
			"ferr-phos": 3,
			"nat-sulph": 2
		},
		bcs: {
			"BC-12": 7,
			"BC-16": 2
		}
	},
	{
		domain: "head_nerves",
		keywords: [
			"stress",
			"anxiety",
			"worry",
			"tension",
			"insomnia",
			"sleep",
			"neend",
			"memory",
			"brain",
			"exam",
			"study",
			"weakness",
			"fatigue",
			"tired",
			"kamzori",
			"thakan",
			"nerve",
			"depression",
			"चिंता",
			"तनाव",
			"नींद",
			"अनिद्रा",
			"कमजोरी",
			"थकान",
			"दिमाग",
			"ਚਿੰਤਾ",
			"ਨੀਂਦ",
			"ਕਮਜ਼ੋਰੀ"
		],
		salts: {
			"kali-phos": 6,
			"calc-phos": 4,
			"nat-mur": 2
		},
		bcs: {
			"BC-16": 6,
			"BC-24": 5,
			"BC-27": 4,
			"BC-28": 3
		}
	},
	{
		domain: "digestive",
		keywords: [
			"acid",
			"acidity",
			"gas",
			"flatulence",
			"bloating",
			"indigestion",
			"heartburn",
			"sour",
			"reflux",
			"ulcer",
			"stomach",
			"pet",
			"pait",
			"jalan",
			"khatti",
			"dakar",
			"vomit",
			"nausea",
			"एसिडिटी",
			"गैस",
			"पेट",
			"जलन",
			"अपच",
			"खट्टी डकार",
			"उल्टी",
			"ਐਸਿਡਿਟੀ",
			"ਗੈਸ",
			"ਪੇਟ"
		],
		salts: {
			"nat-phos": 6,
			"nat-sulph": 4,
			"mag-phos": 3,
			"kali-mur": 2
		},
		bcs: {
			"BC-25": 7,
			"BC-3": 3
		}
	},
	{
		domain: "digestive",
		keywords: [
			"constipation",
			"kabz",
			"kabj",
			"hard stool",
			"piles",
			"hemorrhoid",
			"bawaseer",
			"fissure",
			"कब्ज",
			"बवासीर",
			"ਕਬਜ਼",
			"ਬਵਾਸੀਰ"
		],
		salts: {
			"calc-fluor": 5,
			"nat-mur": 4,
			"silicea": 3,
			"ferr-phos": 2
		},
		bcs: {
			"BC-4": 6,
			"BC-17": 6
		}
	},
	{
		domain: "digestive",
		keywords: [
			"diarrhoea",
			"diarrhea",
			"loose motion",
			"dast",
			"dysentery",
			"marod",
			"colic",
			"cramp",
			"liver",
			"bile",
			"jaundice",
			"दस्त",
			"पेचिश",
			"मरोड़",
			"लिवर",
			"ਦਸਤ",
			"ਪੇਚਸ਼"
		],
		salts: {
			"nat-sulph": 5,
			"ferr-phos": 4,
			"mag-phos": 4,
			"kali-phos": 3,
			"kali-mur": 3
		},
		bcs: {
			"BC-8": 5,
			"BC-9": 5,
			"BC-3": 5
		}
	},
	{
		domain: "pain_joints",
		keywords: [
			"joint",
			"arthritis",
			"rheumat",
			"knee",
			"ghutna",
			"ghutne",
			"back",
			"kamar",
			"neck",
			"shoulder",
			"sciatica",
			"gout",
			"uric",
			"stiff",
			"swelling",
			"muscle",
			"spasm",
			"pain",
			"dard",
			"जोड़",
			"घुटने",
			"कमर",
			"गठिया",
			"दर्द",
			"ऐंठन",
			"सूजन",
			"ਜੋੜ",
			"ਗੋਡੇ",
			"ਕਮਰ",
			"ਦਰਦ"
		],
		salts: {
			"mag-phos": 5,
			"calc-fluor": 4,
			"nat-phos": 4,
			"calc-phos": 3,
			"ferr-phos": 3
		},
		bcs: {
			"BC-19": 7,
			"BC-3": 2
		}
	},
	{
		domain: "skin_dental",
		keywords: [
			"skin",
			"acne",
			"pimple",
			"muhase",
			"eczema",
			"itch",
			"khujli",
			"rash",
			"boil",
			"abscess",
			"pus",
			"phoda",
			"funsi",
			"dandruff",
			"hair",
			"nail",
			"crack",
			"dry skin",
			"psoriasis",
			"त्वचा",
			"दाने",
			"मुंहासे",
			"खुजली",
			"फोड़ा",
			"पस",
			"रूसी",
			"बाल",
			"ਚਮੜੀ",
			"ਖੁਜਲੀ",
			"ਫਿਨਸੀ"
		],
		salts: {
			"calc-sulph": 5,
			"silicea": 5,
			"kali-sulph": 4,
			"nat-mur": 3,
			"calc-fluor": 3
		},
		bcs: { "BC-20": 7 }
	},
	{
		domain: "skin_dental",
		keywords: [
			"tooth",
			"teeth",
			"dant",
			"daant",
			"dental",
			"gum",
			"masood",
			"pyorrhoea",
			"teething",
			"cavity",
			"ear",
			"kaan",
			"eye",
			"aankh",
			"दांत",
			"मसूड़े",
			"कान",
			"आंख",
			"ਦੰਦ",
			"ਮਸੂੜੇ",
			"ਕੰਨ"
		],
		salts: {
			"calc-phos": 5,
			"calc-fluor": 4,
			"ferr-phos": 4,
			"mag-phos": 3,
			"silicea": 3
		},
		bcs: {
			"BC-23": 5,
			"BC-18": 5,
			"BC-21": 5
		}
	},
	{
		domain: "womens_general",
		keywords: [
			"period",
			"menses",
			"menstru",
			"mahwari",
			"pcod",
			"pcos",
			"leucorrhoea",
			"white discharge",
			"safed pani",
			"pregnancy",
			"labour",
			"anemia",
			"anaemia",
			"khoon",
			"hemoglobin",
			"diabetes",
			"sugar",
			"माहवारी",
			"सफेद पानी",
			"खून की कमी",
			"मधुमेह",
			"शुगर",
			"ਮਹਾਵਾਰੀ",
			"ਖੂਨ ਦੀ ਕਮੀ",
			"ਸ਼ੂਗਰ"
		],
		salts: {
			"mag-phos": 4,
			"calc-phos": 4,
			"ferr-phos": 4,
			"kali-phos": 3,
			"nat-sulph": 3
		},
		bcs: {
			"BC-15": 5,
			"BC-13": 5,
			"BC-1": 5,
			"BC-7": 4,
			"BC-26": 3
		}
	}
];
var MODALITY_BOOSTS = [
	{
		patterns: [
			"acute",
			"sudden",
			"just started",
			"early",
			"red",
			"hot",
			"throbbing",
			"bleed",
			"अचानक",
			"ताज़ा",
			"शुरुआत",
			"लाली",
			"गर्म",
			"ਅਚਾਨਕ",
			"ਸ਼ੁਰੂ",
			"ਲਾਲੀ"
		],
		salts: { "ferr-phos": 5 }
	},
	{
		patterns: [
			"warmth",
			"warm",
			"heat",
			"pressure",
			"pressing",
			"rubbing",
			"cramp",
			"spasm",
			"shooting",
			"गर्माहट",
			"सिकाई",
			"दबाने",
			"ऐंठन",
			"गरम",
			"ਸਿਕਾਈ",
			"ਗਰਮਾਹਟ",
			"ਦਬਾਉਣ"
		],
		salts: { "mag-phos": 6 }
	},
	{
		patterns: [
			"white tongue",
			"thick white",
			"swollen gland",
			"greyish",
			"stuffy",
			"chronic cold",
			"सफेद लेप",
			"गाढ़ा सफेद",
			"सूजी ग्रंथि",
			"ਚਿੱਟੀ ਪਰਤ",
			"ਗਾੜ੍ਹਾ ਚਿੱਟਾ"
		],
		salts: { "kali-mur": 6 }
	},
	{
		patterns: [
			"yellow",
			"greenish",
			"evening",
			"warm room",
			"open air",
			"scaling",
			"peeling",
			"पीला",
			"हरापन",
			"शाम को",
			"खुली हवा",
			"ਪੀਲਾ",
			"ਸ਼ਾਮ ਨੂੰ",
			"ਖੁੱਲ੍ਹੀ ਹਵਾ"
		],
		salts: {
			"kali-sulph": 5,
			"calc-sulph": 3
		}
	},
	{
		patterns: [
			"sour",
			"creamy yellow",
			"rich food",
			"acidic",
			"heartburn",
			"खट्टा",
			"तली-भुनी",
			"सुनहरा पीला",
			"ਖੱਟਾ",
			"ਤਲਿਆ"
		],
		salts: { "nat-phos": 6 }
	},
	{
		patterns: [
			"watery",
			"clear",
			"sunlight",
			"10 am",
			"dry lips",
			"salt",
			"grief",
			"पानी जैसा",
			"धूप",
			"सूखे होंठ",
			"ਪਾਣੀ ਵਰਗਾ",
			"ਧੁੱਪ",
			"ਸੁੱਕੇ ਬੁੱਲ੍ਹ"
		],
		salts: { "nat-mur": 6 }
	},
	{
		patterns: [
			"damp",
			"rainy",
			"humid",
			"bitter taste",
			"morning loose",
			"नमी",
			"बारिश",
			"कड़वा स्वाद",
			"ਨਮੀ",
			"ਮੀਂਹ",
			"ਕੌੜਾ ਸੁਆਦ"
		],
		salts: { "nat-sulph": 6 }
	},
	{
		patterns: [
			"pus",
			"sweaty feet",
			"chilly",
			"winter",
			"weak nail",
			"lingering",
			"पस",
			"मवाद",
			"पसीना",
			"ठंड लगना",
			"ਪਸ",
			"ਪਸੀਨਾ",
			"ਠੰਡ ਲੱਗਣੀ"
		],
		salts: {
			"silicea": 5,
			"calc-sulph": 4
		}
	},
	{
		patterns: [
			"exhaust",
			"brain fog",
			"insomnia",
			"worry",
			"overwork",
			"nervous",
			"थकावट",
			"चिंता",
			"नींद न",
			"ਦਿਮਾਗੀ ਥਕਾਵਟ",
			"ਚਿੰਤਾ"
		],
		salts: { "kali-phos": 6 }
	},
	{
		patterns: [
			"hard",
			"stone",
			"elastic",
			"crack",
			"varicose",
			"sprain",
			"कठोर",
			"दरार",
			"नस",
			"मोच",
			"ਸਖ਼ਤ",
			"ਤਰੇੜ",
			"ਮੋਚ"
		],
		salts: { "calc-fluor": 5 }
	},
	{
		patterns: [
			"bone",
			"growth",
			"child",
			"nutrition",
			"convalescence",
			"recovery",
			"हड्डी",
			"बच्चा",
			"पोषण",
			"कमजोरी से उबरना",
			"ਹੱਡੀ",
			"ਬੱਚਾ",
			"ਪੋਸ਼ਣ"
		],
		salts: { "calc-phos": 5 }
	}
];
function detectDomain(text) {
	const lower = text.toLowerCase();
	const domainScores = {
		respiratory_fever: 0,
		head_nerves: 0,
		digestive: 0,
		pain_joints: 0,
		skin_dental: 0,
		womens_general: 0
	};
	for (const rule of KEYWORD_RULES) for (const kw of rule.keywords) if (lower.includes(kw)) domainScores[rule.domain] += 1;
	let best = "womens_general";
	let max = 0;
	Object.keys(domainScores).forEach((d) => {
		if (domainScores[d] > max) {
			max = domainScores[d];
			best = d;
		}
	});
	return best;
}
function buildClarifyingQuestions(domain, lang) {
	const replies = {
		hi: "सटीक बायोकेमिक लवण चुनने के लिए कृपया नीचे दिए 2 छोटे बिंदुओं की पुष्टि करें:",
		pa: "ਸਹੀ ਬਾਇਓਕੈਮਿਕ ਲੂਣ ਚੁਣਨ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਹੇਠਾਂ ਦਿੱਤੇ 2 ਛੋਟੇ ਸਵਾਲਾਂ ਦੀ ਚੋਣ ਕਰੋ:",
		en: "To match the most accurate Schussler tissue salts, please confirm 2 quick details:"
	};
	const qStage = {
		hi: {
			id: "stage_onset",
			question: "१. यह समस्या कब से और किस अवस्था में है?",
			options: [
				"अचानक / ताज़ा शुरुआत (1–3 दिन)",
				"कुछ दिनों से गाढ़ा स्राव या जकड़न",
				"पुरानी या बार-बार होने वाली समस्या",
				"शारीरिक या मानसिक थकावट के साथ"
			]
		},
		pa: {
			id: "stage_onset",
			question: "੧. ਇਹ ਸਮੱਸਿਆ ਕਦੋਂ ਤੋਂ ਅਤੇ ਕਿਸ ਅਵਸਥਾ ਵਿੱਚ ਹੈ?",
			options: [
				"ਅਚਾਨਕ / ਨਵੀਂ ਸ਼ੁਰੂਆਤ (1–3 ਦਿਨ)",
				"ਕੁਝ ਦਿਨਾਂ ਤੋਂ ਗਾੜ੍ਹਾ ਰਸਾਅ ਜਾਂ ਜਕੜਨ",
				"ਪੁਰਾਣੀ ਜਾਂ ਵਾਰ-ਵਾਰ ਹੋਣ ਵਾਲੀ ਸਮੱਸਿਆ",
				"ਸਰੀਰਕ ਜਾਂ ਦਿਮਾਗੀ ਥਕਾਵਟ ਦੇ ਨਾਲ"
			]
		},
		en: {
			id: "stage_onset",
			question: "1. How long has this been present and what stage is it?",
			options: [
				"Sudden / early acute onset (1–3 days)",
				"Established stage with thick coating or congestion",
				"Chronic or recurring for weeks/months",
				"Accompanied by fatigue or nervous exhaustion"
			]
		}
	}[lang];
	return {
		reply: replies[lang],
		questions: [qStage, {
			respiratory_fever: {
				hi: {
					id: "modality_clue",
					question: "२. कफ, नाक या जीभ का मुख्य लक्षण क्या है?",
					options: [
						"पानी जैसा पतला स्राव, छींकें या सूखे होंठ",
						"गाढ़ा सफेद बलगम या जीभ पर सफेद परत",
						"पीला-हरा स्राव, शाम को या गर्म कमरे में बढ़े",
						"गले में लाली, जकड़न या शुरुआती बुखार"
					]
				},
				pa: {
					id: "modality_clue",
					question: "੨. ਬਲਗਮ, ਨੱਕ ਜਾਂ ਜੀਭ ਦਾ ਮੁੱਖ ਲੱਛਣ ਕੀ ਹੈ?",
					options: [
						"ਪਾਣੀ ਵਰਗਾ ਪਤਲਾ ਰਸਾਅ ਜਾਂ ਛਿੱਕਾਂ",
						"ਗਾੜ੍ਹਾ ਚਿੱਟਾ ਬਲਗਮ ਜਾਂ ਜੀਭ ਤੇ ਚਿੱਟੀ ਪਰਤ",
						"ਪੀਲਾ-ਹਰਾ ਰਸਾਅ, ਸ਼ਾਮ ਨੂੰ ਜਾਂ ਗਰਮੀ ਵਿੱਚ ਵਧੇ",
						"ਗਲੇ ਵਿੱਚ ਲਾਲੀ, ਦਰਦ ਜਾਂ ਸ਼ੁਰੂਆਤੀ ਬੁਖਾਰ"
					]
				},
				en: {
					id: "modality_clue",
					question: "2. What best describes the discharge, tongue, or trigger?",
					options: [
						"Clear watery discharge, sneezing, or dry lips",
						"Thick white mucus or white-coated tongue",
						"Yellow-greenish discharge, worse in evening/warm room",
						"Early redness, heat, or worse in damp rainy weather"
					]
				}
			},
			head_nerves: {
				hi: {
					id: "modality_clue",
					question: "२. दर्द या कमजोरी किस स्थिति में बढ़ती या घटती है?",
					options: [
						"गर्म सिकाई और हल्के दबाव से आराम मिले",
						"चिंता, पढ़ाई या नींद की कमी से बढ़े",
						"धूप या सुबह 10 से दोपहर 3 बजे के बीच धड़कनदार दर्द",
						"नमी/बारिश में बढ़े या मुंह में कड़वा स्वाद रहे"
					]
				},
				pa: {
					id: "modality_clue",
					question: "੨. ਦਰਦ ਜਾਂ ਕਮਜ਼ੋਰੀ ਕਿਸ ਹਾਲਤ ਵਿੱਚ ਵਧਦੀ ਜਾਂ ਘਟਦੀ ਹੈ?",
					options: [
						"ਗਰਮ ਸਿਕਾਈ ਅਤੇ ਦਬਾਉਣ ਨਾਲ ਆਰਾਮ ਮਿਲੇ",
						"ਚਿੰਤਾ, ਪੜ੍ਹਾਈ ਜਾਂ ਨੀਂਦ ਦੀ ਕਮੀ ਨਾਲ ਵਧੇ",
						"ਧੁੱਪ ਜਾਂ ਸਵੇਰੇ 10 ਤੋਂ 3 ਵਜੇ ਤੱਕ ਤੇਜ਼ ਸਿਰਦਰਦ",
						"ਨਮੀ/ਮੀਂਹ ਵਿੱਚ ਵਧੇ ਜਾਂ ਮੂੰਹ ਕੌੜਾ ਰਹੇ"
					]
				},
				en: {
					id: "modality_clue",
					question: "2. What makes it noticeably better or worse?",
					options: [
						"Better with warmth and firm pressure",
						"Worse with mental stress, overwork, or lack of sleep",
						"Throbbing worse in sunlight or 10 AM–3 PM",
						"Worse in damp weather or with bitter bilious taste"
					]
				}
			},
			digestive: {
				hi: {
					id: "modality_clue",
					question: "२. पेट व पाचन से जुड़ा मुख्य संकेत चुनें:",
					options: [
						"खट्टी डकार, जलन व जीभ पर सुनहरा-पीला लेप",
						"तेज मरोड़/ऐंठन जो गर्म सिकाई से शांत हो",
						"नमी में बढ़े, कड़वा स्वाद या सुबह पतले दस्त",
						"सूखापन, कठोर कब्ज या गैस से भारीपन"
					]
				},
				pa: {
					id: "modality_clue",
					question: "੨. ਪੇਟ ਅਤੇ ਪਾਚਨ ਦਾ ਮੁੱਖ ਲੱਛਣ ਚੁਣੋ:",
					options: [
						"ਖੱਟੇ ਡਕਾਰ, ਜਲਣ ਅਤੇ ਜੀਭ ਤੇ ਸੁਨਹਿਰੀ ਪੀਲੀ ਪਰਤ",
						"ਤੇਜ਼ ਮਰੋੜ/ਦਰਦ ਜੋ ਗਰਮ ਸਿਕਾਈ ਨਾਲ ਘਟੇ",
						"ਮੂੰਹ ਕੌੜਾ, ਨਮੀ ਵਿੱਚ ਵਧੇ ਜਾਂ ਸਵੇਰੇ ਪਤਲੇ ਦਸਤ",
						"ਸੁੱਕੀ ਸਖ਼ਤ ਕਬਜ਼ ਜਾਂ ਗੈਸ ਨਾਲ ਭਾਰੀਪਨ"
					]
				},
				en: {
					id: "modality_clue",
					question: "2. Which digestive clue matches most closely?",
					options: [
						"Sour reflux, heartburn, or creamy yellow tongue",
						"Sharp cramping colic relieved by warmth & pressure",
						"Bitter taste, biliousness, or morning loose stools",
						"Dry hard constipation or sluggish heavy bloating"
					]
				}
			},
			pain_joints: {
				hi: {
					id: "modality_clue",
					question: "२. दर्द की प्रकृति और आराम का तरीका बताएं:",
					options: [
						"तीखा खिंचाव/ऐंठन जो गर्म सिकाई से घटे",
						"कठोरपन, मोच या चलने की शुरुआत में दर्द",
						"बारिश/नमी में बढ़े या यूरिक एसिड/खट्टापन हो",
						"हड्डियों की कमजोरी या हल्की सूजन/गर्माहट"
					]
				},
				pa: {
					id: "modality_clue",
					question: "੨. ਦਰਦ ਦਾ ਸੁਭਾਅ ਅਤੇ ਆਰਾਮ ਦਾ ਤਰੀਕਾ ਚੁਣੋ:",
					options: [
						"ਤੇਜ਼ ਖਿੱਚ ਜਾਂ ਕੜਵੱਲ ਜੋ ਗਰਮ ਸਿਕਾਈ ਨਾਲ ਘਟੇ",
						"ਜਕੜਨ, ਮੋਚ ਜਾਂ ਤੁਰਨ ਵੇਲੇ ਸ਼ੁਰੂਆਤੀ ਦਰਦ",
						"ਮੀਂਹ/ਨਮੀ ਵਿੱਚ ਵਧੇ ਜਾਂ ਯੂਰਿਕ ਐਸਿਡ ਦੀ ਸ਼ਿਕਾਇਤ",
						"ਹੱਡੀਆਂ ਦੀ ਕਮਜ਼ੋਰੀ ਜਾਂ ਹਲਕੀ ਸੋਜ ਤੇ ਗਰਮੀ"
					]
				},
				en: {
					id: "modality_clue",
					question: "2. How does the pain behave?",
					options: [
						"Sharp shooting or cramping pain better with warmth",
						"Stiffness, cracked joints, or pain on first movement",
						"Worse in damp rainy weather or with sour uric tendency",
						"With local heat/redness or general bone weakness"
					]
				}
			},
			skin_dental: {
				hi: {
					id: "modality_clue",
					question: "२. त्वचा या दांतों की मुख्य स्थिति कैसी है?",
					options: [
						"फोड़ा/दाने में पीला गाढ़ा पस या खुली फुंसी",
						"पपड़ी/रूसी, पीली चिपचिपी परत या शाम को खुजली",
						"कच्चा फोड़ा पकने की स्थिति या ठंड लगना/कमजोर नाखून",
						"दांतों में टीस, मसूड़ों में सूजन या सूखी दरारें"
					]
				},
				pa: {
					id: "modality_clue",
					question: "੨. ਚਮੜੀ ਜਾਂ ਦੰਦਾਂ ਦੀ ਮੁੱਖ ਹਾਲਤ ਕਿਵੇਂ ਦੀ ਹੈ?",
					options: [
						"ਫੋੜੇ/ਦਾਣੇ ਵਿੱਚ ਪੀਲੀ ਗਾੜ੍ਹੀ ਪਸ",
						"ਸਿਕਰੀ, ਪੀਲੀ ਚਿਪਚਿਪੀ ਪਰਤ ਜਾਂ ਸ਼ਾਮ ਨੂੰ ਖੁਜਲੀ",
						"ਪੱਕ ਰਿਹਾ ਫੋੜਾ ਜਾਂ ਠੰਡ ਲੱਗਣੀ ਤੇ ਕਮਜ਼ੋਰ ਨਹੁੰ",
						"ਦੰਦਾਂ ਵਿੱਚ ਟੀਸ, ਮਸੂੜਿਆਂ ਦੀ ਸੋਜ ਜਾਂ ਸੁੱਕੀਆਂ ਤਰੇੜਾਂ"
					]
				},
				en: {
					id: "modality_clue",
					question: "2. Which skin or dental sign fits best?",
					options: [
						"Yellow thick pus or slow-healing skin eruptions",
						"Scaling, dandruff, or itching worse in warm room",
						"Lingering boil needing ripening, chilly feeling, weak nails",
						"Toothache, spongy gums, or hard cracked skin"
					]
				}
			},
			womens_general: {
				hi: {
					id: "modality_clue",
					question: "२. साथ में मुख्य लक्षण कौन सा है?",
					options: [
						"ऐंठन/मरोड़ दर्द जो गर्म सिकाई से कम हो",
						"खून की कमी, पीलापन या कमजोरी",
						"चिंता, चिड़चिड़ापन या नींद न आना",
						"सफेद/पीला स्राव या हल्की सूजन"
					]
				},
				pa: {
					id: "modality_clue",
					question: "੨. ਨਾਲ ਮੁੱਖ ਲੱਛਣ ਕਿਹੜਾ ਹੈ?",
					options: [
						"ਦਰਦ ਜਾਂ ਕੜਵੱਲ ਜੋ ਗਰਮ ਸਿਕਾਈ ਨਾਲ ਘਟੇ",
						"ਖੂਨ ਦੀ ਕਮੀ, ਪੀਲਾਪਨ ਜਾਂ ਸਰੀਰਕ ਕਮਜ਼ੋਰੀ",
						"ਚਿੰਤਾ, ਚਿੜਚਿੜਾਪਨ ਜਾਂ ਨੀਂਦ ਦੀ ਕਮੀ",
						"ਚਿੱਟਾ/ਪੀਲਾ ਰਸਾਅ ਜਾਂ ਹਲਕੀ ਸੋਜ"
					]
				},
				en: {
					id: "modality_clue",
					question: "2. Which accompanying symptom is most noticeable?",
					options: [
						"Cramping pain relieved by warmth and rest",
						"Pale fatigue, low vitality, or recovery weakness",
						"Nervous irritability, stress, or restless sleep",
						"White or yellowish discharge or mild inflammation"
					]
				}
			}
		}[domain][lang]]
	};
}
function runOfflineBiochemicEngine(params) {
	const { messages, lang, prakriti, forceRecommend } = params;
	const userMessages = messages.filter((m) => m.sender === "user");
	const combinedText = userMessages.map((m) => m.text).join(" ").toLowerCase();
	const domain = detectDomain(combinedText);
	if (RED_FLAG_PATTERNS.some((kw) => combinedText.includes(kw))) {
		const emergency = EMERGENCY_COPY[lang];
		return {
			stage: "recommend",
			reply: `🚨 ${emergency.title}: ${emergency.redFlags}`,
			primarySalts: [],
			supportiveSalts: [],
			bioCombinations: [],
			medicalConsultNote: emergency.disclaimer
		};
	}
	if (BIOCHEMIC_HISTORY.searchKeywords.some((kw) => combinedText.includes(kw.toLowerCase()))) return {
		stage: "recommend",
		reply: formatHistoryReplyText(lang),
		primarySalts: [],
		supportiveSalts: [],
		bioCombinations: [],
		medicalConsultNote: EMERGENCY_COPY[lang].disclaimer
	};
	if (/ten origin|\btam\b|yin\s*\/?\s*yang|origin stage|atma stage|दस मूल|यिन|यांग|ਦਸ ਮੂਲ/.test(combinedText)) {
		const lines = TEN_ORIGIN_THEORY_STAGES.map((st) => `• ${st.title[lang]} [${st.natureLabel[lang]}] → ${st.saltIds.join(", ")}: ${st.matchReason[lang]}`).join("\n");
		return {
			stage: "recommend",
			reply: lang === "hi" ? `दस मूल सिद्धांत (TAM) एवं 12 टिश्यू सॉल्ट्स:\n${lines}` : lang === "pa" ? `ਦਸ ਮੂਲ ਸਿਧਾਂਤ (TAM) ਅਤੇ 12 ਟਿਸ਼ੂ ਸਾਲਟਸ:\n${lines}` : `Ten Origin Theory (TAM) — 12 Tissue Salts:\n${lines}`,
			primarySalts: [],
			supportiveSalts: [],
			bioCombinations: [],
			medicalConsultNote: EMERGENCY_COPY[lang].disclaimer
		};
	}
	if (/potency selection|high potency|medium potency|low potency|\b1m\b|\b10m\b|\b200c\b|\b30c\b|\blm potency\b|पोटेंसी चयन|उच्च पोटेंसी|निम्न पोटेंसी|ਪੋਟੈਂਸੀ ਚੋਣ/.test(combinedText)) return {
		stage: "recommend",
		reply: `${POTENCY_SELECTION_TIERS.map((tier) => `• ${tier.title[lang]} (${tier.range}): ${tier.points.map((p) => p[lang]).join("; ")}`).join("\n")}\n\n${POTENCY_DISCLAIMER[lang]}`,
		primarySalts: [],
		supportiveSalts: [],
		bioCombinations: [],
		medicalConsultNote: POTENCY_DISCLAIMER[lang]
	};
	if (/10 golden rules|golden rules|ten rules|सुनहरे नियम|ਸੁਨਹਿਰੀ ਨਿਯਮ/.test(combinedText)) return {
		stage: "recommend",
		reply: TEN_GOLDEN_RULES.map((r) => r[lang]).join("\n"),
		primarySalts: [],
		supportiveSalts: [],
		bioCombinations: [],
		medicalConsultNote: EMERGENCY_COPY[lang].disclaimer
	};
	if (/ayurveda sangam|tridosha|sapta dhatu|dhatu nourishment|त्रिदोष|आयुर्वेद संगम|ਤ੍ਰਿਦੋਸ਼/.test(combinedText)) return {
		stage: "recommend",
		reply: `${TRIDOSHA_AND_DHATU_MAP.tridosha.map((d) => `• ${d.label[lang]} (${d.numbers.join(", ")}): ${d.saltIds.join(", ")}`).join("\n")}\n\n${TRIDOSHA_AND_DHATU_MAP.dhatus.map((d) => `• ${d.label[lang]}: ${d.saltIds.join(", ")}`).join("\n")}`,
		primarySalts: [],
		supportiveSalts: [],
		bioCombinations: [],
		medicalConsultNote: EMERGENCY_COPY[lang].disclaimer
	};
	if (/pairing atlas|fixed pair|yin.?yang pair|यिन.?यांग जोड़ी|ਯਿਨ.?ਯਾਂਗ ਜੋੜੀ/.test(combinedText)) {
		const lines = YIN_YANG_FIXED_PAIRS.map((p) => `• ${p.theme[lang]} (${p.axis[lang]}): ${p.yinSaltId} (YIN) ↔ ${p.yangSaltId} (YANG) — ${p.balanceInsight[lang]}`).join("\n");
		return {
			stage: "recommend",
			reply: `${YIN_YANG_MASTER_PRINCIPLE[lang]}\n\n${lines}`,
			primarySalts: [],
			supportiveSalts: [],
			bioCombinations: [],
			medicalConsultNote: EMERGENCY_COPY[lang].disclaimer
		};
	}
	if (/jeevan ghadi|organ clock|body clock|healing sound|inner smile|7 golden habits|जीवन.?घड़ी|उपचारक ध्वनि|स्वर्णिम आदत|ਜੀਵਨ.?ਘੜੀ/.test(combinedText)) {
		const clock = JEEVAN_GHADI_24H_CLOCK.map((s) => `• ${s.timeRange} ${s.organ[lang]}: ${s.focus[lang]}`).join("\n");
		const sounds = SIX_HEALING_SOUNDS.map((h) => `• ${h.element[lang]} (${h.sound}): ${h.quality[lang]}`).join("\n");
		const smile = INNER_SMILE_5_STEPS.map((st) => st[lang]).join(" · ");
		const habits = SEVEN_GOLDEN_HABITS.map((h) => h[lang]).join(" · ");
		return {
			stage: "recommend",
			reply: `${JEEVAN_GHADI_DISCLAIMER[lang]}\n\n${clock}\n\n${sounds}\n\nInner Smile: ${smile}\n\n${habits}`,
			primarySalts: [],
			supportiveSalts: [],
			bioCombinations: [],
			medicalConsultNote: JEEVAN_GHADI_DISCLAIMER[lang]
		};
	}
	if (/reels|mobile addiction|screen addiction|scrolling|doomscroll|notification check|रील्स|मोबाइल लत|ਸਕ੍ਰੀਨ ਆਦਤ|ਰੀਲਜ਼/.test(combinedText)) return {
		stage: "recommend",
		reply: DIGITAL_REELS_ADDICTION_REPERTORY.map((d) => `• ${d.pattern[lang]} → ${d.saltIds.join(", ")} (${d.tip[lang]})`).join("\n"),
		primarySalts: [{
			saltId: "kali-phos",
			role: "primary",
			reason: DIGITAL_REELS_ADDICTION_REPERTORY[0].tip[lang]
		}],
		supportiveSalts: [{
			saltId: "mag-phos",
			role: "supportive",
			reason: DIGITAL_REELS_ADDICTION_REPERTORY[2].tip[lang]
		}],
		bioCombinations: [],
		medicalConsultNote: EMERGENCY_COPY[lang].disclaimer
	};
	if (/bioplasma|hot 8|hot eight|hot mag phos|बायोप्लाज्मा|हॉट 8|ਬਾਇਓਪਲਾਜ਼ਮਾ/.test(combinedText)) return {
		stage: "recommend",
		reply: `${BIOPLASMA_NOTE[lang]}\n\n${HOT_8_MAG_PHOS_NOTE[lang]}`,
		primarySalts: [],
		supportiveSalts: [],
		bioCombinations: [{
			code: "BC-28",
			reason: BIOPLASMA_NOTE[lang]
		}],
		medicalConsultNote: EMERGENCY_COPY[lang].disclaimer
	};
	if (/age group|which salt for elderly|salts by season|आयु वर्ग|ऋतु.*लवण|ਉਮਰ ਵਰਗ/.test(combinedText)) return {
		stage: "recommend",
		reply: `${AGE_GROUP_SALTS_GUIDE.map((a) => `• ${a.ageLabel[lang]}: ${a.saltIds.join(", ")} — ${a.guidance[lang]}`).join("\n")}\n\n${SEASONS_SALTS_GUIDE.map((s) => `• ${s.season[lang]}: ${s.saltIds.join(", ")} — ${s.focus[lang]}`).join("\n")}`,
		primarySalts: [],
		supportiveSalts: [],
		bioCombinations: [],
		medicalConsultNote: EMERGENCY_COPY[lang].disclaimer
	};
	const hasRichClues = combinedText.length > 90 && MODALITY_BOOSTS.some((b) => b.patterns.some((p) => combinedText.includes(p)));
	if (userMessages.length === 1 && !forceRecommend && !hasRichClues) {
		const { reply, questions } = buildClarifyingQuestions(domain, lang);
		return {
			stage: "clarify",
			reply,
			clarifyingQuestions: questions
		};
	}
	const saltScores = {};
	const saltReasons = {};
	const bcScores = {};
	TISSUE_SALTS.forEach((s) => {
		saltScores[s.id] = 0;
		saltReasons[s.id] = /* @__PURE__ */ new Set();
	});
	for (const rule of KEYWORD_RULES) {
		const hits = rule.keywords.filter((kw) => combinedText.includes(kw));
		if (hits.length > 0) {
			const weight = Math.min(2, hits.length);
			Object.entries(rule.salts).forEach(([id, score]) => {
				saltScores[id] = (saltScores[id] || 0) + score * weight;
			});
			Object.entries(rule.bcs).forEach(([code, score]) => {
				bcScores[code] = (bcScores[code] || 0) + score * weight;
			});
		}
	}
	for (const mod of MODALITY_BOOSTS) if (mod.patterns.some((p) => combinedText.includes(p))) Object.entries(mod.salts).forEach(([id, score]) => {
		saltScores[id] = (saltScores[id] || 0) + score;
	});
	const tokens = combinedText.replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter((t) => t.length >= 3);
	for (const cat of REPERTORY_CATEGORIES) for (const sym of cat.symptoms) {
		const hay = `${sym.label.en} ${sym.label.hi} ${sym.label.pa}`.toLowerCase();
		let overlap = 0;
		for (const tok of tokens) if (hay.includes(tok)) overlap++;
		if (overlap >= 2) Object.entries(sym.saltWeights).forEach(([id, w]) => {
			saltScores[id] = (saltScores[id] || 0) + w * Math.min(3, overlap);
		});
	}
	for (const sign of FACIAL_SIGNS) {
		const hay = `${sign.signName.en} ${sign.signName.hi} ${sign.visualDescription.en} ${sign.visualDescription.hi}`.toLowerCase();
		let overlap = 0;
		for (const tok of tokens) if (hay.includes(tok)) overlap++;
		if (overlap >= 2) saltScores[sign.saltDeficiencyId] = (saltScores[sign.saltDeficiencyId] || 0) + 4;
	}
	for (const ts of TONGUE_SIGNS) {
		const hay = `${ts.shortLabel.en} ${ts.shortLabel.hi} ${ts.shortLabel.pa} ${ts.appearance.en} ${ts.tasteOrSensation.en}`.toLowerCase();
		let overlap = 0;
		for (const tok of tokens) if (hay.includes(tok)) overlap++;
		if (overlap >= 2) {
			Object.entries(ts.saltWeights).forEach(([id, w]) => {
				saltScores[id] = (saltScores[id] || 0) + w * 1.5;
			});
			ts.bcCodes.forEach((c) => {
				bcScores[c] = (bcScores[c] || 0) + 3;
			});
		}
	}
	for (const [sId, rec] of Object.entries(HOLISTIC_SALTS_DATA)) {
		const hay = `${rec.cravingsAversions.en} ${rec.cravingsAversions.hi} ${rec.cravingsAversions.pa} ${rec.educationLearning.en} ${rec.timeSeasonsAges.season.en} ${rec.zodiacInfo.signName.en} ${rec.zodiacInfo.signName.hi} ${rec.zodiacInfo.signName.pa} ${rec.labCorrelations.en} ${rec.ayurvedaElementsChakras.dosha.en}`.toLowerCase();
		let overlap = 0;
		for (const tok of tokens) if (tok.length >= 4 && hay.includes(tok)) overlap++;
		if (overlap >= 2) saltScores[sId] = (saltScores[sId] || 0) + Math.min(6, overlap * 1.5);
	}
	for (const [sId, entry] of Object.entries(FIVE_ELEMENTS_HERBS_DATA)) {
		const hay = `${entry.wuXingElement.en} ${entry.wuXingElement.hi} ${entry.wuXingElement.pa} ${entry.organPair.en} ${entry.meridianClock.en} ${entry.chakra.en} ${entry.ayurvedicHerbs.en} ${entry.ayurvedicHerbs.hi} ${entry.ayurvedicHerbs.pa} ${entry.wholeFoodSources.en} ${entry.wholeFoodSources.hi} ${entry.wholeFoodSources.pa}`.toLowerCase();
		let overlap = 0;
		for (const tok of tokens) if (tok.length >= 4 && hay.includes(tok)) overlap++;
		if (overlap >= 1) saltScores[sId] = (saltScores[sId] || 0) + Math.min(5, overlap * 2);
	}
	for (const st of FOUR_STAGE_SYSTEM) {
		const hay = `${st.title.en} ${st.title.hi} ${st.title.pa} ${st.subtitle.en}`.toLowerCase();
		if (tokens.some((tok) => tok.length >= 4 && hay.includes(tok))) st.saltIds.forEach((id) => {
			saltScores[id] = (saltScores[id] || 0) + 2;
		});
	}
	for (const m of MIND_MAP_MNEMONICS) {
		const hay = `${m.hook.en} ${m.hook.hi} ${m.hook.pa}`.toLowerCase();
		if (tokens.some((tok) => tok.length >= 4 && hay.includes(tok))) saltScores[m.saltId] = (saltScores[m.saltId] || 0) + 2;
	}
	for (const slot of DAILY_REGIMEN_8_SLOTS) {
		const hay = `${slot.slotLabel.en} ${slot.slotLabel.hi} ${slot.slotLabel.pa} ${slot.focus.en}`.toLowerCase();
		if (tokens.some((tok) => tok.length >= 5 && hay.includes(tok))) saltScores[slot.saltId] = (saltScores[slot.saltId] || 0) + 2;
	}
	const cravingStopWords = /* @__PURE__ */ new Set([
		"food",
		"foods",
		"items",
		"item",
		"drink",
		"drinks",
		"very",
		"mix",
		"high",
		"protein",
		"general",
		"water",
		"cold",
		"hot",
		"rich",
		"fatty",
		"sweet",
		"sour",
		"salt",
		"table",
		"soft",
		"red",
		"raw",
		"eat",
		"eating",
		"stress",
		"emotional",
		"repeated",
		"flavours",
		"excess",
		"things",
		"check",
		"too",
		"doctor",
		"medical",
		"review",
		"required",
		"consult",
		"diabetes",
		"anemia",
		"iron",
		"for",
		"and",
		"the",
		"with",
		"bhajan",
		"भोजन",
		"चीज़ें",
		"पेय",
		"आइटम",
		"वाला",
		"कराएं",
		"आवश्यक",
		"जांच",
		"इच्छा",
		"मीठे",
		"खट्टी",
		"खारा",
		"अधिक",
		"कुछ",
		"बार",
		"खाने",
		"तनाव",
		"रात्रि",
		"पानी",
		"पीना",
		"ठंडा",
		"ठंडे",
		"बहुत",
		"ਭੋਜਨ",
		"ਚੀਜ਼ਾਂ",
		"ਇੱਛਾ",
		"ਪਾਣੀ",
		"ਪੀਣਾ",
		"ਠੰਢੇ",
		"ਠੰਢਾ",
		"ਵਾਲਾ",
		"ਜ਼ਰੂਰੀ",
		"ਜਾਂਚ"
	]);
	let cravingMatched = false;
	for (const cat of MASTER_CRAVINGS_CATEGORIES) for (const item of cat.items) {
		const stripNotes = (txt) => txt.replace(/\([^)]*\)/g, " ");
		if (`${stripNotes(item.item.en)} ${stripNotes(item.item.hi)} ${stripNotes(item.item.pa)}`.toLowerCase().split(/[\s/,&-]+/).map((w) => w.trim()).filter((w) => w.length >= 3 && !cravingStopWords.has(w)).some((w) => combinedText.includes(w))) {
			cravingMatched = true;
			item.saltIds.forEach((id) => {
				saltScores[id] = (saltScores[id] || 0) + 4.5;
			});
		}
	}
	for (const [sId, info] of Object.entries(CLINICAL_SUMMARY_12)) {
		const hay = `${info.constitutionalDisorder.en} ${info.worseBy.en} ${info.betterBy.en} ${info.mentalSpiritual.map((m) => `${m.en} ${m.hi} ${m.pa}`).join(" ")} ${info.faceQuickSigns.en} ${info.faceQuickSigns.hi}`.toLowerCase();
		let overlap = 0;
		for (const tok of tokens) if (tok.length >= 4 && hay.includes(tok)) overlap++;
		if (overlap >= 2) saltScores[sId] = (saltScores[sId] || 0) + Math.min(5, overlap * 1.5);
	}
	let iceAnemiaFlag = false;
	for (const ec of EXTENDED_CRAVINGS_BATCH3) if (`${ec.craving.en} ${ec.craving.hi} ${ec.craving.pa}`.toLowerCase().split(/[\s/,&-]+/).map((w) => w.trim()).filter((w) => w.length >= 3 && !cravingStopWords.has(w)).some((w) => combinedText.includes(w))) {
		cravingMatched = true;
		if (ec.id === "ec_ice") iceAnemiaFlag = true;
		ec.saltIds.forEach((id) => {
			saltScores[id] = (saltScores[id] || 0) + 4;
		});
	}
	if (combinedText.includes("pregnancy") || combinedText.includes("pregnant") || combinedText.includes("trimester") || combinedText.includes("गर्भ") || combinedText.includes("ਗਰਭ")) {
		for (const m of PREGNANCY_MONTH_GUIDES) if (new RegExp(`\\bmonth\\s*${m.month}\\b`, "i").test(combinedText) || combinedText.includes(`माह ${m.month}`) || combinedText.includes(`ਮਹੀਨਾ ${m.month}`)) m.recommendedSalts.forEach((id) => {
			saltScores[id] = (saltScores[id] || 0) + 5;
		});
	}
	for (const bc of BIO_COMBINATIONS) {
		const hay = `${bc.title.en} ${bc.title.hi} ${bc.indications.en.join(" ")} ${bc.indications.hi.join(" ")}`.toLowerCase();
		let overlap = 0;
		for (const tok of tokens) if (hay.includes(tok)) overlap++;
		if (overlap >= 1) bcScores[bc.code] = (bcScores[bc.code] || 0) + overlap * 2;
	}
	for (const combo of NEW_ERA_COMBINATIONS) {
		const hay = `${combo.focus.en} ${combo.focus.hi} ${combo.focus.pa}`.toLowerCase();
		let overlap = 0;
		for (const tok of tokens) if (hay.includes(tok)) overlap++;
		if (overlap >= 2) {
			const boost = Math.min(4, overlap * 1.5);
			for (const saltId of combo.saltIds) if (saltScores[saltId] !== void 0) saltScores[saltId] += boost;
		}
	}
	if (prakriti) {
		const p = prakriti.toLowerCase();
		if (p.includes("vata")) {
			saltScores["kali-phos"] += 1.5;
			saltScores["mag-phos"] += 1.5;
			saltScores["calc-fluor"] += 1;
		}
		if (p.includes("pitta")) {
			saltScores["nat-phos"] += 1.5;
			saltScores["ferr-phos"] += 1.5;
			saltScores["nat-sulph"] += 1;
		}
		if (p.includes("kapha")) {
			saltScores["kali-mur"] += 1.5;
			saltScores["kali-sulph"] += 1.5;
			saltScores["calc-sulph"] += 1;
		}
	}
	if (Math.max(...Object.values(saltScores)) < 2) {
		saltScores["ferr-phos"] += 4;
		saltScores["kali-phos"] += 4;
		saltScores["calc-phos"] += 3;
		bcScores["BC-28"] = (bcScores["BC-28"] || 0) + 6;
	}
	const rankedSalts = TISSUE_SALTS.map((salt) => ({
		salt,
		score: saltScores[salt.id] || 0
	})).sort((a, b) => b.score - a.score).filter((item) => item.score > 0);
	const primaryList = rankedSalts.slice(0, 2);
	const supportiveList = rankedSalts.slice(2, 4);
	const primarySalts = primaryList.map(({ salt }) => ({
		saltId: salt.id,
		role: "primary",
		reason: `${salt.tagline[lang]} — ${salt.guidingSymptoms[lang][0] || salt.physiologicalAffinity[lang]}`
	}));
	const supportiveSalts = supportiveList.map(({ salt }) => ({
		saltId: salt.id,
		role: "supportive",
		reason: `${salt.tagline[lang]} — ${salt.guidingSymptoms[lang][0] || salt.physiologicalAffinity[lang]}`
	}));
	const bioCombinations = Object.entries(bcScores).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([code]) => BIO_COMBINATIONS.find((b) => b.code === code)).filter((b) => Boolean(b)).map((bc) => ({
		code: bc.code,
		reason: `${bc.title[lang]} — ${bc.indications[lang].slice(0, 2).join(", ")}`
	}));
	const replyText = {
		hi: "आपके लक्षणों और अवस्था के आधार पर डॉ. शूस्लर बायोकेमिक पद्धति के अनुसार ये प्रमुख ऊतक लवण व बायो-योग उपयुक्त हैं:",
		pa: "ਤੁਹਾਡੇ ਲੱਛਣਾਂ ਅਤੇ ਅਵਸਥਾ ਦੇ ਆਧਾਰ ਤੇ ਡਾ. ਸ਼ੂਸਲਰ ਬਾਇਓਕੈਮਿਕ ਪ੍ਰਣਾਲੀ ਅਨੁਸਾਰ ਇਹ ਲੂਣ ਅਤੇ ਬਾਇਓ-ਯੋਗ ਢੁਕਵੇਂ ਹਨ:",
		en: "Based on your symptoms and modalities, here is the matched Dr. Schussler Biochemic tissue salt and Bio-Combination guidance:"
	};
	const potencyText = {
		hi: "सामान्य शैक्षिक मार्गदर्शन: 6X क्षमता अधिकांश दैनिक व सामान्य लक्षणों में उपयोगी मानी जाती है (हल्के गुनगुने पानी में घोलकर या चिकित्सक के निर्देशानुसार लें)। तीव्र शुरुआत में चिकित्सक 3X/6X की अंतराल खुराक की सलाह देते हैं।",
		pa: "ਆਮ ਜਾਣਕਾਰੀ: 6X ਸ਼ਕਤੀ ਰੋਜ਼ਾਨਾ ਤੇ ਆਮ ਲੱਛਣਾਂ ਲਈ ਸਟੈਂਡਰਡ ਮੰਨੀ ਜਾਂਦੀ ਹੈ (ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਜਾਂ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਅਨੁਸਾਰ ਲਓ)।",
		en: "General educational reference: 6X potency is standard for everyday tissue replenishment (dissolved in warm water or taken under practitioner guidance); 3X/12X is chosen according to acute vs. nerve affinity."
	};
	const pediatricText = {
		hi: "शिशु/बाल सुरक्षा: 0–5 वर्ष के छोटे बच्चों को कभी भी सूखी साबुत गोली न दें—गोलियां हमेशा स्वच्छ गुनगुने पानी में पूरी तरह घोलकर चम्मच से दें।",
		pa: "ਬਾਲ ਸੁਰੱਖਿਆ: 0–5 ਸਾਲ ਦੇ ਛੋਟੇ ਬੱਚਿਆਂ ਨੂੰ ਕਦੇ ਵੀ ਸੁੱਕੀ ਗੋਲੀ ਨਾ ਦਿਓ—ਹਮੇਸ਼ਾ ਸਾਫ਼ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਚੰਗੀ ਤਰ੍ਹਾਂ ਘੋਲ ਕੇ ਚਮਚ ਨਾਲ ਦਿਓ।",
		en: "Pediatric Safety: Never give whole dry tablets to children aged 0–5 years—always dissolve tablets completely in clean lukewarm water first."
	};
	const lifestyleText = {
		hi: cravingMatched ? `${CRAVING_FINAL_REMINDER.hi} · भोजन, चाय, कॉफी से 15–30 मिनट अंतर रखें।` : "सहायक नियम: दवा लेने से 15 मिनट पहले और बाद में तेज गंध (कॉफी, कच्चा प्याज, पुदीना) से बचें तथा गुनगुना जल पिएं।",
		pa: cravingMatched ? `${CRAVING_FINAL_REMINDER.pa} · ਖਾਣੇ ਤੇ ਚਾਹ/ਕੌਫੀ ਤੋਂ 15–30 ਮਿੰਟ ਫ਼ਰਕ ਰੱਖੋ।` : "ਸਹਾਇਕ ਨਿਯਮ: ਦਵਾਈ ਤੋਂ 15 ਮਿੰਟ ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ਤੇਜ਼ ਖੁਸ਼ਬੂ/ਕੌਫੀ ਤੋਂ ਪਰਹੇਜ਼ ਕਰੋ ਅਤੇ ਕੋਸਾ ਪਾਣੀ ਪੀਓ।",
		en: cravingMatched ? `${CRAVING_FINAL_REMINDER.en} · Keep a 15–30 min gap from food, coffee, and mint.` : "Supportive Care: Keep a 15-minute gap from strong flavors (coffee, mint, raw onion) and maintain steady warm hydration."
	};
	const consultText = {
		hi: iceAnemiaFlag ? "⚠️ अनिवार्य डॉक्टरी जांच: बर्फ चबाने की इच्छा (Pagophagia) आयरन की कमी / एनीमिया का संकेत हो सकती है—कृपया हीमोग्लोबिन व फेरिटिन जांच अवश्य कराएं।" : "स्वास्थ्य अस्वीकरण: यह जानकारी केवल शैक्षिक मार्गदर्शन है। तेज बुखार, सांस की तकलीफ, सीने में दर्द, बेहोशी या 3 दिन से अधिक बने रहने वाले लक्षणों में तुरंत योग्य डॉक्टर से परामर्श लें।",
		pa: iceAnemiaFlag ? "⚠️ ਲਾਜ਼ਮੀ ਡਾਕਟਰੀ ਜਾਂਚ: ਬਰਫ਼ ਚਬਾਉਣ ਦੀ ਇੱਛਾ ਆਇਰਨ ਦੀ ਕਮੀ / ਅਨੀਮੀਆ ਦਾ ਸੰਕੇਤ ਹੋ ਸਕਦੀ ਹੈ—ਕਿਰਪਾ ਕਰਕੇ ਹੀਮੋਗਲੋਬਿਨ ਟੈਸਟ ਕਰਵਾਓ।" : "ਸਿਹਤ ਸਲਾਹ: ਇਹ ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਸਿੱਖਿਆ ਲਈ ਹੈ। ਤੇਜ਼ ਬੁਖਾਰ, ਸਾਹ ਦੀ ਤਕਲੀਫ਼, ਛਾਤੀ ਵਿੱਚ ਦਰਦ ਜਾਂ ਗੰਭੀਰ ਲੱਛਣਾਂ ਵਿੱਚ ਤੁਰੰਤ ਯੋਗ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।",
		en: iceAnemiaFlag ? "⚠️ Mandatory Medical Check: Craving/chewing ice (pagophagia) may indicate iron-deficiency anemia—please check Hemoglobin & Ferritin with a physician." : "Wellness Disclaimer: Educational reference only. Consult a qualified physician promptly for high fever, chest pain, breathing trouble, severe pain, or persistent symptoms."
	};
	return {
		stage: "recommend",
		reply: replyText[lang],
		primarySalts,
		supportiveSalts,
		bioCombinations,
		potencyGuidance: potencyText[lang],
		pediatricSafety: pediatricText[lang],
		lifestyleTip: lifestyleText[lang],
		medicalConsultNote: consultText[lang]
	};
}
//#endregion
//#region src/components/BiochemicAssistant.tsx
var import_jsx_runtime = require_jsx_runtime();
var LAUNCHER_POS_KEY = "biochem_veda_assistant_pos_v2";
var DISCHARGE_CHIPS = [
	{
		id: "watery",
		label: {
			hi: "पानी जैसा / पारदर्शी",
			pa: "ਪਾਣੀ ਵਰਗਾ / ਸਾਫ਼",
			en: "Watery / Clear"
		},
		queryHint: "clear watery discharge",
		caseOptionId: "watery_clear"
	},
	{
		id: "white",
		label: {
			hi: "सफेद / गाढ़ा",
			pa: "ਚਿੱਟਾ / ਗਾੜ੍ਹਾ",
			en: "White / Thick"
		},
		queryHint: "thick white mucus discharge",
		caseOptionId: "thick_white"
	},
	{
		id: "yellow",
		label: {
			hi: "पीला / मलाईदार",
			pa: "ਪੀਲਾ / ਮਲਾਈਦਾਰ",
			en: "Yellow / Creamy"
		},
		queryHint: "yellow creamy discharge",
		caseOptionId: "thick_yellow_creamy"
	},
	{
		id: "greenish",
		label: {
			hi: "हरा-पीला",
			pa: "ਹਰਾ-ਪੀਲਾ",
			en: "Greenish-Yellow"
		},
		queryHint: "yellow greenish discharge",
		caseOptionId: "yellow_green"
	},
	{
		id: "none",
		label: {
			hi: "कोई स्राव नहीं / सूखापन",
			pa: "ਕੋਈ ਰਸਾਅ ਨਹੀਂ",
			en: "None / Dry"
		},
		queryHint: "dryness no discharge"
	}
];
var BETTER_WITH_CHIPS = [
	{
		id: "warmth",
		label: {
			hi: "गर्म सिकाई / गर्माहट",
			pa: "ਗਰਮ ਸਿਕਾਈ",
			en: "Warmth / Heat"
		},
		queryHint: "better with warmth hot application",
		caseOptionId: "warmth"
	},
	{
		id: "cold",
		label: {
			hi: "ठंडी हवा / खुली हवा",
			pa: "ਖੁੱਲ੍ਹੀ / ਠੰਢੀ ਹਵਾ",
			en: "Cold / Open air"
		},
		queryHint: "better in cool open air",
		caseOptionId: "open_air"
	},
	{
		id: "rest",
		label: {
			hi: "आराम से",
			pa: "ਆਰਾਮ ਨਾਲ",
			en: "Rest"
		},
		queryHint: "better with rest quiet"
	},
	{
		id: "pressure",
		label: {
			hi: "हल्के दबाव / मालिश से",
			pa: "ਹਲਕੇ ਦਬਾਅ ਨਾਲ",
			en: "Firm pressure"
		},
		queryHint: "better with firm pressure rubbing",
		caseOptionId: "pressure_rubbing"
	}
];
var TONGUE_CHIPS = [
	{
		id: "clean_red",
		label: {
			hi: "साफ़ / लाल",
			pa: "ਸਾਫ਼ / ਲਾਲ",
			en: "Clean / Red"
		},
		queryHint: "clean red tongue early inflammation",
		caseOptionId: "clean_red"
	},
	{
		id: "white_milky",
		label: {
			hi: "सफेद / दूधिया परत",
			pa: "ਚਿੱਟੀ / ਦੁੱਧ ਵਰਗੀ ਤਹਿ",
			en: "White / Milky"
		},
		queryHint: "white milky coated tongue",
		caseOptionId: "white_milky"
	},
	{
		id: "yellow_slimy",
		label: {
			hi: "पीली / चिपचिपी",
			pa: "ਪੀਲੀ / ਚਿਪਚਿਪੀ",
			en: "Yellow / Slimy"
		},
		queryHint: "yellow slimy tongue coating",
		caseOptionId: "yellow_slimy"
	},
	{
		id: "golden_creamy",
		label: {
			hi: "सुनहरी-पीली / खट्टी",
			pa: "ਸੁਨਹਿਰੀ-ਪੀਲੀ",
			en: "Golden / Creamy"
		},
		queryHint: "golden creamy yellow sour tongue",
		caseOptionId: "golden_creamy"
	},
	{
		id: "brown_dirty",
		label: {
			hi: "भूरी / फटी जीभ",
			pa: "ਭੂਰੀ / ਫਟੀ ਜੀਭ",
			en: "Brown / Cracked"
		},
		queryHint: "brown dry cracked tongue nerve fatigue",
		caseOptionId: "brown_dirty"
	}
];
var AGE_GROUP_CHIPS = [
	{
		id: "infant",
		label: {
			hi: "शिशु (0–2 वर्ष)",
			pa: "ਸ਼ਿਸ਼ੂ (0–2 ਸਾਲ)",
			en: "Infant (0–2y)"
		},
		potency: "6X",
		dosageNote: {
			hi: "शिशु (0–2 वर्ष): 1–2 गोलियां उबालकर ठंडे किए स्वच्छ गुनगुने पानी में पूर्णतः घोलकर चम्मच से दें (सूखी गोली कभी न दें)। बाल रोग विशेषज्ञ से पुष्टि करें।",
			pa: "ਸ਼ਿਸ਼ੂ (0–2 ਸਾਲ): 1–2 ਗੋਲੀਆਂ ਉਬਾਲ ਕੇ ਠੰਢੇ ਕੀਤੇ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਪੂਰੀ ਤਰ੍ਹਾਂ ਘੋਲ ਕੇ ਚਮਚ ਨਾਲ ਦਿਓ (ਸੁੱਕੀ ਗੋਲੀ ਕਦੇ ਨਾ ਦਿਓ)।",
			en: "Infant (0–2 yrs): 1–2 tablets FULLY DISSOLVED in boiled, cooled lukewarm water via spoon (never give dry whole tablets). Confirm with a pediatrician."
		}
	},
	{
		id: "child",
		label: {
			hi: "बालक (2–12 वर्ष)",
			pa: "ਬੱਚਾ (2–12 ਸਾਲ)",
			en: "Child (2–12y)"
		},
		potency: "6X",
		dosageNote: {
			hi: "बालक (2–12 वर्ष): 2 गोलियां दिन में ३ बार (2–5 वर्ष हेतु स्वच्छ गुनगुने पानी में घोलकर)। भोजन/चाय से १५ मिनट का अंतर रखें।",
			pa: "ਬੱਚਾ (2–12 ਸਾਲ): 2 ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ 3 ਵਾਰ (2–5 ਸਾਲ ਲਈ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ)। ਖਾਣੇ ਤੋਂ 15 ਮਿੰਟ ਦਾ ਅੰਤਰ ਰੱਖੋ।",
			en: "Child (2–12 yrs): 2 tablets 3 times daily (dissolved in warm water for ages 2–5). Keep a 15-minute gap from meals."
		}
	},
	{
		id: "adult",
		label: {
			hi: "वयस्क (13–59 वर्ष)",
			pa: "ਬਾਲਗ (13–59 ਸਾਲ)",
			en: "Adult (13–59y)"
		},
		potency: "6X",
		dosageNote: {
			hi: "वयस्क (13–59 वर्ष): 4 गोलियां दिन में ३ बार जीभ के नीचे धीरे-धीरे घोलें या आधे कप गुनगुने पानी में लें (तीव्र लक्षण में 3X/6X, स्नायु तनाव में 12X)।",
			pa: "ਬਾਲਗ (13–59 ਸਾਲ): 4 ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ 3 ਵਾਰ ਜੀਭ ਹੇਠਾਂ ਜਾਂ ਅੱਧੇ ਕੱਪ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਲਓ (ਤੇਜ਼ ਲੱਛਣਾਂ ਵਿੱਚ 3X/6X, ਨਸਾਂ ਦੇ ਤਣਾਅ ਵਿੱਚ 12X)।",
			en: "Adult (13–59 yrs): 4 tablets 3 times daily dissolved sublingually or in warm water (3X/6X for acute/general support, 12X for nerve affinity)."
		}
	},
	{
		id: "senior",
		label: {
			hi: "वरिष्ठ (60+ वर्ष)",
			pa: "ਬਜ਼ੁਰਗ (60+ ਸਾਲ)",
			en: "Senior (60+y)"
		},
		potency: "6X",
		dosageNote: {
			hi: "वरिष्ठ (60+ वर्ष): 3–4 गोलियां दिन में २–३ बार गुनगुने पानी में घोलकर लें। नियमित दवाओं के साथ चिकित्सक से सलाह अवश्य लें।",
			pa: "ਬਜ਼ੁਰਗ (60+ ਸਾਲ): 3–4 ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ 2–3 ਵਾਰ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਲਓ। ਨਿਯਮਤ ਦਵਾਈਆਂ ਦੇ ਨਾਲ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।",
			en: "Senior (60+ yrs): 3–4 tablets 2–3 times daily dissolved gently in warm water. Review alongside regular prescribed medications."
		}
	}
];
function getClampedPos(x, y, w = 64, h = 68) {
	if (typeof window === "undefined") return {
		x,
		y
	};
	return {
		x: Math.max(8, Math.min(window.innerWidth - w - 8, x)),
		y: Math.max(64, Math.min(window.innerHeight - h - 76, y))
	};
}
var BiochemicAssistant = ({ lang, theme, onNavigateVault, onOpenFacialStudio, onSaveToRxBook, onFillCaseForm, externalPrompt, playChime }) => {
	const [isOpen, setIsOpen] = (0, import_react.useState)(false);
	const [mode, setMode] = (0, import_react.useState)("offline");
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [inputText, setInputText] = (0, import_react.useState)("");
	const [interimText, setInterimText] = (0, import_react.useState)("");
	const [isLoading, setIsLoading] = (0, import_react.useState)(false);
	const [errorBanner, setErrorBanner] = (0, import_react.useState)(null);
	const [triageByMsg, setTriageByMsg] = (0, import_react.useState)({});
	const [lastTriage, setLastTriage] = (0, import_react.useState)({ ageGroup: "adult" });
	const [selectedAnswers, setSelectedAnswers] = (0, import_react.useState)({});
	const [isListening, setIsListening] = (0, import_react.useState)(false);
	const [voiceNotice, setVoiceNotice] = (0, import_react.useState)(null);
	const recognitionRef = (0, import_react.useRef)(null);
	const scrollEndRef = (0, import_react.useRef)(null);
	const [launcherPos, setLauncherPos] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return null;
		try {
			const saved = localStorage.getItem(LAUNCHER_POS_KEY);
			if (saved) {
				const parsed = JSON.parse(saved);
				if (typeof parsed.x === "number" && typeof parsed.y === "number") return getClampedPos(parsed.x, parsed.y);
			}
		} catch {}
		return null;
	});
	const launcherDragRef = (0, import_react.useRef)({
		active: false,
		moved: false,
		startX: 0,
		startY: 0,
		origLeft: 0,
		origTop: 0
	});
	const launcherBtnRef = (0, import_react.useRef)(null);
	const latestLauncherPosRef = (0, import_react.useRef)(launcherPos);
	const [modalOffset, setModalOffset] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	const modalDragRef = (0, import_react.useRef)({
		active: false,
		startX: 0,
		startY: 0,
		origX: 0,
		origY: 0
	});
	(0, import_react.useEffect)(() => {
		const handleResize = () => {
			setLauncherPos((prev) => prev ? getClampedPos(prev.x, prev.y) : null);
		};
		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);
	const handleLauncherPointerDown = (e) => {
		const el = launcherBtnRef.current;
		if (!el) return;
		const rect = el.getBoundingClientRect();
		launcherDragRef.current = {
			active: true,
			moved: false,
			startX: e.clientX,
			startY: e.clientY,
			origLeft: rect.left,
			origTop: rect.top
		};
		try {
			el.setPointerCapture(e.pointerId);
		} catch {}
	};
	const handleLauncherPointerMove = (e) => {
		if (!launcherDragRef.current.active) return;
		const dx = e.clientX - launcherDragRef.current.startX;
		const dy = e.clientY - launcherDragRef.current.startY;
		if (!launcherDragRef.current.moved && Math.hypot(dx, dy) > 6) launcherDragRef.current.moved = true;
		if (!launcherDragRef.current.moved) return;
		const el = launcherBtnRef.current;
		const w = el?.offsetWidth ?? 64;
		const h = el?.offsetHeight ?? 68;
		const next = getClampedPos(launcherDragRef.current.origLeft + dx, launcherDragRef.current.origTop + dy, w, h);
		latestLauncherPosRef.current = next;
		setLauncherPos(next);
	};
	const handleLauncherPointerUp = (e) => {
		if (!launcherDragRef.current.active) return;
		launcherDragRef.current.active = false;
		try {
			launcherBtnRef.current?.releasePointerCapture(e.pointerId);
		} catch {}
		if (launcherDragRef.current.moved && latestLauncherPosRef.current) try {
			localStorage.setItem(LAUNCHER_POS_KEY, JSON.stringify(latestLauncherPosRef.current));
		} catch {}
	};
	const handleModalHeaderPointerDown = (e) => {
		if (window.innerWidth < 640) return;
		if (e.target.closest("button")) return;
		modalDragRef.current = {
			active: true,
			startX: e.clientX,
			startY: e.clientY,
			origX: modalOffset.x,
			origY: modalOffset.y
		};
		try {
			e.currentTarget.setPointerCapture(e.pointerId);
		} catch {}
	};
	const handleModalHeaderPointerMove = (e) => {
		if (!modalDragRef.current.active) return;
		const dx = e.clientX - modalDragRef.current.startX;
		const dy = e.clientY - modalDragRef.current.startY;
		const maxShiftX = Math.max(80, window.innerWidth * .35);
		const maxShiftY = Math.max(40, window.innerHeight * .25);
		setModalOffset({
			x: Math.max(-maxShiftX, Math.min(maxShiftX, modalDragRef.current.origX + dx)),
			y: Math.max(-maxShiftY, Math.min(maxShiftY, modalDragRef.current.origY + dy))
		});
	};
	const handleModalHeaderPointerUp = (e) => {
		if (!modalDragRef.current.active) return;
		modalDragRef.current.active = false;
		try {
			e.currentTarget.releasePointerCapture(e.pointerId);
		} catch {}
	};
	(0, import_react.useEffect)(() => {
		if (isOpen) setTimeout(() => {
			scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
		}, 80);
	}, [
		isOpen,
		messages,
		isLoading,
		errorBanner
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			try {
				recognitionRef.current?.stop?.();
			} catch {}
		};
	}, []);
	const lastExternalTsRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (externalPrompt && externalPrompt.timestamp !== lastExternalTsRef.current) {
			lastExternalTsRef.current = externalPrompt.timestamp;
			setIsOpen(true);
			setInputText(externalPrompt.text);
			setErrorBanner(null);
			playChime?.();
		}
	}, [externalPrompt, playChime]);
	const activeStep = (() => {
		if (messages.length === 0) return 1;
		if ([...messages].reverse().find((m) => m.sender === "assistant")?.payload?.stage === "recommend") return 3;
		return 2;
	})();
	const t = {
		hi: {
			launcher: "वेद सहायक",
			title: "बायोकेमिक वेद सहायक v2.0",
			subAuto: "हाइब्रिड (ऑनलाइन AI + १००% ऑफ़लाइन वेद इंजन)",
			subOffline: "१००% ऑफ़लाइन वेद इंजन · १२ लवण एवं BC 1–28",
			modeAuto: "ऑटो (AI + ऑफ़लाइन)",
			modeOffline: "ऑफ़लाइन मोड",
			reset: "नया परामर्श",
			step1: "१. लक्षण",
			step2: "२. पहचान",
			step3: "३. उपचार",
			welcomeTitle: "अपनी समस्या लिखें या बोलकर बताएं",
			welcomeSub: "३-चरणीय स्मार्ट जांच द्वारा सहायक स्राव के रंग, राहत के कारण, जीभ की परत व आयु वर्ग के आधार पर सटीक शुस्लर लवण सुझाएगा।",
			faceCheckBtn: "फेस फोटो से ऑफ़लाइन जांच करें",
			tongueCheckBtn: "जिह्वा (जीभ) जांच जोड़ें",
			quickPrompts: [
				"सिर दर्द और थकावट है",
				"बुखार और गले में खराश है",
				"एसिडिटी, गैस और पेट में जलन",
				"सर्दी, छींकें और जुकाम",
				"जोड़ों और कमर में दर्द",
				"त्वचा पर दाने या फोड़े-फुंसी"
			],
			triageHead: "स्मार्ट लक्षण पहचान (शीघ्र टैप करें)",
			triageDischarge: "स्राव का रंग:",
			triageBetter: "आराम किससे मिलता है:",
			triageTongue: "जीभ की परत:",
			triageAge: "आयु वर्ग (खुराक हेतु):",
			placeholder: "अपनी समस्या लिखें (जैसे: रात में खांसी, सिरदर्द)...",
			micStart: "बोलकर लिखें",
			micStop: "रिकॉर्डिंग रोकें",
			listening: "सुन रहे हैं... कृपया अपनी समस्या बोलें",
			micUnsupported: "इस ब्राउज़र में माइक वॉयस टाइपिंग समर्थित नहीं है। कृपया टाइप करें।",
			micDenied: "माइक की अनुमति नहीं मिली। कृपया ब्राउज़र सेटिंग जांचें या टाइप करें।",
			thinking: "लक्षणों और १२ ऊतक लवणों का मिलान हो रहा है...",
			confirmAnswers: "उत्तर भेजें व उपचार कार्ड देखें",
			skipClarify: "सीधे मुख्य दवा बताएं",
			primarySalts: "प्रमुख बायोकेमिक लवण",
			supportiveSalts: "सहायक लवण",
			bioCombTitle: "उपयुक्त बायो-कॉम्बिनेशन (BC 1–28)",
			ageDosageTitle: "आयु-अनुसार मात्रा व पोटेंसी (6X / 3X / 12X)",
			modalitiesTitle: "मुख्य लक्षण व चयनित संकेत",
			lifestyleTitle: "आहार व जीवनशैली परामर्श",
			pediatricTitle: "शिशु व बाल सुरक्षा",
			fillCaseBtn: "केस प्रपत्र (A4 Form) में भरें",
			saveToRx: "Rx दैनिकी में सहेजें",
			viewSalt: "पोथी में खोलें",
			viewBc: "BC सूची देखें",
			engineAi: "ऑनलाइन AI",
			engineOffline: "ऑफ़लाइन वेद इंजन",
			useOfflineBtn: "ऑफ़लाइन वेद इंजन से तुरंत उत्तर देखें",
			dragHint: "खींचकर कहीं भी रखें",
			close: "बंद करें"
		},
		pa: {
			launcher: "ਵੇਦ ਸਹਾਇਕ",
			title: "ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਸਹਾਇਕ v2.0",
			subAuto: "ਹਾਈਬ੍ਰਿਡ (ਆਨਲਾਈਨ AI + 100% ਆਫ਼ਲਾਈਨ ਇੰਜਣ)",
			subOffline: "100% ਆਫ਼ਲਾਈਨ ਵੇਦ ਇੰਜਣ · 12 ਲੂਣ ਤੇ BC 1–28",
			modeAuto: "ਆਟੋ (AI + ਆਫ਼ਲਾਈਨ)",
			modeOffline: "ਆਫ਼ਲਾਈਨ ਮੋਡ",
			reset: "ਨਵਾਂ ਪਰਮਾਰਸ਼",
			step1: "੧. ਲੱਛਣ",
			step2: "੨. ਪਛਾਣ",
			step3: "੩. ਉਪਚਾਰ",
			welcomeTitle: "ਆਪਣੀ ਸਮੱਸਿਆ ਲਿਖੋ ਜਾਂ ਬੋਲ ਕੇ ਦੱਸੋ",
			welcomeSub: "3-ਪੜਾਵੀ ਸਮਾਰਟ ਜਾਂਚ ਰਾਹੀਂ ਰਸਾਅ ਦਾ ਰੰਗ, ਰਾਹਤ ਦਾ ਤਰੀਕਾ, ਜੀਭ ਦੀ ਤਹਿ ਅਤੇ ਉਮਰ ਵਰਗ ਅਨੁਸਾਰ ਸਹੀ ਸ਼ੂਸਲਰ ਲੂਣ ਜਾਣੋ।",
			faceCheckBtn: "ਫੇਸ ਫੋਟੋ ਨਾਲ ਆਫ਼ਲਾਈਨ ਜਾਂਚ ਕਰੋ",
			tongueCheckBtn: "ਜੀਭ (ਜ਼ੁਬਾਨ) ਜਾਂਚ ਜੋੜੋ",
			quickPrompts: [
				"ਸਿਰ ਦਰਦ ਅਤੇ ਥਕਾਵਟ ਹੈ",
				"ਬੁਖਾਰ ਅਤੇ ਗਲੇ ਵਿੱਚ ਦਰਦ",
				"ਗੈਸ, ਐਸਿਡਿਟੀ ਅਤੇ ਜਲਣ",
				"ਜ਼ੁਕਾਮ, ਛਿੱਕਾਂ ਅਤੇ ਖੰਘ",
				"ਜੋੜਾਂ ਅਤੇ ਕਮਰ ਦਾ ਦਰਦ",
				"ਚਮੜੀ ਤੇ ਦਾਣੇ ਜਾਂ ਖੁਜਲੀ"
			],
			triageHead: "ਸਮਾਰਟ ਲੱਛਣ ਪਛਾਣ (ਤੁਰੰਤ ਚੁਣੋ)",
			triageDischarge: "ਰਸਾਅ ਦਾ ਰੰਗ:",
			triageBetter: "ਆਰਾਮ ਕਿਸ ਨਾਲ ਮਿਲਦਾ ਹੈ:",
			triageTongue: "ਜੀਭ ਦੀ ਤਹਿ:",
			triageAge: "ਉਮਰ ਵਰਗ (ਖੁਰਾਕ ਲਈ):",
			placeholder: "ਆਪਣੀ ਸਮੱਸਿਆ ਲਿਖੋ...",
			micStart: "ਬੋਲ ਕੇ ਲਿਖੋ",
			micStop: "ਰੋਕੋ",
			listening: "ਸੁਣ ਰਹੇ ਹਾਂ... ਕਿਰਪਾ ਕਰਕੇ ਬੋਲੋ",
			micUnsupported: "ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਵੌਇਸ ਟਾਈਪਿੰਗ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।",
			micDenied: "ਮਾਈਕ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਮਿਲੀ। ਕਿਰਪਾ ਕਰਕੇ ਟਾਈਪ ਕਰੋ।",
			thinking: "ਲੱਛਣਾਂ ਅਤੇ 12 ਲੂਣਾਂ ਦਾ ਮਿਲਾਨ ਹੋ ਰਿਹਾ ਹੈ...",
			confirmAnswers: "ਜਵਾਬ ਭੇਜੋ ਤੇ ਉਪਚਾਰ ਕਾਰਡ ਦੇਖੋ",
			skipClarify: "ਸਿੱਧਾ ਇਲਾਜ ਦੱਸੋ",
			primarySalts: "ਮੁੱਖ ਬਾਇਓਕੈਮਿਕ ਲੂਣ",
			supportiveSalts: "ਸਹਾਇਕ ਲੂਣ",
			bioCombTitle: "ਢੁਕਵਾਂ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ (BC 1–28)",
			ageDosageTitle: "ਉਮਰ ਅਨੁਸਾਰ ਖੁਰਾਕ ਤੇ ਪੋਟੈਂਸੀ",
			modalitiesTitle: "ਮੁੱਖ ਲੱਛਣ ਤੇ ਚੁਣੇ ਸੰਕੇਤ",
			lifestyleTitle: "ਖੁਰਾਕ ਤੇ ਜੀਵਨਸ਼ੈਲੀ ਸਲਾਹ",
			pediatricTitle: "ਬਾਲ ਸੁਰੱਖਿਆ",
			fillCaseBtn: "ਕੇਸ ਫਾਰਮ (A4 Form) ਵਿੱਚ ਭਰੋ",
			saveToRx: "Rx ਡਾਇਰੀ ਵਿੱਚ ਸਾਂਭੋ",
			viewSalt: "ਪੋਥੀ ਵਿੱਚ ਦੇਖੋ",
			viewBc: "BC ਸੂਚੀ ਦੇਖੋ",
			engineAi: "ਆਨਲਾਈਨ AI",
			engineOffline: "ਆਫ਼ਲਾਈਨ ਇੰਜਣ",
			useOfflineBtn: "ਆਫ਼ਲਾਈਨ ਵੇਦ ਇੰਜਣ ਨਾਲ ਤੁਰੰਤ ਜਵਾਬ ਲਓ",
			dragHint: "ਖਿੱਚ ਕੇ ਕਿਤੇ ਵੀ ਰੱਖੋ",
			close: "ਬੰਦ ਕਰੋ"
		},
		en: {
			launcher: "Veda Assistant",
			title: "Biochemic Veda Assistant v2.0",
			subAuto: "Hybrid (Online AI + 100% Offline Engine)",
			subOffline: "100% Offline Veda Engine · 12 Salts & BC 1–28",
			modeAuto: "Auto (AI + Offline)",
			modeOffline: "Offline Only",
			reset: "Clear Chat",
			step1: "1. Symptoms",
			step2: "2. Triage",
			step3: "3. Remedy",
			welcomeTitle: "Describe any health problem by typing or speaking",
			welcomeSub: "Guided 3-step triage narrows discharge color, ameliorations, tongue coating, and age group before showing your remedy card.",
			faceCheckBtn: "Analyze Face Photo (Offline)",
			tongueCheckBtn: "Add Tongue Diagnosis Check",
			quickPrompts: [
				"Headache and mental fatigue",
				"Fever with sore throat",
				"Acidity, gas and heartburn",
				"Cold, sneezing and cough",
				"Joint stiffness or back pain",
				"Skin boils or itching"
			],
			triageHead: "Smart 3-Factor Quick Triage",
			triageDischarge: "Discharge color:",
			triageBetter: "Better with:",
			triageTongue: "Tongue coating:",
			triageAge: "Age group (for dosing):",
			placeholder: "Describe your symptoms (e.g. headache worse in sun)...",
			micStart: "Voice Input",
			micStop: "Stop Mic",
			listening: "Listening... please speak your symptoms",
			micUnsupported: "Voice typing is not supported in this browser. Please type your symptoms.",
			micDenied: "Microphone permission was denied. Please allow mic access or type instead.",
			thinking: "Matching symptoms with 12 Tissue Salts & BC 1–28...",
			confirmAnswers: "Send Triage & View Remedy Card",
			skipClarify: "Skip & Show Remedy Now",
			primarySalts: "Primary Tissue Salts",
			supportiveSalts: "Supportive Salts",
			bioCombTitle: "Recommended Bio-Combination (BC 1–28)",
			ageDosageTitle: "Age-Specific Dosage & Potency (6X / 3X / 12X)",
			modalitiesTitle: "Selected Modalities & Triage Cues",
			lifestyleTitle: "Dietary & Lifestyle Guidance",
			pediatricTitle: "Pediatric Safety Advisory",
			fillCaseBtn: "Fill Case Record Form (A4)",
			saveToRx: "Save to Rx Book",
			viewSalt: "Open in Pothi",
			viewBc: "Open Bio-Comb",
			engineAi: "Online AI",
			engineOffline: "Offline Veda Engine",
			useOfflineBtn: "Generate Answer with Offline Veda Engine",
			dragHint: "Drag to move anywhere",
			close: "Close"
		}
	}[lang];
	const getSavedPrakriti = () => {
		try {
			const raw = localStorage.getItem("biochem_patient_profile");
			if (!raw) return void 0;
			return JSON.parse(raw).prakriti;
		} catch {
			return;
		}
	};
	const dispatchQuery = (0, import_react.useCallback)(async (nextHistory, options) => {
		setIsLoading(true);
		setErrorBanner(null);
		const simplifiedHistory = nextHistory.map((m) => ({
			sender: m.sender,
			text: m.text
		}));
		const prakriti = getSavedPrakriti();
		const isOnline = typeof navigator !== "undefined" ? navigator.onLine : true;
		if (options?.forceOffline || mode === "offline" || !isOnline) {
			const payload = runOfflineBiochemicEngine({
				messages: simplifiedHistory,
				lang,
				prakriti,
				forceRecommend: options?.forceRecommend
			});
			const replyMsg = {
				id: `ast_${Date.now()}`,
				sender: "assistant",
				text: payload.reply,
				timestamp: (/* @__PURE__ */ new Date()).toISOString(),
				engine: "offline",
				payload
			};
			setMessages([...nextHistory, replyMsg]);
			setIsLoading(false);
			playChime?.();
			return;
		}
		try {
			const response = await fetch("/api/biochemic-assistant", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					lang,
					messages: simplifiedHistory,
					prakriti,
					forceRecommend: options?.forceRecommend === true
				})
			});
			const data = await response.json();
			if (!response.ok) {
				const msg = typeof data?.message === "string" && data.message.trim() ? data.message : "Online assistant could not complete this request.";
				setErrorBanner(msg);
				setIsLoading(false);
				return;
			}
			const payload = data;
			const replyMsg = {
				id: `ast_${Date.now()}`,
				sender: "assistant",
				text: payload.reply,
				timestamp: (/* @__PURE__ */ new Date()).toISOString(),
				engine: "ai",
				payload
			};
			setMessages([...nextHistory, replyMsg]);
			playChime?.();
		} catch {
			const payload = runOfflineBiochemicEngine({
				messages: simplifiedHistory,
				lang,
				prakriti,
				forceRecommend: options?.forceRecommend
			});
			setMessages([...nextHistory, {
				id: `ast_${Date.now()}`,
				sender: "assistant",
				text: payload.reply,
				timestamp: (/* @__PURE__ */ new Date()).toISOString(),
				engine: "offline",
				payload
			}]);
			if (typeof navigator !== "undefined" && navigator.onLine) setErrorBanner(lang === "hi" ? "ऑनलाइन AI सर्वर उपलब्ध नहीं था — ऑफ़लाइन वेद इंजन से उत्तर तैयार किया गया।" : lang === "pa" ? "ਆਨਲਾਈਨ AI ਸਰਵਰ ਉਪਲਬਧ ਨਹੀਂ ਸੀ — ਆਫ਼ਲਾਈਨ ਵੇਦ ਇੰਜਣ ਨਾਲ ਜਵਾਬ ਤਿਆਰ ਕੀਤਾ ਗਿਆ।" : "Online AI server was unreachable — answered immediately using the Offline Veda Engine.");
		} finally {
			setIsLoading(false);
		}
	}, [
		lang,
		mode,
		playChime
	]);
	const handleSendText = async (customText, forceRecommend = false) => {
		const trimmed = (customText ?? inputText).trim();
		if (!trimmed || isLoading) return;
		const userMsg = {
			id: `usr_${Date.now()}`,
			sender: "user",
			text: trimmed,
			timestamp: (/* @__PURE__ */ new Date()).toISOString()
		};
		const nextHistory = [...messages, userMsg];
		setMessages(nextHistory);
		if (!customText) {
			setInputText("");
			setInterimText("");
		}
		await dispatchQuery(nextHistory, { forceRecommend });
	};
	const updateTriageChip = (msgId, field, value) => {
		const current = triageByMsg[msgId] || {};
		const next = {
			...current,
			[field]: current[field] === value ? void 0 : value
		};
		setTriageByMsg((prev) => ({
			...prev,
			[msgId]: next
		}));
		setLastTriage((lt) => ({
			...lt,
			...next
		}));
		playChime?.();
	};
	const handleClarifyOptionSelect = (msgId, qId, optionText) => {
		setSelectedAnswers((prev) => ({
			...prev,
			[`${msgId}:${qId}`]: optionText
		}));
	};
	const handleSubmitClarifyingAnswers = async (msg) => {
		if (isLoading) return;
		const questions = msg.payload?.clarifyingQuestions || [];
		const triage = triageByMsg[msg.id] || {};
		const parts = [];
		if (triage.discharge) {
			const d = DISCHARGE_CHIPS.find((c) => c.id === triage.discharge);
			if (d) parts.push(`${t.triageDischarge} ${d.label[lang]} (${d.queryHint})`);
		}
		if (triage.betterWith) {
			const b = BETTER_WITH_CHIPS.find((c) => c.id === triage.betterWith);
			if (b) parts.push(`${t.triageBetter} ${b.label[lang]} (${b.queryHint})`);
		}
		if (triage.tongue) {
			const tg = TONGUE_CHIPS.find((c) => c.id === triage.tongue);
			if (tg) parts.push(`${t.triageTongue} ${tg.label[lang]} (${tg.queryHint})`);
		}
		if (triage.ageGroup) {
			const ag = AGE_GROUP_CHIPS.find((c) => c.id === triage.ageGroup);
			if (ag) parts.push(`${t.triageAge} ${ag.label[lang]}`);
			setLastTriage((prev) => ({
				...prev,
				...triage
			}));
		}
		questions.forEach((q) => {
			const ans = selectedAnswers[`${msg.id}:${q.id}`];
			if (ans) parts.push(`${q.question} -> ${ans}`);
		});
		if (parts.length === 0) return;
		await handleSendText(parts.join(" | "), true);
	};
	const handleSkipToRemedy = async () => {
		if (isLoading || messages.length === 0) return;
		await dispatchQuery(messages, { forceRecommend: true });
	};
	const handleFallbackOffline = async () => {
		if (isLoading || messages.length === 0) return;
		await dispatchQuery(messages, { forceOffline: true });
	};
	const handleReset = () => {
		setMessages([]);
		setSelectedAnswers({});
		setTriageByMsg({});
		setLastTriage({ ageGroup: "adult" });
		setErrorBanner(null);
		setVoiceNotice(null);
		setInterimText("");
		setInputText("");
		playChime?.();
	};
	const handleToggleVoice = () => {
		setVoiceNotice(null);
		if (isListening) {
			try {
				recognitionRef.current?.stop?.();
			} catch {}
			setIsListening(false);
			setInterimText("");
			return;
		}
		const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
		if (!SpeechRecognition) {
			setVoiceNotice(t.micUnsupported);
			return;
		}
		try {
			const recognition = new SpeechRecognition();
			recognition.continuous = false;
			recognition.interimResults = true;
			recognition.lang = lang === "hi" ? "hi-IN" : lang === "pa" ? "pa-IN" : "en-IN";
			recognitionRef.current = recognition;
			setIsListening(true);
			setInterimText("");
			playChime?.();
			recognition.onresult = (event) => {
				let finalStr = "";
				let interimStr = "";
				for (let i = event.resultIndex; i < event.results.length; i++) {
					const piece = event.results[i]?.[0]?.transcript || "";
					if (event.results[i].isFinal) finalStr += piece;
					else interimStr += piece;
				}
				if (finalStr.trim()) {
					setInputText((prev) => prev ? `${prev} ${finalStr.trim()}` : finalStr.trim());
					setInterimText("");
				} else setInterimText(interimStr);
			};
			recognition.onerror = (ev) => {
				setIsListening(false);
				setInterimText("");
				if (ev?.error === "not-allowed" || ev?.error === "service-not-allowed") setVoiceNotice(t.micDenied);
			};
			recognition.onend = () => {
				setIsListening(false);
				setInterimText("");
			};
			recognition.start();
		} catch {
			setIsListening(false);
			setInterimText("");
			setVoiceNotice(t.micUnsupported);
		}
	};
	const getAgeDosageEntry = () => {
		const key = lastTriage.ageGroup || "adult";
		return AGE_GROUP_CHIPS.find((a) => a.id === key) || AGE_GROUP_CHIPS[2];
	};
	const getSelectedModalitySummary = () => {
		const items = [];
		if (lastTriage.discharge) {
			const d = DISCHARGE_CHIPS.find((c) => c.id === lastTriage.discharge);
			if (d) items.push(`${t.triageDischarge} ${d.label[lang]}`);
		}
		if (lastTriage.betterWith) {
			const b = BETTER_WITH_CHIPS.find((c) => c.id === lastTriage.betterWith);
			if (b) items.push(`${t.triageBetter} ${b.label[lang]}`);
		}
		if (lastTriage.tongue) {
			const tg = TONGUE_CHIPS.find((c) => c.id === lastTriage.tongue);
			if (tg) items.push(`${t.triageTongue} ${tg.label[lang]}`);
		}
		if (lastTriage.ageGroup) {
			const ag = AGE_GROUP_CHIPS.find((c) => c.id === lastTriage.ageGroup);
			if (ag) items.push(`${t.triageAge} ${ag.label[lang]}`);
		}
		return items;
	};
	const handleSaveResultToRx = (payload) => {
		const firstPrimary = payload.primarySalts?.[0] || payload.supportiveSalts?.[0];
		if (!firstPrimary) return;
		const firstUserQuery = messages.find((m) => m.sender === "user")?.text || "";
		const ageDose = getAgeDosageEntry();
		const bcPrefix = lang === "hi" ? "बायो-कॉम्बिनेशन" : lang === "pa" ? "ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ" : "Bio-Combination";
		const bcSummary = payload.bioCombinations?.length ? `${bcPrefix}: ${payload.bioCombinations.map((b) => b.code).join(", ")}. ` : "";
		const allSaltsSummary = [...payload.primarySalts || [], ...payload.supportiveSalts || []].map((s) => `${formatSaltLabel(s.saltId, lang, s.role)}: ${s.reason}`).join(" | ");
		onSaveToRxBook({
			saltId: firstPrimary.saltId,
			complaint: firstUserQuery.slice(0, 140) || (lang === "hi" ? "वेद सहायक परामर्श (सामान्य संतुलन)" : lang === "pa" ? "ਵੇਦ ਸਹਾਇਕ ਪਰਮਾਰਸ਼ (ਆਮ ਸੰਤੁਲਨ)" : "Veda Assistant Consultation"),
			potency: ageDose.potency,
			notes: `${bcSummary}${allSaltsSummary} | ${ageDose.dosageNote[lang]}`,
			timestamp: Date.now()
		});
		setIsOpen(false);
	};
	const handleFillA4CaseForm = (payload) => {
		if (!onFillCaseForm) return;
		const firstUserQuery = messages.find((m) => m.sender === "user")?.text || "";
		const ageDose = getAgeDosageEntry();
		const primaryNames = (payload.primarySalts || []).map((s) => formatSaltLabel(s.saltId, lang, "primary")).join(", ");
		const supportiveNames = (payload.supportiveSalts || []).map((s) => formatSaltLabel(s.saltId, lang, "supportive")).join(", ");
		const bcPrefix = lang === "hi" ? "बायो-कॉम्बिनेशन" : lang === "pa" ? "ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ" : "Bio-Combination";
		const bcSummary = payload.bioCombinations?.length ? `${bcPrefix}: ${payload.bioCombinations.map((b) => {
			const obj = BIO_COMBINATIONS.find((x) => x.code === b.code);
			return obj ? `${b.code} (${obj.title[lang]})` : b.code;
		}).join(", ")}` : "";
		const tongueOptId = TONGUE_CHIPS.find((c) => c.id === lastTriage.tongue)?.caseOptionId;
		const dischargeOptId = DISCHARGE_CHIPS.find((c) => c.id === lastTriage.discharge)?.caseOptionId;
		const amelOptId = BETTER_WITH_CHIPS.find((c) => c.id === lastTriage.betterWith)?.caseOptionId;
		const modalitiesList = getSelectedModalitySummary();
		const defaultComplaint = lang === "hi" ? "वेद सहायक परामर्श: सामान्य दैनिक लवण संतुलन हेतु" : lang === "pa" ? "ਵੇਦ ਸਹਾਇਕ ਪਰਮਾਰਸ਼: ਆਮ ਰੋਜ਼ਾਨਾ ਲੂਣ ਸੰਤੁਲਨ ਲਈ" : "Veda Assistant Consultation: General daily tissue-salt balance";
		const potencyNotesParts = [
			primaryNames,
			supportiveNames,
			bcSummary,
			ageDose.dosageNote[lang],
			payload.potencyGuidance || ""
		].filter(Boolean);
		const dietParts = [payload.lifestyleTip || "", payload.pediatricSafety || ""].filter(Boolean);
		onFillCaseForm({
			chiefComplaint: firstUserQuery.trim() || defaultComplaint,
			modalitiesText: modalitiesList.join(" · "),
			onsetAndCourse: lang === "hi" ? "वेद सहायक v2.0 स्मार्ट पहचान द्वारा संकलित" : lang === "pa" ? "ਵੇਦ ਸਹਾਇਕ v2.0 ਸਮਾਰਟ ਪਛਾਣ ਰਾਹੀਂ ਤਿਆਰ" : "Structured via Veda Assistant v2.0 Smart Triage",
			tongueCoating: tongueOptId ? [tongueOptId] : [],
			dischargeAppearance: dischargeOptId ? [dischargeOptId] : [],
			ameliorations: amelOptId ? [amelOptId] : [],
			potencyBioCombNotes: potencyNotesParts.join(" | "),
			dietRegimenAdvice: dietParts.join(" | "),
			ageGroupHint: lastTriage.ageGroup,
			timestamp: Date.now()
		});
		setIsOpen(false);
	};
	const modalSheet = isOpen && typeof document !== "undefined" ? (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `theme-${theme} fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-xs sm:p-4`,
		onClick: (e) => {
			if (e.target === e.currentTarget) setIsOpen(false);
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": t.title,
			style: modalOffset.x !== 0 || modalOffset.y !== 0 ? { transform: `translate(${modalOffset.x}px, ${modalOffset.y}px)` } : void 0,
			className: "w-full sm:max-w-xl bg-[var(--bg-card)] text-[var(--text-main)] border-t sm:border border-[var(--border-color)] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col max-h-[90dvh] sm:max-h-[86vh] overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "sm:hidden pt-2.5 pb-1 flex justify-center bg-[var(--bg-card)]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-10 h-1.5 rounded-full bg-[var(--border-color)]" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onPointerDown: handleModalHeaderPointerDown,
					onPointerMove: handleModalHeaderPointerMove,
					onPointerUp: handleModalHeaderPointerUp,
					onPointerCancel: handleModalHeaderPointerUp,
					className: "px-4 py-3 border-b border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-between gap-2 shrink-0 sm:cursor-move select-none",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GripHorizontal, { className: "hidden sm:block w-4 h-4 text-[var(--text-muted)] shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareHeart, { className: "w-5 h-5 text-[var(--accent-primary)] shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm sm:text-base font-bold font-serif truncate",
									children: t.title
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-[var(--text-muted)] mt-0.5 truncate",
							children: mode === "offline" ? t.subOffline : t.subAuto
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleReset,
							className: "min-h-[38px] px-2.5 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] hover:border-amber-500 flex items-center gap-1 cursor-pointer transition-colors text-[11px] font-bold",
							title: t.reset,
							"aria-label": t.reset,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5 text-amber-700 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: t.reset
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setIsOpen(false),
							className: "min-w-[40px] min-h-[40px] p-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] flex items-center justify-center cursor-pointer transition-colors",
							"aria-label": t.close,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-2 bg-[var(--bg-card-sub)] border-b border-[var(--border-color)] flex flex-wrap items-center justify-between gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex p-0.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setMode("auto"),
							className: `px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1 ${mode === "auto" ? "bg-[var(--accent-primary)] text-white shadow-2xs" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.modeAuto })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setMode("offline"),
							className: `px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1 ${mode === "offline" ? "bg-[var(--accent-primary)] text-white shadow-2xs" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.modeOffline })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1 text-[10px] font-bold",
						children: [
							{
								num: 1,
								label: t.step1
							},
							{
								num: 2,
								label: t.step2
							},
							{
								num: 3,
								label: t.step3
							}
						].map((s, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `px-1.5 py-0.5 rounded-md ${activeStep === s.num ? "bg-amber-600 text-white" : activeStep > s.num ? "bg-emerald-600/20 text-emerald-800 dark:text-emerald-300" : "text-[var(--text-muted)]"}`,
							children: s.label
						}), idx < 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[var(--text-muted)]",
							children: "›"
						})] }, s.num))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-[var(--bg-main)]",
					children: [
						messages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3.5 py-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm sm:text-base font-bold font-serif",
										children: t.welcomeTitle
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[var(--text-muted)] mt-1 leading-relaxed",
										children: t.welcomeSub
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setIsOpen(false);
											if (onOpenFacialStudio) onOpenFacialStudio("face");
											else onNavigateVault("facial");
										},
										className: "w-full min-h-[46px] px-3 py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/35 text-xs font-bold text-amber-900 dark:text-amber-200 flex items-center justify-between gap-2 transition-colors cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-2 text-left",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4 shrink-0 text-amber-700 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "leading-tight",
												children: t.faceCheckBtn
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3.5 h-3.5 shrink-0" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setIsOpen(false);
											if (onOpenFacialStudio) onOpenFacialStudio("tongue");
											else onNavigateVault("facial");
										},
										className: "w-full min-h-[46px] px-3 py-2.5 rounded-xl bg-teal-600/10 hover:bg-teal-600/20 border border-teal-600/35 text-xs font-bold text-teal-900 dark:text-teal-200 flex items-center justify-between gap-2 transition-colors cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-2 text-left",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanEye, { className: "w-4 h-4 shrink-0 text-teal-700 dark:text-teal-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "leading-tight",
												children: t.tongueCheckBtn
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3.5 h-3.5 shrink-0" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
									children: t.quickPrompts.map((prompt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleSendText(prompt),
										className: "min-h-[44px] px-3.5 py-2.5 text-left rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-medium text-[var(--text-main)] flex items-center justify-between gap-2 transition-colors cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "leading-snug",
											children: prompt
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" })]
									}, idx))
								})
							]
						}) : messages.map((msg, mIdx) => {
							const isLastAssistant = msg.sender === "assistant" && mIdx === messages.length - 1;
							if (msg.sender === "user") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex justify-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "max-w-[88%] px-3.5 py-2.5 rounded-2xl rounded-br-sm bg-[var(--accent-primary)] text-white text-xs sm:text-sm leading-relaxed shadow-xs",
									children: msg.text
								})
							}, msg.id);
							const payload = msg.payload;
							const questions = payload?.clarifyingQuestions || [];
							const triage = triageByMsg[msg.id] || {};
							const hasAnySelection = Boolean(triage.discharge) || Boolean(triage.betterWith) || Boolean(triage.tongue) || Boolean(triage.ageGroup) || questions.some((q) => Boolean(selectedAnswers[`${msg.id}:${q.id}`]));
							const ageDose = getAgeDosageEntry();
							const modalitySummary = getSelectedModalitySummary();
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-[var(--text-muted)] flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: msg.engine === "ai" ? t.engineAi : t.engineOffline }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "बायोकेमिक वेद" : lang === "pa" ? "ਬਾਇਓਕੈਮਿਕ ਵੇਦ" : "Biochemic Veda" })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-3.5 rounded-2xl rounded-tl-sm bg-[var(--bg-card)] border border-[var(--border-color)] text-xs sm:text-sm leading-relaxed whitespace-pre-line",
										children: msg.text
									}),
									payload?.stage === "clarify" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3 p-3.5 rounded-2xl bg-[var(--bg-card)] border border-amber-500/35",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.triageHead })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-bold text-[var(--text-main)]",
													children: t.triageDischarge
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex flex-wrap gap-1.5",
													children: DISCHARGE_CHIPS.map((opt) => {
														const active = triage.discharge === opt.id;
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															disabled: !isLastAssistant || isLoading,
															onClick: () => updateTriageChip(msg.id, "discharge", opt.id),
															className: `px-2.5 py-1.5 rounded-xl text-[11px] border font-medium transition-colors cursor-pointer disabled:opacity-70 flex items-center gap-1 ${active ? "bg-teal-800 text-white border-teal-700 font-bold" : "bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-500"}`,
															children: [active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.label[lang] })]
														}, opt.id);
													})
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-bold text-[var(--text-main)]",
													children: t.triageBetter
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex flex-wrap gap-1.5",
													children: BETTER_WITH_CHIPS.map((opt) => {
														const active = triage.betterWith === opt.id;
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															disabled: !isLastAssistant || isLoading,
															onClick: () => updateTriageChip(msg.id, "betterWith", opt.id),
															className: `px-2.5 py-1.5 rounded-xl text-[11px] border font-medium transition-colors cursor-pointer disabled:opacity-70 flex items-center gap-1 ${active ? "bg-teal-800 text-white border-teal-700 font-bold" : "bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-500"}`,
															children: [active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.label[lang] })]
														}, opt.id);
													})
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-bold text-[var(--text-main)]",
													children: t.triageTongue
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex flex-wrap gap-1.5",
													children: TONGUE_CHIPS.map((opt) => {
														const active = triage.tongue === opt.id;
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															disabled: !isLastAssistant || isLoading,
															onClick: () => updateTriageChip(msg.id, "tongue", opt.id),
															className: `px-2.5 py-1.5 rounded-xl text-[11px] border font-medium transition-colors cursor-pointer disabled:opacity-70 flex items-center gap-1 ${active ? "bg-teal-800 text-white border-teal-700 font-bold" : "bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-500"}`,
															children: [active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.label[lang] })]
														}, opt.id);
													})
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-bold text-[var(--text-main)]",
													children: t.triageAge
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "grid grid-cols-2 sm:grid-cols-4 gap-1.5",
													children: AGE_GROUP_CHIPS.map((opt) => {
														const active = triage.ageGroup === opt.id;
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															disabled: !isLastAssistant || isLoading,
															onClick: () => updateTriageChip(msg.id, "ageGroup", opt.id),
															className: `px-2 py-1.5 rounded-xl text-[11px] border font-medium transition-colors cursor-pointer disabled:opacity-70 flex items-center justify-center gap-1 text-center ${active ? "bg-amber-600 text-white border-amber-500 font-bold" : "bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-500"}`,
															children: [active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "leading-tight",
																children: opt.label[lang]
															})]
														}, opt.id);
													})
												})]
											}),
											questions.map((q) => {
												const picked = selectedAnswers[`${msg.id}:${q.id}`];
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2 pt-2 border-t border-[var(--border-color)]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-bold text-[var(--text-main)]",
														children: q.question
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "grid grid-cols-1 sm:grid-cols-2 gap-1.5",
														children: q.options.map((opt) => {
															const isSelected = picked === opt;
															return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																disabled: !isLastAssistant || isLoading,
																onClick: () => handleClarifyOptionSelect(msg.id, q.id, opt),
																className: `min-h-[40px] px-3 py-1.5 text-left rounded-xl border text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer disabled:opacity-70 ${isSelected ? "bg-[var(--accent-primary)] text-white border-[var(--accent-primary)] font-semibold" : "bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-500/60"}`,
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "leading-snug",
																	children: opt
																}), isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 shrink-0" })]
															}, opt);
														})
													})]
												}, q.id);
											}),
											isLastAssistant && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "pt-1 flex flex-wrap items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: !hasAnySelection || isLoading,
													onClick: () => handleSubmitClarifyingAnswers(msg),
													className: "min-h-[44px] flex-1 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-45 text-white text-xs font-bold transition-colors cursor-pointer",
													children: t.confirmAnswers
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: isLoading,
													onClick: handleSkipToRemedy,
													className: "min-h-[44px] px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-main)] hover:border-amber-500 cursor-pointer",
													children: t.skipClarify
												})]
											})
										]
									}),
									payload?.stage === "recommend" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[var(--bg-card)] border-2 border-teal-700/30 shadow-sm overflow-hidden divide-y divide-[var(--border-color)]",
										children: [
											payload.primarySalts && payload.primarySalts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3.5 space-y-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "text-xs font-bold text-teal-800 dark:text-teal-300 uppercase tracking-wide",
													children: t.primarySalts
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "space-y-2",
													children: payload.primarySalts.map((rec) => {
														const salt = TISSUE_SALTS.find((s) => s.id === rec.saltId);
														if (!salt) return null;
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => {
																onNavigateVault("pothi", salt.id);
																setIsOpen(false);
															},
															className: "w-full text-left p-3 rounded-xl bg-amber-500/8 hover:border-amber-500/60 border border-amber-500/25 transition-colors cursor-pointer space-y-1",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex items-start justify-between gap-2",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "text-xs sm:text-sm font-bold text-[var(--text-main)]",
																		children: [
																			"#",
																			salt.number,
																			" · ",
																			getShortSaltCommonName(salt.id, lang),
																			" (",
																			salt.latinName,
																			")"
																		]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "text-[11px] font-semibold text-[var(--accent-primary)] inline-flex items-center gap-1 shrink-0",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.viewSalt })]
																	})]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "text-[11px] text-[var(--text-muted)] font-mono",
																	children: salt.chemicalFormula
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "text-xs text-[var(--text-main)] leading-relaxed pt-0.5",
																	children: rec.reason
																})
															]
														}, rec.saltId);
													})
												})]
											}),
											payload.supportiveSalts && payload.supportiveSalts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3.5 space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "text-xs font-bold text-[var(--text-muted)] uppercase tracking-wide",
													children: t.supportiveSalts
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "space-y-2",
													children: payload.supportiveSalts.map((rec) => {
														const salt = TISSUE_SALTS.find((s) => s.id === rec.saltId);
														if (!salt) return null;
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => {
																onNavigateVault("pothi", salt.id);
																setIsOpen(false);
															},
															className: "w-full text-left p-2.5 rounded-xl bg-[var(--bg-card-sub)] hover:border-amber-500/60 border border-[var(--border-color)] transition-colors cursor-pointer",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-start justify-between gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "text-xs font-bold",
																	children: [
																		"#",
																		salt.number,
																		" · ",
																		getShortSaltCommonName(salt.id, lang),
																		" (",
																		salt.latinName,
																		")"
																	]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-[11px] text-[var(--accent-primary)] font-semibold shrink-0",
																	children: t.viewSalt
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[11px] text-[var(--text-muted)] mt-0.5 leading-relaxed",
																children: rec.reason
															})]
														}, rec.saltId);
													})
												})]
											}),
											payload.bioCombinations && payload.bioCombinations.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3.5 space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "text-xs font-bold text-[var(--text-muted)] uppercase tracking-wide",
													children: t.bioCombTitle
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "space-y-2",
													children: payload.bioCombinations.map((bcRec) => {
														const bcObj = BIO_COMBINATIONS.find((b) => b.code === bcRec.code);
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => {
																onNavigateVault("biocombinations");
																setIsOpen(false);
															},
															className: "w-full text-left p-2.5 rounded-xl bg-[var(--bg-card-sub)] hover:border-amber-500/60 border border-[var(--border-color)] transition-colors cursor-pointer",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "text-xs font-bold flex items-center gap-1.5",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-3.5 h-3.5 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [bcRec.code, bcObj ? ` · ${bcObj.title[lang]}` : ""] })]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-[11px] text-[var(--accent-primary)] font-semibold shrink-0",
																	children: t.viewBc
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[11px] text-[var(--text-muted)] mt-0.5 leading-relaxed",
																children: bcRec.reason
															})]
														}, bcRec.code);
													})
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3.5 space-y-2.5 text-xs leading-relaxed",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "p-2.5 rounded-xl bg-teal-600/10 border border-teal-600/25",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "font-bold text-teal-900 dark:text-teal-200",
															children: t.ageDosageTitle
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[var(--text-main)] mt-0.5",
															children: ageDose.dosageNote[lang]
														})]
													}),
													modalitySummary.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-bold text-[var(--text-main)]",
														children: t.modalitiesTitle
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[var(--text-muted)] mt-0.5",
														children: modalitySummary.join(" · ")
													})] }),
													payload.lifestyleTip && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-bold text-[var(--text-main)]",
														children: t.lifestyleTitle
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[var(--text-muted)] mt-0.5",
														children: payload.lifestyleTip
													})] }),
													payload.pediatricSafety && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "pt-2 border-t border-[var(--border-color)]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "font-bold text-amber-700 dark:text-amber-400",
															children: t.pediatricTitle
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[var(--text-muted)] mt-0.5",
															children: payload.pediatricSafety
														})]
													}),
													payload.medicalConsultNote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "pt-2 border-t border-[var(--border-color)] flex items-start gap-2 text-[11px] text-[var(--text-muted)]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4 text-amber-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: payload.medicalConsultNote })]
													}),
													payload.primarySalts?.length || payload.supportiveSalts?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "pt-2 border-t border-[var(--border-color)] grid grid-cols-1 sm:grid-cols-2 gap-2",
														children: [onFillCaseForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => handleFillA4CaseForm(payload),
															className: "min-h-[44px] px-3.5 py-2 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors shadow-xs",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "w-4 h-4 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.fillCaseBtn })]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => handleSaveResultToRx(payload),
															className: "min-h-[44px] px-3.5 py-2 rounded-xl bg-[var(--accent-primary)] hover:opacity-95 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-opacity",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPlus, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.saveToRx })]
														})]
													}) : null
												]
											})
										]
									})
								]
							}, msg.id);
						}),
						isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center gap-2.5 text-xs text-[var(--text-muted)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin text-[var(--accent-primary)] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.thinking })]
						}),
						errorBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/40 space-y-2.5 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2 text-[var(--text-main)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-amber-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "leading-relaxed",
									children: errorBanner
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleFallbackOffline,
								className: "w-full min-h-[42px] px-3 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.useOfflineBtn })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: scrollEndRef })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3 bg-[var(--bg-card)] border-t border-[var(--border-color)] space-y-2 shrink-0 pb-[max(0.75rem,env(safe-area-inset-bottom))]",
					children: [
						isListening && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[11px] font-semibold text-red-600 dark:text-red-400 px-1 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-red-600 animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: interimText || t.listening })]
						}),
						voiceNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] text-amber-700 dark:text-amber-300 px-1",
							children: voiceNotice
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: (e) => {
								e.preventDefault();
								handleSendText();
							},
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleToggleVoice,
									className: `min-w-[44px] min-h-[44px] rounded-xl border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${isListening ? "bg-red-600 text-white border-red-600 animate-pulse" : "bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-500"}`,
									title: isListening ? t.micStop : t.micStart,
									"aria-label": isListening ? t.micStop : t.micStart,
									children: isListening ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4 h-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: inputText,
									onChange: (e) => setInputText(e.target.value),
									placeholder: t.placeholder,
									className: "flex-1 min-w-0 min-h-[44px] px-3.5 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] focus:outline-none focus:border-amber-500 text-xs sm:text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)]"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: !inputText.trim() || isLoading,
									className: "min-w-[44px] min-h-[44px] px-3.5 rounded-xl bg-[var(--accent-primary)] text-white disabled:opacity-45 flex items-center justify-center cursor-pointer transition-opacity shrink-0",
									"aria-label": "Send",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" })
								})
							]
						})
					]
				})
			]
		})
	}), document.body) : null;
	const launcherStyle = launcherPos ? {
		left: `${launcherPos.x}px`,
		top: `${launcherPos.y}px`,
		touchAction: "none"
	} : {
		right: "14px",
		bottom: "68px",
		touchAction: "none"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		ref: launcherBtnRef,
		type: "button",
		onPointerDown: handleLauncherPointerDown,
		onPointerMove: handleLauncherPointerMove,
		onPointerUp: handleLauncherPointerUp,
		onPointerCancel: handleLauncherPointerUp,
		onClick: () => {
			if (launcherDragRef.current.moved) {
				launcherDragRef.current.moved = false;
				return;
			}
			setIsOpen(true);
			playChime?.();
		},
		style: launcherStyle,
		className: "fixed z-40 flex flex-col items-center gap-0.5 select-none cursor-grab active:cursor-grabbing group",
		"aria-label": t.title,
		title: `${t.title} · ${t.dragHint}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "w-12 h-12 rounded-full bg-[var(--bg-card)]/95 border-2 border-amber-500/80 shadow-xl flex items-center justify-center overflow-hidden p-0.5 transition-transform group-hover:scale-105 group-active:scale-95",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/images/biochemic-lotus-mortar-3d.png",
				alt: t.launcher,
				draggable: false,
				className: "w-full h-full object-contain rounded-full pointer-events-none"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "px-1.5 py-0.5 rounded-md bg-teal-950/95 text-amber-200 border border-amber-400/60 text-[9px] font-bold leading-none shadow-sm whitespace-nowrap flex items-center gap-0.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GripHorizontal, { className: "w-2.5 h-2.5 opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.launcher })]
		})]
	}), modalSheet] });
};
//#endregion
export { BiochemicAssistant };

import { t as BookmarkPlus } from "./bookmark-plus-CrD_s8tA.js";
import { i as Camera, n as FACIAL_SIGNS, r as MessageSquareHeart, t as TONGUE_SIGNS } from "./tongueSignsData-C9bJzIBy.js";
import { n as ChevronDown, t as ChevronUp } from "./chevron-up-DHaVM7Mb.js";
import { t as ChevronRight } from "./chevron-right-DXniFMYx.js";
import { t as FileText } from "./file-text-C57BBkaz.js";
import { t as Info } from "./info-DNuvbFFZ.js";
import { n as EmergencySafetyBanner } from "./EmergencySafetyBanner-DEvfQZnZ.js";
import { t as RefreshCw } from "./refresh-cw-T3s84-IM.js";
import { t as Search } from "./search-DhJ-TMW_.js";
import { t as Trash2 } from "./trash-2-D3HzpZV3.js";
import { t as TriangleAlert } from "./triangle-alert-FT5VRxt4.js";
import { t as Zap } from "./zap-FeaW0T0u.js";
import { C as createLucideIcon, E as __toESM, T as require_react, a as Volume2, b as Check, c as Sparkles, i as VolumeX, m as Layers, n as X, p as LoaderCircle, r as WifiOff, s as Sun, t as require_jsx_runtime, u as ShieldCheck, x as BookOpen } from "./index-CF2k89tm.js";
import { t as TISSUE_SALTS } from "./saltsData-BwgCH-IM.js";
import { t as BIO_COMBINATIONS } from "./bioCombinationsData-B_Layywi.js";
import { s as FACE_DIAGNOSIS_DAILY_ZONES, t as CLINICAL_SUMMARY_12 } from "./tenOriginAndChartsData-Dy3CT13p.js";
import { d as formatSaltLabel, h as resolvePatientDemographics, n as buildLabComplaintText, o as formatDosageForLang, r as buildTongueComplaintText, s as formatFrequencyForLang, t as buildFaceComplaintText } from "./caseRecordFormatting-YQlV2Mrs.js";
import { i as saveSecureNotebook, n as loadSecureNotebook } from "./crypto-q37ymXg0.js";
import { n as speakText, r as stopTts } from "./speechTts-xUKdI7WG.js";
import { t as SaltImage } from "./SaltImage-BcYy6jFQ.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ScanFace = createLucideIcon("scan-face", [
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
	["path", {
		d: "M8 14s1.5 2 4 2 4-2 4-2",
		key: "1y1vjs"
	}],
	["path", {
		d: "M9 9h.01",
		key: "1q5me6"
	}],
	["path", {
		d: "M15 9h.01",
		key: "x1ddxp"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Upload = createLucideIcon("upload", [
	["path", {
		d: "M12 3v12",
		key: "1x0j5s"
	}],
	["path", {
		d: "m17 8-5-5-5 5",
		key: "7q97r8"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}]
]);
//#endregion
//#region src/utils/offlineFaceDiagnosis.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var FACE_SIGN_CHIPS = [
	{
		id: "forehead_lines",
		zone: "forehead",
		signId: "fs_calc_fluor_forehead",
		label: {
			en: "Fine/criss-cross forehead lines",
			hi: "माथे पर बारीक या चौकोर लकीरें",
			pa: "ਮੱਥੇ ਤੇ ਬਾਰੀਕ ਜਾਂ ਚੌਰਸ ਲਕੀਰਾਂ"
		},
		saltWeights: {
			"calc-fluor": 3,
			silicea: 1
		},
		bcCodes: ["BC-20"],
		note: {
			en: "Criss-cross furrows point to reduced elastin tone in connective fibers.",
			hi: "माथे की चौकोर रेखाएं त्वचा में लोचदार तंतुओं (इलास्टिन) की कमी दर्शाती हैं।",
			pa: "ਮੱਥੇ ਦੀਆਂ ਚੌਰਸ ਲਕੀਰਾਂ ਚਮੜੀ ਚ ਲਚਕਦਾਰ ਰੇਸ਼ਿਆਂ ਦੀ ਘਾਟ ਦਰਸਾਉਂਦੀਆਂ ਹਨ।"
		}
	},
	{
		id: "glassy_forehead",
		zone: "forehead",
		signId: "fs_silicea_forehead",
		label: {
			en: "Glassy or waxy-shiny forehead",
			hi: "कांच या मोम जैसा चमकता माथा",
			pa: "ਕੱਚ ਜਾਂ ਮੋਮ ਵਾਂਗ ਚਮਕਦਾ ਮੱਥਾ"
		},
		saltWeights: {
			silicea: 3,
			"nat-mur": 1
		},
		note: {
			en: "Non-oily porcelain shine on forehead classically reflects Silicea depletion.",
			hi: "बिना तेलीयता के कांच जैसी चमक साइलीशिया लवण की कमी का मुख्य संकेत है।",
			pa: "ਬਿਨਾਂ ਤੇਲ ਦੇ ਕੱਚ ਵਰਗੀ ਚਮਕ ਸਿਲੀਸ਼ੀਆ ਦੀ ਘਾਟ ਦਾ ਮੁੱਖ ਸੰਕੇਤ ਹੈ।"
		}
	},
	{
		id: "eye_redness",
		zone: "eyes",
		signId: "fs_ferr_phos_eyes",
		label: {
			en: "Redness, heat or strained eyes",
			hi: "आंखों में लालिमा, जलन या थकान",
			pa: "ਅੱਖਾਂ ਚ ਲਾਲੀ, ਜਲਨ ਜਾਂ ਥਕਾਵਟ"
		},
		saltWeights: {
			"ferr-phos": 3,
			"kali-phos": 1
		},
		bcCodes: ["BC-11"],
		note: {
			en: "Red capillary flush around lids/eyes corresponds to acute oxygenation need.",
			hi: "आंखों व पलकों के आसपास लालिमा ऊतकों में ऑक्सीजन की आवश्यकता दर्शाती है।",
			pa: "ਅੱਖਾਂ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਲਾਲੀ ਸੈੱਲਾਂ ਚ ਆਕਸੀਜਨ ਦੀ ਲੋੜ ਦਰਸਾਉਂਦੀ ਹੈ।"
		}
	},
	{
		id: "eye_shadows",
		zone: "eyes",
		signId: "fs_kali_phos_eyes",
		label: {
			en: "Dark shadows under eyes",
			hi: "आंखों के नीचे गहरे काले/नीले घेरे",
			pa: "ਅੱਖਾਂ ਦੇ ਹੇਠਾਂ ਗੂੜ੍ਹੇ ਕਾਲੇ/ਨੀਲੇ ਘੇਰੇ"
		},
		saltWeights: {
			"ferr-phos": 2.5,
			"kali-phos": 2.5
		},
		bcCodes: ["BC-16", "BC-24"],
		note: {
			en: "Bluish-dark half-moons indicate vascular fatigue, stress, or low iron-phosphate.",
			hi: "नीले-काले घेरे मानसिक थकान, तनाव व फेरम/काली फॉस की कमी से जुड़े हैं।",
			pa: "ਨੀਲੇ-ਕਾਲੇ ਘੇਰੇ ਮਾਨਸਿਕ ਥਕਾਵਟ ਤੇ ਫੈਰਮ/ਕਾਲੀ ਫਾਸ ਦੀ ਘਾਟ ਨਾਲ ਜੁੜੇ ਹਨ।"
		}
	},
	{
		id: "eye_puffiness",
		zone: "eyes",
		signId: "fs_nat_mur_lips",
		label: {
			en: "Puffy or watery eyelids",
			hi: "पलकों में सूजन या पानी भराव",
			pa: "ਪਲਕਾਂ ਚ ਸੋਜ ਜਾਂ ਪਾਣੀ ਦਾ ਭਰਾਅ"
		},
		saltWeights: {
			"nat-mur": 2.5,
			"nat-sulph": 1.5,
			"kali-mur": 1
		},
		note: {
			en: "Fluid retention beneath eyes relates to cellular water regulation.",
			hi: "आंखों के नीचे सूजन कोशिकाओं में तरल संतुलन के असंतुलन का संकेत है।",
			pa: "ਅੱਖਾਂ ਹੇਠਾਂ ਸੋਜ ਸਰੀਰ ਚ ਪਾਣੀ ਦੇ ਅਸੰਤੁਲਨ ਦਾ ਸੰਕੇਤ ਹੈ।"
		}
	},
	{
		id: "cheek_flush",
		zone: "cheeks",
		signId: "fs_mag_phos_cheeks",
		label: {
			en: "Red flushed warm cheeks",
			hi: "गालों पर लालिमा या तमतमाहट",
			pa: "ਗੱਲ੍ਹਾਂ ਤੇ ਲਾਲੀ ਜਾਂ ਗਰਮਾਹਟ"
		},
		saltWeights: {
			"ferr-phos": 2,
			"mag-phos": 2.5
		},
		bcCodes: ["BC-11"],
		note: {
			en: "Reddish warm blush over cheeks classically hints at Mag Phos or Ferr Phos need.",
			hi: "गालों पर गुलाबी-लाल तमतमाहट मैग फॉस या फेरम फॉस की आवश्यकता बताती है।",
			pa: "ਗੱਲ੍ਹਾਂ ਤੇ ਲਾਲ ਗਰਮਾਹਟ ਮੈਗ ਫਾਸ ਜਾਂ ਫੈਰਮ ਫਾਸ ਦੀ ਲੋੜ ਦੱਸਦੀ ਹੈ।"
		}
	},
	{
		id: "cheek_pallor",
		zone: "cheeks",
		signId: "fs_calc_phos_cheeks",
		label: {
			en: "Pale, waxy or dull cheeks",
			hi: "पीले-सफेद, निस्तेज या कमजोर गाल",
			pa: "ਫਿੱਕੇ, ਮੋਮੀ ਜਾਂ ਕਮਜ਼ੋਰ ਗੱਲ੍ਹਾਂ"
		},
		saltWeights: {
			"calc-phos": 3,
			"ferr-phos": 1.5
		},
		bcCodes: ["BC-1", "BC-27"],
		note: {
			en: "Waxy, bloodless pallor reflects nutritional and cellular rebuilding demand.",
			hi: "मोम जैसी फीकी रंगत कैल्केरिया फॉस की पोषण संबंधी कमी दर्शाती है।",
			pa: "ਮੋਮ ਵਰਗੀ ਫਿੱਕੀ ਰੰਗਤ ਕੈਲਕੇਰੀਆ ਫਾਸ ਦੀ ਘਾਟ ਦਰਸਾਉਂਦੀ ਹੈ।"
		}
	},
	{
		id: "oily_tzone",
		zone: "nose",
		signId: "fs_nat_phos_nose",
		label: {
			en: "Oily shine / large pores on nose",
			hi: "नाक व टी-जोन पर चिकनाई या बड़े रोमछिद्र",
			pa: "ਨੱਕ ਤੇ ਟੀ-ਜ਼ੋਨ ਤੇ ਚਿਕਨਾਈ/ਖੁੱਲ੍ਹੇ ਰੋਮਛਿਦਰ"
		},
		saltWeights: {
			"nat-phos": 3,
			"nat-mur": 1
		},
		bcCodes: ["BC-25"],
		note: {
			en: "Fatty/oily sheen on nose wings classically aligns with acid imbalance (Nat Phos).",
			hi: "नाक के पंखों पर तैलीय चमक अम्ल असंतुलन व नैट्रम फॉस की कमी दर्शाती है।",
			pa: "ਨੱਕ ਤੇ ਤੇਲੀ ਚਮਕ ਐਸਿਡਿਟੀ ਤੇ ਨੈਟ੍ਰਮ ਫਾਸ ਦੀ ਘਾਟ ਦਾ ਸੰਕੇਤ ਹੈ।"
		}
	},
	{
		id: "dry_cracked_lips",
		zone: "lips_mouth",
		signId: "fs_nat_mur_lips",
		label: {
			en: "Dry, chapped or peeling lips",
			hi: "सूखे, फटे या पपड़ीदार होंठ",
			pa: "ਸੁੱਕੇ, ਫਟੇ ਜਾਂ ਛਿੱਲੇ ਹੋਏ ਬੁੱਲ੍ਹ"
		},
		saltWeights: { "nat-mur": 3 },
		note: {
			en: "Chronic dryness or horizontal splits in lips reflect Natrum Muriaticum need.",
			hi: "होंठों का बार-बार सूखना व फटना शरीर में जल संतुलन (नैट्रम म्यूर) की कमी है।",
			pa: "ਬੁੱਲ੍ਹਾਂ ਦਾ ਸੁੱਕਣਾ ਤੇ ਫਟਣਾ ਸਰੀਰ ਚ ਪਾਣੀ ਦੇ ਸੰਤੁਲਨ (ਨੈਟ੍ਰਮ ਮਿਊਰ) ਦੀ ਘਾਟ ਹੈ।"
		}
	},
	{
		id: "mouth_corners",
		zone: "lips_mouth",
		signId: "fs_calc_fluor_lips",
		label: {
			en: "Cracks at mouth corners",
			hi: "मुख के किनारों पर कटाव या फटना",
			pa: "ਮੂੰਹ ਦੇ ਕੋਨਿਆਂ ਤੇ ਤਰੇੜਾਂ"
		},
		saltWeights: {
			"calc-fluor": 2.5,
			"nat-mur": 1
		},
		note: {
			en: "Fissures at the angles of the mouth indicate reduced epithelial elasticity.",
			hi: "होंठों के कोनों पर दरारें त्वचा के लचीलेपन की कमी (कैल्केरिया फ्लोर) बताती हैं।",
			pa: "ਮੂੰਹ ਦੇ ਕੋਨਿਆਂ ਚ ਤਰੇੜਾਂ ਚਮੜੀ ਦੀ ਲਚਕ (ਕੈਲਕੇਰੀਆ ਫਲੋਰ) ਦੀ ਘਾਟ ਹਨ।"
		}
	},
	{
		id: "yellow_tint",
		zone: "complexion_skin",
		signId: "fs_nat_sulph_complexion",
		label: {
			en: "Yellowish or sallow undertone",
			hi: "त्वचा में हल्का पीलापन या मटमैला रंग",
			pa: "ਚਮੜੀ ਚ ਹਲਕਾ ਪੀਲਾਪਨ ਜਾਂ ਮੈਲਾ ਰੰਗ"
		},
		saltWeights: {
			"nat-sulph": 2.5,
			"kali-sulph": 2.5
		},
		bcCodes: ["BC-20"],
		note: {
			en: "Yellowish-brown hue associates with bile sluggishness or skin oxygenation.",
			hi: "पीलापन लिवर-पित्त संतुलन (नैट्रम सल्फ) व त्वचा ऑक्सीजन (काली सल्फ) से जुड़ा है।",
			pa: "ਪੀਲਾਪਨ ਲਿਵਰ-ਪਿੱਤ (ਨੈਟ੍ਰਮ ਸਲਫ) ਤੇ ਚਮੜੀ ਦੀ ਆਕਸੀਜਨ (ਕਾਲੀ ਸਲਫ) ਨਾਲ ਜੁੜਿਆ ਹੈ।"
		}
	},
	{
		id: "acne_blemishes",
		zone: "complexion_skin",
		signId: "fs_calc_sulph_complexion",
		label: {
			en: "Pimples, marks or slow-healing spots",
			hi: "मुंहासे, दाग-धब्बे या देर से भरने वाले दाने",
			pa: "ਮੁਹਾਸੇ, ਦਾਗ-ਧੱਬੇ ਜਾਂ ਦੇਰ ਨਾਲ ਠੀਕ ਹੋਣ ਵਾਲੇ ਦਾਣੇ"
		},
		saltWeights: {
			"calc-sulph": 3,
			silicea: 1.5,
			"nat-phos": 1
		},
		bcCodes: ["BC-20"],
		note: {
			en: "Persistent blemishes or pus-prone acne align with Calc Sulph purification.",
			hi: "बार-बार होने वाले मुंहासे व दाग कैल्केरिया सल्फ की शुद्धि आवश्यकता दर्शाते हैं।",
			pa: "ਵਾਰ-ਵਾਰ ਹੋਣ ਵਾਲੇ ਮੁਹਾਸੇ ਤੇ ਦਾਗ ਕੈਲਕੇਰੀਆ ਸਲਫ ਦੀ ਲੋੜ ਦਰਸਾਉਂਦੇ ਹਨ।"
		}
	},
	{
		id: "dull_sallow",
		zone: "complexion_skin",
		signId: "fs_kali_mur_eyes",
		label: {
			en: "Milky, hazy or uneven skin tone",
			hi: "दूधिया-धुंधला या असमान त्वचा रंग",
			pa: "ਦੁੱਧੀਆ-ਧੁੰਦਲਾ ਜਾਂ ਅਸਮਾਨ ਰੰਗ"
		},
		saltWeights: {
			"kali-mur": 2.5,
			"kali-sulph": 1.5
		},
		bcCodes: ["BC-20"],
		note: {
			en: "Milky-white veil over complexion relates to sluggish lymphatic clearance.",
			hi: "त्वचा पर हल्का दूधिया/असमान रंग लसीका व काली म्यूर असंतुलन का संकेत है।",
			pa: "ਚਮੜੀ ਤੇ ਹਲਕਾ ਦੁੱਧੀਆ/ਅਸਮਾਨ ਰੰਗ ਕਾਲੀ ਮਿਊਰ ਅਸੰਤੁਲਨ ਦਾ ਸੰਕੇਤ ਹੈ।"
		}
	}
];
var ZONE_LABELS = {
	forehead: {
		en: "Forehead & Brow",
		hi: "माथा व भृकुटि",
		pa: "ਮੱਥਾ ਤੇ ਭਰਵੱਟੇ"
	},
	eyes: {
		en: "Eyes & Under-Eye",
		hi: "नेत्र व आंखों के नीचे",
		pa: "ਅੱਖਾਂ ਤੇ ਹੇਠਲਾ ਹਿੱਸਾ"
	},
	cheeks: {
		en: "Cheeks",
		hi: "गाल व कपोल",
		pa: "ਗੱਲ੍ਹਾਂ"
	},
	nose: {
		en: "Nose & T-Zone",
		hi: "नाक व टी-जोन",
		pa: "ਨੱਕ ਤੇ ਟੀ-ਜ਼ੋਨ"
	},
	lips_mouth: {
		en: "Lips & Mouth Corners",
		hi: "होंठ व मुख के किनारे",
		pa: "ਬੁੱਲ੍ਹ ਤੇ ਮੂੰਹ ਦੇ ਕੋਨੇ"
	},
	complexion_skin: {
		en: "Overall Complexion",
		hi: "समग्र मुख-कांति व त्वचा",
		pa: "ਕੁੱਲ ਚਿਹਰੇ ਦਾ ਰੰਗ"
	}
};
var SALT_REASON_MAP = {
	"calc-fluor": {
		en: "Supports subdermal elasticity, firm skin tone, and healing of corner lip cracks.",
		hi: "त्वचा की लोच, कसाव व मुख के कोनों की दरारों में सुधार हेतु सहायक।",
		pa: "ਚਮੜੀ ਦੀ ਲਚਕ, ਕਸਾਵਟ ਤੇ ਮੂੰਹ ਦੇ ਕੋਨਿਆਂ ਦੀਆਂ ਤਰੇੜਾਂ ਲਈ ਸਹਾਇਕ।"
	},
	"calc-phos": {
		en: "Cellular builder for pale, waxy complexion, fatigue, and nutritional recovery.",
		hi: "फीकी, मोमी रंगत व शारीरिक-कोशिकीय पोषण पुनर्निर्माण हेतु मुख्य लवण।",
		pa: "ਫਿੱਕੀ, ਮੋਮੀ ਰੰਗਤ ਤੇ ਸਰੀਰਕ ਪੋਸ਼ਣ ਮੁੜ-ਨਿਰਮਾਣ ਲਈ ਮੁੱਖ ਲੂਣ।"
	},
	"calc-sulph": {
		en: "Classic blood & skin purifier for slow-healing spots, acne, and blemishes.",
		hi: "मुंहासों, दाग-धब्बों व देर से ठीक होने वाले दानों की शुद्धि हेतु उपयोगी।",
		pa: "ਮੁਹਾਸਿਆਂ, ਦਾਗਾਂ ਤੇ ਦੇਰ ਨਾਲ ਠੀਕ ਹੋਣ ਵਾਲੇ ਦਾਣਿਆਂ ਦੀ ਸਫ਼ਾਈ ਲਈ ਉਪਯੋਗੀ।"
	},
	"ferr-phos": {
		en: "Primary oxygenator for eye redness, vascular heat, and dark fatigue rings.",
		hi: "आंखों की लालिमा, गर्मी व थकान से बने गहरे घेरों में ऑक्सीजन संतुलन हेतु।",
		pa: "ਅੱਖਾਂ ਦੀ ਲਾਲੀ, ਗਰਮੀ ਤੇ ਥਕਾਵਟ ਵਾਲੇ ਘੇਰਿਆਂ ਚ ਆਕਸੀਜਨ ਸੰਤੁਲਨ ਲਈ।"
	},
	"kali-mur": {
		en: "Supports lymphatic clarity for milky, dull, or congested skin tone.",
		hi: "दूधिया-धुंधली रंगत व जमे हुए विषैले तत्वों की सफाई हेतु सहायक।",
		pa: "ਦੁੱਧੀਆ-ਧੁੰਦਲੀ ਰੰਗਤ ਤੇ ਸਰੀਰਕ ਸਫ਼ਾਈ ਲਈ ਸਹਾਇਕ।"
	},
	"kali-phos": {
		en: "Nerve nutrient linked to strained eyes, dark shadows, and mental exhaustion.",
		hi: "मानसिक थकान, तनाव व आंखों के नीचे बने गहरे घेरों में स्नायु पोषण हेतु।",
		pa: "ਮਾਨਸਿਕ ਥਕਾਵਟ, ਤਣਾਅ ਤੇ ਅੱਖਾਂ ਹੇਠਲੇ ਘੇਰਿਆਂ ਲਈ ਨਾੜੀ ਪੋਸ਼ਣ।"
	},
	"kali-sulph": {
		en: "Skin oxygen carrier for yellowish tone, dullness, and uneven scaling.",
		hi: "हल्के पीलेपन, बेजान त्वचा व असमान रंगत में ऑक्सीजन प्रवाह हेतु।",
		pa: "ਹਲਕੇ ਪੀਲੇਪਨ, ਬੇਜਾਨ ਚਮੜੀ ਤੇ ਅਸਮਾਨ ਰੰਗਤ ਲਈ ਆਕਸੀਜਨ ਵਾਹਕ।"
	},
	"mag-phos": {
		en: "Calms flushed warm cheeks and tension-related facial tightness.",
		hi: "तमतमाते लाल गालों व तनावजन्य खिंचाव को शांत करने हेतु।",
		pa: "ਲਾਲ ਗਰਮ ਗੱਲ੍ਹਾਂ ਤੇ ਤਣਾਅ ਵਾਲੇ ਖਿੱਚ ਨੂੰ ਸ਼ਾਂਤ ਕਰਨ ਲਈ।"
	},
	"nat-mur": {
		en: "Regulates tissue hydration for dry chapped lips and puffy watery eyelids.",
		hi: "सूखे-फटे होंठों व आंखों की सूजन में कोशिकीय जल संतुलन हेतु।",
		pa: "ਸੁੱਕੇ-ਫਟੇ ਬੁੱਲ੍ਹਾਂ ਤੇ ਅੱਖਾਂ ਦੀ ਸੋਜ ਚ ਪਾਣੀ ਦੇ ਸੰਤੁਲਨ ਲਈ।"
	},
	"nat-phos": {
		en: "Acid neutralizer aligned with oily T-zone shine, enlarged pores, and acne.",
		hi: "नाक व टी-जोन की तैलीय चमक तथा अम्लीय असंतुलन हेतु प्रमुख लवण।",
		pa: "ਨੱਕ ਤੇ ਟੀ-ਜ਼ੋਨ ਦੀ ਤੇਲੀ ਚਮਕ ਅਤੇ ਐਸਿਡਿਟੀ ਸੰਤੁਲਨ ਲਈ ਮੁੱਖ ਲੂਣ।"
	},
	"nat-sulph": {
		en: "Liver & fluid eliminator for sallow yellowish undertone and facial puffiness.",
		hi: "पीले-मटमैले रंग व शरीर में अतिरिक्त तरल जमाव के संतुलन हेतु।",
		pa: "ਪੀਲੇ-ਮੈਲੇ ਰੰਗ ਤੇ ਵਾਧੂ ਪਾਣੀ ਦੇ ਨਿਕਾਸ ਲਈ ਸਹਾਇਕ।"
	},
	silicea: {
		en: "Connective-tissue fortifier for glassy forehead shine and deep-rooted blemishes.",
		hi: "कांच जैसे चमकते माथे व गहरे त्वचा ऊतकों की मजबूती हेतु मुख्य लवण।",
		pa: "ਕੱਚ ਵਾਂਗ ਚਮਕਦੇ ਮੱਥੇ ਤੇ ਚਮੜੀ ਦੀ ਮਜ਼ਬੂਤੀ ਲਈ ਮੁੱਖ ਲੂਣ।"
	}
};
var BC_REASON_MAP = {
	"BC-1": {
		en: "Traditional anaemia & pale-weakness supportive bio-combination.",
		hi: "फीकी रंगत, थकान व रक्त-पोषण हेतु सहायक बायो-कॉम्बिनेशन।",
		pa: "ਫਿੱਕੀ ਰੰਗਤ, ਥਕਾਵਟ ਤੇ ਖੂਨ ਪੋਸ਼ਣ ਲਈ ਸਹਾਇਕ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ।"
	},
	"BC-11": {
		en: "Helpful reference when warm flushed face accompanies acute heat or fever.",
		hi: "चेहरे की गर्मी, लालिमा या शुरुआती बुखार के संदर्भ में उपयोगी।",
		pa: "ਚਿਹਰੇ ਦੀ ਗਰਮੀ, ਲਾਲੀ ਜਾਂ ਸ਼ੁਰੂਆਤੀ ਬੁਖਾਰ ਦੇ ਸੰਦਰਭ ਚ ਉਪਯੋਗੀ।"
	},
	"BC-16": {
		en: "Supports nervous exhaustion, sleep strain, and dark fatigued eye shadows.",
		hi: "मानसिक थकान, अनिद्रा व आंखों के नीचे घेरों में सहायक।",
		pa: "ਮਾਨਸਿਕ ਥਕਾਵਟ, ਉਨੀਂਦਰਾ ਤੇ ਅੱਖਾਂ ਹੇਠਲੇ ਘੇਰਿਆਂ ਚ ਸਹਾਇਕ।"
	},
	"BC-20": {
		en: "Classic skin wellness formula for blemishes, unevenness, lines, and acne.",
		hi: "मुंहासे, दाग, झुर्रियों व त्वचा के स्वास्थ्य हेतु प्रसिद्ध बायो-कॉम्बिनेशन।",
		pa: "ਮੁਹਾਸੇ, ਦਾਗ, ਝੁਰੜੀਆਂ ਤੇ ਚਮੜੀ ਦੀ ਸਿਹਤ ਲਈ ਪ੍ਰਸਿੱਧ ਕੰਬੀਨੇਸ਼ਨ।"
	},
	"BC-24": {
		en: "Nerve & brain vitality tonic supporting restful facial freshness.",
		hi: "मस्तिष्क व स्नायु ऊर्जा के लिए सहायक टॉनिक।",
		pa: "ਦਿਮਾਗ ਤੇ ਨਾੜੀਆਂ ਦੀ ਤਾਕਤ ਲਈ ਸਹਾਇਕ ਟਾਨਿਕ।"
	},
	"BC-25": {
		en: "Aligns with acidity & digestive load linked to oily T-zone shine.",
		hi: "एसिडिटी व पाचन भार से जुड़ी तैलीय त्वचा के लिए उपयुक्त।",
		pa: "ਐਸਿਡਿਟੀ ਤੇ ਪਾਚਨ ਨਾਲ ਜੁੜੀ ਤੇਲੀ ਚਮੜੀ ਲਈ ਢੁਕਵਾਂ।"
	},
	"BC-27": {
		en: "Supports general vitality and convalescent recovery for tired complexion.",
		hi: "सामान्य कमजोरी व थकी हुई रंगत की ताजगी हेतु सहायक।",
		pa: "ਆਮ ਕਮਜ਼ੋਰੀ ਤੇ ਥੱਕੀ ਹੋਈ ਰੰਗਤ ਦੀ ਤਾਜ਼ਗੀ ਲਈ ਸਹਾਇਕ।"
	}
};
function measureBox(data, width, height, box) {
	const x0 = Math.max(0, Math.floor(box.x * width));
	const y0 = Math.max(0, Math.floor(box.y * height));
	const x1 = Math.min(width - 1, Math.floor((box.x + box.w) * width));
	const y1 = Math.min(height - 1, Math.floor((box.y + box.h) * height));
	let rSum = 0;
	let gSum = 0;
	let bSum = 0;
	let lumSum = 0;
	let gradSum = 0;
	let gradCount = 0;
	let highPixels = 0;
	let count = 0;
	for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
		const idx = (y * width + x) * 4;
		const r = data[idx];
		const g = data[idx + 1];
		const b = data[idx + 2];
		const lum = .299 * r + .587 * g + .114 * b;
		const sat = Math.max(r, g, b) - Math.min(r, g, b);
		rSum += r;
		gSum += g;
		bSum += b;
		lumSum += lum;
		if (lum > 188 && sat < 65) highPixels++;
		if (x < x1 && y < y1) {
			const rightIdx = (y * width + (x + 1)) * 4;
			const downIdx = ((y + 1) * width + x) * 4;
			const rLum = .299 * data[rightIdx] + .587 * data[rightIdx + 1] + .114 * data[rightIdx + 2];
			const dLum = .299 * data[downIdx] + .587 * data[downIdx + 1] + .114 * data[downIdx + 2];
			gradSum += Math.abs(lum - rLum) + Math.abs(lum - dLum);
			gradCount++;
		}
		count++;
	}
	const safeCount = Math.max(1, count);
	const avgR = rSum / safeCount;
	const avgG = gSum / safeCount;
	const avgB = bSum / safeCount;
	return {
		avgR,
		avgG,
		avgB,
		avgLum: lumSum / safeCount,
		redness: avgR - (avgG + avgB) / 2,
		yellowness: (avgR + avgG) / 2 - avgB,
		shineRatio: highPixels / safeCount,
		textureVariance: gradSum / Math.max(1, gradCount)
	};
}
function loadImageElement(src) {
	return new Promise((resolve, reject) => {
		const img = new Image();
		img.crossOrigin = "anonymous";
		img.onload = () => resolve(img);
		img.onerror = () => reject(/* @__PURE__ */ new Error("Could not decode image file."));
		img.src = src;
	});
}
async function createNormalizedFaceDataUrl(fileOrDataUrl, maxWidth = 640) {
	const rawUrl = typeof fileOrDataUrl === "string" ? fileOrDataUrl : await new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result));
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Failed to read image."));
		reader.readAsDataURL(fileOrDataUrl);
	});
	const img = await loadImageElement(rawUrl);
	const ratio = img.width > maxWidth ? maxWidth / img.width : 1;
	const w = Math.max(1, Math.round(img.width * ratio));
	const h = Math.max(1, Math.round(img.height * ratio));
	const canvas = document.createElement("canvas");
	canvas.width = w;
	canvas.height = h;
	const ctx = canvas.getContext("2d");
	if (!ctx) return rawUrl;
	ctx.drawImage(img, 0, 0, w, h);
	return canvas.toDataURL("image/jpeg", .86);
}
async function createCompressedThumbnail(dataUrl, maxWidth = 140) {
	const img = await loadImageElement(dataUrl);
	const ratio = img.width > maxWidth ? maxWidth / img.width : 1;
	const w = Math.max(1, Math.round(img.width * ratio));
	const h = Math.max(1, Math.round(img.height * ratio));
	const canvas = document.createElement("canvas");
	canvas.width = w;
	canvas.height = h;
	const ctx = canvas.getContext("2d");
	if (!ctx) return "";
	ctx.drawImage(img, 0, 0, w, h);
	return canvas.toDataURL("image/jpeg", .65);
}
async function analyzeFaceImageOffline(dataUrl) {
	const img = await loadImageElement(dataUrl);
	const targetW = 320;
	const targetH = 400;
	const canvas = document.createElement("canvas");
	canvas.width = targetW;
	canvas.height = targetH;
	const ctx = canvas.getContext("2d", { willReadFrequently: true });
	if (!ctx) throw new Error("Canvas context unavailable on this browser.");
	const srcAspect = img.width / Math.max(1, img.height);
	const dstAspect = targetW / targetH;
	let sx = 0;
	let sy = 0;
	let sw = img.width;
	let sh = img.height;
	if (srcAspect > dstAspect) {
		sw = img.height * dstAspect;
		sx = (img.width - sw) / 2;
	} else {
		sh = img.width / dstAspect;
		sy = (img.height - sh) / 2;
	}
	ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);
	const { data } = ctx.getImageData(0, 0, targetW, targetH);
	const topLeft = measureBox(data, targetW, targetH, {
		x: .02,
		y: .02,
		w: .16,
		h: .16
	});
	const topRight = measureBox(data, targetW, targetH, {
		x: .82,
		y: .02,
		w: .16,
		h: .16
	});
	const bgLum = (topLeft.avgLum + topRight.avgLum) / 2;
	const foreheadRaw = measureBox(data, targetW, targetH, {
		x: .25,
		y: .14,
		w: .5,
		h: .17
	});
	const leftEyeRaw = measureBox(data, targetW, targetH, {
		x: .22,
		y: .36,
		w: .22,
		h: .12
	});
	const rightEyeRaw = measureBox(data, targetW, targetH, {
		x: .56,
		y: .36,
		w: .22,
		h: .12
	});
	const leftCheekRaw = measureBox(data, targetW, targetH, {
		x: .19,
		y: .5,
		w: .21,
		h: .16
	});
	const rightCheekRaw = measureBox(data, targetW, targetH, {
		x: .6,
		y: .5,
		w: .21,
		h: .16
	});
	const noseRaw = measureBox(data, targetW, targetH, {
		x: .4,
		y: .38,
		w: .2,
		h: .24
	});
	const lipsRaw = measureBox(data, targetW, targetH, {
		x: .35,
		y: .67,
		w: .3,
		h: .12
	});
	const chinRaw = measureBox(data, targetW, targetH, {
		x: .34,
		y: .79,
		w: .32,
		h: .11
	});
	const eyesLum = (leftEyeRaw.avgLum + rightEyeRaw.avgLum) / 2;
	const eyesRed = (leftEyeRaw.redness + rightEyeRaw.redness) / 2;
	const eyesYellow = (leftEyeRaw.yellowness + rightEyeRaw.yellowness) / 2;
	const eyesShine = (leftEyeRaw.shineRatio + rightEyeRaw.shineRatio) / 2;
	const eyesTex = (leftEyeRaw.textureVariance + rightEyeRaw.textureVariance) / 2;
	const cheeksLum = (leftCheekRaw.avgLum + rightCheekRaw.avgLum) / 2;
	const cheeksRed = (leftCheekRaw.redness + rightCheekRaw.redness) / 2;
	const cheeksYellow = (leftCheekRaw.yellowness + rightCheekRaw.yellowness) / 2;
	const cheeksShine = (leftCheekRaw.shineRatio + rightCheekRaw.shineRatio) / 2;
	const cheeksTex = (leftCheekRaw.textureVariance + rightCheekRaw.textureVariance) / 2;
	const faceMeanLum = (foreheadRaw.avgLum + cheeksLum + noseRaw.avgLum + chinRaw.avgLum) / 4;
	const faceMeanRed = (foreheadRaw.redness + cheeksRed + chinRaw.redness) / 3;
	const faceMeanYellow = (foreheadRaw.yellowness + cheeksYellow + chinRaw.yellowness) / 3;
	let lighting;
	if (faceMeanLum < 68) lighting = {
		status: "dark",
		avgLuminance: Math.round(faceMeanLum),
		message: {
			en: "Photo lighting is dim. Results use relative contrast — natural daylight gives better clarity.",
			hi: "फोटो में रोशनी कम है। बेहतर पहचान के लिए दिन की प्राकृतिक रोशनी में स्पष्ट फोटो लें।",
			pa: "ਫੋਟੋ ਚ ਰੋਸ਼ਨੀ ਘੱਟ ਹੈ। ਵਧੀਆ ਨਤੀਜਿਆਂ ਲਈ ਦਿਨ ਦੀ ਕੁਦਰਤੀ ਰੋਸ਼ਨੀ ਚ ਸਾਫ਼ ਫੋਟੋ ਲਓ।"
		}
	};
	else if (faceMeanLum > 224) lighting = {
		status: "bright",
		avgLuminance: Math.round(faceMeanLum),
		message: {
			en: "Photo is slightly overexposed. Please confirm visual signs below for accuracy.",
			hi: "फोटो में रोशनी थोड़ी तेज है। सटीकता के लिए नीचे दिख रहे लक्षणों की पुष्टि करें।",
			pa: "ਫੋਟੋ ਚ ਰੋਸ਼ਨੀ ਥੋੜ੍ਹੀ ਤੇਜ਼ ਹੈ। ਸਟੀਕਤਾ ਲਈ ਹੇਠਾਂ ਲੱਛਣਾਂ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।"
		}
	};
	else if (bgLum - faceMeanLum > 42) lighting = {
		status: "backlit",
		avgLuminance: Math.round(faceMeanLum),
		message: {
			en: "Strong background light detected. Stand facing a window for truer skin undertones.",
			hi: "पीछे से तेज रोशनी आ रही है। चेहरे की सही रंगत हेतु रोशनी की ओर मुख करके फोटो लें।",
			pa: "ਪਿੱਛੋਂ ਤੇਜ਼ ਰੋਸ਼ਨੀ ਆ ਰਹੀ ਹੈ। ਸਹੀ ਰੰਗਤ ਲਈ ਰੋਸ਼ਨੀ ਵੱਲ ਮੂੰਹ ਕਰਕੇ ਫੋਟੋ ਲਓ।"
		}
	};
	else lighting = {
		status: "good",
		avgLuminance: Math.round(faceMeanLum),
		message: {
			en: "Balanced daylight detected — optical zone scan completed cleanly.",
			hi: "संतुलित रोशनी मिली — सभी ६ मुखमंडलों का ऑप्टिकल स्कैन पूर्ण हुआ।",
			pa: "ਸੰਤੁਲਿਤ ਰੋਸ਼ਨੀ ਮਿਲੀ — ਸਾਰੇ 6 ਚਿਹਰਾ ਖੇਤਰਾਂ ਦਾ ਸਕੈਨ ਪੂਰਾ ਹੋਇਆ।"
		}
	};
	const eyeShadowContrast = Math.max(0, cheeksLum - eyesLum);
	const metrics = [
		{
			zone: "forehead",
			avgLuminance: Math.round(foreheadRaw.avgLum),
			rednessIndex: Number((foreheadRaw.redness - faceMeanRed).toFixed(1)),
			yellowIndex: Number((foreheadRaw.yellowness - faceMeanYellow).toFixed(1)),
			shineRatio: Number(foreheadRaw.shineRatio.toFixed(3)),
			textureVariance: Number(foreheadRaw.textureVariance.toFixed(1)),
			shadowContrast: 0
		},
		{
			zone: "eyes",
			avgLuminance: Math.round(eyesLum),
			rednessIndex: Number((eyesRed - faceMeanRed).toFixed(1)),
			yellowIndex: Number((eyesYellow - faceMeanYellow).toFixed(1)),
			shineRatio: Number(eyesShine.toFixed(3)),
			textureVariance: Number(eyesTex.toFixed(1)),
			shadowContrast: Number(eyeShadowContrast.toFixed(1))
		},
		{
			zone: "cheeks",
			avgLuminance: Math.round(cheeksLum),
			rednessIndex: Number((cheeksRed - faceMeanRed).toFixed(1)),
			yellowIndex: Number((cheeksYellow - faceMeanYellow).toFixed(1)),
			shineRatio: Number(cheeksShine.toFixed(3)),
			textureVariance: Number(cheeksTex.toFixed(1)),
			shadowContrast: 0
		},
		{
			zone: "nose",
			avgLuminance: Math.round(noseRaw.avgLum),
			rednessIndex: Number((noseRaw.redness - faceMeanRed).toFixed(1)),
			yellowIndex: Number((noseRaw.yellowness - faceMeanYellow).toFixed(1)),
			shineRatio: Number(noseRaw.shineRatio.toFixed(3)),
			textureVariance: Number(noseRaw.textureVariance.toFixed(1)),
			shadowContrast: 0
		},
		{
			zone: "lips_mouth",
			avgLuminance: Math.round(lipsRaw.avgLum),
			rednessIndex: Number((lipsRaw.redness - faceMeanRed).toFixed(1)),
			yellowIndex: Number((lipsRaw.yellowness - faceMeanYellow).toFixed(1)),
			shineRatio: Number(lipsRaw.shineRatio.toFixed(3)),
			textureVariance: Number(lipsRaw.textureVariance.toFixed(1)),
			shadowContrast: Number(Math.max(0, cheeksLum - lipsRaw.avgLum).toFixed(1))
		},
		{
			zone: "complexion_skin",
			avgLuminance: Math.round(faceMeanLum),
			rednessIndex: Number(faceMeanRed.toFixed(1)),
			yellowIndex: Number(faceMeanYellow.toFixed(1)),
			shineRatio: Number(((foreheadRaw.shineRatio + noseRaw.shineRatio) / 2).toFixed(3)),
			textureVariance: Number(((cheeksTex + foreheadRaw.textureVariance) / 2).toFixed(1)),
			shadowContrast: Number(eyeShadowContrast.toFixed(1))
		}
	];
	const suggested = /* @__PURE__ */ new Set();
	if (foreheadRaw.shineRatio >= .14) suggested.add("glassy_forehead");
	if (foreheadRaw.textureVariance >= 11.5) suggested.add("forehead_lines");
	if (eyeShadowContrast >= 14) suggested.add("eye_shadows");
	if (eyesRed - faceMeanRed >= 5.5) suggested.add("eye_redness");
	if (cheeksRed - faceMeanRed >= 4.5) suggested.add("cheek_flush");
	else if (cheeksRed < 18 && faceMeanLum > 120) suggested.add("cheek_pallor");
	if (noseRaw.shineRatio >= .12 || noseRaw.avgLum - cheeksLum >= 16) suggested.add("oily_tzone");
	if (lipsRaw.textureVariance >= 14.5 || lipsRaw.redness - faceMeanRed < 10) suggested.add("dry_cracked_lips");
	if (faceMeanYellow >= 32 && cheeksRed < 28) suggested.add("yellow_tint");
	if (cheeksTex >= 13.5) suggested.add("acne_blemishes");
	return {
		metrics,
		lighting,
		suggestedChips: Array.from(suggested)
	};
}
function buildFaceDiagnosisReport(metrics, lighting, activeChipIds, engine = "offline") {
	const saltScores = {};
	const bcScores = {};
	const activeChips = FACE_SIGN_CHIPS.filter((c) => activeChipIds.includes(c.id));
	for (const chip of activeChips) {
		for (const [saltId, weight] of Object.entries(chip.saltWeights)) {
			if (!saltScores[saltId]) saltScores[saltId] = {
				score: 0,
				zones: /* @__PURE__ */ new Set()
			};
			saltScores[saltId].score += weight;
			saltScores[saltId].zones.add(chip.zone);
		}
		if (chip.bcCodes) for (const code of chip.bcCodes) bcScores[code] = (bcScores[code] || 0) + 1;
	}
	if (activeChips.length === 0) return {
		engine,
		analyzedAt: (/* @__PURE__ */ new Date()).toISOString(),
		lighting,
		summary: {
			en: "No prominent facial deficiency sign is confirmed yet. Please review your face in natural daylight and tap any clearly visible signs below to generate an evidence-based tissue salt match.",
			hi: "अभी कोई प्रमुख मुखाकृति कमी संकेत पुष्ट नहीं हुआ है। कृपया प्राकृतिक रोशनी में दर्पण देखकर जो संकेत स्पष्ट दिखें, उन्हें नीचे चुनें—बिना पुष्ट संकेत के कोई भी दवा अनुमानित रूप से नहीं दिखाई जाएगी।",
			pa: "ਹਾਲੇ ਕੋਈ ਪ੍ਰਮੁੱਖ ਚਿਹਰਾ ਘਾਟ ਸੰਕੇਤ ਪੁਸ਼ਟ ਨਹੀਂ ਹੋਇਆ। ਕਿਰਪਾ ਕਰਕੇ ਕੁਦਰਤੀ ਰੋਸ਼ਨੀ ਵਿੱਚ ਜੋ ਸੰਕੇਤ ਸਾਫ਼ ਦਿਸਣ, ਉਨ੍ਹਾਂ ਨੂੰ ਹੇਠਾਂ ਚੁਣੋ—ਬਿਨਾਂ ਸਬੂਤ ਦੇ ਕੋਈ ਦਵਾਈ ਨਹੀਂ ਦਿਖਾਈ ਜਾਵੇਗੀ।"
		},
		detectedChipIds: [],
		topSalts: [],
		bioCombinations: [],
		zoneRows: [
			"forehead",
			"eyes",
			"cheeks",
			"nose",
			"lips_mouth",
			"complexion_skin"
		].map((zone) => {
			const m = metrics.find((x) => x.zone === zone);
			const lumText = m ? `${m.avgLuminance}` : "—";
			const shinePct = m ? `${Math.round(m.shineRatio * 100)}%` : "—";
			return {
				zone,
				label: ZONE_LABELS[zone],
				metricSummary: m ? {
					en: `Brightness ${lumText} · Shine ${shinePct}${zone === "eyes" ? ` · Shadow Δ${m.shadowContrast}` : ""}`,
					hi: `चमक ${lumText} · शाइन ${shinePct}${zone === "eyes" ? ` · छाया अंतर ${m.shadowContrast}` : ""}`,
					pa: `ਰੋਸ਼ਨੀ ${lumText} · ਚਮਕ ${shinePct}${zone === "eyes" ? ` · ਛਾਂ ਅੰਤਰ ${m.shadowContrast}` : ""}`
				} : {
					en: "Visual verification zone",
					hi: "प्रत्यक्ष पुष्टि क्षेत्र",
					pa: "ਸਿੱਧੀ ਪੁਸ਼ਟੀ ਖੇਤਰ"
				},
				observedCue: {
					en: "Not confirmed — select visible signs below if present",
					hi: "पुष्टि नहीं — यदि संकेत दिखे तो नीचे से चुनें",
					pa: "ਪੁਸ਼ਟੀ ਨਹੀਂ — ਜੇ ਸੰਕੇਤ ਦਿਸੇ ਤਾਂ ਹੇਠਾਂ ਚੁਣੋ"
				},
				matchedSaltId: "",
				confidence: "mild",
				tissueNote: {
					en: "Lighting and camera sensors cannot confirm subtle skin signs automatically.",
					hi: "रोशनी व कैमरा सेंसर सूक्ष्म त्वचा संकेतों की स्वतः पुष्टि नहीं कर सकते।",
					pa: "ਰੋਸ਼ਨੀ ਤੇ ਕੈਮਰਾ ਸੂਖਮ ਨਿਸ਼ਾਨਾਂ ਦੀ ਖੁਦ ਪੁਸ਼ਟੀ ਨਹੀਂ ਕਰ ਸਕਦੇ।"
				}
			};
		}),
		potencyGuidance: {
			en: "Select at least 1 confirmed facial sign above to view Dr. Schüssler potency guidance.",
			hi: "क्षमता व सेवन संदर्भ देखने हेतु कृपया ऊपर कम से कम १ स्पष्ट मुखाकृति संकेत चुनें।",
			pa: "ਖੁਰਾਕ ਜਾਣਕਾਰੀ ਲਈ ਘੱਟੋ-ਘੱਟ 1 ਸਪੱਸ਼ਟ ਚਿਹਰਾ ਸੰਕੇਤ ਚੁਣੋ।"
		},
		dietLifestyleTips: {
			en: ["Retake your portrait in soft natural daylight facing a window without filters."],
			hi: ["बिना फिल्टर के खिड़की के पास दिन की प्राकृतिक रोशनी में स्पष्ट फोटो लें।"],
			pa: ["ਬਿਨਾਂ ਫਿਲਟਰ ਦੇ ਕੁਦਰਤੀ ਰੋਸ਼ਨੀ ਵਿੱਚ ਸਾਫ਼ ਫੋਟੋ ਲਓ।"]
		},
		pediatricSafety: {
			en: "Pediatric Safety: Never give dry tablets directly to infants or toddlers (0–5 yrs). Always dissolve completely in clean lukewarm water under practitioner guidance.",
			hi: "शिशु सुरक्षा चेतावनी: छोटे बच्चों (0–5 वर्ष) को कभी भी सूखी गोली सीधे न दें। हमेशा उबालकर ठंडे किए स्वच्छ पानी में घोलकर चिकित्सक की देखरेख में ही दें।",
			pa: "ਬਾਲ ਸੁਰੱਖਿਆ: ਛੋਟੇ ਬੱਚਿਆਂ (0–5 ਸਾਲ) ਨੂੰ ਸੁੱਕੀ ਗੋਲੀ ਸਿੱਧੀ ਨਾ ਦਿਓ। ਹਮੇਸ਼ਾ ਸਾਫ਼ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਹੀ ਦਿਓ।"
		},
		medicalDisclaimer: {
			en: "Educational wellness reference only — optical pixel checks cannot medically diagnose disease. Consult a qualified doctor for persistent or severe symptoms.",
			hi: "केवल शैक्षणिक स्वास्थ्य संदर्भ — फोटो विश्लेषण चिकित्सा निदान नहीं है। गंभीर या लगातार लक्षणों हेतु योग्य चिकित्सक से परामर्श लें।",
			pa: "ਸਿਰਫ਼ ਵਿਦਿਅਕ ਸਿਹਤ ਜਾਣਕਾਰੀ — ਫੋਟੋ ਜਾਂਚ ਡਾਕਟਰੀ ਨਿਦਾਨ ਨਹੀਂ ਹੈ। ਗੰਭੀਰ ਲੱਛਣਾਂ ਲਈ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।"
		},
		zoneMetrics: metrics
	};
	const topSalts = Object.entries(saltScores).sort((a, b) => b[1].score - a[1].score).slice(0, 4).map(([saltId, data], idx) => ({
		saltId,
		role: idx < 2 ? "primary" : "supportive",
		score: Number(data.score.toFixed(1)),
		matchedZones: Array.from(data.zones),
		reason: SALT_REASON_MAP[saltId] || {
			en: "Matched from your confirmed classical facial signs.",
			hi: "आपके द्वारा पुष्ट किए गए मुखाकृति संकेतों के आधार पर मेल।",
			pa: "ਤੁਹਾਡੇ ਵੱਲੋਂ ਪੁਸ਼ਟ ਕੀਤੇ ਚਿਹਰੇ ਦੇ ਸੰਕੇਤਾਂ ਦੇ ਅਧਾਰ ਤੇ ਮੇਲ।"
		}
	}));
	const bioCombinations = Object.entries(bcScores).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([code]) => ({
		code,
		reason: BC_REASON_MAP[code] || {
			en: "Supportive classical Bio-Combination aligned with selected signs.",
			hi: "चयनित लक्षणों के अनुरूप सहायक बायो-कॉम्बिनेशन।",
			pa: "ਚੁਣੇ ਗਏ ਲੱਛਣਾਂ ਦੇ ਅਨੁਕੂਲ ਸਹਾਇਕ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ।"
		}
	}));
	if (bioCombinations.length === 0 && topSalts.some((s) => [
		"calc-sulph",
		"kali-sulph",
		"silicea",
		"calc-fluor"
	].includes(s.saltId))) bioCombinations.push({
		code: "BC-20",
		reason: BC_REASON_MAP["BC-20"]
	});
	const zoneKeys = [
		"forehead",
		"eyes",
		"cheeks",
		"nose",
		"lips_mouth",
		"complexion_skin"
	];
	const defaultZoneSalt = {
		forehead: "silicea",
		eyes: "ferr-phos",
		cheeks: "calc-phos",
		nose: "nat-phos",
		lips_mouth: "nat-mur",
		complexion_skin: "kali-sulph"
	};
	const zoneRows = zoneKeys.map((zone) => {
		const m = metrics.find((x) => x.zone === zone);
		const matchedChips = activeChips.filter((c) => c.zone === zone);
		const primaryChip = matchedChips[0];
		const matchedSaltId = primaryChip ? Object.entries(primaryChip.saltWeights).sort((a, b) => b[1] - a[1])[0][0] : defaultZoneSalt[zone];
		const lumText = m ? `${m.avgLuminance}` : "—";
		const shinePct = m ? `${Math.round(m.shineRatio * 100)}%` : "—";
		return {
			zone,
			label: ZONE_LABELS[zone],
			metricSummary: m ? {
				en: `Brightness ${lumText} · Shine ${shinePct}${zone === "eyes" ? ` · Shadow Δ${m.shadowContrast}` : ""}`,
				hi: `चमक ${lumText} · शाइन ${shinePct}${zone === "eyes" ? ` · छाया अंतर ${m.shadowContrast}` : ""}`,
				pa: `ਰੋਸ਼ਨੀ ${lumText} · ਚਮਕ ${shinePct}${zone === "eyes" ? ` · ਛਾਂ ਅੰਤਰ ${m.shadowContrast}` : ""}`
			} : {
				en: "Visual verification zone",
				hi: "प्रत्यक्ष पुष्टि क्षेत्र",
				pa: "ਸਿੱਧੀ ਪੁਸ਼ਟੀ ਖੇਤਰ"
			},
			observedCue: primaryChip ? primaryChip.label : {
				en: "Balanced tone — no prominent deficiency sign selected",
				hi: "संतुलित स्थिति — कोई प्रमुख कमी का संकेत चयनित नहीं",
				pa: "ਸੰਤੁਲਿਤ ਹਾਲਤ — ਕੋਈ ਪ੍ਰਮੁੱਖ ਘਾਟ ਦਾ ਸੰਕੇਤ ਚੁਣਿਆ ਨਹੀਂ"
			},
			matchedSaltId,
			matchedSignId: primaryChip?.signId,
			confidence: matchedChips.length >= 2 ? "strong" : matchedChips.length === 1 ? "moderate" : "mild",
			tissueNote: primaryChip ? primaryChip.note : {
				en: "Maintain hydration, restful sleep, and natural sunlight balance.",
				hi: "पर्याप्त जल, संतुलित आहार व अच्छी नींद बनाए रखें।",
				pa: "ਲੋੜੀਂਦਾ ਪਾਣੀ, ਸੰਤੁਲਿਤ ਖੁਰਾਕ ਅਤੇ ਚੰਗੀ ਨੀਂਦ ਬਣਾਈ ਰੱਖੋ।"
			}
		};
	});
	const primarySaltIds = topSalts.filter((s) => s.role === "primary").map((s) => s.saltId);
	const primaryNamesEn = primarySaltIds.map((id) => formatSaltLabel(id, "en")).join(" & ");
	const primaryNamesHi = primarySaltIds.map((id) => formatSaltLabel(id, "hi")).join(" एवं ");
	const primaryNamesPa = primarySaltIds.map((id) => formatSaltLabel(id, "pa")).join(" ਅਤੇ ");
	return {
		engine,
		analyzedAt: (/* @__PURE__ */ new Date()).toISOString(),
		lighting,
		summary: {
			en: `Based on ${activeChips.length} active facial indicator(s), your profile highlights ${primaryNamesEn || "constitutional balance"} for further study in Pothi Patra.`,
			hi: `${activeChips.length} सक्रिय मुखाकृति संकेतों के आधार पर आपका विवरण मुख्य रूप से ${primaryNamesHi || "संतुलन"} की ओर संकेत करता है।`,
			pa: `${activeChips.length} ਸਰਗਰਮ ਚਿਹਰਾ ਸੰਕੇਤਾਂ ਦੇ ਅਧਾਰ ਤੇ ਤੁਹਾਡਾ ਵੇਰਵਾ ਮੁੱਖ ਤੌਰ ਤੇ ${primaryNamesPa || "ਸੰਤੁਲਨ"} ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ।`
		},
		detectedChipIds: activeChipIds,
		topSalts,
		bioCombinations,
		zoneRows,
		potencyGuidance: {
			en: "Classical reference: 6X is most commonly used for gentle daily tissue-salt balance (e.g., 4 tablets dissolved slowly in the mouth or warm water, 2–3 times daily). Confirm exact potency and schedule with a qualified homeopath.",
			hi: "पारंपरिक संदर्भ: सामान्य दैनिक लवण संतुलन हेतु 6X क्षमता प्रचलित है (जैसे 4 गोलियां गुनगुने पानी में या मुंह में घोलकर दिन में 2–3 बार)। सटीक मात्रा हेतु योग्य होम्योपैथ से परामर्श लें।",
			pa: "ਰਵਾਇਤੀ ਜਾਣਕਾਰੀ: ਰੋਜ਼ਾਨਾ ਸੰਤੁਲਨ ਲਈ 6X ਸ਼ਕਤੀ ਆਮ ਵਰਤੀ ਜਾਂਦੀ ਹੈ (ਜਿਵੇਂ 4 ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਚ ਜਾਂ ਮੂੰਹ ਚ ਘੋਲ ਕੇ ਦਿਨ ਚ 2–3 ਵਾਰ)। ਸਹੀ ਖੁਰਾਕ ਲਈ ਯੋਗ ਹੋਮਿਓਪੈਥ ਦੀ ਸਲਾਹ ਲਓ।"
		},
		dietLifestyleTips: {
			en: [
				"Drink warm water steadily through the day to support cellular mineral transport.",
				"Include seasonal leafy greens, soaked almonds/seeds, and fresh fruits.",
				"Reduce excessive late-night screen glare, fried foods, and strong caffeine."
			],
			hi: [
				"कोशिकाओं में खनिज संतुलन हेतु दिन भर पर्याप्त गुनगुना पानी पिएं।",
				"आहार में मौसमी हरी सब्जियां, अंकुरित अन्न, भीगे बादाम व ताजे फल शामिल करें।",
				"देर रात स्क्रीन उपयोग, अत्यधिक तला-भुना व तेज चाय-कॉफी कम करें।"
			],
			pa: [
				"ਸੈੱਲਾਂ ਚ ਖਣਿਜ ਸੰਤੁਲਨ ਲਈ ਦਿਨ ਭਰ ਲੋੜੀਂਦਾ ਕੋਸਾ ਪਾਣੀ ਪੀਓ।",
				"ਖੁਰਾਕ ਚ ਮੌਸਮੀ ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ, ਭਿੱਜੇ ਬਦਾਮ ਅਤੇ ਤਾਜ਼ੇ ਫਲ ਸ਼ਾਮਲ ਕਰੋ।",
				"ਦੇਰ ਰਾਤ ਸਕ੍ਰੀਨ, ਜ਼ਿਆਦਾ ਤਲਿਆ ਖਾਣਾ ਅਤੇ ਤੇਜ਼ ਚਾਹ-ਕੌਫੀ ਘਟਾਓ।"
			]
		},
		pediatricSafety: {
			en: "Pediatric Safety: Never give dry tablets directly to infants or toddlers (0–5 yrs) due to choking risk. Dissolve completely in boiled, cooled water under practitioner supervision.",
			hi: "शिशु सुरक्षा चेतावनी: छोटे बच्चों (0–5 वर्ष) को कभी भी सूखी गोली सीधे न दें। हमेशा उबालकर ठंडे किए गए स्वच्छ पानी में पूर्णतः घोलकर चिकित्सक की देखरेख में ही दें।",
			pa: "ਬੱਚਿਆਂ ਦੀ ਸੁਰੱਖਿਆ: ਛੋਟੇ ਬੱਚਿਆਂ (0–5 ਸਾਲ) ਨੂੰ ਸੁੱਕੀ ਗੋਲੀ ਸਿੱਧੀ ਨਾ ਦਿਓ। ਹਮੇਸ਼ਾ ਉਬਾਲ ਕੇ ਠੰਢੇ ਕੀਤੇ ਪਾਣੀ ਚ ਪੂਰੀ ਤਰ੍ਹਾਂ ਘੋਲ ਕੇ ਹੀ ਮਾਹਿਰ ਦੀ ਸਲਾਹ ਨਾਲ ਦਿਓ।"
		},
		medicalDisclaimer: {
			en: "Educational wellness reference only — optical pixel checks cannot medically diagnose disease. Consult a qualified physician or homeopath for persistent, severe, or skin-infection symptoms.",
			hi: "यह केवल शैक्षणिक स्वास्थ्य संदर्भ है — फोटो विश्लेषण चिकित्सा निदान नहीं है। गंभीर या लगातार बने रहने वाले लक्षणों हेतु योग्य चिकित्सक से परामर्श अवश्य लें।",
			pa: "ਇਹ ਸਿਰਫ਼ ਵਿਦਿਅਕ ਸਿਹਤ ਜਾਣਕਾਰੀ ਹੈ — ਫੋਟੋ ਵਿਸ਼ਲੇਸ਼ਣ ਡਾਕਟਰੀ ਨਿਦਾਨ ਨਹੀਂ ਹੈ। ਗੰਭੀਰ ਲੱਛਣਾਂ ਲਈ ਹਮੇਸ਼ਾ ਯੋਗ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।"
		},
		zoneMetrics: metrics
	};
}
//#endregion
//#region src/components/FacePhotoAnalyzer.tsx
var import_jsx_runtime = require_jsx_runtime();
var ZONE_OVERLAY_COORDS = [
	{
		zone: "forehead",
		style: {
			left: "25%",
			top: "14%",
			width: "50%",
			height: "17%"
		},
		short: {
			en: "Forehead",
			hi: "माथा",
			pa: "ਮੱਥਾ"
		}
	},
	{
		zone: "eyes",
		style: {
			left: "19%",
			top: "34%",
			width: "62%",
			height: "14%"
		},
		short: {
			en: "Eyes",
			hi: "नेत्र",
			pa: "ਅੱਖਾਂ"
		}
	},
	{
		zone: "nose",
		style: {
			left: "40%",
			top: "42%",
			width: "20%",
			height: "21%"
		},
		short: {
			en: "Nose",
			hi: "नाक",
			pa: "ਨੱਕ"
		}
	},
	{
		zone: "cheeks",
		style: {
			left: "16%",
			top: "50%",
			width: "23%",
			height: "16%"
		},
		short: {
			en: "Cheeks",
			hi: "गाल",
			pa: "ਗੱਲ੍ਹਾਂ"
		}
	},
	{
		zone: "lips_mouth",
		style: {
			left: "34%",
			top: "67%",
			width: "32%",
			height: "12%"
		},
		short: {
			en: "Lips",
			hi: "होंठ",
			pa: "ਬੁੱਲ੍ਹ"
		}
	},
	{
		zone: "complexion_skin",
		style: {
			left: "33%",
			top: "81%",
			width: "34%",
			height: "11%"
		},
		short: {
			en: "Tone",
			hi: "कांति",
			pa: "ਰੰਗਤ"
		}
	}
];
var FacePhotoAnalyzer = ({ lang, onNavigateVault, onOpenAssistantWithContext, playChime }) => {
	const [photoDataUrl, setPhotoDataUrl] = (0, import_react.useState)(null);
	const [isAnalyzing, setIsAnalyzing] = (0, import_react.useState)(false);
	const [isAiLoading, setIsAiLoading] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [aiNotice, setAiNotice] = (0, import_react.useState)(null);
	const [cameraOpen, setCameraOpen] = (0, import_react.useState)(false);
	const videoRef = (0, import_react.useRef)(null);
	const streamRef = (0, import_react.useRef)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const selfieInputRef = (0, import_react.useRef)(null);
	const [zoneMetrics, setZoneMetrics] = (0, import_react.useState)(null);
	const [lighting, setLighting] = (0, import_react.useState)(null);
	const [selectedChips, setSelectedChips] = (0, import_react.useState)([]);
	const [aiReportOverride, setAiReportOverride] = (0, import_react.useState)(null);
	const [focusedZone, setFocusedZone] = (0, import_react.useState)(null);
	const [expandedZone, setExpandedZone] = (0, import_react.useState)("forehead");
	const [showZoneOverlay, setShowZoneOverlay] = (0, import_react.useState)(true);
	const [saveThumbnailOptIn, setSaveThumbnailOptIn] = (0, import_react.useState)(false);
	const [savedNotice, setSavedNotice] = (0, import_react.useState)(false);
	const [isSpeaking, setIsSpeaking] = (0, import_react.useState)(false);
	const stopCamera = () => {
		if (streamRef.current) {
			streamRef.current.getTracks().forEach((tr) => tr.stop());
			streamRef.current = null;
		}
		if (videoRef.current) videoRef.current.srcObject = null;
		setCameraOpen(false);
	};
	(0, import_react.useEffect)(() => {
		return () => {
			stopCamera();
			stopTts();
		};
	}, []);
	const t = {
		en: {
			heading: "Offline Face Photo Analysis",
			sub: "On-device 6-zone Schüssler optical check · Works offline · Zero upload by default",
			uploadBtn: "Upload Photo",
			cameraBtn: "Take Selfie",
			captureBtn: "Capture Photo",
			cancelCam: "Cancel",
			tips: "Best results: Natural daylight · Front-facing · Remove glasses or heavy filters",
			privacyShort: "Private by default: photo stays in device memory and is never uploaded unless you tap Enhanced AI Scan.",
			analyzing: "Scanning 6 facial zones on device...",
			overlayOn: "Zones On",
			overlayOff: "Zones Off",
			clearPhoto: "Clear Photo",
			newScan: "New Photo",
			verifyHeading: "Confirm what you see in the mirror",
			verifySub: "Tap any matching cues below to refine your biochemic recommendations live. Lighting can hide subtle lines or lip dryness.",
			enhancedAiBtn: "Enhanced AI Scan (Optional)",
			aiLoading: "Requesting optional online AI analysis...",
			aiOnlineNote: "Optional online scan requires internet and sends only this resized portrait to the server.",
			offlineActive: "100% Offline Analysis Active",
			aiActive: "Online AI Analysis Active",
			topSaltsTitle: "Recommended Tissue Salts",
			primaryLabel: "Primary match",
			supportiveLabel: "Supportive match",
			viewInPothi: "View in Pothi",
			bioCombTitle: "Relevant Bio-Combinations",
			openBioComb: "Open Bio-Comb",
			zoneBreakdownTitle: "Zone-by-Zone Breakdown",
			potencyTitle: "Potency & Usage Reference",
			dietTitle: "Diet & Lifestyle Support",
			saveThumbLabel: "Include small private photo thumbnail in encrypted journal",
			saveJournalBtn: "Save to Wellness Journal",
			savedJournalBtn: "Saved to Journal",
			askAssistantBtn: "Ask Biochemic Assistant",
			cameraDenied: "Camera permission was denied or unavailable on this device. Please use Upload Photo instead.",
			invalidFile: "Please select a valid image file (JPG, PNG, or WebP).",
			aiFailedFallback: "Optional AI scan is unavailable right now (offline or server unreachable). Your offline report remains ready below."
		},
		hi: {
			heading: "ऑफलाइन फेस फोटो परीक्षण (मुखाकृति स्कैन)",
			sub: "आपके फोन पर ही ६ मुखमंडलों की जांच · बिना इंटरनेट कार्यशील · डिफ़ॉल्ट रूप से अपलोड नहीं",
			uploadBtn: "फोटो अपलोड करें",
			cameraBtn: "सेल्फी लें",
			captureBtn: "फोटो खींचें",
			cancelCam: "रद्द करें",
			tips: "सटीक परिणाम हेतु: दिन की प्राकृतिक रोशनी · सीधा चेहरा · चश्मा व फिल्टर हटाएं",
			privacyShort: "पूर्ण गोपनीयता: आपकी फोटो केवल फोन की मेमोरी में रहती है। जब तक आप वैकल्पिक AI स्कैन न दबाएं, कहीं भेजी नहीं जाती।",
			analyzing: "आपके फोन पर ६ मुखमंडलों का विश्लेषण हो रहा है...",
			overlayOn: "ज़ोन दिखाएं",
			overlayOff: "ज़ोन छुपाएं",
			clearPhoto: "फोटो हटाएं",
			newScan: "नई फोटो",
			verifyHeading: "दर्पण में दिखने वाले लक्षणों की पुष्टि करें",
			verifySub: "रोशनी के कारण बारीक झुर्रियां या होंठों का सूखापन छुप सकता है। नीचे मिलते-जुलते संकेतों पर टैप करें—दवा सूची तुरंत अपडेट होगी।",
			enhancedAiBtn: "वैकल्पिक ऑनलाइन AI स्कैन",
			aiLoading: "वैकल्पिक ऑनलाइन AI विश्लेषण चल रहा है...",
			aiOnlineNote: "ऑनलाइन AI स्कैन केवल तभी चलता है जब इंटरनेट उपलब्ध हो और आप इस बटन को दबाएं।",
			offlineActive: "100% ऑफलाइन विश्लेषण सक्रिय",
			aiActive: "ऑनलाइन AI विश्लेषण सक्रिय",
			topSaltsTitle: "उपयुक्त बायोकेमिक लवण",
			primaryLabel: "प्रमुख लवण",
			supportiveLabel: "सहायक लवण",
			viewInPothi: "पोथी में देखें",
			bioCombTitle: "उपयुक्त बायो-कॉम्बिनेशन",
			openBioComb: "बायो-28 देखें",
			zoneBreakdownTitle: "चेहरे के ६ क्षेत्रों का विस्तृत विवरण",
			potencyTitle: "क्षमता व सेवन संदर्भ",
			dietTitle: "आहार व जीवनशैली सुझाव",
			saveThumbLabel: "एन्क्रिप्टेड दैनिकी में छोटा निजी थंबनेल फोटो भी सहेजें",
			saveJournalBtn: "दैनिकी में सहेजें",
			savedJournalBtn: "दैनिकी में सहेजा गया",
			askAssistantBtn: "वेद सहायक से आगे पूछें",
			cameraDenied: "इस डिवाइस पर कैमरा अनुमति नहीं मिली। कृपया फोटो अपलोड करें विकल्प चुनें।",
			invalidFile: "कृपया सही इमेज फाइल (JPG, PNG, या WebP) चुनें।",
			aiFailedFallback: "ऑनलाइन AI स्कैन अभी उपलब्ध नहीं है (ऑफलाइन या सर्वर संपर्क बाधित)। नीचे आपका ऑफलाइन विवरण तैयार है।"
		},
		pa: {
			heading: "ਆਫ਼ਲਾਈਨ ਫੇਸ ਫੋਟੋ ਜਾਂਚ (ਮੁਖਾਕ੍ਰਿਤੀ ਸਕੈਨ)",
			sub: "ਤੁਹਾਡੇ ਫੋਨ ਤੇ ਹੀ 6 ਚਿਹਰਾ ਖੇਤਰਾਂ ਦੀ ਜਾਂਚ · ਬਿਨਾਂ ਇੰਟਰਨੈੱਟ · ਡਿਫਾਲਟ ਤੌਰ ਤੇ ਅੱਪਲੋਡ ਨਹੀਂ",
			uploadBtn: "ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ",
			cameraBtn: "ਸੈਲਫੀ ਲਓ",
			captureBtn: "ਫੋਟੋ ਖਿੱਚੋ",
			cancelCam: "ਰੱਦ ਕਰੋ",
			tips: "ਵਧੀਆ ਨਤੀਜਿਆਂ ਲਈ: ਦਿਨ ਦੀ ਕੁਦਰਤੀ ਰੋਸ਼ਨੀ · ਸਿੱਧਾ ਚਿਹਰਾ · ਐਨਕ ਤੇ ਫਿਲਟਰ ਹਟਾਓ",
			privacyShort: "ਪੂਰੀ ਨਿੱਜਤਾ: ਤੁਹਾਡੀ ਫੋਟੋ ਸਿਰਫ਼ ਫੋਨ ਦੀ ਮੈਮੋਰੀ ਚ ਰਹਿੰਦੀ ਹੈ, ਜਦੋਂ ਤੱਕ ਤੁਸੀਂ ਆਨਲਾਈਨ AI ਸਕੈਨ ਨਾ ਦਬਾਓ ਕਿਤੇ ਨਹੀਂ ਭੇਜੀ ਜਾਂਦੀ।",
			analyzing: "ਤੁਹਾਡੇ ਫੋਨ ਤੇ 6 ਚਿਹਰਾ ਖੇਤਰਾਂ ਦੀ ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ...",
			overlayOn: "ਜ਼ੋਨ ਦਿਖਾਓ",
			overlayOff: "ਜ਼ੋਨ ਲੁਕਾਓ",
			clearPhoto: "ਫੋਟੋ ਹਟਾਓ",
			newScan: "ਨਵੀਂ ਫੋਟੋ",
			verifyHeading: "ਸ਼ੀਸ਼ੇ ਚ ਦਿਸਣ ਵਾਲੇ ਲੱਛਣਾਂ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ",
			verifySub: "ਰੋਸ਼ਨੀ ਕਰਕੇ ਬਾਰੀਕ ਲਕੀਰਾਂ ਜਾਂ ਬੁੱਲ੍ਹਾਂ ਦਾ ਸੁੱਕਾਪਨ ਲੁਕ ਸਕਦਾ ਹੈ। ਹੇਠਾਂ ਮਿਲਦੇ ਸੰਕੇਤਾਂ ਤੇ ਟੈਪ ਕਰੋ—ਦਵਾਈ ਸੂਚੀ ਤੁਰੰਤ ਅਪਡੇਟ ਹੋਵੇਗੀ।",
			enhancedAiBtn: "ਵਿਕਲਪਿਕ ਆਨਲਾਈਨ AI ਸਕੈਨ",
			aiLoading: "ਵਿਕਲਪਿਕ ਆਨਲਾਈਨ AI ਜਾਂਚ ਚੱਲ ਰਹੀ ਹੈ...",
			aiOnlineNote: "ਆਨਲਾਈਨ AI ਸਕੈਨ ਸਿਰਫ਼ ਉਦੋਂ ਚੱਲਦਾ ਹੈ ਜਦੋਂ ਇੰਟਰਨੈੱਟ ਹੋਵੇ ਅਤੇ ਤੁਸੀਂ ਇਹ ਬਟਨ ਦਬਾਓ।",
			offlineActive: "100% ਆਫ਼ਲਾਈਨ ਵਿਸ਼ਲੇਸ਼ਣ ਸਰਗਰਮ",
			aiActive: "ਆਨਲਾਈਨ AI ਵਿਸ਼ਲੇਸ਼ਣ ਸਰਗਰਮ",
			topSaltsTitle: "ਢੁਕਵੇਂ ਬਾਇਓਕੈਮਿਕ ਲੂਣ",
			primaryLabel: "ਮੁੱਖ ਲੂਣ",
			supportiveLabel: "ਸਹਾਇਕ ਲੂਣ",
			viewInPothi: "ਪੋਥੀ ਚ ਦੇਖੋ",
			bioCombTitle: "ਢੁਕਵੇਂ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ",
			openBioComb: "ਬਾਇਓ-28 ਦੇਖੋ",
			zoneBreakdownTitle: "ਚਿਹਰੇ ਦੇ 6 ਖੇਤਰਾਂ ਦਾ ਵਿਸਤ੍ਰਿਤ ਵੇਰਵਾ",
			potencyTitle: "ਸ਼ਕਤੀ ਤੇ ਵਰਤੋਂ ਜਾਣਕਾਰੀ",
			dietTitle: "ਖੁਰਾਕ ਤੇ ਜੀਵਨਸ਼ੈਲੀ ਸੁਝਾਅ",
			saveThumbLabel: "ਏਨਕ੍ਰਿਪਟਡ ਡਾਇਰੀ ਚ ਛੋਟਾ ਨਿੱਜੀ ਫੋਟੋ ਥੰਬਨੇਲ ਵੀ ਸੁਰੱਖਿਅਤ ਕਰੋ",
			saveJournalBtn: "ਡਾਇਰੀ ਚ ਸੇਵ ਕਰੋ",
			savedJournalBtn: "ਡਾਇਰੀ ਚ ਸੇਵ ਹੋ ਗਿਆ",
			askAssistantBtn: "ਵੇਦ ਸਹਾਇਕ ਨੂੰ ਪੁੱਛੋ",
			cameraDenied: "ਇਸ ਡਿਵਾਈਸ ਤੇ ਕੈਮਰਾ ਮਨਜ਼ੂਰੀ ਨਹੀਂ ਮਿਲੀ। ਕਿਰਪਾ ਕਰਕੇ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ ਵਰਤੋ।",
			invalidFile: "ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਫੋਟੋ ਫਾਈਲ (JPG, PNG, WebP) ਚੁਣੋ।",
			aiFailedFallback: "ਆਨਲਾਈਨ AI ਸਕੈਨ ਹੁਣ ਉਪਲਬਧ ਨਹੀਂ ਹੈ। ਹੇਠਾਂ ਤੁਹਾਡੀ ਆਫ਼ਲਾਈਨ ਰਿਪੋਰਟ ਤਿਆਰ ਹੈ।"
		}
	}[lang];
	const runOfflineScan = async (normalizedDataUrl) => {
		setIsAnalyzing(true);
		setErrorMsg(null);
		setAiNotice(null);
		setAiReportOverride(null);
		setSavedNotice(false);
		try {
			const result = await analyzeFaceImageOffline(normalizedDataUrl);
			setZoneMetrics(result.metrics);
			setLighting(result.lighting);
			setSelectedChips(result.suggestedChips);
			setFocusedZone(null);
			setExpandedZone(result.suggestedChips.length > 0 ? FACE_SIGN_CHIPS.find((c) => c.id === result.suggestedChips[0])?.zone || "forehead" : "forehead");
			playChime?.();
		} catch {
			setErrorMsg(t.invalidFile);
		} finally {
			setIsAnalyzing(false);
		}
	};
	const handleFileChange = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		if (!file.type.startsWith("image/")) {
			setErrorMsg(t.invalidFile);
			return;
		}
		stopCamera();
		try {
			const normalized = await createNormalizedFaceDataUrl(file, 640);
			setPhotoDataUrl(normalized);
			await runOfflineScan(normalized);
		} catch {
			setErrorMsg(t.invalidFile);
		}
	};
	const handleOpenCamera = async () => {
		setErrorMsg(null);
		if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
			selfieInputRef.current?.click();
			return;
		}
		try {
			const stream = await navigator.mediaDevices.getUserMedia({
				video: {
					facingMode: "user",
					width: { ideal: 640 },
					height: { ideal: 800 }
				},
				audio: false
			});
			streamRef.current = stream;
			setCameraOpen(true);
			setTimeout(() => {
				if (videoRef.current) {
					videoRef.current.srcObject = stream;
					videoRef.current.play().catch(() => {});
				}
			}, 60);
		} catch {
			selfieInputRef.current?.click();
		}
	};
	const handleCaptureSelfie = async () => {
		const video = videoRef.current;
		if (!video || video.videoWidth === 0) return;
		const canvas = document.createElement("canvas");
		const ratio = video.videoWidth > 640 ? 640 / video.videoWidth : 1;
		canvas.width = Math.round(video.videoWidth * ratio);
		canvas.height = Math.round(video.videoHeight * ratio);
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.translate(canvas.width, 0);
		ctx.scale(-1, 1);
		ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
		const dataUrl = canvas.toDataURL("image/jpeg", .86);
		stopCamera();
		setPhotoDataUrl(dataUrl);
		await runOfflineScan(dataUrl);
	};
	const handleClear = () => {
		stopCamera();
		setPhotoDataUrl(null);
		setZoneMetrics(null);
		setLighting(null);
		setSelectedChips([]);
		setAiReportOverride(null);
		setErrorMsg(null);
		setAiNotice(null);
		setSavedNotice(false);
		setFocusedZone(null);
	};
	const handleToggleChip = (chipId) => {
		setAiReportOverride(null);
		setSavedNotice(false);
		setSelectedChips((prev) => prev.includes(chipId) ? prev.filter((id) => id !== chipId) : [...prev, chipId]);
		playChime?.();
	};
	const handleRunOptionalAiScan = async () => {
		if (!photoDataUrl || isAiLoading) return;
		setIsAiLoading(true);
		setAiNotice(null);
		try {
			const response = await fetch("/api/facial-diagnosis", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					imageDataUrl: photoDataUrl,
					lang,
					confirmedSigns: selectedChips
				})
			});
			const data = await response.json();
			if (!response.ok || !data?.report) {
				setAiNotice(typeof data?.message === "string" ? data.message : t.aiFailedFallback);
				return;
			}
			const aiRep = data.report;
			const baseReport = buildFaceDiagnosisReport(zoneMetrics || [], lighting || {
				status: "good",
				avgLuminance: 140,
				message: {
					en: "",
					hi: "",
					pa: ""
				}
			}, selectedChips, "ai");
			setAiReportOverride({
				...baseReport,
				engine: "ai",
				analyzedAt: (/* @__PURE__ */ new Date()).toISOString(),
				summary: aiRep.summary || baseReport.summary,
				topSalts: Array.isArray(aiRep.topSalts) && aiRep.topSalts.length > 0 ? aiRep.topSalts : baseReport.topSalts,
				bioCombinations: Array.isArray(aiRep.bioCombinations) && aiRep.bioCombinations.length > 0 ? aiRep.bioCombinations : baseReport.bioCombinations,
				zoneRows: Array.isArray(aiRep.zoneRows) && aiRep.zoneRows.length > 0 ? aiRep.zoneRows : baseReport.zoneRows,
				potencyGuidance: aiRep.potencyGuidance || baseReport.potencyGuidance,
				dietLifestyleTips: aiRep.dietLifestyleTips || baseReport.dietLifestyleTips
			});
			playChime?.();
		} catch {
			setAiNotice(t.aiFailedFallback);
		} finally {
			setIsAiLoading(false);
		}
	};
	const report = (0, import_react.useMemo)(() => {
		if (!zoneMetrics || !lighting) return null;
		if (aiReportOverride) return aiReportOverride;
		return buildFaceDiagnosisReport(zoneMetrics, lighting, selectedChips, "offline");
	}, [
		zoneMetrics,
		lighting,
		selectedChips,
		aiReportOverride
	]);
	const handleSaveToJournal = async () => {
		if (!report || report.topSalts.length === 0) return;
		try {
			const { patientName, age: patientAge, gender: patientGender, prakriti } = resolvePatientDemographics(lang);
			const primarySalt = report.topSalts[0];
			const saltSummary = report.topSalts.map((s) => formatSaltLabel(s.saltId, lang, s.role)).join(", ");
			const bcPrefix = lang === "hi" ? "बायो-कॉम्बिनेशन" : lang === "pa" ? "ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ" : "Bio-Combination";
			const bcSummary = report.bioCombinations.length ? ` | ${bcPrefix}: ${report.bioCombinations.map((b) => b.code).join(", ")}` : "";
			const thumbnail = saveThumbnailOptIn && photoDataUrl ? await createCompressedThumbnail(photoDataUrl, 140) : void 0;
			const entry = {
				id: "face_scan_" + Date.now(),
				patientName,
				age: patientAge,
				gender: patientGender,
				primaryComplaint: buildFaceComplaintText(report.detectedChipIds, (id) => FACE_SIGN_CHIPS.find((c) => c.id === id)?.label[lang] || id, lang),
				saltId: primarySalt.saltId,
				potency: "6X",
				frequency: formatFrequencyForLang("TDS (3 times daily)", lang),
				dosageInstructions: lang === "hi" ? "४ गोलियां गुनगुने पानी में घोलकर (शिशुओं हेतु पूर्णतः पानी में घोलें)" : lang === "pa" ? "4 ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ (ਬੱਚਿਆਂ ਲਈ ਪੂਰੀ ਤਰ੍ਹਾਂ ਘੋਲੋ)" : "4 tablets dissolved in warm water (fully dissolve for children)",
				followUpNotes: `${saltSummary}${bcSummary}`,
				consultationDate: (/* @__PURE__ */ new Date()).toLocaleDateString(lang === "hi" ? "hi-IN" : lang === "pa" ? "pa-IN" : "en-US", {
					year: "numeric",
					month: "short",
					day: "numeric"
				}),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
				prakriti,
				customClinicalNotes: `${report.summary[lang]} | ${report.potencyGuidance[lang]}`,
				...thumbnail ? { photoThumbnail: thumbnail } : {}
			};
			const existing = await loadSecureNotebook() || [];
			await saveSecureNotebook([entry, ...existing]);
			setSavedNotice(true);
			playChime?.();
			setTimeout(() => setSavedNotice(false), 3500);
		} catch {}
	};
	const handleAskAssistant = () => {
		if (!report || !onOpenAssistantWithContext) return;
		const chipNames = report.detectedChipIds.map((id) => FACE_SIGN_CHIPS.find((c) => c.id === id)?.label[lang] || id).slice(0, 4).join(", ");
		const saltNames = report.topSalts.slice(0, 2).map((s) => TISSUE_SALTS.find((ts) => ts.id === s.saltId)?.latinName || s.saltId).join(", ");
		onOpenAssistantWithContext(lang === "hi" ? `मेरे चेहरे के विश्लेषण में ये संकेत मिले हैं: ${chipNames}। सुझाए गए मुख्य लवण: ${saltNames}। कृपया सटीक मिलान व देखभाल मार्गदर्शन बताएं।` : lang === "pa" ? `ਮੇਰੇ ਚਿਹਰੇ ਦੀ ਜਾਂਚ ਚ ਇਹ ਸੰਕੇਤ ਮਿਲੇ ਹਨ: ${chipNames}। ਸੁਝਾਏ ਮੁੱਖ ਲੂਣ: ${saltNames}। ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਸਲਾਹ ਦਿਓ।` : `My face photo analysis showed these indicators: ${chipNames}. Top suggested salts: ${saltNames}. Please guide me further.`);
	};
	const handleSelectZoneOnPhoto = (zone) => {
		setFocusedZone(zone);
		setExpandedZone(zone);
		playChime?.();
	};
	const handleToggleSpeakReport = () => {
		if (!report) return;
		if (isSpeaking) {
			stopTts();
			setIsSpeaking(false);
			return;
		}
		const saltNames = report.topSalts.map((s) => TISSUE_SALTS.find((ts) => ts.id === s.saltId)?.latinName || s.saltId).join(", ");
		const text = `${report.summary[lang]} ${saltNames ? `${t.topSaltsTitle}: ${saltNames}.` : ""} ${report.potencyGuidance[lang]}`;
		setIsSpeaking(true);
		if (!speakText(text, lang, {
			onEnd: () => setIsSpeaking(false),
			onError: () => setIsSpeaking(false)
		})) setIsSpeaking(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": t.heading,
		className: "rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-4 sm:p-5 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmergencySafetyBanner, {
				lang,
				compact: true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-color)] pb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-base sm:text-lg font-bold font-serif text-[var(--text-main)]",
					children: t.heading
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[var(--text-muted)] mt-0.5",
					children: t.sub
				})] }), (photoDataUrl || cameraOpen) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => fileInputRef.current?.click(),
						className: "min-h-[40px] px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] hover:bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-main)] flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.newScan })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleClear,
						className: "min-h-[40px] px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-xs font-semibold text-rose-700 dark:text-rose-300 flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.clearPhoto })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: fileInputRef,
				type: "file",
				accept: "image/*",
				onChange: handleFileChange,
				className: "hidden"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: selfieInputRef,
				type: "file",
				accept: "image/*",
				capture: "user",
				onChange: handleFileChange,
				className: "hidden"
			}),
			errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3 rounded-2xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0 mt-0.5 text-rose-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
			}),
			!photoDataUrl && !cameraOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-12 gap-4 items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-amber-500/40 bg-[var(--bg-card-sub)] p-5 text-center aspect-[4/3] md:aspect-[4/4.2] max-w-[300px] mx-auto w-full",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 120 140",
						className: "w-24 h-28 text-amber-700/70 dark:text-amber-400/70",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "1.8",
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
								cx: "60",
								cy: "68",
								rx: "38",
								ry: "50",
								strokeDasharray: "5 5"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M36 56c4-4 10-4 14 0",
								strokeLinecap: "round"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M70 56c4-4 10-4 14 0",
								strokeLinecap: "round"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M60 56v22l-5 4h10",
								strokeLinecap: "round",
								strokeLinejoin: "round"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M46 93c8 6 20 6 28 0",
								strokeLinecap: "round"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-[var(--text-muted)] mt-2 leading-relaxed",
						children: t.tips
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-7 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => fileInputRef.current?.click(),
							className: "min-h-[52px] px-4 py-3 rounded-2xl bg-[var(--accent-primary)] hover:opacity-95 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer transition-opacity active:scale-[0.98]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "whitespace-nowrap",
								children: t.uploadBtn
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleOpenCamera,
							className: "min-h-[52px] px-4 py-3 rounded-2xl bg-[var(--bg-card-sub)] hover:bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-main)] font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors active:scale-[0.98]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4 shrink-0 text-amber-700 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "whitespace-nowrap",
								children: t.cameraBtn
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2 text-[11px] text-[var(--text-muted)] leading-relaxed pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 shrink-0 text-emerald-700 dark:text-emerald-400 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.privacyShort })]
					})]
				})]
			}),
			cameraOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3 max-w-sm mx-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative rounded-2xl overflow-hidden bg-black aspect-[4/5] w-full border border-amber-400/40",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							ref: videoRef,
							playsInline: true,
							muted: true,
							autoPlay: true,
							className: "w-full h-full object-cover -scale-x-100"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 320 400",
							className: "absolute inset-0 w-full h-full pointer-events-none",
							"aria-hidden": "true",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
									cx: "160",
									cy: "196",
									rx: "105",
									ry: "140",
									fill: "none",
									stroke: "#FCD34D",
									strokeWidth: "2.5",
									strokeDasharray: "8 6"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "85",
									y1: "154",
									x2: "235",
									y2: "154",
									stroke: "#FCD34D",
									strokeOpacity: "0.4",
									strokeWidth: "1",
									strokeDasharray: "4 4"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "95",
									y1: "268",
									x2: "225",
									y2: "268",
									stroke: "#FCD34D",
									strokeOpacity: "0.4",
									strokeWidth: "1",
									strokeDasharray: "4 4"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-white/95",
								children: t.tips
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleCaptureSelfie,
						className: "min-h-[48px] px-4 py-2.5 rounded-2xl bg-[var(--accent-primary)] text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.captureBtn })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: stopCamera,
						className: "min-h-[48px] px-4 py-2.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.cancelCam })]
					})]
				})]
			}),
			photoDataUrl && !cameraOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative rounded-2xl overflow-hidden bg-black/5 aspect-[4/5] w-full max-w-[340px] mx-auto border border-[var(--border-color)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: photoDataUrl,
										alt: "Uploaded face for offline biochemic observation",
										referrerPolicy: "no-referrer",
										className: "w-full h-full object-cover"
									}),
									showZoneOverlay && ZONE_OVERLAY_COORDS.map((ov) => {
										const isActive = focusedZone === ov.zone;
										const hasHit = selectedChips.some((cid) => FACE_SIGN_CHIPS.find((c) => c.id === cid)?.zone === ov.zone);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => handleSelectZoneOnPhoto(ov.zone),
											style: ov.style,
											"aria-label": ov.short[lang],
											className: `absolute rounded-xl border transition-all cursor-pointer flex items-end justify-center pb-0.5 ${isActive ? "border-amber-300 bg-amber-400/25 ring-2 ring-amber-300/70" : hasHit ? "border-amber-400/80 bg-amber-400/10 hover:bg-amber-400/20" : "border-white/55 bg-white/5 hover:bg-white/15"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-semibold text-white bg-black/55 px-1.5 py-0.2 rounded",
												children: ov.short[lang]
											})
										}, ov.zone);
									}),
									isAnalyzing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute inset-0 bg-black/55 flex flex-col items-center justify-center text-white gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-6 h-6 animate-spin text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-medium px-4 text-center",
											children: t.analyzing
										})]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs max-w-[340px] mx-auto px-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowZoneOverlay((v) => !v),
									className: "text-[var(--accent-primary)] font-semibold hover:underline cursor-pointer min-h-[36px]",
									children: showZoneOverlay ? t.overlayOff : t.overlayOn
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-[var(--text-muted)] flex items-center gap-1",
									children: report?.engine === "ai" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.aiActive })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.offlineActive })] })
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 pt-2 border-t border-[var(--border-color)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-bold font-serif text-[var(--text-main)]",
								children: t.verifyHeading
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[var(--text-muted)] mt-0.5 leading-relaxed",
								children: t.verifySub
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: FACE_SIGN_CHIPS.map((chip) => {
									const active = selectedChips.includes(chip.id);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleToggleChip(chip.id),
										className: `min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-medium text-left transition-colors cursor-pointer flex items-center gap-1.5 ${active ? "bg-[var(--accent-primary)] text-white" : "bg-[var(--bg-card-sub)] text-[var(--text-main)] border border-[var(--border-color)] hover:bg-[var(--bg-secondary)]"}`,
										children: [active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: chip.label[lang] })]
									}, chip.id);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 border-t border-[var(--border-color)] space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleRunOptionalAiScan,
									disabled: isAiLoading,
									className: "w-full min-h-[44px] px-4 py-2 rounded-xl bg-[var(--bg-card-sub)] hover:bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-main)] flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-60",
									children: isAiLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.aiLoading })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-600 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.enhancedAiBtn })] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[var(--text-muted)] text-center",
									children: t.aiOnlineNote
								}),
								aiNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: aiNotice })]
								})
							]
						})
					]
				}), report && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 pb-3 border-b border-[var(--border-color)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2 text-xs text-[var(--text-muted)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: `w-4 h-4 shrink-0 mt-0.5 ${report.lighting.status === "good" ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									report.lighting.message[lang],
									" · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-nums font-mono",
										children: ["L ", report.lighting.avgLuminance]
									})
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-[var(--text-main)] leading-relaxed font-medium",
									children: report.summary[lang]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleToggleSpeakReport,
									className: "shrink-0 min-h-[38px] min-w-[38px] px-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] flex items-center justify-center gap-1 text-xs font-semibold cursor-pointer",
									"aria-label": isSpeaking ? "Stop reading" : "Read aloud",
									children: isSpeaking ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4 text-rose-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-amber-700 dark:text-amber-400" })
								})]
							})]
						}),
						report.topSalts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 leading-relaxed space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold",
								children: lang === "hi" ? "कोई अनुमानित दवा नहीं दिखाई गई (० पुष्ट संकेत)" : lang === "pa" ? "ਕੋਈ ਅਨੁਮਾਨਿਤ ਦਵਾਈ ਨਹੀਂ ਦਿਖਾਈ ਗਈ (0 ਪੁਸ਼ਟ ਸੰਕੇਤ)" : "No Blind Default Shown (0 Confirmed Signs)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: lang === "hi" ? "कृपया दर्पण में देखकर नीचे दिए गए स्पष्ट संकेतों (जैसे सूखे होंठ, आंखों के नीचे छाया, तैलीय नाक, माथे की चमक) को चुनें। तभी प्रामाणिक डॉ. शूस्लर लवण मिलान दिखेगा।" : lang === "pa" ? "ਕਿਰਪਾ ਕਰਕੇ ਸ਼ੀਸ਼ੇ ਵਿੱਚ ਦੇਖ ਕੇ ਹੇਠਾਂ ਦਿੱਤੇ ਸਾਫ਼ ਸੰਕੇਤ (ਜਿਵੇਂ ਸੁੱਕੇ ਬੁੱਲ੍ਹ, ਅੱਖਾਂ ਹੇਠ ਛਾਂ, ਤੇਲੀ ਨੱਕ) ਚੁਣੋ।" : "Please check your face in natural daylight and select any clearly visible sign chips on the left to display evidence-based Dr. Schüssler tissue salt matches." })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-bold font-serif text-[var(--text-main)]",
								children: t.topSaltsTitle
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: report.topSalts.map((match) => {
									const salt = TISSUE_SALTS.find((s) => s.id === match.saltId);
									if (!salt) return null;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex flex-col justify-between gap-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-12 h-12 rounded-xl p-1 bg-white/90 border border-amber-500/20 shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SaltImage, {
														src: salt.svgPath,
														alt: salt.latinName,
														formula: salt.chemicalFormula,
														saltNumber: salt.number,
														themeColor: salt.themeColor
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0 flex-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "text-[11px] text-[var(--text-muted)]",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: match.role === "primary" ? t.primaryLabel : t.supportiveLabel }),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	"aria-hidden": "true",
																	children: " · "
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "font-mono tabular-nums",
																	children: ["#", salt.number]
																})
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
															className: "text-sm font-bold font-serif text-[var(--text-main)] truncate",
															children: salt.latinName
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[11px] text-[var(--text-muted)] truncate",
															children: [
																salt.commonName[lang],
																" · ",
																salt.chemicalFormula
															]
														})
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[var(--text-main)] leading-relaxed",
												children: match.reason[lang]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => onNavigateVault("pothi", salt.id),
												className: "self-start min-h-[36px] text-xs font-semibold text-[var(--accent-primary)] hover:underline flex items-center gap-1 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.viewInPothi })]
											})
										]
									}, match.saltId);
								})
							})]
						}),
						report.bioCombinations.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 pt-3 border-t border-[var(--border-color)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-sm font-bold font-serif text-[var(--text-main)]",
									children: t.bioCombTitle
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onNavigateVault("biocombinations"),
									className: "text-xs font-semibold text-[var(--accent-primary)] hover:underline flex items-center gap-1 cursor-pointer min-h-[36px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.openBioComb })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-[var(--border-color)]",
								children: report.bioCombinations.map((bc) => {
									const bcInfo = BIO_COMBINATIONS.find((x) => x.code === bc.code);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2 flex flex-col gap-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-bold text-[var(--text-main)]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono tabular-nums",
												children: bc.code
											}), bcInfo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: " · "
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bcInfo.title[lang] })] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-[var(--text-muted)]",
											children: bc.reason[lang]
										})]
									}, bc.code);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 pt-3 border-t border-[var(--border-color)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-bold font-serif text-[var(--text-main)]",
								children: t.zoneBreakdownTitle
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-[var(--border-color)] border-t border-b border-[var(--border-color)]",
								children: report.zoneRows.map((row) => {
									const isOpen = expandedZone === row.zone;
									const salt = TISSUE_SALTS.find((s) => s.id === row.matchedSaltId);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setExpandedZone(isOpen ? null : row.zone);
											setFocusedZone(row.zone);
										},
										className: "w-full min-h-[48px] py-2.5 flex items-center justify-between gap-3 text-left cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs sm:text-sm font-semibold text-[var(--text-main)]",
												children: [row.label[lang], /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[var(--text-muted)] font-normal",
													children: [" · ", salt ? salt.latinName : row.matchedSaltId]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-[var(--text-muted)] truncate tabular-nums",
												children: row.metricSummary[lang]
											})]
										}), isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-4 h-4 text-[var(--text-muted)] shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4 text-[var(--text-muted)] shrink-0" })]
									}), isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pb-3 space-y-1 text-xs text-[var(--text-main)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-medium",
											children: row.observedCue[lang]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[var(--text-muted)] leading-relaxed",
											children: row.tissueNote[lang]
										})]
									})] }, row.zone);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 pt-2 text-xs leading-relaxed",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
									className: "font-bold text-[var(--text-main)]",
									children: t.potencyTitle
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[var(--text-muted)] mt-0.5",
									children: report.potencyGuidance[lang]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
									className: "font-bold text-[var(--text-main)]",
									children: t.dietTitle
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "list-disc list-inside text-[var(--text-muted)] mt-0.5 space-y-0.5",
									children: report.dietLifestyleTips[lang].map((tip, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: tip }, idx))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-amber-900 dark:text-amber-200 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-medium",
										children: report.pediatricSafety[lang]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] opacity-90",
										children: report.medicalDisclaimer[lang]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3 border-t border-[var(--border-color)] space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-start gap-2.5 text-xs text-[var(--text-main)] cursor-pointer select-none min-h-[40px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: saveThumbnailOptIn,
									onChange: (e) => setSaveThumbnailOptIn(e.target.checked),
									className: "mt-0.5 w-4 h-4 accent-amber-700 cursor-pointer"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.saveThumbLabel })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: report.topSalts.length === 0,
									onClick: handleSaveToJournal,
									className: `flex-1 min-h-[48px] px-4 py-2.5 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${savedNotice ? "bg-emerald-700 text-white" : "bg-[var(--accent-primary)] hover:opacity-95 text-white"}`,
									children: savedNotice ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.savedJournalBtn })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPlus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.saveJournalBtn })] })
								}), onOpenAssistantWithContext && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleAskAssistant,
									className: "flex-1 min-h-[48px] px-4 py-2.5 rounded-2xl bg-[var(--bg-card-sub)] hover:bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-main)] text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareHeart, { className: "w-4 h-4 text-amber-700 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.askAssistantBtn })]
								})]
							})]
						})
					]
				})]
			})
		]
	});
};
//#endregion
//#region src/utils/offlineTongueDiagnosis.ts
async function analyzeTongueImageOffline(dataUrl) {
	return new Promise((resolve, reject) => {
		const img = new Image();
		img.crossOrigin = "anonymous";
		img.onload = () => {
			const size = 220;
			const canvas = document.createElement("canvas");
			canvas.width = size;
			canvas.height = size;
			const ctx = canvas.getContext("2d", { willReadFrequently: true });
			if (!ctx) {
				reject(/* @__PURE__ */ new Error("Canvas unsupported"));
				return;
			}
			ctx.drawImage(img, 0, 0, size, size);
			const x0 = Math.floor(size * .28);
			const y0 = Math.floor(size * .28);
			const w = Math.floor(size * .44);
			const h = Math.floor(size * .5);
			const pixels = ctx.getImageData(x0, y0, w, h).data;
			let lumSum = 0;
			let redSum = 0;
			let yelSum = 0;
			let greenSum = 0;
			let whiteCount = 0;
			const count = 10560;
			const lums = [];
			for (let i = 0; i < pixels.length; i += 4) {
				const r = pixels[i];
				const g = pixels[i + 1];
				const b = pixels[i + 2];
				const lum = .299 * r + .587 * g + .114 * b;
				lumSum += lum;
				lums.push(lum);
				const redness = r - (g + b) / 2;
				const yellowness = (r + g) / 2 - b;
				const greenBal = g - (r + b) / 2;
				redSum += redness;
				yelSum += yellowness;
				greenSum += greenBal;
				const maxC = Math.max(r, g, b);
				const sat = maxC === 0 ? 0 : (maxC - Math.min(r, g, b)) / maxC;
				if (lum >= 165 && sat <= .24) whiteCount++;
			}
			const avgLuminance = lumSum / count;
			const redness = redSum / count;
			const yellowness = yelSum / count;
			const greenBalance = greenSum / count;
			const whitenessRatio = whiteCount / count;
			let varSum = 0;
			for (let i = 0; i < lums.length; i++) {
				const d = lums[i] - avgLuminance;
				varSum += d * d;
			}
			const textureVariance = Math.sqrt(varSum / count);
			const lightingStatus = avgLuminance < 65 ? "dark" : avgLuminance > 228 ? "bright" : "good";
			const suggested = /* @__PURE__ */ new Set();
			if (lightingStatus === "good") {
				if (whitenessRatio >= .22) suggested.add("white_milky_coating");
				if (yellowness >= 34 && greenBalance < -4) suggested.add("golden_yellow_creamy");
				if (yellowness >= 26 && greenBalance >= -4) suggested.add("yellow_green_bitter");
				if (redness >= 48 && whitenessRatio < .08) suggested.add("clean_bright_red_dry");
				if (avgLuminance >= 145 && redness < 22 && whitenessRatio < .22) suggested.add("flabby_pale_clay");
				if (textureVariance >= 36) suggested.add("cracked_fissured_indurated");
			}
			resolve({
				metrics: {
					avgLuminance: Math.round(avgLuminance),
					redness: Number(redness.toFixed(1)),
					yellowness: Number(yellowness.toFixed(1)),
					greenBalance: Number(greenBalance.toFixed(1)),
					whitenessRatio: Number(whitenessRatio.toFixed(3)),
					textureVariance: Number(textureVariance.toFixed(1)),
					lightingStatus
				},
				suggestedSignIds: Array.from(suggested)
			});
		};
		img.onerror = () => reject(/* @__PURE__ */ new Error("Failed to load tongue image"));
		img.src = dataUrl;
	});
}
function buildTongueDiagnosisReport(confirmedSignIds, metrics) {
	const activeSigns = TONGUE_SIGNS.filter((s) => confirmedSignIds.includes(s.id));
	if (activeSigns.length === 0) return {
		analyzedAt: (/* @__PURE__ */ new Date()).toISOString(),
		metrics,
		confirmedSignIds: [],
		hasEvidence: false,
		summary: {
			en: "No tongue coating or texture sign is confirmed yet. Select what you clearly observe in natural daylight below before viewing tissue salt matches.",
			hi: "अभी जीभ का कोई भी लेप या बनावट संकेत पुष्ट नहीं है। कृपया पहले प्राकृतिक रोशनी में जो स्पष्ट दिखे उसे नीचे चुनें, तभी प्रमाणिक लवण मिलान दिखेगा।",
			pa: "ਹਾਲੇ ਜੀਭ ਦੀ ਕੋਈ ਪਰਤ ਜਾਂ ਨਿਸ਼ਾਨ ਪੁਸ਼ਟ ਨਹੀਂ ਹੋਇਆ। ਕਿਰਪਾ ਕਰਕੇ ਕੁਦਰਤੀ ਰੋਸ਼ਨੀ ਵਿੱਚ ਦਿਸਣ ਵਾਲੇ ਲੱਛਣ ਹੇਠਾਂ ਚੁਣੋ।"
		},
		topSalts: [],
		bioCombinations: [],
		dietTips: {
			en: [],
			hi: [],
			pa: []
		}
	};
	const saltScores = {};
	const bcSet = /* @__PURE__ */ new Set();
	const tipsEn = [];
	const tipsHi = [];
	const tipsPa = [];
	for (const sign of activeSigns) {
		for (const [saltId, weight] of Object.entries(sign.saltWeights)) {
			if (!saltScores[saltId]) saltScores[saltId] = {
				score: 0,
				sign
			};
			saltScores[saltId].score += weight;
		}
		sign.bcCodes.forEach((c) => bcSet.add(c));
		tipsEn.push(sign.dietGuidance.en);
		tipsHi.push(sign.dietGuidance.hi);
		tipsPa.push(sign.dietGuidance.pa);
	}
	const topSalts = Object.entries(saltScores).sort((a, b) => b[1].score - a[1].score).slice(0, 4).map(([saltId, data], idx) => ({
		saltId,
		role: idx < 2 ? "primary" : "supportive",
		score: data.score,
		reason: data.sign.clinicalBasis
	}));
	const count = activeSigns.length;
	return {
		analyzedAt: (/* @__PURE__ */ new Date()).toISOString(),
		metrics,
		confirmedSignIds,
		hasEvidence: true,
		summary: {
			en: `Based on ${count} confirmed tongue sign${count === 1 ? "" : "s"}, classical Dr. Schüssler Materia Medica points to the supportive tissue salts below.`,
			hi: `${count} पुष्ट जिह्वा संकेत${count === 1 ? "" : "ों"} के आधार पर प्रामाणिक डॉ. शूस्लर पद्धति के अनुसार नीचे दिए सहायक लवण मेल खाते हैं।`,
			pa: `${count} ਪੁਸ਼ਟ ਜੀਭ ਸੰਕੇਤ${count === 1 ? "" : "ਾਂ"} ਦੇ ਆਧਾਰ ਤੇ ਡਾ. ਸ਼ੂਸਲਰ ਵਿਧੀ ਅਨੁਸਾਰ ਹੇਠਾਂ ਦਿੱਤੇ ਸਹਾਇਕ ਲੂਣ ਮੇਲ ਖਾਂਦੇ ਹਨ।`
		},
		topSalts,
		bioCombinations: Array.from(bcSet).slice(0, 3),
		dietTips: {
			en: Array.from(new Set(tipsEn)).slice(0, 3),
			hi: Array.from(new Set(tipsHi)).slice(0, 3),
			pa: Array.from(new Set(tipsPa)).slice(0, 3)
		}
	};
}
function getTongueLightingLabel(status, lang) {
	return {
		good: {
			en: "Good daylight tone for review — still confirm visually below",
			hi: "रोशनी उपयुक्त है — फिर भी नीचे अपने नेत्रों से पुष्टि करें",
			pa: "ਰੋਸ਼ਨੀ ਠੀਕ ਹੈ — ਫਿਰ ਵੀ ਹੇਠਾਂ ਆਪਣੀ ਅੱਖੀਂ ਪੁਸ਼ਟੀ ਕਰੋ"
		},
		dark: {
			en: "Photo looks dim — please select visible tongue coating manually below",
			hi: "फोटो में रोशनी कम है — कृपया जीभ का रंग नीचे मैन्युअल रूप से चुनें",
			pa: "ਫੋਟੋ ਵਿੱਚ ਰੋਸ਼ਨੀ ਘੱਟ ਹੈ — ਕਿਰਪਾ ਕਰਕੇ ਹੇਠਾਂ ਖੁਦ ਚੁਣੋ"
		},
		bright: {
			en: "Photo is overexposed — verify true coating color manually below",
			hi: "फोटो अधिक चमकदार है — सही रंग की पुष्टि नीचे मैन्युअल रूप से करें",
			pa: "ਫੋਟੋ ਜ਼ਿਆਦਾ ਚਮਕਦਾਰ ਹੈ — ਸਹੀ ਰੰਗ ਹੇਠਾਂ ਖੁਦ ਚੁਣੋ"
		}
	}[status][lang];
}
//#endregion
//#region src/components/TongueDiagnosisStudio.tsx
var TongueDiagnosisStudio = ({ lang, onNavigateVault, onOpenAssistantWithContext, playChime }) => {
	const [photoDataUrl, setPhotoDataUrl] = (0, import_react.useState)(null);
	const [cameraOpen, setCameraOpen] = (0, import_react.useState)(false);
	const [isScanning, setIsScanning] = (0, import_react.useState)(false);
	const [metrics, setMetrics] = (0, import_react.useState)(null);
	const [selectedSigns, setSelectedSigns] = (0, import_react.useState)([]);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [savedNotice, setSavedNotice] = (0, import_react.useState)(false);
	const [isSpeaking, setIsSpeaking] = (0, import_react.useState)(false);
	const fileInputRef = (0, import_react.useRef)(null);
	const selfieInputRef = (0, import_react.useRef)(null);
	const videoRef = (0, import_react.useRef)(null);
	const streamRef = (0, import_react.useRef)(null);
	const stopCamera = () => {
		if (streamRef.current) {
			streamRef.current.getTracks().forEach((tr) => tr.stop());
			streamRef.current = null;
		}
		setCameraOpen(false);
	};
	(0, import_react.useEffect)(() => {
		return () => {
			stopCamera();
			stopTts();
		};
	}, []);
	const t = {
		en: {
			heading: "Tongue Diagnosis Studio (जिह्वा परीक्षण)",
			sub: "Dr. W.H. Schüssler verified tongue coating guide · 100% offline photo or visual check",
			uploadBtn: "Upload Tongue Photo",
			cameraBtn: "Take Tongue Selfie",
			captureBtn: "Snap Selfie",
			cancelBtn: "Cancel",
			clearBtn: "Clear",
			tips: "Best view: Natural daylight · Gently extend tongue · Avoid right after tea, turmeric, coffee, or colored candy.",
			selectTitle: "Confirm what you clearly see on your tongue",
			selectSub: "No medicine is shown until at least 1 real tongue sign is confirmed. Tap one or more indicators below:",
			noSignTitle: "No Tongue Sign Confirmed Yet",
			noSignBody: "Please observe your tongue in natural daylight and tap matching coatings or textures above to view authentic Schüssler tissue salt matches.",
			topSalts: "Matched Dr. Schüssler Tissue Salts",
			primary: "Primary Match",
			supportive: "Supportive",
			bcs: "Relevant Bio-Combinations",
			diet: "Supportive Diet & Hygiene",
			viewPothi: "Open in Pothi",
			saveJournal: "Save to Wellness Journal",
			saved: "Saved to Journal",
			askAssistant: "Ask Veda Assistant",
			offlineBadge: "100% Offline Analysis",
			scanning: "Checking tongue coating colors locally...",
			invalidFile: "Please select a valid photo (JPG, PNG, WebP).",
			camError: "Camera unavailable or permission denied. Please use Upload Tongue Photo."
		},
		hi: {
			heading: "जिह्वा परीक्षण स्टूडियो (Tongue Diagnosis)",
			sub: "डॉ. शूस्लर द्वारा सत्यापित जीभ लेप विज्ञान · 100% ऑफलाइन फोटो या प्रत्यक्ष मिलान",
			uploadBtn: "जीभ का फोटो अपलोड करें",
			cameraBtn: "जीभ की सेल्फी लें",
			captureBtn: "सेल्फी खींचें",
			cancelBtn: "रद्द करें",
			clearBtn: "हटाएं",
			tips: "सही जांच हेतु: प्राकृतिक दिन की रोशनी · जीभ सामान्य रूप से बाहर निकालें · चाय, कॉफी, हल्दी या पान खाने के तुरंत बाद जांच न करें।",
			selectTitle: "अपनी जीभ पर स्पष्ट दिखने वाले संकेतों की पुष्टि करें",
			selectSub: "जब तक कम से कम १ वास्तविक संकेत न चुना जाए, कोई अनुमानित दवा नहीं दिखाई जाएगी:",
			noSignTitle: "अभी कोई जिह्वा संकेत पुष्ट नहीं है",
			noSignBody: "कृपया प्राकृतिक रोशनी में दर्पण देखकर ऊपर दिए गए सही लेप/बनावट को चुनें। तभी प्रामाणिक डॉ. शूस्लर लवण मिलान दिखेगा।",
			topSalts: "मेल खाने वाले डॉ. शूस्लर लवण",
			primary: "प्रमुख मिलान",
			supportive: "सहायक",
			bcs: "उपयुक्त बायो-कॉम्बिनेशन",
			diet: "सहायक आहार व स्वच्छता",
			viewPothi: "पोथी में देखें",
			saveJournal: "दैनिकी में सहेजें",
			saved: "दैनिकी में सहेजा गया",
			askAssistant: "वेद सहायक से पूछें",
			offlineBadge: "100% ऑफलाइन विश्लेषण",
			scanning: "जीभ के रंग व परत की स्थानीय जांच हो रही है...",
			invalidFile: "कृपया सही फोटो फाइल (JPG, PNG, WebP) चुनें।",
			camError: "कैमरा उपलब्ध नहीं है। कृपया फोटो अपलोड करें विकल्प चुनें।"
		},
		pa: {
			heading: "ਜੀਭ ਜਾਂਚ ਸਟੂਡੀਓ (Tongue Diagnosis)",
			sub: "ਡਾ. ਸ਼ੂਸਲਰ ਪ੍ਰਮਾਣਿਤ ਜੀਭ ਪਰਤ ਵਿਗਿਆਨ · 100% ਆਫ਼ਲਾਈਨ ਫੋਟੋ ਜਾਂ ਸਿੱਧਾ ਮਿਲਾਣ",
			uploadBtn: "ਜੀਭ ਦੀ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ",
			cameraBtn: "ਜੀਭ ਦੀ ਸੈਲਫੀ ਲਓ",
			captureBtn: "ਸੈਲਫੀ ਖਿੱਚੋ",
			cancelBtn: "ਰੱਦ ਕਰੋ",
			clearBtn: "ਹਟਾਓ",
			tips: "ਸਹੀ ਜਾਂਚ ਲਈ: ਕੁਦਰਤੀ ਰੋਸ਼ਨੀ · ਚਾਹ, ਕੌਫੀ ਜਾਂ ਹਲਦੀ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਜਾਂਚ ਨਾ ਕਰੋ।",
			selectTitle: "ਆਪਣੀ ਜੀਭ ਤੇ ਸਾਫ਼ ਦਿਸਣ ਵਾਲੇ ਸੰਕੇਤਾਂ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ",
			selectSub: "ਜਦੋਂ ਤੱਕ ਘੱਟੋ-ਘੱਟ 1 ਅਸਲੀ ਸੰਕੇਤ ਨਹੀਂ ਚੁਣਿਆ ਜਾਂਦਾ, ਕੋਈ ਦਵਾਈ ਨਹੀਂ ਦਿਖਾਈ ਜਾਵੇਗੀ:",
			noSignTitle: "ਹਾਲੇ ਕੋਈ ਜੀਭ ਸੰਕੇਤ ਪੁਸ਼ਟ ਨਹੀਂ ਹੋਇਆ",
			noSignBody: "ਕਿਰਪਾ ਕਰਕੇ ਸ਼ੀਸ਼ੇ ਵਿੱਚ ਦੇਖ ਕੇ ਉੱਪਰ ਦਿੱਤੇ ਲੱਛਣ ਚੁਣੋ।",
			topSalts: "ਮੇਲ ਖਾਂਦੇ ਡਾ. ਸ਼ੂਸਲਰ ਲੂਣ",
			primary: "ਮੁੱਖ ਮੇਲ",
			supportive: "ਸਹਾਇਕ",
			bcs: "ਢੁਕਵੇਂ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ",
			diet: "ਸਹਾਇਕ ਖੁਰਾਕ ਤੇ ਸਫਾਈ",
			viewPothi: "ਪੋਥੀ ਚ ਦੇਖੋ",
			saveJournal: "ਡਾਇਰੀ ਚ ਸੇਵ ਕਰੋ",
			saved: "ਸੇਵ ਹੋ ਗਿਆ",
			askAssistant: "ਵੇਦ ਸਹਾਇਕ ਨੂੰ ਪੁੱਛੋ",
			offlineBadge: "100% ਆਫ਼ਲਾਈਨ ਜਾਂਚ",
			scanning: "ਜੀਭ ਦੇ ਰੰਗ ਦੀ ਲੋਕਲ ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ...",
			invalidFile: "ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਫੋਟੋ ਚੁਣੋ (JPG, PNG, WebP)।",
			camError: "ਕੈਮਰਾ ਉਪਲਬਧ ਨਹੀਂ ਹੈ। ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ ਵਰਤੋ।"
		}
	}[lang];
	const report = (0, import_react.useMemo)(() => buildTongueDiagnosisReport(selectedSigns, metrics), [selectedSigns, metrics]);
	const handleToggleSign = (id) => {
		setSavedNotice(false);
		setSelectedSigns((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
		playChime?.();
	};
	const runScan = async (dataUrl) => {
		setIsScanning(true);
		setErrorMsg(null);
		setSavedNotice(false);
		try {
			const res = await analyzeTongueImageOffline(dataUrl);
			setMetrics(res.metrics);
			setSelectedSigns(res.suggestedSignIds);
			playChime?.();
		} catch {
			setErrorMsg(t.invalidFile);
		} finally {
			setIsScanning(false);
		}
	};
	const handleFileChange = (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		if (!file.type.startsWith("image/")) {
			setErrorMsg(t.invalidFile);
			return;
		}
		const reader = new FileReader();
		reader.onload = async () => {
			if (typeof reader.result === "string") {
				stopCamera();
				setPhotoDataUrl(reader.result);
				await runScan(reader.result);
			}
		};
		reader.readAsDataURL(file);
	};
	const handleOpenCamera = async () => {
		setErrorMsg(null);
		if (!navigator.mediaDevices?.getUserMedia) {
			selfieInputRef.current?.click();
			return;
		}
		try {
			const stream = await navigator.mediaDevices.getUserMedia({
				video: {
					facingMode: "user",
					width: { ideal: 640 },
					height: { ideal: 640 }
				},
				audio: false
			});
			streamRef.current = stream;
			setCameraOpen(true);
			setTimeout(() => {
				if (videoRef.current) {
					videoRef.current.srcObject = stream;
					videoRef.current.play().catch(() => {});
				}
			}, 60);
		} catch {
			selfieInputRef.current?.click();
		}
	};
	const handleCapture = async () => {
		const video = videoRef.current;
		if (!video || video.videoWidth === 0) return;
		const canvas = document.createElement("canvas");
		canvas.width = Math.min(640, video.videoWidth);
		canvas.height = Math.round(video.videoHeight / video.videoWidth * canvas.width);
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.translate(canvas.width, 0);
		ctx.scale(-1, 1);
		ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
		const dataUrl = canvas.toDataURL("image/jpeg", .86);
		stopCamera();
		setPhotoDataUrl(dataUrl);
		await runScan(dataUrl);
	};
	const handleClear = () => {
		stopCamera();
		stopTts();
		setIsSpeaking(false);
		setPhotoDataUrl(null);
		setMetrics(null);
		setSelectedSigns([]);
		setErrorMsg(null);
		setSavedNotice(false);
	};
	const handleToggleSpeak = () => {
		if (isSpeaking) {
			stopTts();
			setIsSpeaking(false);
			return;
		}
		const saltNames = report.topSalts.map((s) => TISSUE_SALTS.find((ts) => ts.id === s.saltId)?.latinName || s.saltId).join(", ");
		const text = `${report.summary[lang]} ${saltNames ? `${t.topSalts}: ${saltNames}.` : ""} ${report.dietTips[lang].join(" ")}`;
		setIsSpeaking(true);
		if (!speakText(text, lang, {
			onEnd: () => setIsSpeaking(false),
			onError: () => setIsSpeaking(false)
		})) setIsSpeaking(false);
	};
	const handleSaveToJournal = async () => {
		if (!report.hasEvidence || report.topSalts.length === 0) return;
		try {
			const { patientName, age, gender, prakriti } = resolvePatientDemographics(lang);
			const primarySalt = report.topSalts[0];
			const bcPrefix = lang === "hi" ? "बायो-कॉम्बिनेशन" : lang === "pa" ? "ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ" : "Bio-Combination";
			const bcEmpty = lang === "hi" ? "कोई नहीं" : lang === "pa" ? "ਕੋਈ ਨਹੀਂ" : "None";
			const saltSummary = report.topSalts.map((s) => formatSaltLabel(s.saltId, lang, s.role)).join(", ");
			const entry = {
				id: "tongue_scan_" + Date.now(),
				patientName,
				age,
				gender,
				primaryComplaint: buildTongueComplaintText(selectedSigns, (id) => TONGUE_SIGNS.find((s) => s.id === id)?.shortLabel[lang] || id, lang),
				saltId: primarySalt.saltId,
				potency: "6X",
				frequency: formatFrequencyForLang("TDS (3 times daily)", lang),
				dosageInstructions: lang === "hi" ? "४ गोलियां गुनगुने पानी में घोलकर (शिशुओं हेतु पूर्णतः पानी में घोलें)" : lang === "pa" ? "4 ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ (ਬੱਚਿਆਂ ਲਈ ਪੂਰੀ ਤਰ੍ਹਾਂ ਘੋਲੋ)" : "4 tablets dissolved in warm water (fully dissolve for children)",
				followUpNotes: `${saltSummary} | ${bcPrefix}: ${report.bioCombinations.join(", ") || bcEmpty}`,
				consultationDate: (/* @__PURE__ */ new Date()).toLocaleDateString(lang === "hi" ? "hi-IN" : lang === "pa" ? "pa-IN" : "en-US", {
					year: "numeric",
					month: "short",
					day: "numeric"
				}),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
				prakriti,
				customClinicalNotes: report.summary[lang]
			};
			const existing = await loadSecureNotebook() || [];
			await saveSecureNotebook([entry, ...existing]);
			setSavedNotice(true);
			playChime?.();
			setTimeout(() => setSavedNotice(false), 3e3);
		} catch {}
	};
	const handleAskAssistant = () => {
		if (!onOpenAssistantWithContext || !report.hasEvidence) return;
		const signText = selectedSigns.map((id) => TONGUE_SIGNS.find((s) => s.id === id)?.shortLabel[lang] || id).join(", ");
		const saltNames = report.topSalts.slice(0, 2).map((s) => TISSUE_SALTS.find((ts) => ts.id === s.saltId)?.latinName || s.saltId).join(", ");
		onOpenAssistantWithContext(lang === "hi" ? `मेरी जीभ परीक्षण में ये संकेत दिखे हैं: ${signText}। सुझाए गए लवण: ${saltNames}। कृपया आगे का मार्गदर्शन बताएं।` : lang === "pa" ? `ਮੇਰੀ ਜੀਭ ਜਾਂਚ ਵਿੱਚ ਇਹ ਸੰਕੇਤ ਮਿਲੇ ਹਨ: ${signText}। ਸੁਝਾਏ ਲੂਣ: ${saltNames}। ਕਿਰਪਾ ਕਰਕੇ ਸਲਾਹ ਦਿਓ।` : `My tongue diagnosis showed: ${signText}. Suggested salts: ${saltNames}. Please guide me further.`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": t.heading,
		className: "rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-4 sm:p-5 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmergencySafetyBanner, {
				lang,
				compact: true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-color)] pb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-base sm:text-lg font-bold font-serif text-[var(--text-main)]",
					children: t.heading
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[var(--text-muted)] mt-0.5",
					children: t.sub
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.offlineBadge })]
					}), (photoDataUrl || selectedSigns.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleClear,
						className: "min-h-[38px] px-2.5 rounded-xl bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center gap-1 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.clearBtn })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: fileInputRef,
				type: "file",
				accept: "image/*",
				onChange: handleFileChange,
				className: "hidden"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: selfieInputRef,
				type: "file",
				accept: "image/*",
				capture: "user",
				onChange: handleFileChange,
				className: "hidden"
			}),
			errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3 rounded-2xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0 mt-0.5 text-rose-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
			}),
			!cameraOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-12 gap-3 items-center",
				children: [photoDataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-4 relative rounded-2xl overflow-hidden border border-[var(--border-color)] aspect-[4/3] bg-black/5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: photoDataUrl,
						alt: "Tongue observation portrait",
						referrerPolicy: "no-referrer",
						className: "w-full h-full object-cover"
					}), isScanning && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute inset-0 bg-black/55 flex flex-col items-center justify-center text-white gap-1.5 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 animate-spin text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.scanning })]
					})]
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: photoDataUrl ? "md:col-span-8 space-y-2" : "md:col-span-12 space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => fileInputRef.current?.click(),
								className: "min-h-[46px] px-4 py-2 rounded-2xl bg-[var(--accent-primary)] text-white text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.uploadBtn })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleOpenCamera,
								className: "min-h-[46px] px-4 py-2 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4 text-amber-700 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.cameraBtn })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-[var(--text-muted)] leading-relaxed",
							children: t.tips
						}),
						metrics && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-medium text-amber-800 dark:text-amber-300",
							children: getTongueLightingLabel(metrics.lightingStatus, lang)
						})
					]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-sm mx-auto space-y-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative rounded-2xl overflow-hidden bg-black aspect-[4/3] border border-amber-400/40",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							ref: videoRef,
							playsInline: true,
							muted: true,
							autoPlay: true,
							className: "w-full h-full object-cover -scale-x-100"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 320 240",
							className: "absolute inset-0 w-full h-full pointer-events-none",
							"aria-hidden": "true",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
								cx: "160",
								cy: "128",
								rx: "68",
								ry: "82",
								fill: "none",
								stroke: "#FCD34D",
								strokeWidth: "2.2",
								strokeDasharray: "6 5"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: "160",
								y1: "60",
								x2: "160",
								y2: "196",
								stroke: "#FCD34D",
								strokeOpacity: "0.45",
								strokeWidth: "1",
								strokeDasharray: "4 4"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute bottom-0 inset-x-0 px-3 py-1.5 bg-gradient-to-t from-black/80 to-transparent text-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-white/95",
								children: t.tips
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleCapture,
						className: "min-h-[46px] rounded-2xl bg-[var(--accent-primary)] text-white text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.captureBtn })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: stopCamera,
						className: "min-h-[46px] rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.cancelBtn })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2.5 pt-2 border-t border-[var(--border-color)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "text-sm font-bold font-serif text-[var(--text-main)]",
					children: t.selectTitle
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[var(--text-muted)] mt-0.5",
					children: t.selectSub
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2",
					children: TONGUE_SIGNS.map((sign) => {
						const active = selectedSigns.includes(sign.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleToggleSign(sign.id),
							className: `p-3 rounded-2xl text-left border transition-all cursor-pointer flex flex-col gap-1.5 ${active ? "bg-amber-500/15 border-amber-600 ring-1 ring-amber-500/40" : "bg-[var(--bg-card-sub)] border-[var(--border-color)] hover:border-amber-400"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "w-4 h-4 rounded-full border border-black/20 shrink-0",
										style: { backgroundColor: sign.swatchHex },
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold text-[var(--text-main)] leading-snug",
										children: sign.shortLabel[lang]
									})]
								}), active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[var(--text-muted)] leading-relaxed",
								children: sign.appearance[lang]
							})]
						}, sign.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3 pt-3 border-t border-[var(--border-color)]",
				children: !report.hasEvidence ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-900 dark:text-amber-200 space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-bold",
						children: t.noSignTitle
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "leading-relaxed",
						children: t.noSignBody
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-[var(--text-main)] leading-relaxed",
								children: report.summary[lang]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleToggleSpeak,
								className: "shrink-0 min-h-[38px] min-w-[38px] rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-center justify-center cursor-pointer",
								"aria-label": "Read aloud",
								children: isSpeaking ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4 text-rose-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-amber-700 dark:text-amber-400" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-bold font-serif text-[var(--text-main)]",
								children: t.topSalts
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: report.topSalts.map((m) => {
									const salt = TISSUE_SALTS.find((s) => s.id === m.saltId);
									if (!salt) return null;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex flex-col gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start gap-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-11 h-11 rounded-xl p-1 bg-white/90 border border-amber-500/20 shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SaltImage, {
														src: salt.svgPath,
														alt: salt.latinName,
														formula: salt.chemicalFormula,
														saltNumber: salt.number,
														themeColor: salt.themeColor
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0 flex-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "text-[11px] text-[var(--text-muted)]",
															children: [
																m.role === "primary" ? t.primary : t.supportive,
																" · #",
																salt.number
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-sm font-bold font-serif text-[var(--text-main)] truncate",
															children: salt.latinName
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-[11px] text-[var(--text-muted)] truncate",
															children: salt.commonName[lang]
														})
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[var(--text-main)] leading-relaxed",
												children: m.reason[lang]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => onNavigateVault("pothi", salt.id),
												className: "self-start text-xs font-semibold text-[var(--accent-primary)] hover:underline flex items-center gap-1 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.viewPothi })]
											})
										]
									}, m.saltId);
								})
							})]
						}),
						report.bioCombinations.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 pt-2 border-t border-[var(--border-color)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-bold font-serif text-[var(--text-main)]",
								children: t.bcs
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: report.bioCombinations.map((code) => {
									const bc = BIO_COMBINATIONS.find((x) => x.code === code);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onNavigateVault("biocombinations"),
										className: "px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-main)] flex items-center gap-1.5 cursor-pointer hover:border-amber-500",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-3.5 h-3.5 text-amber-700 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [code, bc ? ` · ${bc.title[lang]}` : ""] })]
									}, code);
								})
							})]
						}),
						report.dietTips[lang].length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1 pt-2 border-t border-[var(--border-color)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-xs font-bold text-[var(--text-main)]",
								children: t.diet
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "list-disc list-inside text-xs text-[var(--text-muted)] space-y-0.5",
								children: report.dietTips[lang].map((tip, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: tip }, i))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row gap-2.5 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleSaveToJournal,
								className: `flex-1 min-h-[46px] px-4 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer ${savedNotice ? "bg-emerald-700 text-white" : "bg-[var(--accent-primary)] text-white"}`,
								children: [savedNotice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPlus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: savedNotice ? t.saved : t.saveJournal })]
							}), onOpenAssistantWithContext && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleAskAssistant,
								className: "flex-1 min-h-[46px] px-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareHeart, { className: "w-4 h-4 text-amber-700 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.askAssistant })]
							})]
						})
					]
				})
			})
		]
	});
};
//#endregion
//#region src/utils/offlineLabReportParser.ts
var BIOMARKER_RULES = [
	{
		id: "hemoglobin",
		label: {
			en: "Hemoglobin (Hb)",
			hi: "हीमोग्लोबिन (Hb)",
			pa: "ਹੀਮੋਗਲੋਬਿਨ (Hb)"
		},
		regex: /\b(?:hemoglobin|haemoglobin|hgb|hb)\b[^\d\n]{0,20}(\d{1,2}(?:\.\d{1,2})?)/i,
		unit: "g/dL",
		refText: "12.0 – 16.5 g/dL",
		lowThreshold: 12,
		highThreshold: 17.5,
		lowExplain: {
			en: "Lower hemoglobin suggests reduced oxygen-carrying capacity (possible anemia/fatigue). Evaluate cause with your doctor.",
			hi: "कम हीमोग्लोबिन खून में ऑक्सीजन वहन क्षमता की कमी (एनीमिया/थकान) का संकेत देता है। डॉक्टर से कारण जानें।",
			pa: "ਘੱਟ ਹੀਮੋਗਲੋਬਿਨ ਖੂਨ ਵਿੱਚ ਆਕਸੀਜਨ ਦੀ ਕਮੀ/ਕਮਜ਼ੋਰੀ ਦਾ ਸੰਕੇਤ ਹੈ। ਡਾਕਟਰ ਨਾਲ ਜਾਂਚ ਕਰਵਾਓ।"
		},
		highExplain: {
			en: "Elevated hemoglobin can relate to dehydration or other conditions. Review with your physician.",
			hi: "बढ़ा हुआ हीमोग्लोबिन पानी की कमी या अन्य कारणों से हो सकता है। डॉक्टर को दिखाएं।",
			pa: "ਵਧਿਆ ਹੀਮੋਗਲੋਬਿਨ ਪਾਣੀ ਦੀ ਕਮੀ ਜਾਂ ਹੋਰ ਕਾਰਨਾਂ ਕਰਕੇ ਹੋ ਸਕਦਾ ਹੈ। ਡਾਕਟਰ ਨੂੰ ਦਿਖਾਓ।"
		},
		normalExplain: {
			en: "Within typical adult reference range.",
			hi: "सामान्य वयस्क सीमा के भीतर है।",
			pa: "ਆਮ ਵਧੀਆ ਸੀਮਾ ਦੇ ਅੰਦਰ ਹੈ।"
		},
		lowSalts: ["ferr-phos", "calc-phos"],
		highSalts: ["nat-mur"],
		lowBCs: ["BC-1"],
		highBCs: [],
		lowTip: {
			en: "Iron-rich foods (dates, spinach, lentils) paired with Vitamin C; avoid tea immediately after meals.",
			hi: "पालक, खजूर, दाल व विटामिन-सी युक्त आहार लें; भोजन के तुरंत बाद चाय न पिएं।",
			pa: "ਪਾਲਕ, ਖਜੂਰ, ਦਾਲਾਂ ਤੇ ਵਿਟਾਮਿਨ-ਸੀ ਲਓ; ਖਾਣੇ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਚਾਹ ਨਾ ਪੀਓ।"
		},
		highTip: {
			en: "Maintain steady daily hydration and follow doctor guidance.",
			hi: "दिन भर पर्याप्त स्वच्छ जल पिएं और चिकित्सक से परामर्श करें।",
			pa: "ਦਿਨ ਭਰ ਲੋੜੀਂਦਾ ਪਾਣੀ ਪੀਓ ਅਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।"
		}
	},
	{
		id: "wbc",
		label: {
			en: "WBC / Total Leucocyte Count",
			hi: "WBC (श्वेत रक्त कणिकाएं)",
			pa: "WBC (ਚਿੱਟੇ ਖੂਨ ਸੈੱਲ)"
		},
		regex: /\b(?:wbc|tlc|total\s+leucocyte|white\s+blood)\b[^\d\n]{0,20}(\d{3,6}|\d{1,2}\.\d)/i,
		unit: "/µL",
		refText: "4,000 – 11,000 /µL",
		lowThreshold: 4e3,
		highThreshold: 11e3,
		lowExplain: {
			en: "Low WBC may indicate lower immune defense or viral recovery. Consult your doctor.",
			hi: "कम WBC रोग-प्रतिरोधक क्षमता की कमी या वायरल प्रभाव दर्शा सकता है। डॉक्टर से मिलें।",
			pa: "ਘੱਟ WBC ਇਮਿਊਨਿਟੀ ਕਮੀ ਜਾਂ ਵਾਇਰਲ ਅਸਰ ਦਰਸਾ ਸਕਦਾ ਹੈ। ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ।"
		},
		highExplain: {
			en: "High WBC frequently points to infection or inflammation. Never ignore fever/pain—see a doctor.",
			hi: "बढ़ा हुआ WBC प्रायः संक्रमण या सूजन का संकेत होता है। डॉक्टर से तुरंत जांच कराएं।",
			pa: "ਵਧਿਆ WBC ਇਨਫੈਕਸ਼ਨ ਜਾਂ ਸੋਜ ਦਾ ਸੰਕੇਤ ਹੋ ਸਕਦਾ ਹੈ। ਡਾਕਟਰ ਨਾਲ ਜਾਂਚ ਕਰਵਾਓ।"
		},
		normalExplain: {
			en: "Within typical adult reference range.",
			hi: "सामान्य सीमा के भीतर है।",
			pa: "ਆਮ ਸੀਮਾ ਦੇ ਅੰਦਰ ਹੈ।"
		},
		lowSalts: ["kali-phos", "calc-phos"],
		highSalts: ["ferr-phos", "kali-mur"],
		lowBCs: ["BC-28"],
		highBCs: ["BC-11"],
		lowTip: {
			en: "Prioritize rest, warm cooked nutritious meals, and physician follow-up.",
			hi: "विश्राम, ताजा पौष्टिक आहार और डॉक्टर की सलाह का पालन करें।",
			pa: "ਆਰਾਮ, ਤਾਜ਼ਾ ਪੌਸ਼ਟਿਕ ਖੁਰਾਕ ਅਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।"
		},
		highTip: {
			en: "Seek prompt medical evaluation to rule out bacterial or acute infection.",
			hi: "संक्रमण के सटीक उपचार हेतु डॉक्टर से परामर्श अवश्य लें।",
			pa: "ਇਨਫੈਕਸ਼ਨ ਦੇ ਸਹੀ ਇਲਾਜ ਲਈ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।"
		}
	},
	{
		id: "platelets",
		label: {
			en: "Platelet Count",
			hi: "प्लेटलेट काउंट",
			pa: "ਪਲੇਟਲੈਟ ਕਾਊਂਟ"
		},
		regex: /\b(?:platelet|platelets|plt)\b[^\d\n]{0,20}(\d{2,3}(?:,\d{3})?|\d\.\d{1,2})/i,
		unit: "cells/µL",
		refText: "150,000 – 450,000",
		lowThreshold: 15e4,
		highThreshold: 45e4,
		lowExplain: {
			en: "Low platelets carry bleeding risk and require urgent physician monitoring—especially with fever.",
			hi: "कम प्लेटलेट्स में रक्तस्राव का जोखिम रहता है—विशेषकर बुखार होने पर तुरंत डॉक्टर की निगरानी आवश्यक है।",
			pa: "ਘੱਟ ਪਲੇਟਲੈਟਸ ਵਿੱਚ ਖੂਨ ਵਗਣ ਦਾ ਖਤਰਾ ਹੋ ਸਕਦਾ ਹੈ—ਡਾਕਟਰ ਦੀ ਤੁਰੰਤ ਨਿਗਰਾਨੀ ਜ਼ਰੂਰੀ ਹੈ।"
		},
		highExplain: {
			en: "Elevated platelets can occur with inflammation or iron deficiency. Review with your doctor.",
			hi: "बढ़े प्लेटलेट्स सूजन या आयरन कमी में दिख सकते हैं। डॉक्टर से जांच कराएं।",
			pa: "ਵਧੇ ਪਲੇਟਲੈਟਸ ਸੋਜ ਜਾਂ ਆਇਰਨ ਕਮੀ ਕਾਰਨ ਹੋ ਸਕਦੇ ਹਨ। ਡਾਕਟਰ ਨੂੰ ਦਿਖਾਓ।"
		},
		normalExplain: {
			en: "Within typical reference range.",
			hi: "सामान्य सीमा के भीतर है।",
			pa: "ਆਮ ਸੀਮਾ ਦੇ ਅੰਦਰ ਹੈ।"
		},
		lowSalts: ["ferr-phos", "kali-phos"],
		highSalts: ["ferr-phos"],
		lowBCs: ["BC-28"],
		highBCs: [],
		lowTip: {
			en: "Hydrate well and strictly follow hospital/physician monitoring.",
			hi: "अच्छी तरह तरल पदार्थ लें और चिकित्सक की निगरानी का कड़ाई से पालन करें।",
			pa: "ਲੋੜੀਂਦਾ ਤਰਲ ਲਓ ਅਤੇ ਡਾਕਟਰ ਦੀ ਨਿਗਰਾਨੀ ਵਿੱਚ ਰਹੋ।"
		},
		highTip: {
			en: "Consult your physician for follow-up blood count evaluation.",
			hi: "पुनः जांच हेतु अपने चिकित्सक से सलाह लें।",
			pa: "ਦੁਬਾਰਾ ਜਾਂਚ ਲਈ ਆਪਣੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।"
		}
	},
	{
		id: "glucose_fasting",
		label: {
			en: "Fasting Blood Glucose",
			hi: "फास्टिंग ब्लड शुगर",
			pa: "ਖਾਲੀ ਪੇਟ ਸ਼ੂਗਰ (FBS)"
		},
		regex: /\b(?:fasting\s*(?:blood\s*)?(?:sugar|glucose)|fbs)\b[^\d\n]{0,20}(\d{2,3}(?:\.\d)?)/i,
		unit: "mg/dL",
		refText: "70 – 99 mg/dL",
		lowThreshold: 70,
		highThreshold: 100,
		lowExplain: {
			en: "Low blood sugar can cause dizziness/sweating. Eat a safe glucose source and inform your doctor.",
			hi: "कम ब्लड शुगर से चक्कर/पसीना आ सकता है। तुरंत चिकित्सक से संपर्क करें।",
			pa: "ਘੱਟ ਸ਼ੂਗਰ ਨਾਲ ਚੱਕਰ/ਪਸੀਨਾ ਆ ਸਕਦਾ ਹੈ। ਤੁਰੰਤ ਡਾਕਟਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।"
		},
		highExplain: {
			en: "Above optimal fasting glucose (prediabetes/diabetes range). Follow prescribed medical care.",
			hi: "बढ़ी हुई फास्टिंग शुगर—डॉक्टर की निर्धारित दवा व आहार परामर्श का पालन अवश्य करें।",
			pa: "ਵਧੀ ਹੋਈ ਸ਼ੂਗਰ—ਡਾਕਟਰ ਦੀ ਦਵਾਈ ਤੇ ਖੁਰਾਕ ਨਿਯਮਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ।"
		},
		normalExplain: {
			en: "Within normal fasting range.",
			hi: "सामान्य फास्टिंग सीमा के भीतर है।",
			pa: "ਆਮ ਸੀਮਾ ਦੇ ਅੰਦਰ ਹੈ।"
		},
		lowSalts: ["kali-phos"],
		highSalts: [
			"nat-sulph",
			"nat-phos",
			"kali-phos"
		],
		lowBCs: [],
		highBCs: ["BC-7"],
		lowTip: {
			en: "Maintain regular balanced meal intervals.",
			hi: "समय पर संतुलित भोजन लें।",
			pa: "ਸਮੇਂ ਸਿਰ ਸੰਤੁਲਿਤ ਭੋਜਨ ਲਓ।"
		},
		highTip: {
			en: "Daily 30-min walking, high-fiber veggies, low refined sugar; never stop prescribed diabetes meds.",
			hi: "प्रतिदिन ३० मिनट पैदल चलना, रेशेदार सब्जियां व कम चीनी; शुगर की दवा कभी बंद न करें।",
			pa: "ਰੋਜ਼ਾਨਾ 30 ਮਿੰਟ ਸੈਰ, ਫਾਈਬਰ ਵਾਲਾ ਭੋਜਨ ਤੇ ਘੱਟ ਮਿੱਠਾ; ਡਾਕਟਰ ਦੀ ਦਵਾਈ ਨਾ ਰੋਕੋ।"
		}
	},
	{
		id: "hba1c",
		label: {
			en: "HbA1c (3-Month Sugar)",
			hi: "HbA1c (३ माह का औसत शुगर)",
			pa: "HbA1c (3 ਮਹੀਨੇ ਦੀ ਸ਼ੂਗਰ)"
		},
		regex: /\bhba1c\b[^\d\n]{0,20}(\d{1,2}(?:\.\d{1,2})?)/i,
		unit: "%",
		refText: "< 5.7 %",
		highThreshold: 5.7,
		lowExplain: {
			en: "",
			hi: "",
			pa: ""
		},
		highExplain: {
			en: "HbA1c of 5.7%+ signals elevated 3-month glucose average. Review treatment plan with your doctor.",
			hi: "५.७% से अधिक HbA1c पिछले ३ माह में बढ़े औसत शुगर स्तर को दर्शाता है। डॉक्टर से मिलें।",
			pa: "5.7% ਤੋਂ ਵੱਧ HbA1c ਪਿਛਲੇ 3 ਮਹੀਨਿਆਂ ਦੀ ਵਧੀ ਔਸਤ ਸ਼ੂਗਰ ਦੱਸਦਾ ਹੈ।"
		},
		normalExplain: {
			en: "Within normal long-term glucose range.",
			hi: "सामान्य सीमा के भीतर है।",
			pa: "ਆਮ ਸੀਮਾ ਦੇ ਅੰਦਰ ਹੈ।"
		},
		lowSalts: [],
		highSalts: [
			"nat-sulph",
			"nat-phos",
			"kali-phos"
		],
		lowBCs: [],
		highBCs: ["BC-7"],
		lowTip: {
			en: "",
			hi: "",
			pa: ""
		},
		highTip: {
			en: "Consistent meal timing, fiber intake, stress relief, and doctor-guided medication.",
			hi: "नियमित भोजन, फाइबर, तनाव नियंत्रण व डॉक्टर के निर्देशों का पालन करें।",
			pa: "ਨਿਯਮਤ ਖੁਰਾਕ, ਫਾਈਬਰ, ਤਣਾਅ ਘਟਾਉਣਾ ਅਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ।"
		}
	},
	{
		id: "uric_acid",
		label: {
			en: "Uric Acid",
			hi: "यूरिक एसिड",
			pa: "ਯੂਰਿਕ ਐਸਿਡ"
		},
		regex: /\buric\s*acid\b[^\d\n]{0,20}(\d{1,2}(?:\.\d{1,2})?)/i,
		unit: "mg/dL",
		refText: "3.5 – 7.0 mg/dL",
		lowThreshold: 2.5,
		highThreshold: 7,
		lowExplain: {
			en: "Slightly low; usually benign unless advised otherwise.",
			hi: "हल्का कम है; आमतौर पर सामान्य होता है।",
			pa: "ਹਲਕਾ ਘੱਟ ਹੈ; ਆਮ ਤੌਰ ਤੇ ਚਿੰਤਾ ਦੀ ਗੱਲ ਨਹੀਂ।"
		},
		highExplain: {
			en: "Elevated uric acid can trigger joint pain/gout and kidney stones. Supports classic Natrum Phos study.",
			hi: "बढ़ा यूरिक एसिड जोड़ों में दर्द/गाउट कर सकता है। यह पारंपरिक रूप से नैट्रम फॉस अध्ययन से जुड़ा है।",
			pa: "ਵਧਿਆ ਯੂਰਿਕ ਐਸਿਡ ਜੋੜਾਂ ਦੇ ਦਰਦ/ਗਠੀਏ ਦਾ ਕਾਰਨ ਬਣ ਸਕਦਾ ਹੈ (ਨੈਟਰਮ ਫ਼ਾਸ ਸਹਾਇਕ)।"
		},
		normalExplain: {
			en: "Within typical reference range.",
			hi: "सामान्य सीमा के भीतर है।",
			pa: "ਆਮ ਸੀਮਾ ਦੇ ਅੰਦਰ ਹੈ।"
		},
		lowSalts: [],
		highSalts: [
			"nat-phos",
			"nat-sulph",
			"calc-fluor"
		],
		lowBCs: [],
		highBCs: ["BC-19", "BC-25"],
		lowTip: {
			en: "Maintain balanced nutrition.",
			hi: "संतुलित आहार बनाए रखें।",
			pa: "ਸੰਤੁਲਿਤ ਖੁਰਾਕ ਲਓ।"
		},
		highTip: {
			en: "Drink plenty of water; limit purine-rich foods (red meat, organ meats, beer, excess pulses at night).",
			hi: "पर्याप्त पानी पिएं; रात में भारी दालें, रेड मीट व अत्यधिक तली चीजें सीमित करें।",
			pa: "ਵੱਧ ਪਾਣੀ ਪੀਓ; ਰਾਤ ਨੂੰ ਭਾਰੀ ਦਾਲਾਂ, ਰੈੱਡ ਮੀਟ ਤੇ ਤਲਿਆ ਖਾਣਾ ਘਟਾਓ।"
		}
	},
	{
		id: "calcium",
		label: {
			en: "Serum Calcium",
			hi: "कैल्शियम (Serum Calcium)",
			pa: "ਕੈਲਸ਼ੀਅਮ"
		},
		regex: /\bcalcium\b[^\d\n]{0,20}(\d{1,2}(?:\.\d{1,2})?)/i,
		unit: "mg/dL",
		refText: "8.5 – 10.5 mg/dL",
		lowThreshold: 8.5,
		highThreshold: 10.5,
		lowExplain: {
			en: "Low calcium relates to bone density, cramps, or Vitamin D deficiency. Consult your physician.",
			hi: "कम कैल्शियम हड्डी कमजोरी, मांसपेशी ऐंठन या विटामिन-डी कमी से जुड़ सकता है।",
			pa: "ਘੱਟ ਕੈਲਸ਼ੀਅਮ ਹੱਡੀਆਂ ਦੀ ਕਮਜ਼ੋਰੀ ਜਾਂ ਮਾਸਪੇਸ਼ੀਆਂ ਦੀ ਖਿੱਚ ਨਾਲ ਜੁੜਿਆ ਹੋ ਸਕਦਾ ਹੈ।"
		},
		highExplain: {
			en: "High serum calcium requires physician evaluation for parathyroid/hydration balance.",
			hi: "बढ़े कैल्शियम की डॉक्टर से जांच अवश्य करवाएं।",
			pa: "ਵਧੇ ਕੈਲਸ਼ੀਅਮ ਲਈ ਡਾਕਟਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।"
		},
		normalExplain: {
			en: "Within typical range.",
			hi: "सामान्य सीमा में है।",
			pa: "ਆਮ ਸੀਮਾ ਵਿੱਚ ਹੈ।"
		},
		lowSalts: [
			"calc-phos",
			"calc-fluor",
			"mag-phos"
		],
		highSalts: ["nat-mur"],
		lowBCs: ["BC-19", "BC-21"],
		highBCs: [],
		lowTip: {
			en: "Morning sunlight, sesame seeds, ragi, leafy greens, and doctor-advised calcium/Vit D.",
			hi: "सुबह की धूप, तिल, रागी, हरी सब्जियां व चिकित्सक द्वारा सुझाए सप्लीमेंट।",
			pa: "ਸਵੇਰ ਦੀ ਧੁੱਪ, ਤਿਲ, ਰਾਗੀ, ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ ਤੇ ਡਾਕਟਰੀ ਸਲਾਹ।"
		},
		highTip: {
			en: "Hydrate well and avoid unprescribed calcium pills.",
			hi: "पर्याप्त जल पिएं और बिना सलाह कैल्शियम गोली न लें।",
			pa: "ਪਾਣੀ ਪੀਓ ਤੇ ਬਿਨਾਂ ਸਲਾਹ ਕੈਲਸ਼ੀਅਮ ਗੋਲੀ ਨਾ ਲਓ।"
		}
	},
	{
		id: "vitamin_d",
		label: {
			en: "Vitamin D (25-OH)",
			hi: "विटामिन-D (25-OH)",
			pa: "ਵਿਟਾਮਿਨ-D"
		},
		regex: /\b(?:vitamin\s*d|vit\.?\s*d|25[- ]?oh)\b[^\d\n]{0,22}(\d{1,3}(?:\.\d{1,2})?)/i,
		unit: "ng/mL",
		refText: "30 – 100 ng/mL",
		lowThreshold: 30,
		highThreshold: 100,
		lowExplain: {
			en: "Low Vitamin D is linked to fatigue, bone aches, and low immunity. Discuss supplementation with your doctor.",
			hi: "कम विटामिन-डी थकान, हड्डी दर्द व कमज़ोर इम्युनिटी से जुड़ा है। डॉक्टर से सप्लीमेंट की सलाह लें।",
			pa: "ਘੱਟ ਵਿਟਾਮਿਨ-ਡੀ ਥਕਾਵਟ, ਹੱਡੀਆਂ ਦੇ ਦਰਦ ਤੇ ਘੱਟ ਇਮਿਊਨਿਟੀ ਨਾਲ ਜੁੜਿਆ ਹੈ।"
		},
		highExplain: {
			en: "High Vitamin D can raise calcium—pause supplements only under doctor guidance.",
			hi: "अधिक विटामिन-डी से कैल्शियम बढ़ सकता है—डॉक्टर से पूछकर डोज़ समायोजित करें।",
			pa: "ਵੱਧ ਵਿਟਾਮਿਨ-ਡੀ ਲਈ ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ ਕਰਕੇ ਡੋਜ਼ ਸੈੱਟ ਕਰੋ।"
		},
		normalExplain: {
			en: "Sufficient Vitamin D status.",
			hi: "पर्याप्त स्तर है।",
			pa: "ਕਾਫ਼ੀ ਮਾਤਰਾ ਹੈ।"
		},
		lowSalts: ["calc-phos", "mag-phos"],
		highSalts: [],
		lowBCs: ["BC-28", "BC-19"],
		highBCs: [],
		lowTip: {
			en: "15–20 min safe morning sunlight and physician-guided Vitamin D3.",
			hi: "प्रतिदिन १५–२० मिनट सुबह की हल्की धूप और चिकित्सक के निर्देशानुसार विटामिन-D3।",
			pa: "ਰੋਜ਼ਾਨਾ 15-20 ਮਿੰਟ ਸਵੇਰ ਦੀ ਧੁੱਪ ਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ।"
		},
		highTip: {
			en: "Review supplements with your doctor.",
			hi: "डॉक्टर से सप्लीमेंट की समीक्षा करें।",
			pa: "ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ ਕਰੋ।"
		}
	},
	{
		id: "vitamin_b12",
		label: {
			en: "Vitamin B12",
			hi: "विटामिन-B12",
			pa: "ਵਿਟਾਮਿਨ-B12"
		},
		regex: /\b(?:vitamin\s*b[- ]?12|vit\.?\s*b12|b12|cobalamin)\b[^\d\n]{0,20}(\d{2,4}(?:\.\d)?)/i,
		unit: "pg/mL",
		refText: "200 – 900 pg/mL",
		lowThreshold: 200,
		highThreshold: 950,
		lowExplain: {
			en: "Low B12 can cause nerve tingling, brain fog, anemia, and fatigue. Medical B12 replacement may be needed.",
			hi: "कम B12 से नसों में झुनझुनी, भूलना व थकान हो सकती है। डॉक्टर की सलाह से B12 पूरा करें।",
			pa: "ਘੱਟ B12 ਨਾਲ ਨਸਾਂ ਚ ਝਰਨਾਹਟ, ਥਕਾਵਟ ਤੇ ਯਾਦਦਾਸ਼ਤ ਕਮੀ ਹੋ ਸਕਦੀ ਹੈ।"
		},
		highExplain: {
			en: "Often high after supplements; confirm with your doctor.",
			hi: "सप्लीमेंट लेने के बाद अधिक दिख सकता है।",
			pa: "ਸਪਲੀਮੈਂਟ ਨਾਲ ਵੱਧ ਦਿਸ ਸਕਦਾ ਹੈ।"
		},
		normalExplain: {
			en: "Within typical range.",
			hi: "सामान्य सीमा में है।",
			pa: "ਆਮ ਸੀਮਾ ਵਿੱਚ ਹੈ।"
		},
		lowSalts: [
			"kali-phos",
			"calc-phos",
			"ferr-phos"
		],
		highSalts: [],
		lowBCs: ["BC-16", "BC-24"],
		highBCs: [],
		lowTip: {
			en: "Include fermented/dairy/fortified foods and follow physician B12 therapy.",
			hi: "दही/छाछ, फोर्टिफाइड आहार व डॉक्टर द्वारा निर्देशित B12 थेरेपी लें।",
			pa: "ਦਹੀਂ, ਫੋਰਟੀਫਾਈਡ ਖੁਰਾਕ ਤੇ ਡਾਕਟਰੀ B12 ਸਲਾਹ ਲਓ।"
		},
		highTip: {
			en: "Mention supplements at your next checkup.",
			hi: "अगली जांच में सप्लीमेंट की जानकारी दें।",
			pa: "ਡਾਕਟਰ ਨੂੰ ਸਪਲੀਮੈਂਟ ਬਾਰੇ ਦੱਸੋ।"
		}
	},
	{
		id: "tsh",
		label: {
			en: "Thyroid (TSH)",
			hi: "थायरॉइड (TSH)",
			pa: "ਥਾਇਰਾਇਡ (TSH)"
		},
		regex: /\btsh\b[^\d\n]{0,20}(\d{1,3}(?:\.\d{1,2})?)/i,
		unit: "µIU/mL",
		refText: "0.4 – 4.5 µIU/mL",
		lowThreshold: .4,
		highThreshold: 4.5,
		lowExplain: {
			en: "Low TSH may suggest overactive thyroid (hyperthyroid). Consult an endocrinologist/physician.",
			hi: "कम TSH अधिक सक्रिय थायरॉइड का संकेत हो सकता है। डॉक्टर से मिलें।",
			pa: "ਘੱਟ TSH ਵੱਧ ਸਰਗਰਮ ਥਾਇਰਾਇਡ ਦਾ ਸੰਕੇਤ ਹੋ ਸਕਦਾ ਹੈ।"
		},
		highExplain: {
			en: "Elevated TSH often indicates underactive thyroid (hypothyroid). Never stop prescribed thyroxine.",
			hi: "बढ़ा हुआ TSH अक्सर कम सक्रिय थायरॉइड दर्शाता है। डॉक्टर द्वारा दी गई थायरोक्सिन दवा न रोकें।",
			pa: "ਵਧਿਆ TSH ਹੌਲੀ ਥਾਇਰਾਇਡ ਦਾ ਸੰਕੇਤ ਹੈ। ਡਾਕਟਰ ਦੀ ਦਵਾਈ ਕਦੇ ਨਾ ਰੋਕੋ।"
		},
		normalExplain: {
			en: "Within typical thyroid range.",
			hi: "सामान्य सीमा में है।",
			pa: "ਆਮ ਸੀਮਾ ਵਿੱਚ ਹੈ।"
		},
		lowSalts: ["kali-phos", "nat-mur"],
		highSalts: [
			"calc-phos",
			"kali-mur",
			"nat-mur"
		],
		lowBCs: ["BC-16"],
		highBCs: ["BC-28"],
		lowTip: {
			en: "Stress reduction and regular thyroid follow-up.",
			hi: "तनाव कम रखें व नियमित जांच कराएं।",
			pa: "ਤਣਾਅ ਘਟਾਓ ਤੇ ਨਿਯਮਤ ਜਾਂਚ ਕਰਵਾਓ।"
		},
		highTip: {
			en: "Take prescribed thyroid medicine consistently on an empty stomach.",
			hi: "निर्धारित थायरॉइड दवा नियमित समय पर खाली पेट लें।",
			pa: "ਡਾਕਟਰ ਦੀ ਦਵਾਈ ਰੋਜ਼ ਸਵੇਰੇ ਖਾਲੀ ਪੇਟ ਲਓ।"
		}
	},
	{
		id: "cholesterol",
		label: {
			en: "Total Cholesterol",
			hi: "कुल कोलेस्ट्रॉल",
			pa: "ਕੁੱਲ ਕੋਲੈਸਟ੍ਰੋਲ"
		},
		regex: /\btotal\s*cholesterol\b[^\d\n]{0,20}(\d{2,3})/i,
		unit: "mg/dL",
		refText: "< 200 mg/dL",
		highThreshold: 200,
		lowExplain: {
			en: "",
			hi: "",
			pa: ""
		},
		highExplain: {
			en: "Elevated cholesterol raises cardiovascular risk over time. Follow your doctor’s lipid plan.",
			hi: "बढ़ा कोलेस्ट्रॉल हृदय स्वास्थ्य हेतु जोखिम बढ़ा सकता है। डॉक्टर की सलाह का पालन करें।",
			pa: "ਵਧਿਆ ਕੋਲੈਸਟ੍ਰੋਲ ਦਿਲ ਦੀ ਸਿਹਤ ਲਈ ਖਤਰਾ ਵਧਾ ਸਕਦਾ ਹੈ। ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।"
		},
		normalExplain: {
			en: "Desirable range.",
			hi: "सामान्य अनुकूल सीमा।",
			pa: "ਚੰਗੀ ਸੀਮਾ ਵਿੱਚ ਹੈ।"
		},
		lowSalts: [],
		highSalts: [
			"nat-phos",
			"nat-sulph",
			"calc-fluor"
		],
		lowBCs: [],
		highBCs: ["BC-25"],
		lowTip: {
			en: "",
			hi: "",
			pa: ""
		},
		highTip: {
			en: "Oats, flaxseed, walnuts, daily brisk walk, and avoid trans/reheated fried oils.",
			hi: "ओट्स, अलसी, अखरोट, पैदल सैर और बार-बार गर्म किए तले तेल से बचें।",
			pa: "ਓਟਸ, ਅਲਸੀ, ਅਖਰੋਟ, ਸੈਰ ਅਤੇ ਤਲੇ ਤੇਲਾਂ ਤੋਂ ਪਰਹੇਜ਼।"
		}
	},
	{
		id: "sgpt_alt",
		label: {
			en: "Liver ALT / SGPT",
			hi: "लिवर ALT / SGPT",
			pa: "ਜਿਗਰ ALT / SGPT"
		},
		regex: /\b(?:sgpt|alt)\b[^\d\n]{0,20}(\d{1,3}(?:\.\d)?)/i,
		unit: "U/L",
		refText: "7 – 56 U/L",
		highThreshold: 56,
		lowExplain: {
			en: "",
			hi: "",
			pa: ""
		},
		highExplain: {
			en: "Elevated liver enzyme (fatty liver, infection, or medicines). Avoid alcohol and consult your physician.",
			hi: "बढ़ा हुआ SGPT लिवर पर तनाव (फैटी लिवर, दवा या संक्रमण) दर्शा सकता है। डॉक्टर को दिखाएं।",
			pa: "ਵਧਿਆ SGPT ਜਿਗਰ ਤੇ ਦਬਾਅ (ਫੈਟੀ ਲਿਵਰ ਜਾਂ ਇਨਫੈਕਸ਼ਨ) ਦਰਸਾ ਸਕਦਾ ਹੈ।"
		},
		normalExplain: {
			en: "Within typical liver enzyme range.",
			hi: "सामान्य सीमा में है।",
			pa: "ਆਮ ਸੀਮਾ ਵਿੱਚ ਹੈ।"
		},
		lowSalts: [],
		highSalts: ["nat-sulph", "kali-mur"],
		lowBCs: [],
		highBCs: ["BC-25"],
		lowTip: {
			en: "",
			hi: "",
			pa: ""
		},
		highTip: {
			en: "Light home-cooked diet, avoid alcohol and unnecessary painkillers, stay hydrated.",
			hi: "हल्का घर का भोजन, शराब व बिना सलाह दर्द-निवारक से बचें, पर्याप्त जल लें।",
			pa: "ਹਲਕਾ ਘਰ ਦਾ ਖਾਣਾ, ਸ਼ਰਾਬ ਤੋਂ ਪਰਹੇਜ਼ ਅਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ।"
		}
	},
	{
		id: "creatinine",
		label: {
			en: "Serum Creatinine",
			hi: "क्रिएटिनिन (Kidney)",
			pa: "ਕ੍ਰੀਏਟੀਨਾਈਨ (Kidney)"
		},
		regex: /\bcreatinine\b[^\d\n]{0,20}(\d{1,2}(?:\.\d{1,2})?)/i,
		unit: "mg/dL",
		refText: "0.6 – 1.3 mg/dL",
		lowThreshold: .5,
		highThreshold: 1.3,
		lowExplain: {
			en: "Mildly low; often relates to lower muscle mass.",
			hi: "हल्का कम; सामान्यतः कम मांसपेशी से जुड़ता है।",
			pa: "ਹਲਕਾ ਘੱਟ; ਆਮ ਤੌਰ ਤੇ ਸਰੀਰਕ ਬਣਤਰ ਕਰਕੇ।"
		},
		highExplain: {
			en: "Elevated creatinine needs prompt physician/nephrologist review—do not self-medicate.",
			hi: "बढ़ा हुआ क्रिएटिनिन किडनी जांच का संकेत है—स्व-चिकित्सा न करें, तुरंत डॉक्टर से मिलें।",
			pa: "ਵਧਿਆ ਕ੍ਰੀਏਟੀਨਾਈਨ ਕਿਡਨੀ ਜਾਂਚ ਦਾ ਸੰਕੇਤ ਹੈ—ਤੁਰੰਤ ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ।"
		},
		normalExplain: {
			en: "Within typical range.",
			hi: "सामान्य सीमा में है।",
			pa: "ਆਮ ਸੀਮਾ ਵਿੱਚ ਹੈ।"
		},
		lowSalts: [],
		highSalts: ["nat-sulph"],
		lowBCs: [],
		highBCs: [],
		lowTip: {
			en: "Balanced protein and hydration.",
			hi: "संतुलित आहार।",
			pa: "ਸੰਤੁਲਿਤ ਖੁਰਾਕ।"
		},
		highTip: {
			en: "Avoid NSAID painkillers and excess salt; follow physician fluid limits.",
			hi: "बिना सलाह दर्द की गोलियां व अधिक नमक न लें; डॉक्टर द्वारा बताए जल नियम का पालन करें।",
			pa: "ਬਿਨਾਂ ਸਲਾਹ ਦਰਦ ਦੀਆਂ ਗੋਲੀਆਂ ਤੇ ਵੱਧ ਨਮਕ ਤੋਂ ਬਚੋ।"
		}
	},
	{
		id: "sgot_ast",
		label: {
			en: "Liver AST / SGOT",
			hi: "लिवर AST / SGOT",
			pa: "ਜਿਗਰ AST / SGOT"
		},
		regex: /\b(?:sgot|ast)\b[^\d\n]{0,20}(\d{1,3}(?:\.\d)?)/i,
		unit: "U/L",
		refText: "8 – 48 U/L",
		highThreshold: 48,
		lowExplain: {
			en: "",
			hi: "",
			pa: ""
		},
		highExplain: {
			en: "Elevated AST/SGOT can indicate liver or muscle stress. Review with your doctor.",
			hi: "बढ़ा हुआ SGOT लिवर या मांसपेशी तनाव दर्शा सकता है। डॉक्टर से जांच कराएं।",
			pa: "ਵਧਿਆ SGOT ਜਿਗਰ ਜਾਂ ਮਾਸਪੇਸ਼ੀ ਦਬਾਅ ਦੱਸ ਸਕਦਾ ਹੈ।"
		},
		normalExplain: {
			en: "Within typical range.",
			hi: "सामान्य सीमा में है।",
			pa: "ਆਮ ਸੀਮਾ ਵਿੱਚ ਹੈ।"
		},
		lowSalts: [],
		highSalts: ["nat-sulph", "kali-mur"],
		lowBCs: [],
		highBCs: ["BC-25"],
		lowTip: {
			en: "",
			hi: "",
			pa: ""
		},
		highTip: {
			en: "Avoid alcohol and oily meals; discuss medicines with your physician.",
			hi: "शराब व तले भोजन से बचें और डॉक्टर से दवाओं की समीक्षा करें।",
			pa: "ਸ਼ਰਾਬ ਤੇ ਤਲੇ ਖਾਣੇ ਤੋਂ ਬਚੋ।"
		}
	},
	{
		id: "bilirubin",
		label: {
			en: "Total Bilirubin",
			hi: "कुल बिलिरुबिन (Jaundice)",
			pa: "ਕੁੱਲ ਬਿਲੀਰੂਬਿਨ"
		},
		regex: /\bbilirubin\b[^\d\n]{0,22}(\d{1,2}(?:\.\d{1,2})?)/i,
		unit: "mg/dL",
		refText: "0.1 – 1.2 mg/dL",
		highThreshold: 1.2,
		lowExplain: {
			en: "",
			hi: "",
			pa: ""
		},
		highExplain: {
			en: "High bilirubin can signal jaundice or bile obstruction—requires prompt physician evaluation.",
			hi: "बढ़ा बिलिरुबिन पीलिया या पित्त अवरोध दर्शा सकता है—तुरंत डॉक्टर को दिखाएं।",
			pa: "ਵਧਿਆ ਬਿਲੀਰੂਬਿਨ ਪੀਲੀਏ ਦਾ ਸੰਕੇਤ ਹੋ ਸਕਦਾ ਹੈ—ਤੁਰੰਤ ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ।"
		},
		normalExplain: {
			en: "Within normal range.",
			hi: "सामान्य सीमा में है।",
			pa: "ਆਮ ਸੀਮਾ ਵਿੱਚ ਹੈ।"
		},
		lowSalts: [],
		highSalts: ["nat-sulph", "nat-phos"],
		lowBCs: [],
		highBCs: ["BC-25"],
		lowTip: {
			en: "",
			hi: "",
			pa: ""
		},
		highTip: {
			en: "Light boiled diet, adequate hydration, and strict physician care.",
			hi: "हल्का सादा भोजन, पर्याप्त जल और चिकित्सक की देखरेख।",
			pa: "ਹਲਕਾ ਸਾਦਾ ਖਾਣਾ ਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ।"
		}
	},
	{
		id: "urea",
		label: {
			en: "Blood Urea / BUN",
			hi: "ब्लड यूरिया (Kidney)",
			pa: "ਬਲੱਡ ਯੂਰੀਆ"
		},
		regex: /\b(?:blood\s*urea|urea|bun)\b[^\d\n]{0,20}(\d{1,3}(?:\.\d)?)/i,
		unit: "mg/dL",
		refText: "15 – 45 mg/dL",
		highThreshold: 45,
		lowExplain: {
			en: "",
			hi: "",
			pa: ""
		},
		highExplain: {
			en: "Elevated urea suggests dehydration or reduced kidney filtration. Consult your doctor promptly.",
			hi: "बढ़ा यूरिया पानी की कमी या किडनी पर दबाव दर्शा सकता है। तुरंत डॉक्टर से मिलें।",
			pa: "ਵਧਿਆ ਯੂਰੀਆ ਕਿਡਨੀ ਦਬਾਅ ਜਾਂ ਪਾਣੀ ਦੀ ਕਮੀ ਦੱਸ ਸਕਦਾ ਹੈ।"
		},
		normalExplain: {
			en: "Within typical range.",
			hi: "सामान्य सीमा में है।",
			pa: "ਆਮ ਸੀਮਾ ਵਿੱਚ ਹੈ।"
		},
		lowSalts: [],
		highSalts: ["nat-sulph"],
		lowBCs: [],
		highBCs: [],
		lowTip: {
			en: "",
			hi: "",
			pa: ""
		},
		highTip: {
			en: "Follow physician protein and fluid guidance carefully.",
			hi: "चिकित्सक द्वारा बताए जल व प्रोटीन नियम का पालन करें।",
			pa: "ਡਾਕਟਰ ਦੇ ਖੁਰਾਕ ਤੇ ਪਾਣੀ ਨਿਯਮ ਮੰਨੋ।"
		}
	},
	{
		id: "ldl",
		label: {
			en: "LDL Cholesterol",
			hi: "LDL (खराब कोलेस्ट्रॉल)",
			pa: "LDL ਕੋਲੈਸਟ੍ਰੋਲ"
		},
		regex: /\bldl\b[^\d\n]{0,20}(\d{2,3})/i,
		unit: "mg/dL",
		refText: "< 100 mg/dL",
		highThreshold: 100,
		lowExplain: {
			en: "",
			hi: "",
			pa: ""
		},
		highExplain: {
			en: "Above optimal LDL; discuss heart-protective diet and treatment with your doctor.",
			hi: "बढ़ा LDL हृदय जोखिम बढ़ाता है—डॉक्टर से आहार व उपचार पर चर्चा करें।",
			pa: "ਵਧਿਆ LDL ਦਿਲ ਲਈ ਜੋਖ਼ਮ ਵਧਾਉਂਦਾ ਹੈ।"
		},
		normalExplain: {
			en: "Optimal range.",
			hi: "अनुकूल सीमा।",
			pa: "ਚੰਗੀ ਸੀਮਾ।"
		},
		lowSalts: [],
		highSalts: ["nat-phos", "nat-sulph"],
		lowBCs: [],
		highBCs: ["BC-25"],
		lowTip: {
			en: "",
			hi: "",
			pa: ""
		},
		highTip: {
			en: "Oats, walnuts, flaxseed, brisk daily walking; limit fried trans fats.",
			hi: "ओट्स, अखरोट, अलसी व प्रतिदिन पैदल सैर; तला भोजन कम करें।",
			pa: "ਓਟਸ, ਅਖਰੋਟ, ਅਲਸੀ ਤੇ ਰੋਜ਼ ਸੈਰ ਕਰੋ।"
		}
	},
	{
		id: "hdl",
		label: {
			en: "HDL Cholesterol",
			hi: "HDL (अच्छा कोलेस्ट्रॉल)",
			pa: "HDL ਕੋਲੈਸਟ੍ਰੋਲ"
		},
		regex: /\bhdl\b[^\d\n]{0,20}(\d{2,3})/i,
		unit: "mg/dL",
		refText: "≥ 40 mg/dL",
		lowThreshold: 40,
		lowExplain: {
			en: "Low HDL reduces cardiovascular protection. Regular aerobic activity helps raise it.",
			hi: "कम HDL से हृदय सुरक्षा घटती है। नियमित व्यायाम लाभकारी है।",
			pa: "ਘੱਟ HDL ਨਾਲ ਦਿਲ ਦੀ ਰੱਖਿਆ ਘਟਦੀ ਹੈ। ਰੋਜ਼ਾਨਾ ਕਸਰਤ ਕਰੋ।"
		},
		highExplain: {
			en: "",
			hi: "",
			pa: ""
		},
		normalExplain: {
			en: "Healthy protective level.",
			hi: "स्वस्थ सुरक्षात्मक स्तर।",
			pa: "ਸਿਹਤਮੰਦ ਪੱਧਰ।"
		},
		lowSalts: ["nat-phos", "calc-fluor"],
		highSalts: [],
		lowBCs: [],
		highBCs: [],
		lowTip: {
			en: "Brisk walking, almonds, walnuts, and healthy home oils.",
			hi: "तेज़ पैदल सैर, बादाम-अखरोट व संतुलित वसा।",
			pa: "ਤੇਜ਼ ਸੈਰ ਤੇ ਬਦਾਮ-ਅਖਰੋਟ।"
		},
		highTip: {
			en: "",
			hi: "",
			pa: ""
		}
	},
	{
		id: "triglycerides",
		label: {
			en: "Triglycerides",
			hi: "ट्राइग्लिसराइड्स",
			pa: "ਟ੍ਰਾਈਗਲਿਸਰਾਈਡਸ"
		},
		regex: /\btriglycerides?\b[^\d\n]{0,20}(\d{2,4})/i,
		unit: "mg/dL",
		refText: "< 150 mg/dL",
		highThreshold: 150,
		lowExplain: {
			en: "",
			hi: "",
			pa: ""
		},
		highExplain: {
			en: "Elevated triglycerides often reflect excess sugars/refined carbs. Follow your doctor’s plan.",
			hi: "बढ़े ट्राइग्लिसराइड्स अधिक मीठे/मैदे से जुड़ते हैं। डॉक्टर से सलाह लें।",
			pa: "ਵਧੇ ਟ੍ਰਾਈਗਲਿਸਰਾਈਡਸ ਵੱਧ ਮਿੱਠੇ/ਮੈਦੇ ਨਾਲ ਜੁੜਦੇ ਹਨ।"
		},
		normalExplain: {
			en: "Normal range.",
			hi: "सामान्य सीमा।",
			pa: "ਆਮ ਸੀਮਾ।"
		},
		lowSalts: [],
		highSalts: ["nat-phos", "nat-sulph"],
		lowBCs: [],
		highBCs: ["BC-25"],
		lowTip: {
			en: "",
			hi: "",
			pa: ""
		},
		highTip: {
			en: "Cut sugary drinks, refined snacks, and alcohol; walk daily.",
			hi: "मीठे पेय, मैदा व शराब घटाएं और रोज़ सैर करें।",
			pa: "ਮਿੱਠੇ ਡਰਿੰਕ ਤੇ ਤਲਿਆ ਘਟਾਓ।"
		}
	},
	{
		id: "sodium",
		label: {
			en: "Serum Sodium (Na+)",
			hi: "सोडियम (Electrolyte Na+)",
			pa: "ਸੋਡੀਅਮ (Na+)"
		},
		regex: /\b(?:serum\s*)?sodium\b[^\d\n]{0,20}(\d{3}(?:\.\d)?)/i,
		unit: "mEq/L",
		refText: "135 – 145 mEq/L",
		lowThreshold: 135,
		highThreshold: 145,
		lowExplain: {
			en: "Low sodium (hyponatremia) can cause confusion or dizziness—seek prompt medical review.",
			hi: "कम सोडियम से चक्कर या भ्रम हो सकता है—तुरंत डॉक्टर को दिखाएं।",
			pa: "ਘੱਟ ਸੋਡੀਅਮ ਨਾਲ ਚੱਕਰ/ਘਬਰਾਹਟ ਹੋ ਸਕਦੀ ਹੈ—ਤੁਰੰਤ ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ।"
		},
		highExplain: {
			en: "High sodium suggests dehydration or fluid imbalance—review with physician.",
			hi: "बढ़ा सोडियम पानी की कमी दर्शाता है—डॉक्टर से मिलें।",
			pa: "ਵਧਿਆ ਸੋਡੀਅਮ ਪਾਣੀ ਦੀ ਕਮੀ ਦੱਸਦਾ ਹੈ।"
		},
		normalExplain: {
			en: "Balanced electrolyte level.",
			hi: "संतुलित इलेक्ट्रोलाइट स्तर।",
			pa: "ਸੰਤੁਲਿਤ ਪੱਧਰ।"
		},
		lowSalts: ["nat-mur"],
		highSalts: ["nat-mur"],
		lowBCs: [],
		highBCs: [],
		lowTip: {
			en: "Follow hospital/physician electrolyte guidance strictly.",
			hi: "इलेक्ट्रोलाइट संतुलन हेतु चिकित्सक का निर्देश मानें।",
			pa: "ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਮੰਨੋ।"
		},
		highTip: {
			en: "Hydrate safely under medical guidance.",
			hi: "चिकित्सक के मार्गदर्शन में पर्याप्त जल लें।",
			pa: "ਡਾਕਟਰੀ ਸਲਾਹ ਨਾਲ ਪਾਣੀ ਲਓ।"
		}
	},
	{
		id: "potassium",
		label: {
			en: "Serum Potassium (K+)",
			hi: "पोटैशियम (Electrolyte K+)",
			pa: "ਪੋਟਾਸ਼ੀਅਮ (K+)"
		},
		regex: /\b(?:serum\s*)?potassium\b[^\d\n]{0,20}(\d(?:\.\d{1,2})?)/i,
		unit: "mEq/L",
		refText: "3.5 – 5.1 mEq/L",
		lowThreshold: 3.5,
		highThreshold: 5.1,
		lowExplain: {
			en: "Low potassium can affect muscle/heart rhythm—seek prompt medical review.",
			hi: "कम पोटैशियम मांसपेशी व हृदय लय को प्रभावित कर सकता है—डॉक्टर से मिलें।",
			pa: "ਘੱਟ ਪੋਟਾਸ਼ੀਅਮ ਦਿਲ ਦੀ ਧੜਕਣ ਨੂੰ ਅਸਰ ਕਰ ਸਕਦਾ ਹੈ—ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ।"
		},
		highExplain: {
			en: "High potassium is potentially serious for the heart—seek urgent physician evaluation!",
			hi: "बढ़ा पोटैशियम हृदय हेतु गंभीर हो सकता है—तुरंत अस्पताल/डॉक्टर से संपर्क करें!",
			pa: "ਵਧਿਆ ਪੋਟਾਸ਼ੀਅਮ ਗੰਭੀਰ ਹੋ ਸਕਦਾ ਹੈ—ਤੁਰੰਤ ਡਾਕਟਰ ਕੋਲ ਜਾਓ!"
		},
		normalExplain: {
			en: "Balanced electrolyte level.",
			hi: "संतुलित स्तर।",
			pa: "ਸੰਤੁਲਿਤ ਪੱਧਰ।"
		},
		lowSalts: ["kali-phos", "kali-mur"],
		highSalts: [],
		lowBCs: [],
		highBCs: [],
		lowTip: {
			en: "Discuss banana/coconut water safety with your doctor (especially with kidney meds).",
			hi: "केला/नारियल पानी आदि लेने से पूर्व चिकित्सक से पूछें (विशेषकर किडनी रोग में)।",
			pa: "ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਨਾਲ ਹੀ ਖੁਰਾਕ ਬਦਲੋ।"
		},
		highTip: {
			en: "Avoid high-potassium substitutes until cleared by your physician.",
			hi: "डॉक्टर की अनुमति तक अतिरिक्त पोटैशियम सप्लीमेंट न लें।",
			pa: "ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਬਿਨਾਂ ਪੋਟਾਸ਼ੀਅਮ ਨਾ ਲਓ।"
		}
	}
];
function parseLabReportTextOffline(rawText) {
	const cleaned = rawText.trim();
	const findings = [];
	const saltReasons = {};
	const bcSet = /* @__PURE__ */ new Set();
	let redFlagDetected = false;
	for (const rule of BIOMARKER_RULES) {
		const match = cleaned.match(rule.regex);
		if (!match || !match[1]) continue;
		let numeric = parseFloat(match[1].replace(/,/g, ""));
		if (Number.isNaN(numeric)) continue;
		if (rule.id === "platelets" && numeric < 10) numeric = numeric * 1e5;
		if (rule.id === "wbc" && numeric < 40) numeric = numeric * 1e3;
		let status = "normal";
		let explanation = rule.normalExplain;
		let supportiveSaltIds = [];
		let bioCombinations = [];
		let lifestyleTip = {
			en: "Keep up balanced meals, hydration, and routine checkups.",
			hi: "संतुलित भोजन, पर्याप्त जल और नियमित स्वास्थ्य जांच जारी रखें।",
			pa: "ਸੰਤੁਲਿਤ ਭੋਜਨ, ਪਾਣੀ ਅਤੇ ਨਿਯਮਤ ਜਾਂਚ ਜਾਰੀ ਰੱਖੋ।"
		};
		if (rule.lowThreshold !== void 0 && numeric < rule.lowThreshold) {
			status = "low";
			explanation = rule.lowExplain;
			supportiveSaltIds = rule.lowSalts;
			bioCombinations = rule.lowBCs;
			lifestyleTip = rule.lowTip;
			if (rule.id === "platelets" && numeric < 1e5) redFlagDetected = true;
			if (rule.id === "hemoglobin" && numeric < 8.5) redFlagDetected = true;
			if (rule.id === "glucose_fasting" && numeric < 60) redFlagDetected = true;
		} else if (rule.highThreshold !== void 0 && numeric > rule.highThreshold) {
			status = "high";
			explanation = rule.highExplain;
			supportiveSaltIds = rule.highSalts;
			bioCombinations = rule.highBCs;
			lifestyleTip = rule.highTip;
			if (rule.id === "glucose_fasting" && numeric > 250) redFlagDetected = true;
			if (rule.id === "creatinine" && numeric > 2) redFlagDetected = true;
			if (rule.id === "wbc" && numeric > 16e3) redFlagDetected = true;
		}
		supportiveSaltIds.forEach((id) => {
			if (!saltReasons[id]) saltReasons[id] = explanation;
		});
		bioCombinations.forEach((c) => bcSet.add(c));
		findings.push({
			id: rule.id,
			markerName: rule.label,
			detectedValue: numeric >= 1e3 ? numeric.toLocaleString("en-IN") : String(numeric),
			unit: rule.unit,
			referenceRange: rule.refText,
			status,
			explanation,
			supportiveSaltIds,
			bioCombinations,
			lifestyleTip
		});
	}
	const supportiveSalts = Object.entries(saltReasons).map(([saltId, reason]) => ({
		saltId,
		reason
	}));
	const count = findings.length;
	const abnormalCount = findings.filter((f) => f.status === "low" || f.status === "high").length;
	return {
		engine: "offline",
		analyzedAt: (/* @__PURE__ */ new Date()).toISOString(),
		findings,
		supportiveSalts,
		bioCombinations: Array.from(bcSet).slice(0, 4),
		redFlagDetected,
		summary: count === 0 ? {
			en: "No recognized lab numbers were detected in the text. Paste values like \"Hemoglobin 10.2, Vitamin D 18, Uric Acid 7.8, HbA1c 6.4\" or use optional AI Scan for photo/PDF reports.",
			hi: "पाठ में कोई पहचान योग्य जांच मान नहीं मिला। कृपया जैसे \"Hemoglobin 10.2, Vitamin D 18, Uric Acid 7.8, HbA1c 6.4\" पेस्ट करें या फोटो/PDF हेतु वैकल्पिक AI स्कैन उपयोग करें।",
			pa: "ਲਿਖਤ ਵਿੱਚ ਕੋਈ ਪਛਾਣ ਯੋਗ ਲੈਬ ਮਾਨ ਨਹੀਂ ਮਿਲਿਆ। ਜਿਵੇਂ \"Hemoglobin 10.2, Vitamin D 18, Uric Acid 7.8\" ਪੇਸਟ ਕਰੋ ਜਾਂ ਫੋਟੋ/PDF ਲਈ ਵਿਕਲਪਿਕ AI ਸਕੈਨ ਵਰਤੋ।"
		} : {
			en: `Detected ${count} lab marker${count === 1 ? "" : "s"} (${abnormalCount} outside typical adult range). Supportive biochemic salts below are educational wellness companions only.`,
			hi: `${count} जांच मान पहचाने गए (${abnormalCount} सामान्य सीमा से बाहर)। नीचे दिए बायोकेमिक लवण केवल सहायक स्वास्थ्य संदर्भ हैं।`,
			pa: `${count} ਲੈਬ ਮਾਨ ਪਛਾਣੇ ਗਏ (${abnormalCount} ਆਮ ਸੀਮਾ ਤੋਂ ਬਾਹਰ)। ਹੇਠਾਂ ਦਿੱਤੇ ਬਾਇਓਕੈਮਿਕ ਲੂਣ ਸਿਰਫ਼ ਸਹਾਇਕ ਜਾਣਕਾਰੀ ਹਨ।`
		},
		disclaimer: {
			en: "Always discuss lab reports with a qualified physician. Never stop, reduce, or replace prescribed medicines based on this wellness reference.",
			hi: "लैब रिपोर्ट की व्याख्या हमेशा योग्य डॉक्टर से कराएं। इस संदर्भ के आधार पर डॉक्टर की निर्धारित दवा कभी बंद या परिवर्तित न करें।",
			pa: "ਲੈਬ ਰਿਪੋਰਟ ਹਮੇਸ਼ਾ ਯੋਗ ਡਾਕਟਰ ਨੂੰ ਦਿਖਾਓ। ਡਾਕਟਰ ਦੀ ਦਵਾਈ ਕਦੇ ਨਾ ਰੋਕੋ।"
		}
	};
}
//#endregion
//#region src/components/LabReportAnalyzer.tsx
var LabReportAnalyzer = ({ lang, onNavigateVault, playChime }) => {
	const [reportText, setReportText] = (0, import_react.useState)("");
	const [uploadedFileName, setUploadedFileName] = (0, import_react.useState)(null);
	const [uploadedDataUrl, setUploadedDataUrl] = (0, import_react.useState)(null);
	const [result, setResult] = (0, import_react.useState)(null);
	const [isAiLoading, setIsAiLoading] = (0, import_react.useState)(false);
	const [aiError, setAiError] = (0, import_react.useState)(null);
	const [savedNotice, setSavedNotice] = (0, import_react.useState)(false);
	const [isSpeaking, setIsSpeaking] = (0, import_react.useState)(false);
	const fileInputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		return () => {
			stopTts();
		};
	}, []);
	const t = {
		en: {
			heading: "Lab Report & Prescription Analyzer",
			sub: "Offline biomarker parser + optional online AI scan for photos/PDFs · Educational support only",
			pasteLabel: "Paste lab report values or doctor prescription notes",
			pastePlaceholder: "Example: Hemoglobin 10.4 g/dL, WBC 8500, Platelets 220000, Fasting Blood Sugar 124, HbA1c 6.2, Uric Acid 7.9, Vitamin D 19, Vitamin B12 185, TSH 5.8, Total Cholesterol 218",
			analyzeOfflineBtn: "Analyze Offline",
			uploadBtn: "Upload Photo / PDF",
			aiScanBtn: "Enhanced AI Scan (Photo / PDF / Text)",
			aiLoading: "Analyzing report with optional AI...",
			clearBtn: "Clear",
			sampleBtn: "Try Sample Text",
			findingsTitle: "Biomarker Breakdown",
			normal: "Normal",
			low: "Low",
			high: "High",
			refLabel: "Ref:",
			saltsTitle: "Supportive Tissue Salts (Educational)",
			bcsTitle: "Supportive Bio-Combinations",
			viewPothi: "Open in Pothi",
			saveJournal: "Save Summary to Journal",
			saved: "Saved to Journal",
			redFlagAlert: "Critical lab value detected! Please contact your physician or visit a hospital promptly—do not rely on supportive wellness aids.",
			invalidFile: "Please select a JPG, PNG, WebP image or PDF under 4 MB.",
			aiUnavailable: "Optional online AI scan is unavailable right now. You can paste values above and click Analyze Offline."
		},
		hi: {
			heading: "मेडिकल रिपोर्ट व प्रिस्क्रिप्शन विश्लेषक",
			sub: "100% ऑफलाइन बायोमार्कर जांच + फोटो/PDF हेतु वैकल्पिक ऑनलाइन AI स्कैन · केवल शैक्षणिक संदर्भ",
			pasteLabel: "लैब रिपोर्ट मान या डॉक्टर के नोट्स यहां पेस्ट करें",
			pastePlaceholder: "उदाहरण: Hemoglobin 10.4 g/dL, WBC 8500, Fasting Blood Sugar 124, HbA1c 6.2, Uric Acid 7.9, Vitamin D 19, Vitamin B12 185, TSH 5.8, Total Cholesterol 218",
			analyzeOfflineBtn: "ऑफलाइन जांचें",
			uploadBtn: "फोटो / PDF अपलोड करें",
			aiScanBtn: "वैकल्पिक ऑनलाइन AI स्कैन",
			aiLoading: "AI रिपोर्ट विश्लेषण चल रहा है...",
			clearBtn: "साफ करें",
			sampleBtn: "उदाहरण भरें",
			findingsTitle: "प्रमुख जांच मानों का सरल अर्थ",
			normal: "सामान्य",
			low: "कम",
			high: "अधिक",
			refLabel: "सीमा:",
			saltsTitle: "सहायक बायोकेमिक लवण (पूरक अध्ययन)",
			bcsTitle: "सहायक बायो-कॉम्बिनेशन",
			viewPothi: "पोथी में देखें",
			saveJournal: "सारांश दैनिकी में सहेजें",
			saved: "दैनिकी में सहेजा गया",
			redFlagAlert: "गंभीर जांच मान पाया गया है! कृपया तुरंत अपने योग्य डॉक्टर या अस्पताल से संपर्क करें।",
			invalidFile: "कृपया 4 MB से छोटी JPG, PNG, WebP फोटो या PDF चुनें।",
			aiUnavailable: "ऑनलाइन AI स्कैन अभी उपलब्ध नहीं है। ऊपर मान पेस्ट करके ऑफलाइन जांचें बटन दबाएं।"
		},
		pa: {
			heading: "ਲੈਬ ਰਿਪੋਰਟ ਤੇ ਪ੍ਰਿਸਕ੍ਰਿਪਸ਼ਨ ਵਿਸ਼ਲੇਸ਼ਕ",
			sub: "100% ਆਫ਼ਲਾਈਨ ਜਾਂਚ + ਫੋਟੋ/PDF ਲਈ ਵਿਕਲਪਿਕ AI ਸਕੈਨ · ਸਿਰਫ਼ ਵਿਦਿਅਕ ਜਾਣਕਾਰੀ",
			pasteLabel: "ਲੈਬ ਰਿਪੋਰਟ ਮਾਨ ਜਾਂ ਨੋਟਸ ਇੱਥੇ ਪੇਸਟ ਕਰੋ",
			pastePlaceholder: "ਉਦਾਹਰਨ: Hemoglobin 10.4 g/dL, Fasting Blood Sugar 124, HbA1c 6.2, Uric Acid 7.9, Vitamin D 19, TSH 5.8",
			analyzeOfflineBtn: "ਆਫ਼ਲਾਈਨ ਜਾਂਚੋ",
			uploadBtn: "ਫੋਟੋ / PDF ਅੱਪਲੋਡ ਕਰੋ",
			aiScanBtn: "ਵਿਕਲਪਿਕ ਆਨਲਾਈਨ AI ਸਕੈਨ",
			aiLoading: "AI ਰਿਪੋਰਟ ਜਾਂਚ ਚੱਲ ਰਹੀ ਹੈ...",
			clearBtn: "ਸਾਫ਼ ਕਰੋ",
			sampleBtn: "ਉਦਾਹਰਨ ਭਰੋ",
			findingsTitle: "ਜਾਂਚ ਮਾਨਾਂ ਦਾ ਸਰਲ ਅਰਥ",
			normal: "ਆਮ",
			low: "ਘੱਟ",
			high: "ਵੱਧ",
			refLabel: "ਸੀਮਾ:",
			saltsTitle: "ਸਹਾਇਕ ਬਾਇਓਕੈਮਿਕ ਲੂਣ",
			bcsTitle: "ਸਹਾਇਕ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ",
			viewPothi: "ਪੋਥੀ ਚ ਦੇਖੋ",
			saveJournal: "ਡਾਇਰੀ ਚ ਸੇਵ ਕਰੋ",
			saved: "ਸੇਵ ਹੋ ਗਿਆ",
			redFlagAlert: "ਗੰਭੀਰ ਲੈਬ ਮਾਨ ਮਿਲਿਆ ਹੈ! ਕਿਰਪਾ ਕਰਕੇ ਤੁਰੰਤ ਡਾਕਟਰ ਜਾਂ ਹਸਪਤਾਲ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।",
			invalidFile: "ਕਿਰਪਾ ਕਰਕੇ 4 MB ਤੋਂ ਛੋਟੀ ਫੋਟੋ ਜਾਂ PDF ਚੁਣੋ।",
			aiUnavailable: "ਆਨਲਾਈਨ AI ਸਕੈਨ ਹੁਣ ਉਪਲਬਧ ਨਹੀਂ ਹੈ। ਉੱਪਰ ਮਾਨ ਪੇਸਟ ਕਰਕੇ ਆਫ਼ਲਾਈਨ ਜਾਂਚੋ।"
		}
	}[lang];
	const handleAnalyzeOffline = () => {
		setAiError(null);
		setSavedNotice(false);
		const parsed = parseLabReportTextOffline(reportText);
		setResult(parsed);
		playChime?.();
	};
	const handleSample = () => {
		setReportText("Hemoglobin 10.4 g/dL, WBC 8400, Platelets 240000, Fasting Blood Sugar 118 mg/dL, HbA1c 6.1%, Uric Acid 7.8 mg/dL, Vitamin D 19 ng/mL, Vitamin B12 185 pg/mL, TSH 5.6");
		playChime?.();
	};
	const handleFileChange = (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		if (![
			"image/jpeg",
			"image/png",
			"image/webp",
			"application/pdf"
		].includes(file.type) || file.size > 42e5) {
			setAiError(t.invalidFile);
			return;
		}
		setAiError(null);
		setUploadedFileName(file.name);
		const reader = new FileReader();
		reader.onload = () => {
			if (typeof reader.result === "string") setUploadedDataUrl(reader.result);
		};
		reader.readAsDataURL(file);
	};
	const handleAiScan = async () => {
		if (!uploadedDataUrl && !reportText.trim() || isAiLoading) return;
		setIsAiLoading(true);
		setAiError(null);
		setSavedNotice(false);
		try {
			const response = await fetch("/api/lab-report-analyze", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					lang,
					reportText: reportText.trim().slice(0, 6e3),
					fileDataUrl: uploadedDataUrl || void 0
				})
			});
			const data = await response.json();
			if (!response.ok || !data?.result) {
				setAiError(typeof data?.message === "string" ? data.message : t.aiUnavailable);
				return;
			}
			setResult(data.result);
			playChime?.();
		} catch {
			setAiError(t.aiUnavailable);
		} finally {
			setIsAiLoading(false);
		}
	};
	const handleClear = () => {
		stopTts();
		setIsSpeaking(false);
		setReportText("");
		setUploadedDataUrl(null);
		setUploadedFileName(null);
		setResult(null);
		setAiError(null);
		setSavedNotice(false);
	};
	const handleToggleSpeak = () => {
		if (!result) return;
		if (isSpeaking) {
			stopTts();
			setIsSpeaking(false);
			return;
		}
		const details = result.findings.map((f) => `${f.markerName[lang]}: ${f.detectedValue} ${f.unit}, ${f.explanation[lang]}`).join(". ");
		const text = `${result.summary[lang]} ${details} ${result.disclaimer[lang]}`;
		setIsSpeaking(true);
		if (!speakText(text, lang, {
			onEnd: () => setIsSpeaking(false),
			onError: () => setIsSpeaking(false)
		})) setIsSpeaking(false);
	};
	const handleSaveJournal = async () => {
		if (!result || result.findings.length === 0) return;
		try {
			const { patientName, age, gender, prakriti } = resolvePatientDemographics(lang);
			const primarySaltId = result.supportiveSalts[0]?.saltId || "calc-phos";
			const bcPrefix = lang === "hi" ? "बायो-कॉम्बिनेशन" : lang === "pa" ? "ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ" : "Bio-Combination";
			const bcEmpty = lang === "hi" ? "कोई नहीं" : lang === "pa" ? "ਕੋਈ ਨਹੀਂ" : "None";
			const entry = {
				id: "lab_" + Date.now(),
				patientName,
				age,
				gender,
				primaryComplaint: buildLabComplaintText(result.findings.slice(0, 3).map((f) => `${f.markerName[lang]} ${f.detectedValue}`), lang),
				saltId: primarySaltId,
				potency: "6X",
				frequency: formatFrequencyForLang("BD / TDS", lang),
				dosageInstructions: result.disclaimer[lang],
				followUpNotes: `${bcPrefix}: ${result.bioCombinations.join(", ") || bcEmpty} | ${result.summary[lang]}`,
				consultationDate: (/* @__PURE__ */ new Date()).toLocaleDateString(lang === "hi" ? "hi-IN" : lang === "pa" ? "pa-IN" : "en-US", {
					year: "numeric",
					month: "short",
					day: "numeric"
				}),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
				prakriti
			};
			const existing = await loadSecureNotebook() || [];
			await saveSecureNotebook([entry, ...existing]);
			setSavedNotice(true);
			playChime?.();
			setTimeout(() => setSavedNotice(false), 3e3);
		} catch {}
	};
	const statusBadgeStyle = (status) => {
		if (status === "low") return "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30";
		if (status === "high") return "bg-rose-500/15 text-rose-800 dark:text-rose-300 border-rose-500/30";
		return "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30";
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": t.heading,
		className: "rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-4 sm:p-5 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmergencySafetyBanner, { lang }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-color)] pb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "text-base sm:text-lg font-bold font-serif text-[var(--text-main)] flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.heading })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[var(--text-muted)] mt-0.5",
					children: t.sub
				})] }), (reportText || uploadedFileName || result) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: handleClear,
					className: "self-start min-h-[38px] px-3 rounded-xl bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center gap-1 cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.clearBtn })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: fileInputRef,
				type: "file",
				accept: "image/jpeg,image/png,image/webp,application/pdf",
				onChange: handleFileChange,
				className: "hidden"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "lab-report-input",
							className: "text-xs font-bold text-[var(--text-main)]",
							children: t.pasteLabel
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleSample,
							className: "text-xs font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer",
							children: t.sampleBtn
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						id: "lab-report-input",
						value: reportText,
						onChange: (e) => setReportText(e.target.value),
						rows: 4,
						placeholder: t.pastePlaceholder,
						className: "w-full p-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs sm:text-sm text-[var(--text-main)] placeholder-[var(--text-muted)]/70 focus:outline-hidden focus:ring-1 focus:ring-amber-500"
					}),
					uploadedFileName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-3 py-2 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "truncate font-medium",
							children: ["📎 ", uploadedFileName]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setUploadedFileName(null);
								setUploadedDataUrl(null);
							},
							className: "text-rose-600 font-bold cursor-pointer",
							children: "✕"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleAnalyzeOffline,
								disabled: !reportText.trim(),
								className: "min-h-[46px] px-3 rounded-2xl bg-[var(--accent-primary)] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.analyzeOfflineBtn })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => fileInputRef.current?.click(),
								className: "min-h-[46px] px-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4 shrink-0 text-amber-700 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.uploadBtn })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleAiScan,
								disabled: isAiLoading || !uploadedDataUrl && !reportText.trim(),
								className: "min-h-[46px] px-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50",
								children: [isAiLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: isAiLoading ? t.aiLoading : t.aiScanBtn
								})]
							})
						]
					}),
					aiError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0 mt-0.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: aiError })]
					})
				]
			}),
			result && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4 pt-3 border-t border-[var(--border-color)]",
				children: [
					result.redFlagDetected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 rounded-2xl bg-rose-600 text-white text-xs font-bold leading-relaxed flex items-start gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.redFlagAlert })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-muted)]",
								children: [result.engine === "ai" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: result.engine === "ai" ? "Online AI Analysis" : "Offline Local Parser" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-[var(--text-main)] leading-relaxed",
								children: result.summary[lang]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleToggleSpeak,
							className: "shrink-0 min-h-[38px] min-w-[38px] rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-center justify-center cursor-pointer",
							"aria-label": "Read aloud",
							children: isSpeaking ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4 text-rose-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-amber-700 dark:text-amber-400" })
						})]
					}),
					result.findings.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-bold font-serif text-[var(--text-main)]",
							children: t.findingsTitle
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-[var(--border-color)] border-t border-b border-[var(--border-color)]",
							children: result.findings.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-3 space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs sm:text-sm font-bold text-[var(--text-main)]",
											children: [f.markerName[lang], /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "ml-2 font-mono tabular-nums text-amber-800 dark:text-amber-300",
												children: [
													f.detectedValue,
													" ",
													f.unit
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `px-2 py-0.5 rounded-full text-[11px] font-bold border ${statusBadgeStyle(f.status)}`,
											children: f.status === "low" ? t.low : f.status === "high" ? t.high : t.normal
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-[var(--text-muted)]",
										children: [
											t.refLabel,
											" ",
											f.referenceRange
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[var(--text-main)] leading-relaxed",
										children: f.explanation[lang]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[var(--text-muted)]",
										children: f.lifestyleTip[lang]
									})
								]
							}, f.id))
						})]
					}),
					result.supportiveSalts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-bold font-serif text-[var(--text-main)]",
							children: t.saltsTitle
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
							children: result.supportiveSalts.map((item) => {
								const salt = TISSUE_SALTS.find((s) => s.id === item.saltId);
								if (!salt) return null;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex flex-col gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-11 h-11 rounded-xl p-1 bg-white/90 border border-amber-500/20 shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SaltImage, {
													src: salt.svgPath,
													alt: salt.latinName,
													formula: salt.chemicalFormula,
													saltNumber: salt.number,
													themeColor: salt.themeColor
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xs font-bold font-serif text-[var(--text-main)] truncate",
													children: [
														"#",
														salt.number,
														" · ",
														salt.latinName
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] text-[var(--text-muted)] truncate",
													children: salt.commonName[lang]
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-[var(--text-muted)] leading-relaxed",
											children: item.reason[lang]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => onNavigateVault("pothi", salt.id),
											className: "self-start text-xs font-semibold text-[var(--accent-primary)] hover:underline flex items-center gap-1 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.viewPothi })]
										})
									]
								}, item.saltId);
							})
						})]
					}),
					result.bioCombinations.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-bold font-serif text-[var(--text-main)]",
							children: t.bcsTitle
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: result.bioCombinations.map((code) => {
								const bc = BIO_COMBINATIONS.find((x) => x.code === code);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onNavigateVault("biocombinations"),
									className: "px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-main)] flex items-center gap-1.5 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-3.5 h-3.5 text-amber-700 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [code, bc ? ` · ${bc.title[lang]}` : ""] })]
								}, code);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-[var(--text-muted)] leading-relaxed",
						children: result.disclaimer[lang]
					}),
					result.findings.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleSaveJournal,
						className: `w-full sm:w-auto min-h-[46px] px-5 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer ${savedNotice ? "bg-emerald-700 text-white" : "bg-[var(--accent-primary)] text-white"}`,
						children: [savedNotice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPlus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: savedNotice ? t.saved : t.saveJournal })]
					})
				]
			})
		]
	});
};
//#endregion
//#region src/components/VaultFacialDiagnosis.tsx
var VaultFacialDiagnosis = ({ lang, onNavigateVault, onOpenAssistantWithContext, initialStudio, playChime }) => {
	const [activeStudio, setActiveStudio] = (0, import_react.useState)(initialStudio || "face");
	import_react.useEffect(() => {
		if (initialStudio) setActiveStudio(initialStudio);
	}, [initialStudio]);
	const [activeZone, setActiveZone] = (0, import_react.useState)("all");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [quickAddedSignId, setQuickAddedSignId] = (0, import_react.useState)(null);
	const [showQuickFaceTable, setShowQuickFaceTable] = (0, import_react.useState)(false);
	const zones = [
		{
			id: "all",
			icon: "👤",
			label: {
				en: "All Zones",
				hi: "समस्त मुखमंडल",
				pa: "ਸਾਰਾ ਚਿਹਰਾ"
			}
		},
		{
			id: "forehead",
			icon: "📐",
			label: {
				en: "Forehead & Brow",
				hi: "माथा व भृकुटि",
				pa: "ਮੱਥਾ ਤੇ ਭਰਵੱਟੇ"
			}
		},
		{
			id: "eyes",
			icon: "👁️",
			label: {
				en: "Eyes & Eyelids",
				hi: "नेत्र व पलकें",
				pa: "ਅੱਖਾਂ ਤੇ ਪਲਕਾਂ"
			}
		},
		{
			id: "cheeks",
			icon: "🌸",
			label: {
				en: "Cheeks",
				hi: "गाल व कपोल",
				pa: "ਗੱਲ੍ਹਾਂ"
			}
		},
		{
			id: "nose",
			icon: "👃",
			label: {
				en: "Nose & Wings",
				hi: "नाक व नासापुट",
				pa: "ਨੱਕ ਤੇ ਨਾਸਾਂ"
			}
		},
		{
			id: "lips_mouth",
			icon: "👄",
			label: {
				en: "Lips & Mouth",
				hi: "होंठ व मुख",
				pa: "ਬੁੱਲ੍ਹ ਤੇ ਮੂੰਹ"
			}
		},
		{
			id: "complexion_skin",
			icon: "✨",
			label: {
				en: "Complexion & Skin",
				hi: "मुख-कांति व त्वचा",
				pa: "ਚਿਹਰੇ ਦਾ ਰੰਗ"
			}
		}
	];
	const filteredSigns = FACIAL_SIGNS.filter((fs) => {
		if (activeZone !== "all" && fs.zone !== activeZone) return false;
		if (!searchQuery.trim()) return true;
		const q = searchQuery.toLowerCase().trim();
		return fs.signName.en.toLowerCase().includes(q) || fs.signName.hi.toLowerCase().includes(q) || fs.signName.pa.toLowerCase().includes(q) || fs.visualDescription[lang].toLowerCase().includes(q) || fs.saltDeficiencyId.toLowerCase().includes(q);
	});
	const handleQuickAddPrescription = async (sign) => {
		try {
			const { patientName, age: patientAge, gender: patientGender, prakriti: patientPrakriti } = resolvePatientDemographics(lang);
			const complaintPrefix = lang === "hi" ? "मुखाकृति संकेत" : lang === "pa" ? "ਚਿਹਰਾ ਸੰਕੇਤ" : "Facial Diagnosis Sign";
			const indicatorPrefix = lang === "hi" ? "मुखाकृति संकेत" : lang === "pa" ? "ਚਿਹਰਾ ਸੰਕੇਤ" : "Facial Indicator";
			const appearancePrefix = lang === "hi" ? "बाह्य स्वरूप" : lang === "pa" ? "ਬਾਹਰੀ ਦਿੱਖ" : "Visual appearance";
			const updated = [{
				id: "facial_case_" + Date.now(),
				patientName,
				age: patientAge,
				gender: patientGender,
				primaryComplaint: `${complaintPrefix}: ${sign.signName[lang]} (${sign.zoneLabel[lang]})`,
				saltId: sign.saltDeficiencyId,
				potency: "6X",
				frequency: formatFrequencyForLang("TDS (3 times daily)", lang),
				dosageInstructions: formatDosageForLang("4 tablets dissolved in lukewarm water before meals", lang),
				followUpNotes: `${indicatorPrefix}: ${sign.signName[lang]}. ${appearancePrefix}: ${sign.visualDescription[lang]}`,
				consultationDate: (/* @__PURE__ */ new Date()).toLocaleDateString(lang === "hi" ? "hi-IN" : lang === "pa" ? "pa-IN" : "en-US", {
					year: "numeric",
					month: "short",
					day: "numeric"
				}),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
				prakriti: patientPrakriti,
				customClinicalNotes: sign.clinicalPathology[lang]
			}, ...await loadSecureNotebook() || []];
			await saveSecureNotebook(updated);
			setQuickAddedSignId(sign.id);
			playChime?.();
			setTimeout(() => setQuickAddedSignId(null), 3e3);
		} catch (err) {
			console.warn("Quick add error:", err);
		}
	};
	const labels = {
		en: {
			vaultTitle: "Advanced Facial Diagnosis Engine (मुखाकृति विज्ञान)",
			vaultSub: "Facies Biochemic Diagnostic Guide ✦ Kurt Hickethier & Dr. Schüssler Classical Pointers",
			searchPlaceholder: "Search facial sign, feature, wrinkle, or salt (e.g. Snail track, Forehead)...",
			visualPointer: "Visual Diagnostic Appearance:",
			saltDeficiency: "Primary Tissue Salt Deficiency:",
			pathology: "Cellular Histological Mechanism:",
			restoration: "Restorative Biochemic Protocol:",
			quickAdd: "⚡ Prescribe Deficiency Remedy",
			quickAdded: "✓ Added to Rx Book!",
			examineInPothi: "Examine Salt in Pothi",
			methodologyNote: "Methodology: According to classical biochemic facies diagnosis, cellular mineral deficits manifest in subdermal elasticity, skin transparency, lip fissures, and thermal flush points before physical pathology sets in."
		},
		hi: {
			vaultTitle: "मुखाकृति विज्ञान (Advanced Facial Diagnosis)",
			vaultSub: "चेहरे के लक्षणों से १२ लवणों की कमी की प्रामाणिक पहचान ✦ कर्ट हिकेथियर व डॉ. शूस्लर पद्धति",
			searchPlaceholder: "चेहरे का लक्षण, झुर्रियां, रंगत या लवण (जैसे माथा, होंठ) खोजें...",
			visualPointer: "प्रत्यक्ष बाह्य दृश्य लक्षण (Visual Sign):",
			saltDeficiency: "शरीर में इस मुख्य जैविक लवण की कमी:",
			pathology: "कोशिकीय विकृति व आंतरिक कारण:",
			restoration: "पुनर्स्थापक लवण चिकित्सा विधान:",
			quickAdd: "⚡ दैनिकी पर्चे में दर्ज करें",
			quickAdded: "✓ पर्चे में दर्ज हुआ!",
			examineInPothi: "पोथी में लवण देखें",
			methodologyNote: "सिद्धांत: बायोकेमिक मुखाकृति विज्ञान अनुसार शरीर में किसी भी लवण की कमी होने पर त्वचा की लोच, झुर्रियों के स्वरूप, होंठों के कटाव व आंखों के रंग में तुरंत सूक्ष्म परिवर्तन दिखाई देने लगते हैं।"
		},
		pa: {
			vaultTitle: "ਮੁਖਾਕ੍ਰਿਤੀ ਵਿਗਿਆਨ (Facial Diagnosis)",
			vaultSub: "ਚਿਹਰੇ ਦੇ ਨਿਸ਼ਾਨਾਂ ਤੋਂ ੧੨ ਲੂਣਾਂ ਦੀ ਘਾਟ ਦੀ ਪਛਾਣ ✦ ਡਾ. ਸ਼ੂਸਲਰ ਤੇ ਹਿਕੀਥੀਅਰ ਵਿਧੀ",
			searchPlaceholder: "ਚਿਹਰੇ ਦੇ ਲੱਛਣ, ਝੁਰੜੀਆਂ ਜਾਂ ਲੂਣ ਖੋਜੋ...",
			visualPointer: "ਚਿਹਰੇ ਤੇ ਦਿਸਣ ਵਾਲਾ ਨਿਸ਼ਾਨ:",
			saltDeficiency: "ਮੁੱਖ ਜੈਵਿਕ ਲੂਣ ਦੀ ਘਾਟ:",
			pathology: "ਅੰਦਰੂਨੀ ਸਰੀਰਕ ਕਾਰਨ:",
			restoration: "ਇਲਾਜ ਤੇ ਖੁਰਾਕ ਵਿਧੀ:",
			quickAdd: "⚡ ਪਰਚੇ ਚ ਸ਼ਾਮਲ ਕਰੋ",
			quickAdded: "✓ ਪਰਚੇ ਚ ਦਰਜ ਹੋ ਗਿਆ!",
			examineInPothi: "ਪੋਥੀ ਚ ਲੂਣ ਦੇਖੋ",
			methodologyNote: "ਸਿਧਾਂਤ: ਬਾਇਓਕੈਮਿਕ ਵਿਗਿਆਨ ਅਨੁਸਾਰ ਸੈੱਲਾਂ ਚ ਖਣਿਜਾਂ ਦੀ ਕਮੀ ਚਿਹਰੇ ਦੀ ਚਮੜੀ, ਬੁੱਲ੍ਹਾਂ ਤੇ ਅੱਖਾਂ ਦੇ ਰੰਗ ਤੋਂ ਸਪੱਸ਼ਟ ਪਛਾਣੀ ਜਾ ਸਕਦੀ ਹੈ।"
		}
	}[lang];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full pb-16 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setActiveStudio("face");
							playChime?.();
						},
						className: `min-h-[44px] px-2 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${activeStudio === "face" ? "bg-[var(--accent-primary)] text-white" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanFace, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: lang === "hi" ? "मुखाकृति" : lang === "pa" ? "ਚਿਹਰਾ" : "Face Photo"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setActiveStudio("tongue");
							playChime?.();
						},
						className: `min-h-[44px] px-2 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${activeStudio === "tongue" ? "bg-[var(--accent-primary)] text-white" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: lang === "hi" ? "जिह्वा परीक्षण" : lang === "pa" ? "ਜੀਭ ਜਾਂਚ" : "Tongue"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setActiveStudio("lab");
							playChime?.();
						},
						className: `min-h-[44px] px-2 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${activeStudio === "lab" ? "bg-[var(--accent-primary)] text-white" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: lang === "hi" ? "लैब रिपोर्ट" : lang === "pa" ? "ਲੈਬ ਰਿਪੋਰਟ" : "Lab Report"
						})]
					})
				]
			}),
			activeStudio === "tongue" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TongueDiagnosisStudio, {
				lang,
				onNavigateVault,
				onOpenAssistantWithContext,
				playChime
			}),
			activeStudio === "lab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabReportAnalyzer, {
				lang,
				onNavigateVault,
				playChime
			}),
			activeStudio === "face" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacePhotoAnalyzer, {
					lang,
					onNavigateVault,
					onOpenAssistantWithContext,
					playChime
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3.5 sm:p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs relative overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "p-1.5 rounded-xl bg-amber-500/10 text-amber-700 text-base",
									children: "🔍"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base sm:text-lg font-black font-serif text-[var(--text-main)]",
									children: labels.vaultTitle
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[var(--text-muted)] mt-0.5",
								children: labels.vaultSub
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "self-start sm:self-auto px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/25",
								children: [FACIAL_SIGNS.length, " Diagnostic Indicators"]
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none",
							children: zones.map((zone) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									setActiveZone(zone.id);
									playChime?.();
								},
								className: `px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap cursor-pointer transition-all flex items-center gap-1.5 ${activeZone === zone.id ? "bg-gradient-to-r from-amber-700 to-amber-800 text-white shadow-xs font-bold" : "bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)] border border-[var(--border-color)]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: zone.icon }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: zone.label[lang] })]
							}, zone.id))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-[var(--text-muted)] flex items-start gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 text-amber-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "leading-relaxed text-[11px]",
						children: labels.methodologyNote
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-3.5",
					children: filteredSigns.map((fs) => {
						const salt = TISSUE_SALTS.find((s) => s.id === fs.saltDeficiencyId);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs hover:border-amber-400 transition-all flex flex-col justify-between space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5 border-b border-[var(--border-color)] pb-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300",
											children: [
												fs.iconSymbol,
												" ",
												fs.zoneLabel[lang]
											]
										}), salt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] font-mono text-[var(--text-muted)]",
											children: ["Salt #", salt.number]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-bold font-serif text-[var(--text-main)] leading-snug",
										children: fs.signName[lang]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-wider",
										children: labels.visualPointer
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[var(--text-main)] leading-relaxed bg-[var(--bg-card-sub)] p-2.5 rounded-xl border border-[var(--border-color)]",
										children: fs.visualDescription[lang]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] uppercase font-bold text-amber-800 dark:text-amber-300 block",
										children: labels.saltDeficiency
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-black font-serif text-amber-950 dark:text-amber-100",
										children: salt ? `${salt.latinName} (${salt.chemicalFormula})` : fs.saltDeficiencyId
									})] }), salt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => onNavigateVault("pothi", salt.id),
										className: "p-1 rounded-lg hover:bg-amber-500/20 text-amber-800 dark:text-amber-300 cursor-pointer",
										title: "View in Pothi",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-wider block",
										children: labels.pathology
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[var(--text-main)] mt-0.5 leading-relaxed",
										children: fs.clinicalPathology[lang]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-900 dark:text-emerald-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold",
											children: [labels.restoration, " "]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: fs.restorationTip[lang] })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-[var(--border-color)] flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => handleQuickAddPrescription(fs),
										className: `px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs active:scale-95 ${quickAddedSignId === fs.id ? "bg-emerald-700 text-white" : "bg-amber-500/15 text-amber-800 dark:text-amber-200 hover:bg-amber-500/25 border border-amber-500/30"}`,
										children: quickAddedSignId === fs.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.quickAdded })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-3.5 h-3.5 text-amber-600 fill-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.quickAdd })] })
									}), salt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => onNavigateVault("pothi", salt.id),
										className: "px-2.5 py-1 text-xs font-bold text-amber-800 dark:text-amber-300 hover:underline flex items-center gap-1 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.examineInPothi }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
									})]
								})
							]
						}, fs.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setShowQuickFaceTable((v) => !v),
						className: "w-full min-h-[46px] px-4 py-2.5 flex items-center justify-between text-xs font-bold text-[var(--text-main)] hover:bg-amber-500/5 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "दैनिक 6-क्षेत्र चेहरा जांच व 12-लवण त्वरित तालिका" : lang === "pa" ? "ਰੋਜ਼ਾਨਾ 6-ਖੇਤਰ ਚਿਹਰਾ ਜਾਂਚ ਤੇ 12-ਲੂਣ ਤੁਰੰਤ ਸਾਰਣੀ" : "Daily 6-Zone Face Check & 12-Salt Quick Reference Table" }), showQuickFaceTable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4" })]
					}), showQuickFaceTable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 pt-1 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 gap-2",
							children: FACE_DIAGNOSIS_DAILY_ZONES.map((z, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[10.5px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold text-amber-800 dark:text-amber-300",
									children: z.zone[lang]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[var(--text-muted)]",
									children: z.check[lang]
								})]
							}, i))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[10.5px]",
							children: Object.values(CLINICAL_SUMMARY_12).sort((a, b) => a.number - b.number).map((row) => {
								const s = TISSUE_SALTS.find((x) => x.id === row.saltId);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onNavigateVault("pothi", row.saltId),
									className: "flex items-start justify-between gap-2 p-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-left cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-[var(--text-main)]",
											children: [
												row.number,
												". ",
												s?.latinName || row.saltId
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-[var(--text-muted)] leading-snug",
											children: row.faceQuickSigns[lang]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "w-2.5 h-2.5 rounded-full shrink-0 mt-1",
										style: { backgroundColor: row.colorCodeHex }
									})]
								}, row.saltId);
							})
						})]
					})]
				})
			] })
		]
	});
};
//#endregion
export { VaultFacialDiagnosis };

import { t as ArrowRight } from "./arrow-right-DFc0uKbd.js";
import { t as CircleX } from "./circle-x-Cb645Jfb.js";
import { t as Info } from "./info-B9OZb9w8.js";
import { t as RotateCcw } from "./rotate-ccw-06EYZHTo.js";
import { t as Zap } from "./zap-jYusoO2J.js";
import { S as createLucideIcon, T as __toESM, c as Sparkles, o as User, t as require_jsx_runtime, w as require_react } from "./index-D1FZvBxr.js";
import { t as TISSUE_SALTS } from "./saltsData-BwgCH-IM.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleCheckBig = createLucideIcon("circle-check-big", [["path", {
	d: "M21.801 10A10 10 0 1 1 17 3.335",
	key: "yps3ct"
}], ["path", {
	d: "m9 11 3 3L22 4",
	key: "1pflzl"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var HeartPulse = createLucideIcon("heart-pulse", [["path", {
	d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
	key: "mvr1a0"
}], ["path", {
	d: "M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27",
	key: "auskq0"
}]]);
//#endregion
//#region src/data/quizData.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var CLINICAL_CASES = [
	{
		id: "case_1",
		caseNumber: 1,
		title: {
			en: "Clinical Case: The Agonizing Spasmodic Colic",
			hi: "चिकित्सीय प्रकरण: तीव्र ऐंठनदार मासिक मरोड़",
			pa: "ਕਲੀਨਿਕਲ ਕੇਸ: ਮਾਹਵਾਰੀ ਦਾ ਤੇਜ਼ ਕੜਵੱਲ ਦਰਦ"
		},
		patientAge: 26,
		gender: {
			en: "Female",
			hi: "महिला",
			pa: "ਔਰਤ"
		},
		complexion: {
			en: "Pale, nervous, sensitive physique with dark circles under eyes",
			hi: "पीलापन लिए, संवेदनशील तंत्रिका प्रकृति, आंखों के नीचे काले घेरे",
			pa: "ਪੀਲਾ ਚਿਹਰਾ, ਨਾਜ਼ੁਕ ਤੰਦਰੁਸਤੀ, ਅੱਖਾਂ ਹੇਠ ਕਾਲੇ ਘੇਰੇ"
		},
		chronicSensation: {
			en: "Darting, lightning-like shooting abdominal cramps forcing her to double up in bed; unbearable neuralgic pains.",
			hi: "बिजली के झटके जैसा अचानक चुभनदार दर्द जिससे वह बिस्तर पर आगे झुककर दोहरी हो जाती है।",
			pa: "ਬਿਜਲੀ ਦੇ ਝਟਕੇ ਵਰਗਾ ਤੇਜ਼ ਚੀਸਾਂ ਵਾਲਾ ਦਰਦ ਜਿਸ ਨਾਲ ਮਰੀਜ਼ ਦੂਹਰੀ ਹੋ ਜਾਵੇ।"
		},
		dischargeType: {
			en: "Dark stringy discharge preceded by severe cramping paroxysms",
			hi: "दर्द के तेज दौरों के साथ गाढ़ा कड़ा स्राव",
			pa: "ਤੇਜ਼ ਕੜਵੱਲਾਂ ਨਾਲ ਕਾਲਾ ਗਾੜ੍ਹਾ ਰੇਸ਼ਾ"
		},
		modalities: {
			en: "Aggravated by cold drafts and cold water; instantly ameloriated by hot water bottle and firm abdominal pressure.",
			hi: "ठंडी हवा व ठंडे पानी से दर्द बढ़ता है; गर्म पानी की थैली से सिकाई व जोर से दबाने पर तुरंत राहत।",
			pa: "ਠੰਡੀ ਹਵਾ ਨਾਲ ਦਰਦ ਵਧਦਾ ਹੈ; ਗਰਮ ਬੋਤਲ ਦੇ ਸੇਕ ਅਤੇ ਦਬਾਉਣ ਨਾਲ ਤੁਰੰਤ ਅਰਾਮ।"
		},
		correctSaltId: "mag-phos",
		options: [
			"mag-phos",
			"calc-phos",
			"ferr-phos",
			"kali-phos"
		],
		anatomicalExplanation: {
			en: "Magnesia Phosphorica (MgHPO₄) is the premier anti-spasmodic mineral salt found in white nerve fibers and smooth muscle cells. Deficiency impairs calcium-magnesium ATPase muscle pump relaxation, causing violent tonic spasms that melt away under thermal heat.",
			hi: "मैग्नेशिया फॉस्फोरिका (MgHPO₄) श्वेत तंत्रिका तंतुओं एवं चिकनी मांसपेशियों का मुख्य ऐंठन-निवारक लवण है। इसकी कमी से मांसपेशियों में तीव्र जकड़न होती है, जो गर्म तापमान की सिकाई से तुरंत शांत हो जाती है।",
			pa: "ਮੈਗਨੀਸ਼ੀਆ ਫ਼ਾਸਫ਼ੋਰੀਕਾ ਚਿੱਟੇ ਨਸ ਤੰਤੂਆਂ ਅਤੇ ਮਾਸਪੇਸ਼ੀਆਂ ਦਾ ਮੁੱਖ ਕੜਵੱਲ-ਨਿਵਾਰਕ ਲੂਣ ਹੈ। ਇਸਦੀ ਘਾਟ ਨਾਲ ਪੱਠੇ ਖਿੱਚੇ ਜਾਂਦੇ ਹਨ ਜੋ ਗਰਮ ਸੇਕ ਨਾਲ ਢਿੱਲੇ ਪੈ ਜਾਂਦੇ ਹਨ।"
		}
	},
	{
		id: "case_2",
		caseNumber: 2,
		title: {
			en: "Clinical Case: The Sun-Triggered Hammering Headache",
			hi: "चिकित्सीय प्रकरण: धूप से बढ़ता हथौड़े जैसा सिरदर्द",
			pa: "ਕਲੀਨਿਕਲ ਕੇਸ: ਧੁੱਪ ਨਾਲ ਵਧਦਾ ਹਥੌੜਾ ਮਾਰਕ ਸਿਰਦਰਦ"
		},
		patientAge: 34,
		gender: {
			en: "Female",
			hi: "महिला",
			pa: "ਔਰਤ"
		},
		complexion: {
			en: "Sallow, greasy skin, cracked lower lip with deep central vertical fissure",
			hi: "कांतिहीन तैलीय त्वचा, निचले होंठ के बीच में गहरा चीरा (फटा होंठ)",
			pa: "ਤੇਲ ਵਾਲੀ ਚਮੜੀ, ਹੇਠਲੇ ਬੁੱਲ੍ਹ ਦਾ ਵਿਚਕਾਰੋਂ ਪਾਟਣਾ"
		},
		chronicSensation: {
			en: "Violent throbbing headache as if thousands of little hammers were beating in brain, rising from 10 AM, peaking at midday.",
			hi: "हजारों छोटे हथौड़े चलने जैसा भयंकर सिरदर्द, जो सुबह १० बजे शुरू होकर दोपहर १२ बजे चरम पर पहुंचता है।",
			pa: "ਸਿਰ ਵਿੱਚ ਹਜ਼ਾਰਾਂ ਛੋਟੇ ਹਥੌੜੇ ਵੱਜਣ ਵਰਗੀ ਚੀਸ, ਜੋ ਸਵੇਰੇ ੧੦ ਵਜੇ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ।"
		},
		dischargeType: {
			en: "Clear watery acrid coryza resembling egg-white, intense unquenchable thirst for cold water",
			hi: "अंडे की सफेदी जैसा पानीदार पतला जुकाम, अत्यधिक प्यास तथा नमक की तीव्र चाह",
			pa: "ਅੰਡੇ ਦੀ ਸਫ਼ੈਦੀ ਵਰਗਾ ਪਾਣੀ ਵਾਲਾ ਜ਼ੁਕਾਮ ਅਤੇ ਲੂਣ ਖਾਣ ਦੀ ਬਹੁਤ ਤਾਂਘ"
		},
		modalities: {
			en: "Aggravated by bright sunshine, seaside air, and mental exertion; relieved by lying on something hard in a dark room.",
			hi: "तेज धूप, समुद्र तट व पढ़ाई से बढ़ता है; अंधेरे कमरे में किसी सख्त चीज पर सिर टिकाकर लेटने से आराम।",
			pa: "ਤੇਜ਼ ਧੁੱਪ ਨਾਲ ਵਧਦਾ ਹੈ; ਹਨੇਰੇ ਕਮਰੇ ਚ ਸਖ਼ਤ ਸਿਰਹਾਣੇ ਤੇ ਲੇਟਣ ਨਾਲ ਘਟਦਾ ਹੈ।"
		},
		correctSaltId: "nat-mur",
		options: [
			"nat-mur",
			"ferr-phos",
			"kali-mur",
			"silicea"
		],
		anatomicalExplanation: {
			en: "Natrum Muriaticum (NaCl) orchestrates cellular osmosis. Its tissue disturbance causes simultaneous dry mucous membranes and excessive watery fluid flux with classical hammer-beating cerebral arterial pulsations.",
			hi: "नेट्रम म्यूरिएटिकम (NaCl) कोशिकाओं में जल वितरण का प्रधान नियंत्रक है। इसके अभाव से मस्तिष्क की धमनियों में हथौड़े जैसी धड़कन, होठों का फटना और नमक की तीव्र भूख होती है।",
			pa: "ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ ਸੈੱਲਾਂ ਵਿੱਚ ਪਾਣੀ ਦੀ ਆਵਾਜਾਈ ਨੂੰ ਨਿਯੰਤਰਿਤ ਕਰਦਾ ਹੈ। ਇਸਦੀ ਗੜਬੜੀ ਨਾਲ ਸਿਰਦਰਦ ਅਤੇ ਖੁਸ਼ਕੀ ਹੁੰਦੀ ਹੈ।"
		}
	},
	{
		id: "case_3",
		caseNumber: 3,
		title: {
			en: "Clinical Case: The Wet-Weather Asthmatic Morning Crisis",
			hi: "चिकित्सीय प्रकरण: नम मौसम का दमा व प्रातःकालीन दस्त",
			pa: "ਕਲੀਨਿਕਲ ਕੇਸ: ਬਰਸਾਤੀ ਦਮਾ ਅਤੇ ਸਵੇਰ ਦੇ ਦਸਤ"
		},
		patientAge: 52,
		gender: {
			en: "Male",
			hi: "पुरुष",
			pa: "ਮਰਦ"
		},
		complexion: {
			en: "Bloated, sallow yellowish complexion, sluggish liver habitus, living in damp ground floor flat",
			hi: "फूला हुआ पीलापन लिए चेहरा, सुस्त यकृत, सीलदार भूतल मकान का निवासी",
			pa: "ਸੁੱਜਿਆ ਪੀਲਾ ਚਿਹਰਾ, ਸੁਸਤ ਜਿਗਰ, ਸਿਲ੍ਹ ਵਾਲੇ ਕਮਰੇ ਚ ਰਹਿਣ ਵਾਲਾ"
		},
		chronicSensation: {
			en: "Painful rattling loose cough with sharp soreness in lower left chest; patient must compress the chest with both hands when coughing.",
			hi: "घड़घड़ाहट वाली ढीली खांसी, बाएं सीने के निचले भाग में तेज दर्द, खांसते समय सीने को दोनों हाथों से भींचना पड़ता है।",
			pa: "ਛਾਤੀ ਚ ਖੜਖੜਾਹਟ ਵਾਲੀ ਖੰਘ, ਖੱਬੇ ਪਾਸੇ ਤੇਜ਼ ਪੀੜ, ਖੰਘਦੇ ਸਮੇਂ ਛਾਤੀ ਨੂੰ ਹੱਥਾਂ ਨਾਲ ਫੜਨਾ ਪੈਂਦਾ ਹੈ।"
		},
		dischargeType: {
			en: "Dirty greenish-brown coating on tongue, morning sputtering loose gushing stool, bitter mouth taste",
			hi: "जीभ पर मैला हरा-भूरा लेप, सुबह बिस्तर छोड़ते ही आवाज के साथ तेज दस्त, मुंह का स्वाद कड़वा",
			pa: "ਜੀਭ ਤੇ ਗੰਦੀ ਹਰੀ ਪਰਤ, ਸਵੇਰੇ ਉੱਠਦਿਆਂ ਹੀ ਗੈਸ ਨਾਲ ਪਤਲੇ ਦਸਤ, ਕੌੜਾ ਮੂੰਹ"
		},
		modalities: {
			en: "Severely aggravated in damp rainy weather, near rivers or basement dampness; ameloriated by dry warm sunny climate.",
			hi: "बरसात, सीलन व नदी-तालाब के पास रोग भड़कता है; सूखे गर्म धूप वाले मौसम में स्वतः राहत।",
			pa: "ਮੀਂਹ-ਸਿਲ੍ਹ ਚ ਰੋਗ ਵਧਦਾ ਹੈ; ਸੁੱਕੇ ਗਰਮ ਮੌਸਮ ਵਿੱਚ ਅਰਾਮ ਮਿਲਦਾ ਹੈ।"
		},
		correctSaltId: "nat-sulph",
		options: [
			"nat-sulph",
			"kali-sulph",
			"calc-sulph",
			"mag-phos"
		],
		anatomicalExplanation: {
			en: "Natrum Sulphuricum (Na₂SO₄) is the master biochemical dehydrator that eliminates hydremic dampness from the liver and respiratory system. It reigns supreme in hydrogenoid constitutions with lower-left lung inflammation.",
			hi: "नेट्रम सल्फ्यूरिकम (Na₂SO₄) शरीर से अतिरिक्त दूषित जल व पित्त को बाहर निकालने वाला मुख्य लवण है। यह सीलन से बिगड़ने वाले रोगों व बाएं फेफड़े की जलन को ठीक करता है।",
			pa: "ਨੈਟ੍ਰਮ ਸਲਫ਼ਿਊਰਿਕਮ ਜਿਗਰ ਅਤੇ ਫੇਫੜਿਆਂ ਵਿੱਚੋਂ ਵਾਧੂ ਗੰਦਾ ਪਾਣੀ ਕੱਢਣ ਵਾਲਾ ਪ੍ਰਮੁੱਖ ਲੂਣ ਹੈ।"
		}
	},
	{
		id: "case_4",
		caseNumber: 4,
		title: {
			en: "Clinical Case: The Burnout Exhaustion of the Final Exams",
			hi: "चिकित्सीय प्रकरण: अत्यधिक पढ़ाई से मानसिक पक्षाघात व अनिद्रा",
			pa: "ਕਲੀਨਿਕਲ ਕੇਸ: ਪੜ੍ਹਾਈ ਤੋਂ ਬਾਅਦ ਦਿਮਾਗੀ ਕਮਜ਼ੋਰੀ ਤੇ ਬੇਚੈਨੀ"
		},
		patientAge: 21,
		gender: {
			en: "Female",
			hi: "महिला",
			pa: "ਔਰਤ"
		},
		complexion: {
			en: "Pale, haggard, nervous twitching of eyelids, cold extremities, trembling fingers",
			hi: "चेहरे पर गहरी थकावट, पलकों का फड़कना, हाथ-पैर ठंडे व उंगलियों में कंपन",
			pa: "ਥੱਕਿਆ ਚਿਹਰਾ, ਅੱਖਾਂ ਦੇ ਪਲਕਾਂ ਦਾ ਫੜਕਣਾ, ਹੱਥ-ਪੈਰ ਠੰਡੇ ਤੇ ਉਂਗਲਾਂ ਚ ਕੰਬਣੀ"
		},
		chronicSensation: {
			en: "Brain-fag; inability to articulate thoughts or remember read text; empty, sinking feeling in stomach pit relieved by eating.",
			hi: "स्मृति मंदी, मस्तिष्क सुन्न, पढ़ा हुआ भूल जाना; पेट के गड्ढे में गहरा खालीपन जो कुछ खाने से शांत हो।",
			pa: "ਦਿਮਾਗ ਸੁੰਨ ਹੋਣਾ, ਪੜ੍ਹਿਆ ਭੁੱਲ ਜਾਣਾ; ਢਿੱਡ ਚ ਖਾਲੀਪਣ ਦਾ ਅਹਿਸਾਸ ਜੋ ਕੁਝ ਖਾਣ ਨਾਲ ਘਟੇ।"
		},
		dischargeType: {
			en: "Foul breath (halitosis), offensive sweat smelling like old onions, nervous diarrhea before viva",
			hi: "मुंह की सांस में तीव्र दुर्गंध, पसीने में बदबू, परीक्षा से पूर्व घबराहट के दस्त",
			pa: "ਸਾਹ ਅਤੇ ਪਸੀਨੇ ਚੋਂ ਬਦਬੂ, ਇਮਤਿਹਾਨ ਤੋਂ ਪਹਿਲਾਂ ਘਬਰਾਹਟ ਦੇ ਦਸਤ"
		},
		modalities: {
			en: "Aggravated by mental effort, solitary brooding, cold air; relieved by warmth, rest, gentle reassurance.",
			hi: "मानसिक तनाव व अकेले रहने से बढ़ता है; गर्माहट, आराम व सांत्वना से शांति।",
			pa: "ਦਿਮਾਗੀ ਜ਼ੋਰ ਨਾਲ ਵਧਦਾ ਹੈ; ਨਿੱਘ ਅਤੇ ਆਰਾਮ ਨਾਲ ਰਾਹਤ ਮਿਲਦੀ ਹੈ।"
		},
		correctSaltId: "kali-phos",
		options: [
			"kali-phos",
			"calc-phos",
			"mag-phos",
			"ferr-phos"
		],
		anatomicalExplanation: {
			en: "Kali Phosphoricum (K₂HPO₄) is the vital mineral basis of nerve lecithin and grey brain matter. Its depletion leads to neurasthenia, mental prostration, and decomposition of bodily fluids causing fetid odor.",
			hi: "काली फॉस्फोरिकम (K₂HPO₄) मस्तिष्क के ग्रे मैटर तथा तंत्रिका कोशिकाओं का अनिवार्य घटक है। इसकी कमी से मानसिक टूटन, अत्यधिक घबराहट और शारीरिक स्रावों में दुर्गंध पैदा होती है।",
			pa: "ਕਾਲੀ ਫ਼ਾਸਫ਼ੋਰੀਕਮ ਦਿਮਾਗ ਦੇ ਸੈੱਲਾਂ ਦਾ ਮੁੱਖ ਖ਼ੁਰਾਕੀ ਲੂਣ ਹੈ। ਇਸਦੀ ਘਾਟ ਨਾਲ ਦਿਮਾਗੀ ਥਕਾਵਟ ਅਤੇ ਕਮਜ਼ੋਰੀ ਹੁੰਦੀ ਹੈ।"
		}
	},
	{
		id: "case_5",
		caseNumber: 5,
		title: {
			en: "Clinical Case: The Deep Ripening Abscess with Embedded Splinter",
			hi: "चिकित्सीय प्रकरण: लकड़ी के कांटे से पका गहरा नासूर व बदबूदार पसीना",
			pa: "ਕਲੀਨਿਕਲ ਕੇਸ: ਡੂੰਘਾ ਪੱਕਿਆ ਫੋੜਾ ਅਤੇ ਪੈਰਾਂ ਦੀ ਬਦਬੂ"
		},
		patientAge: 40,
		gender: {
			en: "Male",
			hi: "पुरुष",
			pa: "ਮਰਦ"
		},
		complexion: {
			en: "Pale, fragile, sensitive to cold, wrapped in heavy woolens even indoors",
			hi: "कमजोर, अत्यधिक शीत-संवेदनशील, कमरे के भीतर भी गर्म शॉल ओढ़े हुए",
			pa: "ਕਮਜ਼ੋਰ, ਠੰਡ ਬਹੁਤ ਲੱਗਦੀ, ਕਮਰੇ ਚ ਵੀ ਗਰਮ ਸ਼ਾਲ ਲਪੇਟੀ ਹੋਈ"
		},
		chronicSensation: {
			en: "Deep throbbing cellular pain in foot heel after stepping on wood splinter 2 weeks ago; wound closed over but pus is trapped inside.",
			hi: "पैर की एड़ी में कांटा चुभने के बाद अंदर ही अंदर मवाद भरना, तेज टीसें मारना, फोड़ा ऊपर से बंद हो गया है।",
			pa: "ਅੱਡੀ ਚ ਕੰਡਾ ਖੁੱਭਣ ਤੋਂ ਬਾਅਦ ਅੰਦਰੇ-ਅੰਦਰ ਪਾਕ ਭਰਨਾ ਤੇ ਟੀਸਾਂ ਪੈਣੀਆਂ।"
		},
		dischargeType: {
			en: "Profuse intensely offensive foot sweat destroying socks; brittle fingernails with white specks",
			hi: "पैरों से अत्यधिक बदबूदार पसीना जो जुराबों को गला दे; नाखूनों पर सफेद धब्बे व चटकन",
			pa: "ਪੈਰਾਂ ਚੋਂ ਤੇਜ਼ ਬਦਬੂਦਾਰ ਪਸੀਨਾ; ਨਹੁੰਆਂ ਤੇ ਚਿੱਟੇ ਦਾਗ਼ ਅਤੇ ਭੁਰਭੁਰਾਪਨ"
		},
		modalities: {
			en: "Aggravated by uncovering, cold drafts; relieved by wrapping head and feet in thick warm blankets.",
			hi: "हवा लगने या कपड़ा हटाने से बढ़ता है; सिर व पैरों को ऊनी कपड़े से लपेटने पर आराम।",
			pa: "ਕੱਪੜਾ ਹਟਾਉਣ ਤੇ ਵਧਦਾ ਹੈ; ਗਰਮ ਕੱਪੜੇ ਨਾਲ ਲਪੇਟਣ ਤੇ ਅਰਾਮ।"
		},
		correctSaltId: "silicea",
		options: [
			"silicea",
			"calc-sulph",
			"kali-mur",
			"calc-fluor"
		],
		anatomicalExplanation: {
			en: "Silicea (SiO₂) acts as nature’s surgical scalpel. It promotes suppurative cellular demarcation to expel foreign bodies and opens trapped deep-seated abscesses cleanly.",
			hi: "साइलीशिया (SiO₂) बायोकेमिक का प्राकृतिक सर्जन है। यह गहरे बंद फोड़े को पकाकर उसका मुंह खोलता है तथा अंदर धंसे हुए कांटे या कांच को बाहर निकाल फेंकता है।",
			pa: "ਸਾਈਲੀਸ਼ੀਆ ਕੁਦਰਤੀ ਸਰਜਨ ਦੀ ਤਰ੍ਹਾਂ ਕੰਮ ਕਰਦਾ ਹੈ। ਇਹ ਫੋੜੇ ਦਾ ਮੂੰਹ ਖੋਲ੍ਹ ਕੇ ਕੰਡੇ ਨੂੰ ਬਾਹਰ ਕੱਢਦਾ ਹੈ।"
		}
	},
	{
		id: "case_6",
		caseNumber: 6,
		title: {
			en: "Clinical Case: The Thick White Tongue and Second-Stage Tonsillitis",
			hi: "चिकित्सीय प्रकरण: टॉन्सिल पर सफेद धब्बे व सफेद लेपदार जीभ",
			pa: "ਕਲੀਨਿਕਲ ਕੇਸ: ਟੌਂਸਿਲਾਂ ਤੇ ਚਿੱਟੇ ਨਿਸ਼ਾਨ ਅਤੇ ਚਿੱਟੀ ਜੀਭ"
		},
		patientAge: 15,
		gender: {
			en: "Male",
			hi: "किशोर बालक",
			pa: "ਮੁੰਡਾ"
		},
		complexion: {
			en: "Flabby, sluggish glandular constitution, swollen submandibular lymph glands",
			hi: "थुलथुला शरीर, ग्रंथियों की सुस्ती, जबड़े के नीचे सूजी हुई गिल्टियां",
			pa: "ਮੋਟਾ ਸਰੀਰ, ਗਲੇ ਹੇਠ ਸੁੱਜੀਆਂ ਹੋਈਆਂ ਗੰਢਾਂ"
		},
		chronicSensation: {
			en: "Difficulty swallowing solids; sensation of plugging in middle ears with muffled hearing and clicking on swallowing.",
			hi: "निगलने में रुकावट; कानों में भारीपन व सनसनाहट, थूक निगलते समय कान में कट-कट आवाज।",
			pa: "ਕੁਝ ਲੰਘਾਉਣ ਚ ਦਿੱਕਤ; ਕੰਨ ਬੰਦ ਹੋਣਾ ਅਤੇ ਆਵਾਜ਼ ਘੱਟ ਸੁਣਨਾ।"
		},
		dischargeType: {
			en: "Thick, pasty, milk-white or grayish coating on base of tongue; thick white fibrinous phlegm",
			hi: "जीभ की जड़ पर आटानुमा मोटी सफेद परत; खांसने पर गाढ़ा दूध जैसा सफेद बलगम",
			pa: "ਜੀਭ ਤੇ ਮੋਟੀ ਚਿੱਟੀ ਪਰਤ; ਗਾੜ੍ਹਾ ਦੁੱਧ ਵਰਗਾ ਚਿੱਟਾ ਬਲਗਮ"
		},
		modalities: {
			en: "Aggravated by fatty foods, cold drinks, moving around; relieved by warm fluids and resting.",
			hi: "घी-तेल, पेस्ट्री, ठंडा पानी पीने से बढ़ता है; गर्म पानी से गरारे करने पर आराम।",
			pa: "ਤਲੀਆਂ ਚੀਜ਼ਾਂ ਅਤੇ ਠੰਡੇ ਪਾਣੀ ਨਾਲ ਵਧਦਾ ਹੈ; ਕੋਸੇ ਪਾਣੀ ਨਾਲ ਅਰਾਮ।"
		},
		correctSaltId: "kali-mur",
		options: [
			"kali-mur",
			"ferr-phos",
			"nat-mur",
			"calc-fluor"
		],
		anatomicalExplanation: {
			en: "Kali Muriaticum (KCl) regulates blood fibrin and mucous glandular secretion. In the second stage of inflammation, fibrin leaks into tissues producing the hallmark white coating and Eustachian tube blockages.",
			hi: "काली म्यूरिएटिकम (KCl) शरीर में फाइब्रिन तथा श्लेष्मा स्राव को नियंत्रित करता है। शोथ के दूसरे चरण में फाइब्रिन का जमाव होने से जीभ पर सफेद लेप और गाढ़ा कफ बनता है।",
			pa: "ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ ਸਰੀਰ ਵਿੱਚ ਫਾਈਬਰਿਨ ਨੂੰ ਸੰਤੁਲਿਤ ਕਰਦਾ ਹੈ ਅਤੇ ਚਿੱਟੇ ਕਫ਼ ਨੂੰ ਪਤਲਾ ਕਰਦਾ ਹੈ।"
		}
	},
	{
		id: "case_7",
		caseNumber: 7,
		title: {
			en: "Clinical Case: The Sour Vomiting Infant with Golden Tongue",
			hi: "चिकित्सीय प्रकरण: खट्टी उल्टी व तालू पर सुनहरी पीली मलाईदार परत",
			pa: "ਕਲੀਨਿਕਲ ਕੇਸ: ਖੱਟੀ ਉਲਟੀ ਅਤੇ ਸੁਨਹਿਰੀ ਪੀਲੀ ਜੀਭ"
		},
		patientAge: 4,
		gender: {
			en: "Child",
			hi: "बालक",
			pa: "ਬਾਲਕ"
		},
		complexion: {
			en: "Restless child, rubbing nose, grinding teeth in sleep, sour curd-like body odor",
			hi: "बेचैन बच्चा, बार-बार नाक खुजलाना, नींद में दांत पीसना, शरीर से खट्टी गंध",
			pa: "ਬੇਚੈਨ ਬੱਚਾ, ਨੱਕ ਖੁਰਕਣਾ, ਨੀਂਦ ਚ ਦੰਦ ਪੀਸਣਾ, ਖੱਟੀ ਬਦਬੂ"
		},
		chronicSensation: {
			en: "Burning in tummy after milk, waking crying at night, intestinal worm agitation.",
			hi: "दूध पीते ही पेट में जलन व दर्द, रात को रोते हुए जागना, पेट में कीड़े होना।",
			pa: "ਦੁੱਧ ਪੀਂਦਿਆਂ ਹੀ ਢਿੱਡ ਚ ਜਲਣ, ਰਾਤ ਨੂੰ ਰੋਣਾ, ਢਿੱਡ ਚ ਕੀੜੇ।"
		},
		dischargeType: {
			en: "Golden-yellow creamy coating at back of tongue; sour-smelling curdy regurgitations and stools",
			hi: "जीभ के पिछले हिस्से पर सुनहरी पीली मलाई जैसी परत; खट्टी फटे दूध जैसी उल्टी व दस्त",
			pa: "ਜੀਭ ਤੇ ਸੁਨਹਿਰੀ ਪੀਲੀ ਪਰਤ; ਖੱਟੀ ਫਟੇ ਦੁੱਧ ਵਰਗੀ ਉਲਟੀ ਤੇ ਦਸਤ"
		},
		modalities: {
			en: "Aggravated by cows milk, sugar, pastries, thunderstorms; relieved by warm herbal drinks.",
			hi: "दूध, चीनी, मीठी चीजों व आंधी-तूफान के समय तकलीफ बढ़ती है; हल्के गर्म पेय से आराम।",
			pa: "ਦੁੱਧ, ਮਿੱਠੀਆਂ ਚੀਜ਼ਾਂ ਨਾਲ ਤਕਲੀਫ ਵਧਦੀ ਹੈ; ਹਲਕੇ ਗਰਮ ਪਾਣੀ ਨਾਲ ਅਰਾਮ।"
		},
		correctSaltId: "nat-phos",
		options: [
			"nat-phos",
			"kali-phos",
			"nat-sulph",
			"calc-phos"
		],
		anatomicalExplanation: {
			en: "Natrum Phosphoricum (Na₂HPO₄) neutralizes excess lactic acid and metabolizes fatty acids in the duodenum. Golden creamy tongue coating is its undeniable diagnostic keynote.",
			hi: "नेट्रम फॉस्फोरिकम (Na₂HPO₄) लैक्टिक एसिड को बेअसर करने वाला प्राकृतिक क्षार है। जीभ पर सुनहरी मलाईदार परत इसकी अचूक पहचान है।",
			pa: "ਨੈਟ੍ਰਮ ਫ਼ਾਸਫ਼ੋਰੀਕਮ ਤੇਜ਼ਾਬੀਪਨ ਨੂੰ ਖ਼ਤਮ ਕਰਨ ਵਾਲਾ ਲੂਣ ਹੈ। ਜੀਭ ਉੱਤੇ ਸੁਨਹਿਰੀ ਮਲਾਈ ਵਰਗੀ ਪਰਤ ਇਸਦੀ ਮੁੱਖ ਨਿਸ਼ਾਨੀ ਹੈ।"
		}
	},
	{
		id: "case_8",
		caseNumber: 8,
		title: {
			en: "Clinical Case: Stony Hard Bony Spur and Deep Heel Cracks",
			hi: "चिकित्सीय प्रकरण: एड़ी की हड्डी का बढ़ना (कैल्केनियल स्पर) व गहरी बिवाइयां",
			pa: "ਕਲੀਨਿਕਲ ਕੇਸ: ਅੱਡੀ ਦੀ ਹੱਡੀ ਵਧਣਾ ਅਤੇ ਡੂੰਘੇ ਚੀਰੇ"
		},
		patientAge: 48,
		gender: {
			en: "Female",
			hi: "महिला",
			pa: "ਔਰਤ"
		},
		complexion: {
			en: "Hard, rough skin, prominent tortuous bluish varicose veins on both calves",
			hi: "खुरदरी सख्त त्वचा, पिंडलियों पर नीली उभरी हुई मुड़ी-तुड़ी वैरिकोज़ नसें",
			pa: "ਖੁਰਦਰੀ ਸਖ਼ਤ ਚਮੜੀ, ਲੱਤਾਂ ਤੇ ਨੀਲੀਆਂ ਫੁੱਲੀਆਂ ਹੋਈਆਂ ਨਾੜਾਂ"
		},
		chronicSensation: {
			en: "Sharp nail-piercing pain in heel on stepping down in morning; relaxes somewhat after continued slow walking.",
			hi: "सुबह जमीन पर पहला पैर रखते ही एड़ी में कील चुभने जैसा दर्द; कुछ देर चलने पर दर्द कम होता है।",
			pa: "ਸਵੇਰੇ ਪੈਰ ਧਰਦਿਆਂ ਹੀ ਅੱਡੀ ਚ ਮੇਖ ਖੁੱਭਣ ਵਰਗੀ ਪੀੜ; ਥੋੜ੍ਹਾ ਤੁਰਨ ਤੋਂ ਬਾਅਦ ਘਟਦੀ ਹੈ।"
		},
		dischargeType: {
			en: "Deep painful bleeding fissures in soles and palms, hard horny crusts",
			hi: "एड़ियों में गहरे दर्दनाक खून रिसते चीरे, खुरदरी सींग जैसी सख्त त्वचा",
			pa: "ਅੱਡੀਆਂ ਦੇ ਡੂੰਘੇ ਲਹੂ ਵਗਦੇ ਚੀਰੇ, ਸਖ਼ਤ ਖੁਰਦਰੀ ਚਮੜੀ"
		},
		modalities: {
			en: "Aggravated at beginning of motion and during cold drafts; relieved by continued movement and heat.",
			hi: "चलना शुरू करते समय व ठंडी हवा से दर्द बढ़ता है; लगातार चलने व गर्म सिकाई से आराम।",
			pa: "ਤੁਰਨਾ ਸ਼ੁਰੂ ਕਰਦਿਆਂ ਦਰਦ ਵਧਦਾ ਹੈ; ਲਗਾਤਾਰ ਤੁਰਨ ਤੇ ਗਰਮ ਸੇਕ ਨਾਲ ਅਰਾਮ।"
		},
		correctSaltId: "calc-fluor",
		options: [
			"calc-fluor",
			"calc-phos",
			"silicea",
			"mag-phos"
		],
		anatomicalExplanation: {
			en: "Calcarea Fluorica (CaF₂) maintains elastic contractility in periosteum and venous walls. Deficiency causes ligament relaxation, compensatory osseous exostoses (calcaneal spurs), and deep structural skin cracking.",
			hi: "कैल्केरिया फ्लोरीका (CaF₂) अस्थि-आवरण तथा शिराओं की लोच का स्वामी है। इसकी कमी से हड्डियां बढ़ने लगती हैं (हील स्पर) और त्वचा में गहरी बिवाइयां फटती हैं।",
			pa: "ਕੈਲਕੇਰੀਆ ਫਲੋਰੀਕਾ ਹੱਡੀਆਂ ਅਤੇ ਨਾੜਾਂ ਦੀ ਲਚਕਤਾ ਨੂੰ ਕਾਇਮ ਰੱਖਦਾ ਹੈ। ਇਸਦੀ ਘਾਟ ਨਾਲ ਹੱਡੀਆਂ ਵਧਦੀਆਂ ਹਨ।"
		}
	}
];
//#endregion
//#region src/utils/confetti.ts
/**
* Zero-dependency ultra-lightweight Canvas Confetti burst generator
*/
function fireCanvasConfetti(originX = .5, originY = .6) {
	const canvas = document.createElement("canvas");
	canvas.style.position = "fixed";
	canvas.style.top = "0";
	canvas.style.left = "0";
	canvas.style.width = "100vw";
	canvas.style.height = "100vh";
	canvas.style.pointerEvents = "none";
	canvas.style.zIndex = "99999";
	document.body.appendChild(canvas);
	const ctx = canvas.getContext("2d");
	if (!ctx) {
		canvas.remove();
		return;
	}
	const width = canvas.width = window.innerWidth;
	const height = canvas.height = window.innerHeight;
	const colors = [
		"#D4AF37",
		"#004D40",
		"#00E676",
		"#8B0000",
		"#FFD700",
		"#0284C7",
		"#E11D48",
		"#10B981"
	];
	const particleCount = 70;
	const particles = [];
	const startX = originX * width;
	const startY = originY * height;
	for (let i = 0; i < particleCount; i++) {
		const angle = Math.random() * Math.PI * 2;
		const speed = 4 + Math.random() * 8;
		particles.push({
			x: startX,
			y: startY,
			vx: Math.cos(angle) * speed,
			vy: Math.sin(angle) * speed - 5,
			size: 6 + Math.random() * 8,
			color: colors[Math.floor(Math.random() * colors.length)],
			rotation: Math.random() * 360,
			rotationSpeed: (Math.random() - .5) * 12,
			opacity: 1,
			shape: Math.random() > .4 ? "rect" : "circle"
		});
	}
	let animationFrameId;
	let frame = 0;
	function render() {
		if (!ctx) return;
		ctx.clearRect(0, 0, width, height);
		let aliveCount = 0;
		for (const p of particles) {
			p.x += p.vx;
			p.y += p.vy;
			p.vy += .22;
			p.vx *= .98;
			p.rotation += p.rotationSpeed;
			p.opacity -= .014;
			if (p.opacity > 0) {
				aliveCount++;
				ctx.save();
				ctx.globalAlpha = Math.max(0, p.opacity);
				ctx.translate(p.x, p.y);
				ctx.rotate(p.rotation * Math.PI / 180);
				ctx.fillStyle = p.color;
				if (p.shape === "rect") ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
				else {
					ctx.beginPath();
					ctx.arc(0, 0, p.size / 2.5, 0, Math.PI * 2);
					ctx.fill();
				}
				ctx.restore();
			}
		}
		frame++;
		if (aliveCount > 0 && frame < 150) animationFrameId = requestAnimationFrame(render);
		else {
			cancelAnimationFrame(animationFrameId);
			canvas.remove();
		}
	}
	render();
}
//#endregion
//#region src/components/VaultQuiz.tsx
var import_jsx_runtime = require_jsx_runtime();
var VaultQuiz = ({ lang, playChime }) => {
	const [currentCaseIndex, setCurrentCaseIndex] = (0, import_react.useState)(0);
	const [selectedSaltId, setSelectedSaltId] = (0, import_react.useState)(null);
	const [hasAnswered, setHasAnswered] = (0, import_react.useState)(false);
	const [score, setScore] = (0, import_react.useState)(0);
	const [streak, setStreak] = (0, import_react.useState)(0);
	const [totalAnswered, setTotalAnswered] = (0, import_react.useState)(0);
	const activeCase = CLINICAL_CASES[currentCaseIndex];
	const handleSelectOption = (saltId) => {
		if (hasAnswered) return;
		setSelectedSaltId(saltId);
		setHasAnswered(true);
		setTotalAnswered((prev) => prev + 1);
		if (saltId === activeCase.correctSaltId) {
			setScore((prev) => prev + 1);
			setStreak((prev) => prev + 1);
			fireCanvasConfetti(.5, .6);
			playChime?.();
		} else setStreak(0);
	};
	const handleNextCase = () => {
		setSelectedSaltId(null);
		setHasAnswered(false);
		setCurrentCaseIndex((prev) => (prev + 1) % CLINICAL_CASES.length);
		playChime?.();
	};
	const handleResetQuiz = () => {
		setSelectedSaltId(null);
		setHasAnswered(false);
		setCurrentCaseIndex(0);
		setScore(0);
		setStreak(0);
		setTotalAnswered(0);
		playChime?.();
	};
	const getRankBadge = () => {
		if (score >= 6) return {
			title: lang === "hi" ? "जैव-चिकित्सा वेदाचार्य" : lang === "pa" ? "ਜੈਵਿਕ ਵੇਦਾਚਾਰੀਆ" : "Master of Biochemic Veda",
			color: "from-amber-600 to-yellow-600",
			icon: "👑"
		};
		if (score >= 3) return {
			title: lang === "hi" ? "लवण विशारद" : lang === "pa" ? "ਲੂਣ ਵਿਸ਼ਾਰਦ" : "Tissue Salt Scholar",
			color: "from-teal-600 to-emerald-600",
			icon: "📜"
		};
		return {
			title: lang === "hi" ? "वैद्य शिक्षार्थी" : lang === "pa" ? "ਵੈਦ ਸਿੱਖਿਆਰਥੀ" : "Vaidya Apprentice",
			color: "from-stone-600 to-stone-700",
			icon: "🌱"
		};
	};
	const rank = getRankBadge();
	const labels = {
		en: {
			title: "Gamified Clinical Assessment Clinic",
			sub: "प्रज्ञा जैव-चिकित्सा प्रश्नोत्तरी ✦ Diagnostic Case Simulator",
			dossier: "Patient Case Dossier",
			ageGender: "Demographics",
			complexion: "Complexion & Habitus",
			chronicSensation: "Chronic Sensation & Pathology",
			discharge: "Discharge & Secretions",
			modalities: "Aggravation & Relief Factors",
			chooseSolution: "Select the Remedial Tissue Salt:",
			correctNotice: "Excellent Clinical Diagnosis! Cellular Balance Restored.",
			incorrectNotice: "Differential Diagnosis Required — See Pathology Analysis Below.",
			anatomicalInsight: "Anatomical & Cellular Mechanism:",
			nextCase: "Next Clinical Case",
			restart: "Reset Clinic",
			scoreLabel: "Clinical Accuracy",
			streakLabel: "Current Streak"
		},
		hi: {
			title: "प्रज्ञा जैव-चिकित्सा प्रश्नोत्तरी",
			sub: "रोग-निदान नैदानिक सिमुलेटर ✦ वास्तविक रोगी अध्ययन",
			dossier: "रोगी विवरण व रोग इतिहास",
			ageGender: "आयु व लिंग",
			complexion: "शारीरिक गठन व प्रकृति",
			chronicSensation: "रोग का मुख्य दर्द व अनुभव",
			discharge: "शारीरिक स्राव व रंग",
			modalities: "रोग घटना-बढ़ना (घटन-वर्धन)",
			chooseSolution: "सही ऊतक लवण का चयन करें:",
			correctNotice: "उत्कृष्ट निदान! कोशिकीय संतुलन स्थापित हुआ।",
			incorrectNotice: "समीक्षा आवश्यक — नीचे दी गई शारीरिक व्याख्या देखें।",
			anatomicalInsight: "शारीरिक व कोशिकीय व्याख्या:",
			nextCase: "अगला रोगी प्रकरण",
			restart: "पुनः आरंभ करें",
			scoreLabel: "निदान स्कोर",
			streakLabel: "सटीकता क्रम"
		},
		pa: {
			title: "ਪ੍ਰਗਿਆ ਜੈਵਿਕ ਚਿਕਿਤਸਾ ਕਵਿਜ਼",
			sub: "ਕਲੀਨਿਕਲ ਕੇਸ ਸਿਮੂਲੇਟਰ ✦ ਨਿਦਾਨ ਅਭਿਆਸ",
			dossier: "ਮਰੀਜ਼ ਦਾ ਵੇਰਵਾ ਤੇ ਹਿਸਟਰੀ",
			ageGender: "ਉਮਰ ਤੇ ਲਿੰਗ",
			complexion: "ਸਰੀਰਕ ਦਿੱਖ ਤੇ ਬਣਤਰ",
			chronicSensation: "ਮੁੱਖ ਦਰਦ ਤੇ ਤਕਲੀਫ਼",
			discharge: "ਸਰੀਰਕ ਰੇਸ਼ਾ ਤੇ ਰੰਗ",
			modalities: "ਵਧਣ-ਘਟਣ ਦੇ ਕਾਰਨ",
			chooseSolution: "ਸਹੀ ਜੈਵਿਕ ਲੂਣ ਚੁਣੋ:",
			correctNotice: "ਬਹੁਤ ਵਧੀਆ! ਸੈੱਲਾਂ ਦੀ ਸਿਹਤ ਬਹਾਲ ਹੋਈ।",
			incorrectNotice: "ਦੁਬਾਰਾ ਪਰਖੋ — ਹੇਠਾਂ ਦਿੱਤੀ ਵਿਆਖਿਆ ਪੜ੍ਹੋ।",
			anatomicalInsight: "ਸਰੀਰਕ ਤੇ ਸੈਲੂਲਰ ਵਿਆਖਿਆ:",
			nextCase: "ਅਗਲਾ ਕੇਸ",
			restart: "ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ",
			scoreLabel: "ਸਕੋਰ",
			streakLabel: "ਲਗਾਤਾਰ ਸਹੀ"
		}
	}[lang];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full pb-16 space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "p-1 rounded-md bg-amber-500/10 text-amber-700 text-sm",
						children: "🏆"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base sm:text-lg font-black font-serif text-[var(--text-main)]",
						children: labels.title
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[var(--text-muted)] mt-0.5",
					children: labels.sub
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 self-start sm:self-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `px-2.5 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${rank.color} shadow-xs flex items-center gap-1`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rank.icon }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px]",
								children: rank.title
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30 flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-3 h-3 text-amber-600 fill-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [streak, " Streak"] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-2.5 py-1 rounded-full text-xs font-bold bg-[var(--bg-card-sub)] text-[var(--text-main)] border border-[var(--border-color)]",
							children: [
								score,
								" / ",
								totalAnswered
							]
						})
					]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-4 sm:p-5 rounded-3xl bg-[var(--bg-card)] border-2 border-amber-500/30 shadow-md space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between pb-3 border-b border-[var(--border-color)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-black font-serif text-[var(--text-main)]",
							children: activeCase.title[lang]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-mono font-bold text-amber-700 dark:text-amber-400",
						children: [
							"Case #",
							activeCase.caseNumber,
							" / ",
							CLINICAL_CASES.length
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-start gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-4 h-4 text-amber-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] uppercase font-bold text-[var(--text-muted)]",
								children: labels.ageGender
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-semibold text-[var(--text-main)] mt-0.5",
								children: [
									activeCase.patientAge,
									" Years • ",
									activeCase.gender[lang]
								]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-start gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] uppercase font-bold text-[var(--text-muted)]",
								children: labels.complexion
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[var(--text-main)] mt-0.5 leading-relaxed",
								children: activeCase.complexion[lang]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 sm:col-span-2 flex items-start gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartPulse, { className: "w-4 h-4 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] uppercase font-bold text-red-700 dark:text-red-400",
								children: labels.chronicSensation
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold text-[var(--text-main)] mt-0.5 leading-relaxed",
								children: activeCase.chronicSensation[lang]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] uppercase font-bold text-[var(--text-muted)]",
								children: labels.discharge
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[var(--text-main)] mt-0.5 leading-relaxed",
								children: activeCase.dischargeType[lang]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] uppercase font-bold text-[var(--text-muted)]",
								children: labels.modalities
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[var(--text-main)] mt-0.5 leading-relaxed",
								children: activeCase.modalities[lang]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-3",
						children: labels.chooseSolution
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
						children: activeCase.options.map((saltId) => {
							const salt = TISSUE_SALTS.find((s) => s.id === saltId);
							if (!salt) return null;
							const isSelected = selectedSaltId === saltId;
							const isCorrect = saltId === activeCase.correctSaltId;
							let buttonStyle = "bg-[var(--bg-card-sub)] border-[var(--border-color)] hover:border-amber-400";
							if (hasAnswered) {
								if (isCorrect) buttonStyle = "bg-emerald-500/20 border-emerald-500 text-emerald-900 dark:text-emerald-200 ring-2 ring-emerald-400";
								else if (isSelected) buttonStyle = "bg-rose-500/20 border-rose-500 text-rose-900 dark:text-rose-200 ring-2 ring-rose-400";
								else buttonStyle = "opacity-50 border-[var(--border-color)]";
							}
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => handleSelectOption(saltId),
								disabled: hasAnswered,
								className: `p-3 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${buttonStyle}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-10 h-10 rounded-xl p-1 bg-white border border-amber-300/40 shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: salt.svgPath,
											alt: salt.latinName,
											className: "w-full h-full object-contain"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[10px] font-mono font-bold text-amber-700",
												children: ["#", salt.number]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-mono font-bold px-1 rounded bg-[var(--bg-card)] border border-[var(--border-color)]",
												children: salt.chemicalFormula
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
											className: "text-xs font-bold text-[var(--text-main)]",
											children: salt.latinName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-[var(--text-muted)]",
											children: salt.commonName[lang]
										})
									] })]
								}), hasAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-5 h-5 text-emerald-600 shrink-0" }) : isSelected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-5 h-5 text-rose-600 shrink-0" }) : null })]
							}, saltId);
						})
					})]
				}),
				hasAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-3 animate-fade-in",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-2",
							children: selectedSaltId === activeCase.correctSaltId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-5 h-5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-emerald-800 dark:text-emerald-300",
								children: labels.correctNotice
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-5 h-5 text-rose-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-rose-800 dark:text-rose-300",
								children: labels.incorrectNotice
							})] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300 mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.anatomicalInsight })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[var(--text-main)] leading-relaxed",
								children: activeCase.anatomicalExplanation[lang]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handleResetQuiz,
								className: "px-3 py-1.5 rounded-xl text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] flex items-center gap-1 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.restart })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handleNextCase,
								className: "px-4 py-2 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-md flex items-center gap-1.5 transition-all cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.nextCase }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4" })]
							})]
						})
					]
				})
			]
		})]
	});
};
//#endregion
export { VaultQuiz };

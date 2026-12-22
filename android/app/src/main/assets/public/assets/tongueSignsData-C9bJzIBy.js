import { C as createLucideIcon } from "./index-CF2k89tm.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Camera = createLucideIcon("camera", [["path", {
	d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
	key: "18u6gg"
}], ["circle", {
	cx: "12",
	cy: "13",
	r: "3",
	key: "1vg3eu"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MessageSquareHeart = createLucideIcon("message-square-heart", [["path", {
	d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
	key: "18887p"
}], ["path", {
	d: "M7.5 9.5c0 .687.265 1.383.697 1.844l3.009 3.264a1.14 1.14 0 0 0 .407.314 1 1 0 0 0 .783-.004 1.14 1.14 0 0 0 .398-.31l3.008-3.264A2.77 2.77 0 0 0 16.5 9.5 2.5 2.5 0 0 0 12 8a2.5 2.5 0 0 0-4.5 1.5",
	key: "1faxuh"
}]]);
//#endregion
//#region src/data/facialSignsData.ts
var FACIAL_SIGNS = [
	{
		id: "fs_calc_fluor_forehead",
		zone: "forehead",
		zoneLabel: {
			en: "Forehead & Brow",
			hi: "माथा व भृकुटि",
			pa: "ਮੱਥਾ ਤੇ ਭਰਵੱਟੇ"
		},
		signName: {
			en: "Square Criss-Cross Wrinkles & Deep Furrows",
			hi: "माथे पर चौकोर जालीदार रेखाएं व गहरी झुर्रियां",
			pa: "ਮੱਥੇ ਤੇ ਚੌਰਸ ਜਾਲੀਦਾਰ ਲਕੀਰਾਂ ਤੇ ਡੂੰਘੀਆਂ ਝੁਰੜੀਆਂ"
		},
		visualDescription: {
			en: "Fine, fan-shaped criss-cross wrinkles appearing like tiny cubes or squares on the forehead; translucent or brownish-red tinting.",
			hi: "माथे पर महीन जाल जैसी चौकोर झुर्रियां, जो समय से पहले चेहरे की त्वचा के ढीलेपन को दर्शाती हैं।",
			pa: "ਮੱਥੇ ਤੇ ਜਾਲੀ ਵਾਂਗ ਬਣੀਆਂ ਚੌਰਸ ਝੁਰੜੀਆਂ ਜੋ ਸਮੇਂ ਤੋਂ ਪਹਿਲਾਂ ਚਮੜੀ ਢਿੱਲੀ ਪੈਣ ਨੂੰ ਦਰਸਾਉਂਦੀਆਂ ਹਨ।"
		},
		saltDeficiencyId: "calc-fluor",
		clinicalPathology: {
			en: "Loss of elasticity in subdermal elastic fibers (elastin depletion). Tissues lose contractility, resulting in early sagging.",
			hi: "त्वचा के लोचदार तंतुओं (इलास्टिन) की कमी, जिससे त्वचा का कसाव समाप्त हो जाता है और झुर्रियां पड़ती हैं।",
			pa: "ਚਮੜੀ ਦੇ ਲਚਕੀਲੇ ਰੇਸ਼ਿਆਂ ਦੀ ਘਾਟ ਨਾਲ ਚਮੜੀ ਢਿੱਲੀ ਪੈ ਜਾਂਦੀ ਹੈ।"
		},
		restorationTip: {
			en: "Calcarea Fluorica 6X or 12X restores fibrous resilience to connective tissues and veins.",
			hi: "कैल्केरिया फ्लोरीका 6X या 12X संयोजी ऊतकों में लोच और दृढ़ता लौटाता है।",
			pa: "ਕੈਲਕੇਰੀਆ ਫਲੋਰੀਕਾ 6X ਚਮੜੀ ਚ ਦੁਬਾਰਾ ਕਸਾਵਟ ਲਿਆਉਂਦਾ ਹੈ।"
		},
		iconSymbol: "📐"
	},
	{
		id: "fs_silicea_forehead",
		zone: "forehead",
		zoneLabel: {
			en: "Forehead & Temples",
			hi: "माथा व कनपटी",
			pa: "ਮੱਥਾ ਤੇ ਕਨਪਟੀ"
		},
		signName: {
			en: "Glassy, Porcelain Shiny Forehead",
			hi: "कांच जैसा चमकता चमकीला माथा (Glassy Shine)",
			pa: "ਕੱਚ ਵਰਗਾ ਚਮਕਦਾ ਮੱਥਾ"
		},
		visualDescription: {
			en: "Forehead skin looks as if polished with wax or glass, tightly stretched over skull bones without oiliness.",
			hi: "माथे की त्वचा मोम या कांच की तरह चिकनी और कसी हुई दिखती है, बिना किसी तैलीय चिकनाई के।",
			pa: "ਮੱਥੇ ਦੀ ਚਮੜੀ ਕੱਚ ਵਾਂਗ ਬਹੁਤ ਚਮਕਦਾਰ ਤੇ ਖਿੱਚੀ ਹੋਈ ਦਿਖਾਈ ਦਿੰਦੀ ਹੈ।"
		},
		saltDeficiencyId: "silicea",
		clinicalPathology: {
			en: "Silica matrix depletion in connective tissue and subcutaneous fascia. Deep crow's feet around lateral eye corners.",
			hi: "संयोजी ऊतकों में सिलिका की कमी, जिससे त्वचा पतली, संवेदनशील व कांच जैसी पारदर्शी हो जाती है।",
			pa: "ਸਰੀਰ ਚ ਸਿਲਿਕਾ ਦੀ ਘਾਟ ਨਾਲ ਚਮੜੀ ਬਹੁਤ ਪਤਲੀ ਤੇ ਚਮਕਦਾਰ ਹੋ ਜਾਂਦੀ ਹੈ।"
		},
		restorationTip: {
			en: "Silicea 6X or 12X reconstructs micro-collagen strands and fortifies connective integrity.",
			hi: "साइलीशिया 6X या 12X कोलेजन तंतुओं को मजबूत बनाकर त्वचा को प्राकृतिक लचीलापन देता है।",
			pa: "ਸਿਲੀਸ਼ੀਆ 6X ਕੋਲੇਜਨ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰਦਾ ਹੈ।"
		},
		iconSymbol: "✨"
	},
	{
		id: "fs_ferr_phos_eyes",
		zone: "eyes",
		zoneLabel: {
			en: "Eyes & Eyelids",
			hi: "नेत्र व पलकें",
			pa: "ਅੱਖਾਂ ਤੇ ਪਲਕਾਂ"
		},
		signName: {
			en: "Fiery Red Injected Sclera & Dark Blue Shadows",
			hi: "आंखों में लालिमा, रक्तजाल व नीचे नीले-काले घेरे",
			pa: "ਅੱਖਾਂ ਚ ਲਾਲੀ ਅਤੇ ਹੇਠਾਂ ਨੀਲੇ-ਕਾਲੇ ਘੇਰੇ"
		},
		visualDescription: {
			en: "Blood-vessels visibly engorged across white sclera; hot burning eyes, dark blue-black half-moons under lower eyelids.",
			hi: "सफेद भाग में उभरी हुई लाल नसें, आंखों में जलन, तथा नीचे गहरे नीले-काले अर्धचंद्राकार घेरे।",
			pa: "ਅੱਖਾਂ ਚ ਲਾਲ ਨਾੜਾਂ ਦਾ ਉੱਭਰਨਾ, ਸੇਕ ਨਿਕਲਣਾ ਅਤੇ ਅੱਖਾਂ ਹੇਠ ਨੀਲੇ ਦਾਗ।"
		},
		saltDeficiencyId: "ferr-phos",
		clinicalPathology: {
			en: "Capillary hyperemia and diminished cellular oxygenation from iron-phosphate deficiency in hemoglobin molecules.",
			hi: "हीमोग्लोबिन में आयरन-फॉस्फेट की कमी से सूक्ष्म रक्तवाहिकाओं में सूजन व ऑक्सीजन की कमी।",
			pa: "ਖੂਨ ਚ ਆਕਸੀਜਨ ਦੀ ਘਾਟ ਅਤੇ ਨਸਾਂ ਦੀ ਸੋਜ।"
		},
		restorationTip: {
			en: "Ferrum Phosphoricum 6X oxygenates tissues, calming burning heat and vascular congestion.",
			hi: "फेरम फॉस्फोरिकम 6X रक्त में ऑक्सीजन संवहन बढ़ाकर आंखों की लालिमा व जलन शांत करता है।",
			pa: "ਫੈਰਮ ਫਾਸ 6X ਖੂਨ ਚ ਆਕਸੀਜਨ ਵਧਾ ਕੇ ਲਾਲੀ ਦੂਰ ਕਰਦਾ ਹੈ।"
		},
		iconSymbol: "👁️"
	},
	{
		id: "fs_kali_mur_eyes",
		zone: "eyes",
		zoneLabel: {
			en: "Eyes & Upper Eyelids",
			hi: "पलकें व आंख की ऊपरी त्वचा",
			pa: "ਪਲਕਾਂ ਤੇ ਉੱਪਰਲੀ ਚਮੜੀ"
		},
		signName: {
			en: "Milky-White Pale Shadow on Upper Eyelids",
			hi: "ऊपरी पलकों पर दूधिया-सफेद रंगत (Milky Hue)",
			pa: "ਪਲਕਾਂ ਤੇ ਦੁੱਧ ਵਰਗੀ ਚਿੱਟੀ ਝਲਕ"
		},
		visualDescription: {
			en: "Upper eyelids show a pale, milky-white or bluish-white shade, as if a thin layer of milk or flour was applied.",
			hi: "ऊपरी पलकों पर दूधिया, फीकी सफेद या हल्की नीली छाया, जैसे हल्का आटा या दूध लगा हो।",
			pa: "ਉੱਪਰਲੀਆਂ ਪਲਕਾਂ ਤੇ ਚਿੱਟੀ ਜਾਂ ਹਲਕੀ ਨੀਲੀ ਦੁੱਧ ਵਰਗੀ ਝਲਕ।"
		},
		saltDeficiencyId: "kali-mur",
		clinicalPathology: {
			en: "Fibrin metabolism breakdown causing interstitial lymph stagnation and thickened mucous membranes.",
			hi: "फाइब्रिन चयापचय में असंतुलन से लसीका का जमाव व श्लेष्म झिल्ली का मोटा पड़ जाना।",
			pa: "ਲਸੀਕਾ ਪ੍ਰਣਾਲੀ ਚ ਖੜੋਤ ਅਤੇ ਚਿੱਟੇ ਰੇਸ਼ੇ ਦਾ ਜੰਮਣਾ।"
		},
		restorationTip: {
			en: "Kali Muriaticum 3X or 6X dissolves coagulated fibrin and clears sluggish lymphatic circulation.",
			hi: "काली म्युरिएटिकम 3X या 6X जमे हुए फाइब्रिन को घोलकर लसीका संचार को सुचारू करता है।",
			pa: "ਕਾਲੀ ਮਿਊਰ 3X ਜੰਮੇ ਹੋਏ ਰੇਸ਼ੇ ਨੂੰ ਪਿਘਲਾਉਂਦਾ ਹੈ।"
		},
		iconSymbol: "🥛"
	},
	{
		id: "fs_kali_phos_eyes",
		zone: "eyes",
		zoneLabel: {
			en: "Eye Sockets & Temples",
			hi: "आंखों के गड्ढे व कनपटी",
			pa: "ਅੱਖਾਂ ਦੇ ਟੋਏ ਤੇ ਕਨਪਟੀ"
		},
		signName: {
			en: "Sunken Hollow Eyes with Leaden Ash-Grey Circles",
			hi: "धंसी हुई आंखें व राख जैसे स्लेटी घेरे (Ash Grey)",
			pa: "ਡੂੰਘੀਆਂ ਧਸੀਆਂ ਅੱਖਾਂ ਤੇ ਸੁਆਹ ਰੰਗੇ ਘੇਰੇ"
		},
		visualDescription: {
			en: "Eyes appear sunken deep in orbits with dull, lusterless expression; ash-grey, tired leaden hue around orbital margins.",
			hi: "आंखें गड्ढों में धंसी हुई, दृष्टि में चमक का अभाव तथा आंखों के चारों ओर राख जैसा स्लेटी रंग।",
			pa: "ਅੱਖਾਂ ਅੰਦਰ ਨੂੰ ਧਸੀਆਂ ਹੋਈਆਂ, ਚਿਹਰੇ ਤੇ ਥਕਾਵਟ ਤੇ ਸੁਆਹ ਵਰਗਾ ਸਲੇਟੀ ਰੰਗ।"
		},
		saltDeficiencyId: "kali-phos",
		clinicalPathology: {
			en: "Severe nervous exhaustion, cellular brain-lipid phosphate depletion, and mental burnout.",
			hi: "गंभीर स्नायु दुर्बलता, मस्तिष्क की तंत्रिका कोशिकाओं में फॉस्फेट की भारी कमी व मानसिक थकावट।",
			pa: "ਦਿਮਾਗੀ ਨਸਾਂ ਦੀ ਕਮਜ਼ੋਰੀ ਅਤੇ ਬਹੁਤ ਜ਼ਿਆਦਾ ਮਾਨਸਿਕ ਥਕਾਵਟ।"
		},
		restorationTip: {
			en: "Kali Phosphoricum 6X revitalizes brain neurites, lifting nervous gloom and orbital hollowing.",
			hi: "काली फॉस्फोरिकम 6X नसों का मास्टर टॉनिक है, जो मानसिक शांति व स्फूर्ति लौटाता है।",
			pa: "ਕਾਲੀ ਫਾਸ 6X ਦਿਮਾਗ ਦੀਆਂ ਨਸਾਂ ਨੂੰ ਨਵੀਂ ਤਾਕਤ ਦਿੰਦਾ ਹੈ।"
		},
		iconSymbol: "🌫️"
	},
	{
		id: "fs_mag_phos_cheeks",
		zone: "cheeks",
		zoneLabel: {
			en: "Cheeks & Zygomatic Arch",
			hi: "गाल व कपोल अस्थि",
			pa: "ਗੱਲ੍ਹਾਂ ਤੇ ਚਿਹਰਾ"
		},
		signName: {
			en: "Magnesian Flush (Bright Crimson Spots on Cheeks)",
			hi: "गालों पर अचानक लाल-गुलाबी चकत्ते (Magnesian Flush)",
			pa: "ਗੱਲ੍ਹਾਂ ਤੇ ਅਚਾਨਕ ਲਾਲ ਗੋਲ ਦਾਗ਼"
		},
		visualDescription: {
			en: "Sudden round, bright crimson or purplish-red flushes appearing on one or both cheeks during conversation or chill.",
			hi: "गालों पर अचानक उभरने वाले गोल, चमकीले लाल या गुलाबी चकत्ते, जो ठंड या घबराहट में तुरंत दिखने लगते हैं।",
			pa: "ਗੱਲ੍ਹਾਂ ਤੇ ਅਚਾਨਕ ਉੱਭਰਨ ਵਾਲੇ ਲਾਲ-ਗੁਲਾਬੀ ਗੋਲ ਦਾਗ਼ ਜੋ ਘਬਰਾਹਟ ਜਾਂ ਠੰਡ ਚ ਵਧਦੇ ਹਨ।"
		},
		saltDeficiencyId: "mag-phos",
		clinicalPathology: {
			en: "Vasomotor neuro-muscular spasm causing temporary capillary dilation and acute facial nerve twitching.",
			hi: "चेहरे की नसों में ऐंठन व संकुचन, जिससे रक्तवाहिकाएं अचानक फैलती हैं और गाल लाल हो जाते हैं।",
			pa: "ਚਿਹਰੇ ਦੀਆਂ ਨਸਾਂ ਚ ਕੜਵੱਲ ਨਾਲ ਲਹੂ ਗੱਲ੍ਹਾਂ ਵੱਲ ਵਧਦਾ ਹੈ।"
		},
		restorationTip: {
			en: "Magnesia Phosphorica 6X in hot water relaxes muscular spasm and settles autonomic flushing.",
			hi: "मैग्नेशिया फॉस्फोरिका 6X गर्म पानी में लेने से नसों का तनाव व ऐंठन तुरंत शांत होती है।",
			pa: "ਮੈਗਨੀਸ਼ੀਆ ਫਾਸ 6X ਗਰਮ ਪਾਣੀ ਨਾਲ ਨਸਾਂ ਦੇ ਖਿਚਾਅ ਨੂੰ ਖੋਲ੍ਹਦਾ ਹੈ।"
		},
		iconSymbol: "🌸"
	},
	{
		id: "fs_calc_phos_cheeks",
		zone: "cheeks",
		zoneLabel: {
			en: "Cheeks & Ears",
			hi: "गाल व कान की त्वचा",
			pa: "ਗੱਲ੍ਹਾਂ ਤੇ ਕੰਨਾਂ ਦੀ ਚਮੜੀ"
		},
		signName: {
			en: "Waxy Cheese-Pale Complexion & Translucent Ear Lobes",
			hi: "मोम जैसा पीलापन व पारदर्शी कान के लोब (Waxy Pallor)",
			pa: "ਮੋਮ ਵਰਗਾ ਪੀਲਾ ਚਿਹਰਾ ਤੇ ਪਤਲੇ ਕੰਨ"
		},
		visualDescription: {
			en: "Skin looks like white wax or unripened cheese; ear lobes appear translucent and bloodless when light shines through.",
			hi: "चेहरे की त्वचा मोम या पनीर जैसी सफेद-पीली दिखती है; प्रकाश में कान के लोब पारदर्शी व रक्तहीन लगते हैं।",
			pa: "ਚਮੜੀ ਮੋਮ ਜਾਂ ਪਨੀਰ ਵਰਗੀ ਪੀਲੀ ਦਿਖਦੀ ਹੈ, ਕੰਨ ਬਿਲਕੁਲ ਪਤਲੇ ਤੇ ਖੂਨ ਤੋਂ ਬਿਨਾਂ ਜਾਪਦੇ ਹਨ।"
		},
		saltDeficiencyId: "calc-phos",
		clinicalPathology: {
			en: "Impaired calcium metabolism and poor bone/blood mineralization leading to micro-anemic pallor.",
			hi: "अस्थि मज्जा और रक्त निर्माण में कैल्शियम फॉस्फेट का अभाव, जिससे शरीर में पोषण नहीं ठहरता।",
			pa: "ਹੱਡੀਆਂ ਅਤੇ ਖੂਨ ਚ ਕੈਲਸ਼ੀਅਮ ਦੀ ਕਮੀ ਨਾਲ ਕਮਜ਼ੋਰੀ।"
		},
		restorationTip: {
			en: "Calcarea Phosphorica 6X builds structural bone cells, restores pink blood tone to cheeks.",
			hi: "कैल्केरिया फॉस्फोरिका 6X रक्त कोशिकाओं और अस्थि ऊतकों का कायाकल्प कर प्राकृतिक लालिमा लौटाता है।",
			pa: "ਕੈਲਕੇਰੀਆ ਫਾਸ 6X ਖੂਨ ਵਧਾ ਕੇ ਚਿਹਰੇ ਤੇ ਰੌਣਕ ਲਿਆਉਂਦਾ ਹੈ।"
		},
		iconSymbol: "🧀"
	},
	{
		id: "fs_nat_phos_nose",
		zone: "nose",
		zoneLabel: {
			en: "Nose & Nasal Wings",
			hi: "नाक व नासापुट",
			pa: "ਨੱਕ ਤੇ ਨਾਸਾਂ"
		},
		signName: {
			en: "Greasy, Oily Nose Wings & Golden Yellow Coating",
			hi: "नाक के किनारों पर अत्यधिक तैलीयपन व सुनहरी पीलापन",
			pa: "ਨੱਕ ਦੁਆਲੇ ਤੇਲ ਚੋਣਾ ਤੇ ਪੀਲਾਪਣ"
		},
		visualDescription: {
			en: "Skin over nasal wings and nose bridge is perpetually shiny, greasy, and oily with yellowish enlarged pores.",
			hi: "नाक के पंखों पर निरंतर तैलीय चमक बनी रहना, रोमछिद्रों का चौड़ा होना व सुनहरी पीली चमक।",
			pa: "ਨੱਕ ਦੇ ਕਿਨਾਰਿਆਂ ਤੇ ਹਮੇਸ਼ਾ ਤੇਲ ਜੰਮਿਆ ਰਹਿਣਾ ਤੇ ਪੀਲੇ ਦਾਣੇ।"
		},
		saltDeficiencyId: "nat-phos",
		clinicalPathology: {
			en: "Excess lactic and uric acid in interstitial fluids; sebaceous glands overproduce rancid sebum due to acid autointoxication.",
			hi: "शरीर में यूरिक व लैक्टिक एसिड की अधिकता से वसामय ग्रंथियां (Sebaceous Glands) अत्यधिक चिकनाई छोड़ती हैं।",
			pa: "ਸਰੀਰ ਚ ਤੇਜ਼ਾਬੀਪਣ ਵਧਣ ਨਾਲ ਨੱਕ ਤੇ ਤੇਲ ਵੱਧ ਆਉਂਦਾ ਹੈ।"
		},
		restorationTip: {
			en: "Natrum Phosphoricum 3X or 6X neutralizes systemic acidosis and normalizes sebum balance.",
			hi: "नेट्रम फॉस्फोरिकम 3X या 6X अतिरिक्त अम्ल को समाप्त कर त्वचा की तैलीयता को संतुलित करता है।",
			pa: "ਨੈਟਰਮ ਫਾਸ 3X ਸਰੀਰ ਦੇ ਤੇਜ਼ਾਬ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।"
		},
		iconSymbol: "👃"
	},
	{
		id: "fs_nat_mur_lips",
		zone: "lips_mouth",
		zoneLabel: {
			en: "Lips & Mouth",
			hi: "होंठ व मुखमंडल",
			pa: "ਬੁੱਲ੍ਹ ਤੇ ਮੂੰਹ"
		},
		signName: {
			en: "Deep Central Fissure in Lower Lip & Snail-Track Shine",
			hi: "निचले होंठ के बीच में गहरा चीरा व घोंघे जैसी चमक",
			pa: "ਹੇਠਲੇ ਬੁੱਲ੍ਹ ਦਾ ਵਿਚਕਾਰੋਂ ਪਾਟਣਾ ਤੇ ਸੁੱਕਣਾ"
		},
		visualDescription: {
			en: "A distinct, painful vertical crack right down the center of the lower lip; eyelid skin has a gelatinous \"snail-track\" shine.",
			hi: "निचले होंठ के ठीक बीच में एक गहरा लंबवत चीरा (फटा होंठ); आंखों के आसपास घोंघे के निशान जैसी गीली चमक।",
			pa: "ਹੇਠਲੇ ਬੁੱਲ੍ਹ ਦੇ ਵਿਚਕਾਰ ਡੂੰਘਾ ਚੀਰਾ ਤੇ ਬੁੱਲ੍ਹ ਸੁੱਕੇ ਰਹਿਣਾ।"
		},
		saltDeficiencyId: "nat-mur",
		clinicalPathology: {
			en: "Cellular osmotic dehydration. Water is maldistributed across cell membranes, causing dry lips despite edema elsewhere.",
			hi: "कोशिकीय जल वितरण में असंतुलन; शरीर में पानी होने पर भी कोशिकाओं का निर्जलित होकर फटना।",
			pa: "ਸਰੀਰ ਚ ਪਾਣੀ ਦੇ ਸੰਤੁਲਨ ਦੀ ਖਰਾਬੀ ਨਾਲ ਬੁੱਲ੍ਹ ਪਾਟਦੇ ਹਨ।"
		},
		restorationTip: {
			en: "Natrum Muriaticum 6X harmonizes cellular osmotic tension, healing lip cracks and fluid distribution.",
			hi: "नेट्रम म्युरिएटिकम 6X कोशिकाओं में जल का सम्यक संतुलन स्थापित कर होंठों के फटने को रोकता है।",
			pa: "ਨੈਟਰਮ ਮਿਊਰ 6X ਬੁੱਲ੍ਹਾਂ ਦੇ ਚੀਰੇ ਭਰਦਾ ਹੈ।"
		},
		iconSymbol: "👄"
	},
	{
		id: "fs_calc_fluor_lips",
		zone: "lips_mouth",
		zoneLabel: {
			en: "Lips & Angles of Mouth",
			hi: "होंठों के कोने व किनारों की त्वचा",
			pa: "ਬੁੱਲ੍ਹਾਂ ਦੇ ਕੋਨੇ ਤੇ ਚੀਰੇ"
		},
		signName: {
			en: "Painful Corner Cracks (Rhagades) & Jagged Teeth Enamel",
			hi: "मुंह के दोनों कोनों का कटना (Rhagades) व खुरदरे दांत",
			pa: "ਮੂੰਹ ਦੇ ਦੋਵੇਂ ਕੋਨੇ ਪਾਟਣਾ ਤੇ ਦੰਦਾਂ ਦਾ ਖੁਰਨਾ"
		},
		visualDescription: {
			en: "Cracks at the labial commissures that bleed upon opening mouth wide; translucent serrated enamel on incisor edges.",
			hi: "मुंह खोलने पर दोनों कोनों से खून निकलना व दर्दनाक चीरे; सामने के दांतों के किनारों का पारदर्शी व कमजोर होना।",
			pa: "ਮੂੰਹ ਖੋਲ੍ਹਣ ਤੇ ਦੋਵੇਂ ਪਾਸਿਓਂ ਬੁੱਲ੍ਹ ਪਾਟਣਾ ਤੇ ਦੰਦਾਂ ਦੇ ਕੰਢੇ ਖੁਰਨੇ।"
		},
		saltDeficiencyId: "calc-fluor",
		clinicalPathology: {
			en: "Severe depletion of calcium fluoride lattice in oral epithelium and dentin margins.",
			hi: "मुख की श्लेष्मा और दंत-एनेमल में कैल्शियम फ्लोराइड खनिज की भारी कमी।",
			pa: "ਦੰਦਾਂ ਅਤੇ ਬੁੱਲ੍ਹਾਂ ਦੇ ਕਿਨਾਰਿਆਂ ਚ ਕੈਲਸ਼ੀਅਮ ਫਲੋਰਾਈਡ ਦੀ ਘਾਟ।"
		},
		restorationTip: {
			en: "Calcarea Fluorica 6X or 12X seals mucosal cracks and fortifies dental enamel mineralization.",
			hi: "कैल्केरिया फ्लोरीका 6X या 12X फटे कोनों को भरता है और दांतों को मजबूत बनाता है।",
			pa: "ਕੈਲਕੇਰੀਆ ਫਲੋਰੀਕਾ 6X ਦੰਦਾਂ ਨੂੰ ਮਜ਼ਬੂਤੀ ਦਿੰਦਾ ਹੈ।"
		},
		iconSymbol: "🦷"
	},
	{
		id: "fs_nat_sulph_complexion",
		zone: "complexion_skin",
		zoneLabel: {
			en: "Complexion & Sclera",
			hi: "समग्र मुख-कांति व त्वचा रंगत",
			pa: "ਚਿਹਰੇ ਦਾ ਰੰਗ ਤੇ ਚਮੜੀ"
		},
		signName: {
			en: "Dirty Greenish-Yellow Sallow Tint",
			hi: "मैला हरापन लिए पीला रंग (Dirty Greenish-Yellow)",
			pa: "ਮੈਲਾ ਹਰਾ-ਪੀਲਾ ਚਿਹਰਾ (ਲਿਵਰ ਖਰਾਬੀ)"
		},
		visualDescription: {
			en: "Face has a muddy, greenish-yellow, bilious tint, especially over temples and chin; bitter morning taste in mouth.",
			hi: "चेहरे पर मैला, हल्का हरापन लिए पीलापन, विशेषकर कनपटी और ठोड़ी पर; सुबह मुंह में कड़वा स्वाद।",
			pa: "ਚਿਹਰੇ ਤੇ ਗੰਦਾ ਹਰਾ-ਪੀਲਾ ਰੰਗ, ਖਾਸ ਕਰ ਠੋਡੀ ਤੇ ਕਨਪਟੀ ਕੋਲ; ਸਵੇਰੇ ਮੂੰਹ ਕੌੜਾ।"
		},
		saltDeficiencyId: "nat-sulph",
		clinicalPathology: {
			en: "Hepatic stasis, biliary engorgement, and fluid retention in hydrogenoid constitutions.",
			hi: "यकृत (लीवर) की मंदता और पित्त का रक्त में संचय, जिससे त्वचा मटमैली व पीली हो जाती है।",
			pa: "ਲਿਵਰ ਦੀ ਕਮਜ਼ੋਰੀ ਅਤੇ ਪਿੱਤ ਦੀ ਖੜੋਤ।"
		},
		restorationTip: {
			en: "Natrum Sulphuricum 3X or 6X flushes accumulated bile secretions and supports liver detox.",
			hi: "नेट्रम सल्फ्यूरिकम 3X या 6X अतिरिक्त पित्त को बाहर निकालकर लीवर को निरोगी बनाता है।",
			pa: "ਨੈਟਰਮ ਸਲਫ 3X ਲਿਵਰ ਦੀ ਸਫਾਈ ਕਰਦਾ ਹੈ।"
		},
		iconSymbol: "🍃"
	},
	{
		id: "fs_kali_sulph_complexion",
		zone: "complexion_skin",
		zoneLabel: {
			en: "Face & Eyebrows",
			hi: "चेहरा, गाल व भौहें",
			pa: "ਚਿਹਰਾ ਤੇ ਭਰਵੱਟੇ"
		},
		signName: {
			en: "Brownish-Yellow Ochre Liver Spots & Flaking Eyebrows",
			hi: "भूरे-पीले झाईं के धब्बे (Chloasma) व भौंहों की पपड़ी",
			pa: "ਭੂਰੇ-ਪੀਲੇ ਛਾਹੀਆਂ ਦੇ ਦਾਗ਼ ਤੇ ਪੇਪੜੀ"
		},
		visualDescription: {
			en: "Ochre or brownish-yellow pigmentation patches (liver spots/chloasma); dry skin with fine yellowish dandruff-like flaking.",
			hi: "चेहरे पर गेरुए या भूरे-पीले झाईं के चकत्ते; त्वचा से बारीक सूखी पपड़ी का उतरना।",
			pa: "ਚਿਹਰੇ ਤੇ ਭੂਰੀਆਂ ਛਾਹੀਆਂ ਅਤੇ ਚਮੜੀ ਤੋਂ ਪਤਲੀ ਪੇਪੜੀ ਲਹਿਣਾ।"
		},
		saltDeficiencyId: "kali-sulph",
		clinicalPathology: {
			en: "Impaired oxygen delivery to third-stage epithelial cells; chronic skin scaling and melanin clumping.",
			hi: "त्वचा की गहरी परतों में ऑक्सीजन वाहक लवण की कमी, जिससे त्वचा शुष्क होकर रंगत खो देती है।",
			pa: "ਚਮੜੀ ਦੇ ਸੈੱਲਾਂ ਚ ਆਕਸੀਜਨ ਦੀ ਘਾਟ ਨਾਲ ਛਾਹੀਆਂ ਪੈਣਾ।"
		},
		restorationTip: {
			en: "Kali Sulphuricum 3X or 6X accelerates epithelial desquamation, clearing stubborn pigmentation.",
			hi: "काली सल्फ्यूरिकम 3X या 6X त्वचा को भीतर से शुद्ध कर झाइयों को समाप्त करता है।",
			pa: "ਕਾਲੀ ਸਲਫ 3X ਚਿਹਰੇ ਦੇ ਦਾਗ਼-ਧੱਬੇ ਸਾਫ ਕਰਦਾ ਹੈ।"
		},
		iconSymbol: "🍂"
	},
	{
		id: "fs_calc_sulph_complexion",
		zone: "complexion_skin",
		zoneLabel: {
			en: "Cheeks & Jawline",
			hi: "गाल, जबड़ा व ठोड़ी",
			pa: "ਗੱਲ੍ਹਾਂ ਤੇ ਜਬਾੜ੍ਹੇ ਦੀ ਚਮੜੀ"
		},
		signName: {
			en: "Alabaster-White Skin with Chronic Purulent Pimples",
			hi: "संगमरमरी सफेद त्वचा व मवाद वाले जिद्दी मुंहासे",
			pa: "ਚਿੱਟੀ ਚਮੜੀ ਤੇ ਪੀਕ ਵਾਲੇ ਕਿੱਲ"
		},
		visualDescription: {
			en: "Skin has an alabaster, chalky porcelain look studded with cystic, slow-healing pustules discharging yellow pus.",
			hi: "सफेद संगमरमर जैसी कांतिहीन त्वचा, जिस पर मवाद वाले बड़े, जिद्दी मुंहासे और घाव बार-बार निकलते हैं।",
			pa: "ਬਹੁਤ ਚਿੱਟੀ ਚਮੜੀ ਜਿਸ ਤੇ ਪੀਕ ਵਾਲੇ ਕਿੱਲ-ਮੁਹਾਸੇ ਨਿਕਲਦੇ ਹਨ।"
		},
		saltDeficiencyId: "calc-sulph",
		clinicalPathology: {
			en: "Deficiency in blood-cleansing sulfate salts allows suppuration to persist indefinitely without resolution.",
			hi: "रक्त-शोधक सल्फेट लवणों की कमी से फोड़े-फुंसियों का पकना और मवाद बनना लंबे समय तक जारी रहता है।",
			pa: "ਖੂਨ ਚ ਖਰਾਬੀ ਕਾਰਨ ਪੀਕ ਵਾਲੇ ਜ਼ਖਮ ਛੇਤੀ ਠੀਕ ਨਹੀਂ ਹੁੰਦੇ।"
		},
		restorationTip: {
			en: "Calcarea Sulphurica 3X or 6X cleanses cellular purulence and closes chronic weeping suppurations.",
			hi: "कैल्केरिया सल्फ्यूरिका 3X या 6X मवाद को सुखाकर घावों को तेजी से भरता है।",
			pa: "ਕੈਲਕੇਰੀਆ ਸਲਫ 3X ਪੀਕ ਨੂੰ ਸੁਕਾ ਕੇ ਜ਼ਖਮ ਭਰਦਾ ਹੈ।"
		},
		iconSymbol: "⚪"
	},
	{
		id: "fs_calc_fluor_teeth_blue_lips",
		zone: "lips_mouth",
		zoneLabel: {
			en: "Lips & Teeth",
			hi: "होंठ व दांत",
			pa: "ਬੁੱਲ੍ਹ ਤੇ ਦੰਦ"
		},
		signName: {
			en: "Bluish Lips, Raised Lines & Translucent Tooth Tips",
			hi: "नीले होंठ, उभरी लकीरें व पारदर्शी दांत",
			pa: "ਨੀਲੇ ਬੁੱਲ੍ਹ, ਉੱਭਰੀਆਂ ਲਕੀਰਾਂ ਤੇ ਪਾਰਦਰਸ਼ੀ ਦੰਦ"
		},
		visualDescription: {
			en: "Bluish-brownish cast around lips, raised horizontal/fan lines, and glass-like translucent biting edges on teeth.",
			hi: "होंठों पर नीलापन या भूरापन, त्वचा पर उभरी लकीरें और दांतों के किनारों पर पारदर्शी चमक।",
			pa: "ਬੁੱਲ੍ਹਾਂ ਤੇ ਨੀਲਾਪਣ, ਉੱਭਰੀਆਂ ਲਕੀਰਾਂ ਅਤੇ ਦੰਦਾਂ ਦੇ ਕਿਨਾਰੇ ਪਾਰਦਰਸ਼ੀ ਦਿਖਣਾ।"
		},
		saltDeficiencyId: "calc-fluor",
		clinicalPathology: {
			en: "Reduced tooth enamel mineralization and weakened elastic tone in superficial capillaries and skin fibers.",
			hi: "दांतों के इनेमल की कमजोरी और सतही रक्त वाहिकाओं व इलास्टिन तंतुओं में लचीलेपन की कमी।",
			pa: "ਦੰਦਾਂ ਦੇ ਇਨੇਮਲ ਤੇ ਲਚਕੀਲੇ ਟਿਸ਼ੂਆਂ ਦੀ ਕਮਜ਼ੋਰੀ।"
		},
		restorationTip: {
			en: "Educational note: Calcarea Fluorica 6X supports enamel and vascular elasticity alongside dental care.",
			hi: "शैक्षिक संकेत: दंत देखभाल के साथ कैल्क फ्लोर 6X लचीलेपन व इनेमल में सहायक है।",
			pa: "ਦੰਦਾਂ ਦੀ ਦੇਖਭਾਲ ਨਾਲ ਕੈਲਕ ਫ਼ਲੋਰ 6X ਸਹਾਇਕ ਹੈ।"
		},
		iconSymbol: "💎"
	},
	{
		id: "fs_calc_phos_brows_spots",
		zone: "eyes",
		zoneLabel: {
			en: "Eyebrows, Teeth & Nails",
			hi: "भौंहें, दांत व नाखून",
			pa: "ਭਰਵੱਟੇ, ਦੰਦ ਤੇ ਨਹੁੰ"
		},
		signName: {
			en: "Waxy Eyebrows & White Spots on Teeth / Nails",
			hi: "मोमी भौंहें व दांत/नाखूनों पर सफेद धब्बे",
			pa: "ਮੋਮੀ ਭਰਵੱਟੇ ਤੇ ਦੰਦਾਂ/ਨਹੁੰਆਂ ਤੇ ਚਿੱਟੇ ਧੱਬੇ"
		},
		visualDescription: {
			en: "Smooth waxy look across the brow ridge, small tight lips, and chalky white flecks on teeth or fingernails.",
			hi: "भौंहों पर मोम जैसी चिकनी आभा, छोटे होंठ और दांत या नाखूनों पर सफेद धब्बे।",
			pa: "ਭਰਵੱਟਿਆਂ ਤੇ ਮੋਮ ਵਰਗੀ ਚਮਕ ਅਤੇ ਦੰਦਾਂ/ਨਹੁੰਆਂ ਤੇ ਚਿੱਟੇ ਦਾਗ਼।"
		},
		saltDeficiencyId: "calc-phos",
		clinicalPathology: {
			en: "Reflects suboptimal calcium-phosphate assimilation during growth, recovery, or fatigue.",
			hi: "विकास, स्वास्थ्य-लाभ या थकान के दौरान कैल्शियम-फॉस्फेट पोषण अवशोषण की कमी का संकेत।",
			pa: "ਵਾਧੇ ਜਾਂ ਥਕਾਵਟ ਦੌਰਾਨ ਖਣਿਜ ਪੋਸ਼ਣ ਦੀ ਘਾਟ ਦਾ ਸੰਕੇਤ।"
		},
		restorationTip: {
			en: "Calcarea Phosphorica 6X supports bone, nail, and tooth nutrition alongside a balanced mineral-rich diet.",
			hi: "संतुलित आहार के साथ कैल्क फॉस 6X हड्डी, नाखून और दांतों के पोषण में सहायक है।",
			pa: "ਸੰਤੁਲਿਤ ਖੁਰਾਕ ਨਾਲ ਕੈਲਕ ਫ਼ਾਸ 6X ਹੱਡੀਆਂ ਤੇ ਨਹੁੰਆਂ ਲਈ ਸਹਾਇਕ ਹੈ।"
		},
		iconSymbol: "🦴"
	},
	{
		id: "fs_kali_mur_upper_lip_line",
		zone: "lips_mouth",
		zoneLabel: {
			en: "Upper Lip & Cheeks",
			hi: "ऊपरी होंठ व गाल",
			pa: "ਉੱਪਰਲਾ ਬੁੱਲ੍ਹ ਤੇ ਗੱਲ੍ਹਾਂ"
		},
		signName: {
			en: "Milky White Line Above Upper Lip & Bumpy Skin",
			hi: "ऊपरी होंठ पर सफेद रेखा व खुरदुरी त्वचा",
			pa: "ਉੱਪਰਲੇ ਬੁੱਲ੍ਹ ਤੇ ਚਿੱਟੀ ਲਕੀਰ ਤੇ ਖੁਰਦੁਰੀ ਚਮੜੀ"
		},
		visualDescription: {
			en: "Noticeable pale milky horizontal band just above the upper lip, occasional spider veins, and tiny bumpy skin texture.",
			hi: "ऊपरी होंठ के ठीक ऊपर दूधिया सफेद पट्टी, मकड़ी जैसी महीन नसें और खुरदुरी त्वचा।",
			pa: "ਉੱਪਰਲੇ ਬੁੱਲ੍ਹ ਉੱਤੇ ਦੁੱਧੀਆ ਚਿੱਟੀ ਪੱਟੀ ਤੇ ਬਾਰੀਕ ਜਾਲ ਵਰਗੀਆਂ ਨਾੜੀਆਂ।"
		},
		saltDeficiencyId: "kali-mur",
		clinicalPathology: {
			en: "Associated with sluggish lymphatic drainage and fibrin/mucus imbalance.",
			hi: "लसीका प्रवाह में सुस्ती और श्लेष्म/फाइब्रिन असंतुलन का पारंपरिक बायोकेमिक संकेत।",
			pa: "ਬਲਗਮ ਅਤੇ ਗ੍ਰੰਥੀਆਂ ਦੀ ਸੁਸਤੀ ਦਾ ਰਵਾਇਤੀ ਸੰਕੇਤ।"
		},
		restorationTip: {
			en: "Kali Muriaticum 6X supports glandular balance; avoid heavy fatty foods at night.",
			hi: "काली म्यूर 6X ग्रंथि संतुलन में सहायक; रात में भारी वसायुक्त भोजन से बचें।",
			pa: "ਕਾਲੀ ਮਿਊਰ 6X ਸਹਾਇਕ ਹੈ; ਰਾਤ ਨੂੰ ਭਾਰੀ ਭੋਜਨ ਤੋਂ ਬਚੋ।"
		},
		iconSymbol: "🌫️"
	},
	{
		id: "fs_kali_phos_temples_breath",
		zone: "forehead",
		zoneLabel: {
			en: "Temples & Mouth",
			hi: "कनपटी व सांस",
			pa: "ਕਨਪਟੀ ਤੇ ਸਾਹ"
		},
		signName: {
			en: "Ash-Gray Sunken Temples & Dull Lifeless Eyes",
			hi: "धंसी कनपटी, राख जैसा रंग व बेजान आंखें",
			pa: "ਧੱਸੀ ਕਨਪਟੀ, ਰਾਖ ਵਰਗਾ ਰੰਗ ਤੇ ਬੇਜਾਨ ਅੱਖਾਂ"
		},
		visualDescription: {
			en: "Hollowness over the temporal region, ash-gray complexion, tired unenergetic eyes, and occasional foul breath from nerve exhaustion.",
			hi: "कनपटी अंदर धंसी होना, चेहरे पर राख जैसी धूसरता, थकी बेजान आंखें और मानसिक थकान से सांस में दुर्गंध।",
			pa: "ਕਨਪਟੀਆਂ ਧੱਸੀਆਂ, ਰਾਖ ਵਰਗਾ ਚਿਹਰਾ ਅਤੇ ਦਿਮਾਗੀ ਥਕਾਵਟ ਦੇ ਲੱਛਣ।"
		},
		saltDeficiencyId: "kali-phos",
		clinicalPathology: {
			en: "Classic visual indicator of nervous prostration, poor sleep, or prolonged mental overwork.",
			hi: "मानसिक तनाव, अनिद्रा या लगातार दिमागी परिश्रम से स्नायु थकान का पारंपरिक संकेत।",
			pa: "ਦਿਮਾਗੀ ਤਣਾਅ ਅਤੇ ਨੀਂਦ ਦੀ ਕਮੀ ਨਾਲ ਨਸਾਂ ਦੀ ਥਕਾਵਟ ਦਾ ਸੰਕੇਤ।"
		},
		restorationTip: {
			en: "Kali Phosphoricum 6X with restful sleep, calm breathing, and nourishing meals supports recovery.",
			hi: "पर्याप्त नींद व शांत दिनचर्या के साथ काली फॉस 6X स्नायु विश्राम में सहायक है।",
			pa: "ਪੂਰੀ ਨੀਂਦ ਤੇ ਸ਼ਾਂਤ ਮਨ ਦੇ ਨਾਲ ਕਾਲੀ ਫ਼ਾਸ 6X ਸਹਾਇਕ ਹੈ।"
		},
		iconSymbol: "🧠"
	},
	{
		id: "fs_kali_sulph_melasma",
		zone: "cheeks",
		zoneLabel: {
			en: "Cheeks & Forehead",
			hi: "गाल व माथा",
			pa: "ਗੱਲ੍ਹਾਂ ਤੇ ਮੱਥਾ"
		},
		signName: {
			en: "Brown-Yellow Pigmentation, Freckles & Melasma Mask",
			hi: "भूरा-पीलापन, झाइयां व मेलाज़्मा (गर्भावस्था के धब्बे)",
			pa: "ਭੂਰਾ-ਪੀਲਾਪਣ, ਛਾਈਆਂ ਤੇ ਮੇਲਾਜ਼ਮਾ ਧੱਬੇ"
		},
		visualDescription: {
			en: "Symmetric brownish-yellow patches across cheeks, upper lip, or forehead (freckles or hormonal/pregnancy mask).",
			hi: "गालों, ऊपरी होंठ या माथे पर भूरे-पीले धब्बे व झाइयां।",
			pa: "ਗੱਲ੍ਹਾਂ ਅਤੇ ਮੱਥੇ ਤੇ ਭੂਰੇ-ਪੀਲੇ ਧੱਬੇ ਤੇ ਛਾਈਆਂ।"
		},
		saltDeficiencyId: "kali-sulph",
		clinicalPathology: {
			en: "Linked to sluggish epidermal oxygen exchange and hormonal pigmentation shifts.",
			hi: "त्वचा की ऊपरी परत में ऑक्सीजन संचार की कमी व हार्मोनल बदलाव से जुड़ा पारंपरिक संकेत।",
			pa: "ਚਮੜੀ ਵਿੱਚ ਆਕਸੀਜਨ ਵਹਾਅ ਘੱਟ ਹੋਣ ਦਾ ਰਵਾਇਤੀ ਸੰਕੇਤ।"
		},
		restorationTip: {
			en: "Kali Sulphuricum 6X with sun protection and fresh open air supports even epidermal tone.",
			hi: "धूप से सुरक्षा व ताजी हवा के साथ काली सल्फ 6X त्वचा संतुलन में सहायक है।",
			pa: "ਧੁੱਪ ਤੋਂ ਬਚਾਅ ਤੇ ਤਾਜ਼ੀ ਹਵਾ ਨਾਲ ਕਾਲੀ ਸਲਫ਼ 6X ਸਹਾਇਕ ਹੈ।"
		},
		iconSymbol: "🟡"
	},
	{
		id: "fs_mag_phos_flushing_patches",
		zone: "cheeks",
		zoneLabel: {
			en: "Cheeks, Nose & Chin",
			hi: "गाल, नाक व ठोड़ी",
			pa: "ਗੱਲ੍ਹਾਂ, ਨੱਕ ਤੇ ਠੋਡੀ"
		},
		signName: {
			en: "Magnesium Red Patches & Intermittent Flushing",
			hi: "लाल धब्बे व बार-बार लाली आना-जाना",
			pa: "ਲਾਲ ਧੱਬੇ ਤੇ ਲਾਲੀ ਆਉਣਾ-ਜਾਣਾ"
		},
		visualDescription: {
			en: "Distinct coin-sized rosy-red patches on cheeks, nose bridge, or chin that flare up and fade with stress or tension.",
			hi: "गाल, नाक या ठोड़ी पर तनाव के साथ अचानक आने-जाने वाले गुलाबी-लाल धब्बे।",
			pa: "ਤਣਾਅ ਨਾਲ ਗੱਲ੍ਹਾਂ, ਨੱਕ ਜਾਂ ਠੋਡੀ ਤੇ ਆਉਣ-ਜਾਣ ਵਾਲੇ ਲਾਲ ਧੱਬੇ।"
		},
		saltDeficiencyId: "mag-phos",
		clinicalPathology: {
			en: "Classic autonomic vascular tension sign from magnesium-phosphate demand.",
			hi: "स्नायु व मानसिक तनाव में मैग्नीशियम-फॉस्फेट की बढ़ी हुई मांग का संकेत।",
			pa: "ਨਸਾਂ ਤੇ ਤਣਾਅ ਕਾਰਨ ਮੈਗਨੀਸ਼ੀਅਮ ਦੀ ਲੋੜ ਦਾ ਸੰਕੇਤ।"
		},
		restorationTip: {
			en: "Magnesia Phosphorica 6X in warm water supports calm smooth-muscle and vascular relaxation.",
			hi: "गुनगुने पानी में मैग फॉस 6X स्नायु विश्राम में सहायक है।",
			pa: "ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਮੈਗ ਫ਼ਾਸ 6X ਆਰਾਮ ਲਈ ਸਹਾਇਕ ਹੈ।"
		},
		iconSymbol: "🔴"
	},
	{
		id: "fs_nat_mur_hairline_puffy",
		zone: "forehead",
		zoneLabel: {
			en: "Hairline & Face Contour",
			hi: "हेयरलाइन व चेहरा",
			pa: "ਵਾਲਾਂ ਦੀ ਜੜ੍ਹ ਤੇ ਚਿਹਰਾ"
		},
		signName: {
			en: "Redness at Hairline, Puffy Contours & Dandruff",
			hi: "बालों की जड़ पर लालिमा, फूला चेहरा व रूसी",
			pa: "ਵਾਲਾਂ ਦੀ ਜੜ੍ਹ ਤੇ ਲਾਲੀ, ਫੁੱਲਿਆ ਚਿਹਰਾ ਤੇ ਸਿਕਰੀ"
		},
		visualDescription: {
			en: "Subtle red band along the hairline, puffy swollen look with enlarged pores, and dry skin flaking/dandruff.",
			hi: "माथे पर बालों की जड़ के पास हल्की लालिमा, फूला हुआ चेहरा, बड़े रोमछिद्र और रूसी।",
			pa: "ਵਾਲਾਂ ਦੀ ਜੜ੍ਹ ਕੋਲ ਲਾਲੀ, ਫੁੱਲਿਆ ਚਿਹਰਾ ਤੇ ਖੁਸ਼ਕ ਸਿਕਰੀ।"
		},
		saltDeficiencyId: "nat-mur",
		clinicalPathology: {
			en: "Indicates uneven cellular fluid distribution (excess water retained in tissues alongside dry surfaces).",
			hi: "कोशिकीय जल वितरण के असंतुलन का संकेत (ऊतक फूले पर त्वचा शुष्क)।",
			pa: "ਸੈੱਲਾਂ ਵਿੱਚ ਪਾਣੀ ਦੀ ਅਸਮਾਨ ਵੰਡ ਦਾ ਸੰਕੇਤ।"
		},
		restorationTip: {
			en: "Natrum Muriaticum 6X with steady hydration; follow physician sodium guidance in BP/kidney conditions.",
			hi: "नियमित जल सेवन के साथ नैट म्यूर 6X सहायक; हाई BP/किडनी रोग में डॉक्टर की नमक सीमा मानें।",
			pa: "ਹਾਈ ਬੀਪੀ/ਕਿਡਨੀ ਰੋਗ ਵਿੱਚ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਜ਼ਰੂਰ ਮੰਨੋ।"
		},
		iconSymbol: "💧"
	},
	{
		id: "fs_nat_phos_blackheads_nose",
		zone: "nose",
		zoneLabel: {
			en: "Nose & Lower Cheeks",
			hi: "नाक व निचले गाल",
			pa: "ਨੱਕ ਤੇ ਹੇਠਲੀਆਂ ਗੱਲ੍ਹਾਂ"
		},
		signName: {
			en: "Oily Skin, Blackheads, Red Nose & Hanging Cheeks",
			hi: "तेलीय त्वचा, ब्लैकहेड्स, लाल नाक व लटके गाल",
			pa: "ਤੇਲ ਵਾਲੀ ਚਮੜੀ, ਬਲੈਕਹੈੱਡ, ਲਾਲ ਨੱਕ ਤੇ ਢਿੱਲੀਆਂ ਗੱਲ੍ਹਾਂ"
		},
		visualDescription: {
			en: "Persistent facial oiliness, nose blackheads/acne, reddened tip of nose, and slightly sagging lower cheeks.",
			hi: "चेहरे पर अत्यधिक चिकनाई, नाक पर ब्लैकहेड्स व लालिमा तथा निचले गालों का हल्का ढीलापन।",
			pa: "ਚਿਹਰੇ ਤੇ ਵਾਧੂ ਤੇਲ, ਬਲੈਕਹੈੱਡ ਤੇ ਨੱਕ ਦੀ ਲਾਲੀ।"
		},
		saltDeficiencyId: "nat-phos",
		clinicalPathology: {
			en: "Traditional biochemical marker of excess acidity and rich/fast-food digestive burden.",
			hi: "अधिक अम्लता और गरिष्ठ/फास्ट फूड से पाचन पर भार का पारंपरिक संकेत।",
			pa: "ਵੱਧ ਤੇਜ਼ਾਬ ਤੇ ਭਾਰੀ ਭੋਜਨ ਦੇ ਪਾਚਨ ਬੋਝ ਦਾ ਸੰਕੇਤ।"
		},
		restorationTip: {
			en: "Natrum Phosphoricum 6X alongside lighter alkaline meals helps maintain acid balance.",
			hi: "हल्के क्षारीय भोजन के साथ नैट फॉस 6X अम्ल संतुलन में सहायक है।",
			pa: "ਹਲਕੇ ਭੋਜਨ ਨਾਲ ਨੈਟ ਫ਼ਾਸ 6X ਤੇਜ਼ਾਬ ਸੰਤੁਲਨ ਵਿੱਚ ਸਹਾਇਕ ਹੈ।"
		},
		iconSymbol: "⚖️"
	},
	{
		id: "fs_nat_sulph_eye_bags_nose",
		zone: "nose",
		zoneLabel: {
			en: "Nose & Eye Bags",
			hi: "नाक व आंखों के नीचे",
			pa: "ਨੱਕ ਤੇ ਅੱਖਾਂ ਹੇਠ"
		},
		signName: {
			en: "Thick Red Nose, Swollen Eye Bags & Green-Yellow Hue",
			hi: "मोटी लाल नाक, आंखों के नीचे थैले व हरा-पीला रंग",
			pa: "ਮੋਟਾ ਲਾਲ ਨੱਕ, ਅੱਖਾਂ ਹੇਠ ਸੋਜ ਤੇ ਹਰਾ-ਪੀਲਾ ਰੰਗ"
		},
		visualDescription: {
			en: "Prominent bulbous reddened nose, puffy bags below the eyes, and a subtle greenish-yellow tint across cheeks/temples.",
			hi: "नाक की नोक मोटी व लाल होना, आंखों के नीचे सूजे थैले और चेहरे पर हरा-पीलापन।",
			pa: "ਨੱਕ ਮੋਟਾ ਤੇ ਲਾਲ, ਅੱਖਾਂ ਹੇਠ ਸੋਜ ਤੇ ਹਰਾ-ਪੀਲਾਪਣ।"
		},
		saltDeficiencyId: "nat-sulph",
		clinicalPathology: {
			en: "Traditional indicator of sluggish hepatic/bile elimination and fluid retention. Seek urgent care for true jaundice.",
			hi: "लिवर व पित्त प्रवाह की सुस्ती का पारंपरिक संकेत। पीली आंखें/पीलिया होने पर तुरंत डॉक्टर से मिलें।",
			pa: "ਜਿਗਰ ਤੇ ਪਿੱਤ ਦੀ ਸੁਸਤੀ ਦਾ ਸੰਕੇਤ; ਪੀਲੀਆ ਹੋਣ ਤੇ ਤੁਰੰਤ ਡਾਕਟਰ ਕੋਲ ਜਾਓ।"
		},
		restorationTip: {
			en: "Natrum Sulphuricum 6X with clean hydration and light non-fried meals; monitor any persistent jaundice medically.",
			hi: "हल्के भोजन व स्वच्छ जल के साथ नैट सल्फ 6X सहायक; पीलिया के लक्षणों में चिकित्सक जांच अनिवार्य।",
			pa: "ਹਲਕੇ ਭੋਜਨ ਨਾਲ ਨੈਟ ਸਲਫ਼ 6X ਸਹਾਇਕ; ਪੀਲੀਏ ਲਈ ਡਾਕਟਰੀ ਜਾਂਚ ਜ਼ਰੂਰੀ।"
		},
		iconSymbol: "🌿"
	},
	{
		id: "fs_silicea_crows_feet",
		zone: "eyes",
		zoneLabel: {
			en: "Eye Corners & Orbit",
			hi: "आंखों के कोने व गड्ढे",
			pa: "ਅੱਖਾਂ ਦੇ ਕੋਨੇ"
		},
		signName: {
			en: "Deep Crow's Feet & Sunken Eyes",
			hi: "आंखों के कोनों पर गहरी झुर्रियां व धंसी आंखें",
			pa: "ਅੱਖਾਂ ਦੇ ਕੋਨਿਆਂ ਤੇ ਡੂੰਘੀਆਂ ਝੁਰੜੀਆਂ ਤੇ ਧੱਸੀਆਂ ਅੱਖਾਂ"
		},
		visualDescription: {
			en: "Radiating deep crow's feet wrinkles beside eyes, sunken hollow eye sockets, and delicate translucent skin.",
			hi: "आंखों के बाहर की ओर गहरी झुर्रियां, आंखें अंदर धंसी दिखना और पतली चमकदार त्वचा।",
			pa: "ਅੱਖਾਂ ਦੇ ਕੋਨਿਆਂ ਤੇ ਡੂੰਘੀਆਂ ਝੁਰੜੀਆਂ ਤੇ ਪਤਲੀ ਚਮੜੀ।"
		},
		saltDeficiencyId: "silicea",
		clinicalPathology: {
			en: "Deep connective-tissue silica depletion affecting structural elasticity around the eyes.",
			hi: "आंखों के आसपास संयोजी ऊतक व सिलिका संरचना की कमी का पारंपरिक संकेत।",
			pa: "ਅੱਖਾਂ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਸਿਲੀਕਾ ਦੀ ਘਾਟ ਦਾ ਰਵਾਇਤੀ ਸੰਕੇਤ।"
		},
		restorationTip: {
			en: "Silicea 6X supports hair, nail, and dermal strength; consult a doctor before use if you have surgical implants.",
			hi: "सिलीशिया 6X त्वचा व बालों में सहायक; सर्जिकल इम्प्लांट होने पर डॉक्टर से परामर्श लें।",
			pa: "ਇਮਪਲਾਂਟ ਹੋਣ ਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਬਿਨਾਂ ਨਾ ਵਰਤੋ।"
		},
		iconSymbol: "🪞"
	}
];
//#endregion
//#region src/data/tongueSignsData.ts
var TONGUE_SIGNS = [
	{
		id: "white_milky_coating",
		shortLabel: {
			en: "White / Milky Thick Coating",
			hi: "सफेद / दूधिया गाढ़ी परत",
			pa: "ਚਿੱਟੀ / ਦੁੱਧ ਵਰਗੀ ਗਾੜ੍ਹੀ ਪਰਤ"
		},
		appearance: {
			en: "Thick white, greyish-white, or chalky milky coating on the tongue surface.",
			hi: "जीभ की सतह पर सफेद, मटमैली-सफेद या दूधिया गाढ़ी परत जमी होना।",
			pa: "ਜੀਭ ਦੀ ਸਤਹ ਤੇ ਚਿੱਟੀ, ਮਟਮੈਲੀ ਜਾਂ ਦੁੱਧ ਵਰਗੀ ਗਾੜ੍ਹੀ ਪਰਤ।"
		},
		tasteOrSensation: {
			en: "Flat taste, sluggish digestion, thick white phlegm, or swollen glands.",
			hi: "फीका स्वाद, सुस्त पाचन, गाढ़ा सफेद बलगम या गले/ग्रंथियों में सूजन।",
			pa: "ਫਿੱਕਾ ਸੁਆਦ, ਸੁਸਤ ਪਾਚਨ, ਗਾੜ੍ਹਾ ਚਿੱਟਾ ਬਲਗਮ ਜਾਂ ਗਲੇ ਦੀ ਸੋਜ।"
		},
		primarySaltId: "kali-mur",
		saltWeights: { "kali-mur": 4 },
		bcCodes: ["BC-6", "BC-10"],
		swatchHex: "#E5E7EB",
		clinicalBasis: {
			en: "Classical Schüssler indicator for fibrin accumulation and second-stage inflammation (Kali Muriaticum).",
			hi: "द्वितीय अवस्था की सूजन व फाइब्रिन संचय का डॉ. शूस्लर द्वारा सत्यापित संकेत (काली म्यूर)।",
			pa: "ਦੂਜੇ ਪੜਾਅ ਦੀ ਸੋਜ ਅਤੇ ਫਾਈਬ੍ਰਿਨ ਜਮਾਅ ਦਾ ਡਾ. ਸ਼ੂਸਲਰ ਪ੍ਰਮਾਣਿਤ ਸੰਕੇਤ (ਕਾਲੀ ਮਿਊਰ)।"
		},
		dietGuidance: {
			en: "Favor light warm soups, steamed vegetables, and avoid heavy cold dairy or fried foods temporarily.",
			hi: "हल्का गुनगुना सूप व उबली सब्जियां लें; भारी ठंडा दूध-दही व तला-भुना अस्थायी रूप से कम करें।",
			pa: "ਹਲਕਾ ਕੋਸਾ ਸੂਪ ਤੇ ਉਬਲੀਆਂ ਸਬਜ਼ੀਆਂ ਲਓ; ਭਾਰੀ ਠੰਢੇ ਦੁੱਧ ਪਦਾਰਥ ਤੇ ਤਲਿਆ ਖਾਣਾ ਘਟਾਓ।"
		}
	},
	{
		id: "golden_yellow_creamy",
		shortLabel: {
			en: "Golden-Yellow Creamy (Back)",
			hi: "सुनहरी-पीली मलाईदार परत (पिछला भाग)",
			pa: "ਸੁਨਹਿਰੀ-ਪੀਲੀ ਕਰੀਮੀ ਪਰਤ (ਪਿਛਲਾ ਹਿੱਸਾ)"
		},
		appearance: {
			en: "Thin, moist, golden-yellow creamy coating concentrated at the back/root of the tongue and soft palate.",
			hi: "जीभ के पिछले भाग और तालू पर पतली, नम, सुनहरी-पीली मलाईदार परत।",
			pa: "ਜੀਭ ਦੇ ਪਿਛਲੇ ਹਿੱਸੇ ਤੇ ਤਾਲੂ ਉੱਤੇ ਪਤਲੀ, ਨਮ, ਸੁਨਹਿਰੀ-ਪੀਲੀ ਕਰੀਮੀ ਪਰਤ।"
		},
		tasteOrSensation: {
			en: "Sour taste, acid reflux, heartburn, sour burping, or rich-food intolerance.",
			hi: "खट्टा स्वाद, एसिडिटी, सीने में जलन, खट्टी डकारें या भारी भोजन से अपच।",
			pa: "ਖੱਟਾ ਸੁਆਦ, ਐਸਿਡਿਟੀ, ਛਾਤੀ ਚ ਜਲਣ ਜਾਂ ਖੱਟੇ ਡਕਾਰ।"
		},
		primarySaltId: "nat-phos",
		saltWeights: { "nat-phos": 4 },
		bcCodes: ["BC-25"],
		swatchHex: "#FACC15",
		clinicalBasis: {
			en: "Keynote Schüssler sign for excess lactic/uric acidity in the digestive tract and tissues (Natrum Phosphoricum).",
			hi: "शरीर में अतिरिक्त अम्लता (लैक्टिक/यूरिक एसिड) का प्रमुख शूस्लर संकेत (नैट्रम फॉस)।",
			pa: "ਸਰੀਰ ਵਿੱਚ ਵਾਧੂ ਤੇਜ਼ਾਬੀਪਨ (ਲੈਕਟਿਕ/ਯੂਰਿਕ ਐਸਿਡ) ਦਾ ਮੁੱਖ ਸੰਕੇਤ (ਨੈਟਰਮ ਫ਼ਾਸ)।"
		},
		dietGuidance: {
			en: "Include alkaline greens, warm water, cucumber, and reduce excess sugar, pickles, and deep-fried snacks.",
			hi: "क्षारीय हरी सब्जियां, खीरा व गुनगुना पानी बढ़ाएं; अधिक चीनी, अचार व तला भोजन कम करें।",
			pa: "ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ, ਖੀਰਾ ਤੇ ਕੋਸਾ ਪਾਣੀ ਵਧਾਓ; ਜ਼ਿਆਦਾ ਖੰਡ ਤੇ ਤਲਿਆ ਖਾਣਾ ਘਟਾਓ।"
		}
	},
	{
		id: "yellow_green_bitter",
		shortLabel: {
			en: "Yellow-Green / Brownish-Green",
			hi: "पीला-हरा / भूरा-हरा कड़वा लेप",
			pa: "ਪੀਲਾ-ਹਰਾ / ਭੂਰਾ-ਹਰਾ ਕੌੜਾ ਲੇਪ"
		},
		appearance: {
			en: "Dirty yellow-green, greenish-brown, or greenish-grey coating near the base of the tongue.",
			hi: "जीभ के पिछले हिस्से पर मटमैला पीला-हरा या भूरा-हरा लेप।",
			pa: "ਜੀਭ ਦੇ ਪਿਛਲੇ ਹਿੱਸੇ ਤੇ ਮਟਮੈਲਾ ਪੀਲਾ-ਹਰਾ ਜਾਂ ਭੂਰਾ-ਹਰਾ ਲੇਪ।"
		},
		tasteOrSensation: {
			en: "Bitter taste, bilious heaviness, sluggish liver, morning loose stools, worse in damp weather.",
			hi: "कड़वा स्वाद, पित्त/लिवर की सुस्ती, नमी/बारिश में तकलीफ बढ़ना या सुबह पतले दस्त।",
			pa: "ਕੌੜਾ ਸੁਆਦ, ਜਿਗਰ ਦੀ ਸੁਸਤੀ, ਨਮੀ/ਮੀਂਹ ਵਿੱਚ ਵਾਧਾ ਜਾਂ ਸਵੇਰੇ ਪਤਲੇ ਦਸਤ।"
		},
		primarySaltId: "nat-sulph",
		saltWeights: { "nat-sulph": 4 },
		bcCodes: ["BC-8", "BC-25"],
		swatchHex: "#84CC16",
		clinicalBasis: {
			en: "Classical indicator for sluggish bile elimination and excess tissue fluid retention (Natrum Sulphuricum).",
			hi: "अतिरिक्त जल संचय व पित्त/लिवर निष्कासन में सुस्ती का संकेत (नैट्रम सल्फ)।",
			pa: "ਵਾਧੂ ਪਾਣੀ ਜਮਾਅ ਅਤੇ ਪਿੱਤ/ਜਿਗਰ ਸੁਸਤੀ ਦਾ ਸੰਕੇਤ (ਨੈਟਰਮ ਸਲਫ਼)।"
		},
		dietGuidance: {
			en: "Favor bitter greens, light khichdi, warm lemon water (if tolerated), and avoid alcohol or damp cold rooms.",
			hi: "हल्की खिचड़ी, हरी पत्तेदार सब्जियां व गुनगुना पानी लें; सीलन भरे ठंडे वातावरण व भारी वसा से बचें।",
			pa: "ਹਲਕੀ ਖਿਚੜੀ, ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ ਤੇ ਕੋਸਾ ਪਾਣੀ ਲਓ; ਨਮੀ ਵਾਲੀ ਠੰਢ ਤੋਂ ਬਚੋ।"
		}
	},
	{
		id: "slimy_yellow_peeling",
		shortLabel: {
			en: "Slimy Yellow & Peeling",
			hi: "चिपचिपा पीला या छिलता हुआ लेप",
			pa: "ਚਿਪਚਿਪਾ ਪੀਲਾ ਜਾਂ ਛਿੱਲਦਾ ਲੇਪ"
		},
		appearance: {
			en: "Sticky, slimy yellow coating, sometimes with smooth patches where epithelium is peeling.",
			hi: "जीभ पर चिपचिपी, फिसलन भरी पीली परत—कभी-कभी पपड़ी की तरह छिलती हुई।",
			pa: "ਜੀਭ ਤੇ ਚਿਪਚਿਪੀ ਪੀਲੀ ਪਰਤ ਜਾਂ ਕਈ ਥਾਵਾਂ ਤੋਂ ਛਿੱਲਦੀ ਹੋਈ ਸਤਹ।"
		},
		tasteOrSensation: {
			en: "Insipid taste, evening aggravation, desire for cool fresh air, third-stage yellowish mucus.",
			hi: "स्वादहीनता, शाम को या गर्म कमरे में परेशानी बढ़ना, खुली हवा में आराम व पीला बलगम।",
			pa: "ਸੁਆਦਹੀਣਤਾ, ਸ਼ਾਮ ਨੂੰ ਜਾਂ ਗਰਮ ਕਮਰੇ ਵਿੱਚ ਵਾਧਾ, ਖੁੱਲ੍ਹੀ ਹਵਾ ਵਿੱਚ ਰਾਹਤ।"
		},
		primarySaltId: "kali-sulph",
		saltWeights: { "kali-sulph": 4 },
		bcCodes: ["BC-6", "BC-20"],
		swatchHex: "#EAB308",
		clinicalBasis: {
			en: "Dr. Schüssler’s third-stage cellular oxygen carrier indicator (Kali Sulphuricum).",
			hi: "तीसरे चरण की कोशिकीय ऑक्सीजन पूर्ति का प्रामाणिक संकेत (काली सल्फ)।",
			pa: "ਤੀਜੇ ਪੜਾਅ ਦੀ ਸੈੱਲ ਆਕਸੀਜਨ ਪੂਰਤੀ ਦਾ ਪ੍ਰਮਾਣਿਤ ਸੰਕੇਤ (ਕਾਲੀ ਸਲਫ਼)।"
		},
		dietGuidance: {
			en: "Get gentle morning ventilation/walks, stay hydrated, and eat light vitamin-rich seasonal produce.",
			hi: "ताज़ी हवा में हल्की सैर, पर्याप्त जल और हल्का मौसमी आहार लें।",
			pa: "ਤਾਜ਼ੀ ਹਵਾ ਵਿੱਚ ਸੈਰ, ਪਾਣੀ ਅਤੇ ਹਲਕਾ ਮੌਸਮੀ ਭੋਜਨ ਲਓ।"
		}
	},
	{
		id: "clean_bright_red_dry",
		shortLabel: {
			en: "Clean Bright Red & Dry",
			hi: "साफ, चमकीली लाल व सूखी जीभ",
			pa: "ਸਾਫ਼, ਚਮਕਦਾਰ ਲਾਲ ਤੇ ਸੁੱਕੀ ਜੀਭ"
		},
		appearance: {
			en: "Clean, smooth, bright red or flushed dry tongue without thick coating.",
			hi: "बिना किसी मोटी परत के साफ, चमकीली लाल, गर्म व सूखी जीभ।",
			pa: "ਬਿਨਾਂ ਪਰਤ ਦੇ ਸਾਫ਼, ਚਮਕਦਾਰ ਲਾਲ, ਗਰਮ ਅਤੇ ਸੁੱਕੀ ਜੀਭ।"
		},
		tasteOrSensation: {
			en: "Early heat/inflammation, sore throat, low-grade fever, mild throbbing or redness.",
			hi: "प्रारंभिक सूजन/जलन, हल्का बुखार, गले में लाली या धड़कनदार दर्द।",
			pa: "ਸ਼ੁਰੂਆਤੀ ਸੋਜ/ਗਰਮੀ, ਹਲਕਾ ਬੁਖਾਰ, ਗਲੇ ਵਿੱਚ ਲਾਲੀ।"
		},
		primarySaltId: "ferr-phos",
		saltWeights: { "ferr-phos": 4 },
		bcCodes: ["BC-11", "BC-10"],
		swatchHex: "#EF4444",
		clinicalBasis: {
			en: "First-stage acute inflammatory and oxygen-transport sign (Ferrum Phosphoricum).",
			hi: "प्रथम अवस्था की सूजन व ऑक्सीजन परिवहन का संकेत (फेरम फॉस)।",
			pa: "ਪਹਿਲੇ ਪੜਾਅ ਦੀ ਸੋਜ ਅਤੇ ਆਕਸੀਜਨ ਸੰਚਾਰ ਦਾ ਸੰਕੇਤ (ਫੇਰਮ ਫ਼ਾਸ)।"
		},
		dietGuidance: {
			en: "Rest well, sip lukewarm water, and include iron-rich foods (dates, greens, lentils) with Vitamin C.",
			hi: "पर्याप्त विश्राम, गुनगुना पानी और आयरन युक्त आहार (पालक, खजूर, दाल, नींबू) लें।",
			pa: "ਆਰਾਮ ਕਰੋ, ਕੋਸਾ ਪਾਣੀ ਪੀਓ ਅਤੇ ਆਇਰਨ ਵਾਲੀ ਖੁਰਾਕ (ਪਾਲਕ, ਖਜੂਰ, ਦਾਲਾਂ) ਲਓ।"
		}
	},
	{
		id: "dry_frothy_mapped",
		shortLabel: {
			en: "Dry, Frothy Bubbles / Mapped",
			hi: "सूखी, किनारों पर झाग/बुलबुले या नक्शे जैसी",
			pa: "ਸੁੱਕੀ, ਕਿਨਾਰਿਆਂ ਤੇ ਝੱਗ/ਬੁਲਬੁਲੇ ਜਾਂ ਨਕਸ਼ੇ ਵਰਗੀ"
		},
		appearance: {
			en: "Clear, moist yet paradoxically dry tongue with frothy saliva bubbles along edges or geographic mapped patches.",
			hi: "जीभ पर पानी जैसे बुलबुले/झाग, किनारों पर दांतों के हल्के निशान या नक्शे (mapped) जैसे धब्बे।",
			pa: "ਜੀਭ ਦੇ ਕਿਨਾਰਿਆਂ ਤੇ ਝੱਗ/ਬੁਲਬੁਲੇ ਜਾਂ ਨਕਸ਼ੇ (mapped) ਵਰਗੇ ਨਿਸ਼ਾਨ।"
		},
		tasteOrSensation: {
			en: "Excessive thirst or absent thirst, salty taste, dry lips, watery sneezing or headaches in sun.",
			hi: "प्यास का असंतुलन, सूखे फटे होंठ, नमकीन स्वाद, पतली छींकें या धूप में सिरदर्द।",
			pa: "ਪਿਆਸ ਦਾ ਅਸੰਤੁਲਨ, ਸੁੱਕੇ ਬੁੱਲ੍ਹ, ਨਮਕੀਨ ਸੁਆਦ ਜਾਂ ਧੁੱਪ ਵਿੱਚ ਸਿਰਦਰਦ।"
		},
		primarySaltId: "nat-mur",
		saltWeights: { "nat-mur": 4 },
		bcCodes: ["BC-5", "BC-12"],
		swatchHex: "#FCA5A5",
		clinicalBasis: {
			en: "Classic Dr. Schüssler water-distribution disturbance marker (Natrum Muriaticum).",
			hi: "शरीर में जल-वितरण असंतुलन का प्रसिद्ध शूस्लर संकेत (नैट्रम म्यूर)।",
			pa: "ਸਰੀਰ ਵਿੱਚ ਪਾਣੀ ਦੀ ਵੰਡ ਦੇ ਅਸੰਤੁਲਨ ਦਾ ਪ੍ਰਸਿੱਧ ਸੰਕੇਤ (ਨੈਟਰਮ ਮਿਊਰ)।"
		},
		dietGuidance: {
			en: "Sip water evenly through the day, eat hydrating fruits (melon, pear), and avoid excess table salt.",
			hi: "दिन भर थोड़ा-थोड़ा पानी पिएं, रसदार फल लें और अतिरिक्त सादा नमक कम करें।",
			pa: "ਦਿਨ ਭਰ ਥੋੜ੍ਹਾ-ਥੋੜ੍ਹਾ ਪਾਣੀ ਪੀਓ, ਰਸਦਾਰ ਫਲ ਲਓ ਤੇ ਵਾਧੂ ਨਮਕ ਘਟਾਓ।"
		}
	},
	{
		id: "brownish_dry_tired",
		shortLabel: {
			en: "Brownish-Mustard Dry Tongue",
			hi: "भूरा / सरसों जैसा सूखा लेप (थकावट)",
			pa: "ਭੂਰਾ / ਸਰ੍ਹੋਂ ਵਰਗਾ ਸੁੱਕਾ ਲੇਪ (ਥਕਾਵਟ)"
		},
		appearance: {
			en: "Dry tongue with a brownish, mustard-like coating (especially in morning) and sometimes stale odor.",
			hi: "सुबह विशेष रूप से सूखी जीभ पर भूरा या सरसों के रंग जैसा लेप।",
			pa: "ਸੁੱਕੀ ਜੀਭ ਤੇ ਭੂਰੇ ਜਾਂ ਸਰ੍ਹੋਂ ਵਰਗੇ ਰੰਗ ਦਾ ਲੇਪ (ਖਾਸ ਕਰਕੇ ਸਵੇਰੇ)।"
		},
		tasteOrSensation: {
			en: "Mental exhaustion, worry, restless sleep, irritability, or low nerve stamina.",
			hi: "मानसिक थकान, चिंता, अनिद्रा, चिड़चिड़ापन या नसों की कमजोरी।",
			pa: "ਮਾਨਸਿਕ ਥਕਾਵਟ, ਚਿੰਤਾ, ਨੀਂਦ ਦੀ ਕਮੀ ਜਾਂ ਨਸਾਂ ਦੀ ਕਮਜ਼ੋਰੀ।"
		},
		primarySaltId: "kali-phos",
		saltWeights: { "kali-phos": 4 },
		bcCodes: ["BC-16", "BC-24"],
		swatchHex: "#A16207",
		clinicalBasis: {
			en: "Classical nerve-fluid depletion and septic-tendency indicator (Kali Phosphoricum).",
			hi: "स्नायु-ऊर्जा क्षय व मानसिक थकान का क्लासिक संकेत (काली फॉस)।",
			pa: "ਨਸਾਂ ਦੀ ਊਰਜਾ ਦੀ ਕਮੀ ਤੇ ਮਾਨਸਿਕ ਥਕਾਵਟ ਦਾ ਕਲਾਸਿਕ ਸੰਕੇਤ (ਕਾਲੀ ਫ਼ਾਸ)।"
		},
		dietGuidance: {
			en: "Prioritize regular sleep, warm nourishing meals, soaked almonds/walnuts, and limit late caffeine.",
			hi: "नियमित नींद, पौष्टिक गरम भोजन व भीगे बादाम-अखरोट लें; देर रात चाय-कॉफी न लें।",
			pa: "ਨਿਯਮਤ ਨੀਂਦ, ਪੌਸ਼ਟਿਕ ਗਰਮ ਭੋਜਨ ਤੇ ਭਿੱਜੇ ਬਦਾਮ-ਅਖਰੋਟ ਲਓ; ਦੇਰ ਰਾਤ ਕੌਫੀ ਤੋਂ ਬਚੋ।"
		}
	},
	{
		id: "cracked_fissured_indurated",
		shortLabel: {
			en: "Cracked / Fissured / Hard Surface",
			hi: "फटी / दरारदार / कठोर जीभ",
			pa: "ਫਟੀ / ਤਰੇੜਾਂ ਵਾਲੀ / ਸਖ਼ਤ ਜੀਭ"
		},
		appearance: {
			en: "Deep central cracks, criss-cross fissures, or slightly firm/indurated tongue edges.",
			hi: "जीभ पर गहरी दरारें, आड़ी-तिरछी लकीरें या किनारों पर हल्का कठोरपन।",
			pa: "ਜੀਭ ਉੱਤੇ ਡੂੰਘੀਆਂ ਤਰੇੜਾਂ, ਲਕੀਰਾਂ ਜਾਂ ਕਿਨਾਰਿਆਂ ਤੇ ਸਖ਼ਤੀ।"
		},
		tasteOrSensation: {
			en: "Reduced tissue elasticity, brittle nails, cracked heels/lips, or slow healing.",
			hi: "त्वचा/ऊतकों की लोच में कमी, कमजोर नाखून, फटी एड़ियां/होंठ या देर से भरना।",
			pa: "ਚਮੜੀ ਦੀ ਲਚਕ ਵਿੱਚ ਕਮੀ, ਕਮਜ਼ੋਰ ਨਹੁੰ, ਫਟੀਆਂ ਅੱਡੀਆਂ ਜਾਂ ਦੇਰ ਨਾਲ ਠੀਕ ਹੋਣਾ।"
		},
		primarySaltId: "calc-fluor",
		secondarySaltId: "silicea",
		saltWeights: {
			"calc-fluor": 3,
			"silicea": 3
		},
		bcCodes: ["BC-20", "BC-19"],
		swatchHex: "#BE123C",
		clinicalBasis: {
			en: "Classical elasticity and connective-tissue strengthening signs (Calcarea Fluorica & Silicea).",
			hi: "संयोजी ऊतक लोच व पुनर्निर्माण से जुड़े संकेत (कैल्केरिया फ्लोर व सिलीशिया)।",
			pa: "ਲਚਕ ਅਤੇ ਜੋੜਨ ਵਾਲੇ ਟਿਸ਼ੂ ਨਾਲ ਜੁੜੇ ਸੰਕੇਤ (ਕੈਲਕੇਰੀਆ ਫ਼ਲੋਰ ਤੇ ਸਿਲੀਸ਼ੀਆ)।"
		},
		dietGuidance: {
			en: "Include whole grains, sesame/flax seeds, silica-rich oats/cucumber, and warm healthy fats (ghee).",
			hi: "साबुत अनाज, तिल, अलसी, ओट्स व संतुलित देसी घी को आहार में स्थान दें।",
			pa: "ਸਾਬਤ ਅਨਾਜ, ਤਿਲ, ਅਲਸੀ, ਓਟਸ ਤੇ ਸੰਤੁਲਿਤ ਦੇਸੀ ਘਿਓ ਸ਼ਾਮਲ ਕਰੋ।"
		}
	},
	{
		id: "flabby_pale_clay",
		shortLabel: {
			en: "Flabby, Pale or Clay-Colored",
			hi: "ढीली, पीली-फीकी या मिट्टी के रंग जैसी जीभ",
			pa: "ਢਿੱਲੀ, ਫਿੱਕੀ ਜਾਂ ਮਿੱਟੀ ਵਰਗੇ ਰੰਗ ਦੀ ਜੀਭ"
		},
		appearance: {
			en: "Soft, flabby, pale or dull clay-colored tongue surface with low healthy pink tone.",
			hi: "नरम, ढीली, पीली-फीकी या मिट्टी जैसी धुंधली परत वाली जीभ जिसमें गुलाबी आभा कम हो।",
			pa: "ਨਰਮ, ਢਿੱਲੀ, ਫਿੱਕੀ ਜਾਂ ਮਿੱਟੀ ਵਰਗੇ ਰੰਗ ਦੀ ਜੀਭ ਜਿਸ ਵਿੱਚ ਗੁਲਾਬੀ ਰੰਗਤ ਘੱਟ ਹੋਵੇ।"
		},
		tasteOrSensation: {
			en: "Low nutritional vitality, slow recovery, tendency to pale complexion or slow-healing eruptions.",
			hi: "पोषण व ऊर्जा की कमी, बीमारी से धीरे उबरना, पीलापन या त्वचा के दाने देर से सूखना।",
			pa: "ਪੋਸ਼ਣ ਤੇ ਊਰਜਾ ਦੀ ਕਮੀ, ਹੌਲੀ ਰਿਕਵਰੀ ਜਾਂ ਚਿਹਰੇ ਤੇ ਫਿੱਕਾਪਨ।"
		},
		primarySaltId: "calc-phos",
		secondarySaltId: "calc-sulph",
		saltWeights: {
			"calc-phos": 3,
			"calc-sulph": 2.5
		},
		bcCodes: ["BC-1", "BC-28"],
		swatchHex: "#D6D3D1",
		clinicalBasis: {
			en: "Nutrition/assimilation deficit (Calcarea Phosphorica) and sluggish tissue cleansing (Calcarea Sulphurica).",
			hi: "पोषण अवशोषण कमी (कैल्केरिया फॉस) एवं धीमी ऊतक शुद्धि (कैल्केरिया सल्फ) के संकेत।",
			pa: "ਪੋਸ਼ਣ ਦੀ ਘਾਟ (ਕੈਲਕੇਰੀਆ ਫ਼ਾਸ) ਤੇ ਹੌਲੀ ਸਫਾਈ (ਕੈਲਕੇਰੀਆ ਸਲਫ਼) ਦੇ ਸੰਕੇਤ।"
		},
		dietGuidance: {
			en: "Emphasize warm freshly cooked protein/calcium foods (lentils, ragi, sesame, greens) and morning sunlight.",
			hi: "ताजा गर्म पौष्टिक आहार (दालें, रागी, तिल, हरी सब्जियां) और हल्की सुबह की धूप लें।",
			pa: "ਤਾਜ਼ਾ ਗਰਮ ਪੌਸ਼ਟਿਕ ਭੋਜਨ (ਦਾਲਾਂ, ਰਾਗੀ, ਤਿਲ, ਸਬਜ਼ੀਆਂ) ਅਤੇ ਸਵੇਰ ਦੀ ਧੁੱਪ ਲਓ।"
		}
	}
];
//#endregion
export { Camera as i, FACIAL_SIGNS as n, MessageSquareHeart as r, TONGUE_SIGNS as t };

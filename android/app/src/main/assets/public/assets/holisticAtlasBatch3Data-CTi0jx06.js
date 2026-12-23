//#region src/data/extendedHolisticCharts.ts
var SACRED_HOLISTIC_VERSE = {
	en: "Sarab Rog Ka Aukhad Naam — Tissue Salts nourish the physical vessel; Satyanaam steadies the soul.",
	hi: "सरब रोग का औखद नाम — शरीर की दवा टिश्यू साल्ट्स, आत्मा का औखद सत्यनाम।",
	pa: "ਸਰਬ ਰੋਗ ਕਾ ਅਉਖਦੁ ਨਾਮੁ — ਸਰੀਰ ਦੀ ਸੇਵਾ ਟਿਸ਼ੂ ਸਾਲਟ, ਆਤਮਾ ਦਾ ਅਉਖਦ ਸਤਯਨਾਮ।"
};
var FOUR_STAGE_SYSTEM = [
	{
		stageNumber: 1,
		title: {
			en: "Stage 1 — Purification & Drainage",
			hi: "चरण १ — शुद्धि एवं विषाक्त निष्कासन",
			pa: "ਪੜਾਅ 1 — ਸਫਾਈ ਤੇ ਨਿਕਾਸ"
		},
		subtitle: {
			en: "Clears sluggish mucus, exudates & skin congestion first",
			hi: "त्वचा व श्लेष्म अवरोध को कोमलता से साफ करना",
			pa: "ਚਮੜੀ ਤੇ ਬਲਗਮ ਰੁਕਾਵਟਾਂ ਦੀ ਸਫਾਈ"
		},
		saltIds: [
			"calc-sulph",
			"kali-mur",
			"kali-sulph"
		],
		spacingRule: {
			en: "Keep 45–90 minutes spacing between distinct wellness stages or dissolve separately in lukewarm water.",
			hi: "विभिन्न चरणों के बीच ४५–९० मिनट का अंतर रखें व गुनगुने पानी में अलग लें।",
			pa: "ਵੱਖ-ਵੱਖ ਪੜਾਵਾਂ ਵਿੱਚ 45–90 ਮਿੰਟ ਦਾ ਫ਼ਰਕ ਰੱਖੋ।"
		}
	},
	{
		stageNumber: 2,
		title: {
			en: "Stage 2 — Cellular Balance",
			hi: "चरण २ — अम्ल, जल व पित्त संतुलन",
			pa: "ਪੜਾਅ 2 — ਤੇਜ਼ਾਬ ਤੇ ਪਾਣੀ ਸੰਤੁਲਨ"
		},
		subtitle: {
			en: "Stabilizes gastric acidity, water distribution & hepatic flow",
			hi: "अम्ल-क्षार, जल वितरण व लिवर-पित्त संतुलन",
			pa: "ਐਸਿਡ, ਪਾਣੀ ਅਤੇ ਜਿਗਰ ਦਾ ਸੰਤੁਲਨ"
		},
		saltIds: [
			"nat-phos",
			"nat-mur",
			"nat-sulph"
		],
		spacingRule: {
			en: "Pair with clean hydration and 15-minute gap from tea, coffee, or strong spices.",
			hi: "चाय, कॉफी या तेज मसालों से १५ मिनट का अंतर रखकर पर्याप्त जल के साथ लें।",
			pa: "ਚਾਹ, ਕੌਫੀ ਜਾਂ ਤੇਜ਼ ਮਸਾਲਿਆਂ ਤੋਂ 15 ਮਿੰਟ ਦਾ ਫ਼ਰਕ ਰੱਖੋ।"
		}
	},
	{
		stageNumber: 3,
		title: {
			en: "Stage 3 — Nerve & Oxygen Energy",
			hi: "चरण ३ — स्नायु एवं ऑक्सीजन ऊर्जा",
			pa: "ਪੜਾਅ 3 — ਨਸਾਂ ਤੇ ਆਕਸੀਜਨ ਊਰਜਾ"
		},
		subtitle: {
			en: "Replenishes nerve vitality, iron oxygenation & smooth muscles",
			hi: "मानसिक शांति, रक्त ऑक्सीजन व मांसपेशी विश्राम",
			pa: "ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ, ਆਕਸੀਜਨ ਤੇ ਮਾਸਪੇਸ਼ੀ ਆਰਾਮ"
		},
		saltIds: [
			"kali-phos",
			"ferr-phos",
			"mag-phos"
		],
		spacingRule: {
			en: "Warm water (“Hot Mag Phos”) gently relaxes cramps; emergency chest pain or >104°F fever needs ER care.",
			hi: "गुनगुना पानी ऐंठन शांत करता है; सीने में दर्द या १०४°F से अधिक बुखार में तुरंत अस्पताल जाएं।",
			pa: "ਛਾਤੀ ਵਿੱਚ ਦਰਦ ਜਾਂ 104°F ਤੋਂ ਵੱਧ ਬੁਖਾਰ ਵਿੱਚ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।"
		}
	},
	{
		stageNumber: 4,
		title: {
			en: "Stage 4 — Deep Structural Frame",
			hi: "चरण ४ — अस्थि व संयोजी संरचना निर्माण",
			pa: "ਪੜਾਅ 4 — ਹੱਡੀਆਂ ਤੇ ਟਿਸ਼ੂ ਮਜ਼ਬੂਤੀ"
		},
		subtitle: {
			en: "Rebuilds bone density, elastic fascia, enamel, hair & nails",
			hi: "हड्डियां, दांत, स्नायु लोच, बाल व नाखून सुदृढ़ करना",
			pa: "ਹੱਡੀਆਂ, ਦੰਦ, ਲਚਕ, ਵਾਲ ਤੇ ਨਹੁੰ ਮਜ਼ਬੂਤ ਕਰਨਾ"
		},
		saltIds: [
			"calc-phos",
			"calc-fluor",
			"silicea"
		],
		spacingRule: {
			en: "Structural minerals work steadily over weeks alongside protein, whole grains & vitamin D.",
			hi: "संरचनात्मक खनिज संतुलित प्रोटीन, साबुत अनाज व धूप के साथ धीरे-धीरे लाभ देते हैं।",
			pa: "ਢਾਂਚਾਗਤ ਲੂਣ ਸੰਤੁਲਿਤ ਖੁਰਾਕ ਤੇ ਧੁੱਪ ਨਾਲ ਹੌਲੀ-ਹੌਲੀ ਮਜ਼ਬੂਤੀ ਦਿੰਦੇ ਹਨ।"
		}
	}
];
var MIND_MAP_MNEMONICS = [
	{
		saltId: "calc-fluor",
		colorKey: "#B45309",
		hook: {
			en: "Calc Fluor = Flexible (Elasticity & Veins)",
			hi: "कैल्क फ्लोर = लचीलापन व नसें (Flexible)",
			pa: "ਕੈਲਕ ਫ਼ਲੋਰ = ਲਚਕ ਤੇ ਨਾੜਾਂ (Flexible)"
		}
	},
	{
		saltId: "calc-phos",
		colorKey: "#0F766E",
		hook: {
			en: "Calc Phos = Power (Bones & Recovery)",
			hi: "कैल्क फॉस = पोषण व अस्थि शक्ति (Power)",
			pa: "ਕੈਲਕ ਫ਼ਾਸ = ਹੱਡੀਆਂ ਤੇ ਤਾਕਤ (Power)"
		}
	},
	{
		saltId: "calc-sulph",
		colorKey: "#A16207",
		hook: {
			en: "Calc Sulph = Cleaning (Skin & Blood)",
			hi: "कैल्क सल्फ = शुद्धि व त्वचा (Cleaning)",
			pa: "ਕੈਲਕ ਸਲਫ਼ = ਸਫਾਈ ਤੇ ਚਮੜੀ (Cleaning)"
		}
	},
	{
		saltId: "ferr-phos",
		colorKey: "#DC2626",
		hook: {
			en: "Ferr Phos = First (Stage 1 Heat & Oxygen)",
			hi: "फेरम फॉस = प्रथम चरण (ऑक्सीजन/First Aid)",
			pa: "ਫੇਰਮ ਫ਼ਾਸ = ਪਹਿਲਾ ਪੜਾਅ (First Aid)"
		}
	},
	{
		saltId: "kali-mur",
		colorKey: "#475569",
		hook: {
			en: "Kali Mur = Milk White (Thick White Mucus)",
			hi: "काली म्यूर = दूधिया सफेद (कफ व टांसिल)",
			pa: "ਕਾਲੀ ਮਿਊਰ = ਦੁੱਧ ਵਰਗਾ ਚਿੱਟਾ (Milk White)"
		}
	},
	{
		saltId: "kali-phos",
		colorKey: "#7C3AED",
		hook: {
			en: "Kali Phos = Keep Calm (Nerves & Sleep)",
			hi: "काली फॉस = शांत मन व स्नायु (Keep Calm)",
			pa: "ਕਾਲੀ ਫ਼ਾਸ = ਸ਼ਾਂਤ ਮਨ ਤੇ ਨੀਂਦ (Keep Calm)"
		}
	},
	{
		saltId: "kali-sulph",
		colorKey: "#D97706",
		hook: {
			en: "Kali Sulph = Yellow (Scaling & Open Air)",
			hi: "काली सल्फ = पीला स्राव व त्वचा श्वसन (Yellow)",
			pa: "ਕਾਲੀ ਸਲਫ਼ = ਪੀਲਾ ਤੇ ਖੁੱਲ੍ਹੀ ਹਵਾ (Yellow)"
		}
	},
	{
		saltId: "mag-phos",
		colorKey: "#2563EB",
		hook: {
			en: "Mag Phos = Magic Pain Relief (Spasms & Warmth)",
			hi: "मैग फॉस = ऐंठन-मरोड़ मुक्ति (Magic Relaxant)",
			pa: "ਮੈਗ ਫ਼ਾਸ = ਕੜਵੱਲ ਮੁਕਤੀ (Magic Relaxant)"
		}
	},
	{
		saltId: "nat-mur",
		colorKey: "#0284C7",
		hook: {
			en: "Nat Mur = More/Less Water (Fluid Balance)",
			hi: "नैट म्यूर = जल संतुलन (Water Regulator)",
			pa: "ਨੈਟ ਮਿਊਰ = ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ (Water Balance)"
		}
	},
	{
		saltId: "nat-phos",
		colorKey: "#CA8A04",
		hook: {
			en: "Nat Phos = Neutralizer (Acid-Alkaline)",
			hi: "नैट फॉस = अम्ल-नाशक (Acid Neutralizer)",
			pa: "ਨੈਟ ਫ਼ਾਸ = ਤੇਜ਼ਾਬ ਸ਼ਾਂਤ (Acid Neutralizer)"
		}
	},
	{
		saltId: "nat-sulph",
		colorKey: "#15803D",
		hook: {
			en: "Nat Sulph = Nature's Detox (Liver & Damp)",
			hi: "नैट सल्फ = लिवर व जल निकास (Liver Detox)",
			pa: "ਨੈਟ ਸਲਫ਼ = ਜਿਗਰ ਤੇ ਨਮੀ (Liver Detox)"
		}
	},
	{
		saltId: "silicea",
		colorKey: "#57534E",
		hook: {
			en: "Silicea = Strength From Inside (Hair & Nails)",
			hi: "सिलीशिया = आंतरिक सुदृढ़ता (Strength Inside)",
			pa: "ਸਿਲੀਸ਼ੀਆ = ਅੰਦਰੂਨੀ ਮਜ਼ਬੂਤੀ (Strength Inside)"
		}
	}
];
var QUICK_PAIR_COMBINATIONS = [
	{
		id: "qp_fever_cold",
		title: {
			en: "Fever + Cold",
			hi: "ज्वर + सर्दी-जुकाम",
			pa: "ਬੁਖਾਰ + ਜ਼ੁਕਾਮ"
		},
		saltIds: ["ferr-phos", "kali-mur"],
		note: {
			en: "1st & 2nd stage respiratory care (BC-6 / BC-11)",
			hi: "प्रथम व द्वितीय श्वसन चरण (BC-6 / BC-11)",
			pa: "ਪਹਿਲਾ ਤੇ ਦੂਜਾ ਸਾਹ ਪੜਾਅ (BC-6 / BC-11)"
		}
	},
	{
		id: "qp_stress_sleep",
		title: {
			en: "Stress + Sleep",
			hi: "तनाव + अनिद्रा",
			pa: "ਤਣਾਅ + ਨੀਂਦ"
		},
		saltIds: ["kali-phos", "nat-mur"],
		note: {
			en: "Calms overtaxed nerves & dry worried fatigue (BC-16)",
			hi: "मानसिक थकान व चिंता में शांत विश्राम (BC-16)",
			pa: "ਦਿਮਾਗੀ ਥਕਾਵਟ ਤੇ ਚਿੰਤਾ ਵਿੱਚ ਸ਼ਾਂਤੀ (BC-16)"
		}
	},
	{
		id: "qp_bones",
		title: {
			en: "Bones & Enamel",
			hi: "अस्थि व दंत बल",
			pa: "ਹੱਡੀਆਂ ਤੇ ਦੰਦ"
		},
		saltIds: ["calc-phos", "calc-fluor"],
		note: {
			en: "Structural mineralization + tendon elasticity (BC-19 / BC-23)",
			hi: "अस्थि पोषण व स्नायु लचीलापन (BC-19 / BC-23)",
			pa: "ਹੱਡੀ ਪੋਸ਼ਣ ਤੇ ਲਚਕ (BC-19 / BC-23)"
		}
	},
	{
		id: "qp_skin",
		title: {
			en: "Skin Clearing",
			hi: "त्वचा व दाने शुद्धि",
			pa: "ਚਮੜੀ ਸਫਾਈ"
		},
		saltIds: [
			"kali-sulph",
			"calc-sulph",
			"silicea"
		],
		note: {
			en: "Scaling, slow eruptions & epidermal renewal (BC-20)",
			hi: "पपड़ी व त्वचा नवीनीकरण में सहायक (BC-20)",
			pa: "ਚਮੜੀ ਦੀ ਸਫਾਈ ਤੇ ਨਵੀਨੀਕਰਨ (BC-20)"
		}
	},
	{
		id: "qp_pain",
		title: {
			en: "Spasms & Aches",
			hi: "ऐंठन व दर्द",
			pa: "ਕੜਵੱਲ ਤੇ ਦਰਦ"
		},
		saltIds: ["mag-phos", "ferr-phos"],
		note: {
			en: "Spasmodic nerve pain + inflammatory heat",
			hi: "मरोड़ व सूजनयुक्त दर्द में राहत",
			pa: "ਕੜਵੱਲ ਤੇ ਸੋਜ ਵਾਲੇ ਦਰਦ ਵਿੱਚ ਰਾਹਤ"
		}
	},
	{
		id: "qp_digestion",
		title: {
			en: "Digestion & Bile",
			hi: "पाचन व पित्त संतुलन",
			pa: "ਪਾਚਨ ਤੇ ਜਿਗਰ"
		},
		saltIds: ["nat-phos", "nat-sulph"],
		note: {
			en: "Acidity neutralization + gentle liver drainage (BC-25)",
			hi: "अम्लता शांति व पित्त निष्कासन (BC-25)",
			pa: "ਤੇਜ਼ਾਬ ਤੇ ਜਿਗਰ ਸੰਤੁਲਨ (BC-25)"
		}
	}
];
var DAILY_REGIMEN_8_SLOTS = [
	{
		id: "slot_1",
		slotLabel: {
			en: "Early Morning",
			hi: "प्रातःकाल (सुबह उठते ही)",
			pa: "ਸਵੇਰੇ ਉੱਠਦੇ ਸਾਰ"
		},
		saltId: "nat-sulph",
		focus: {
			en: "Bile & water balance elimination",
			hi: "पित्त व जल निष्कासन जागृति",
			pa: "ਜਿਗਰ ਤੇ ਪਾਣੀ ਦੀ ਸਫਾਈ"
		}
	},
	{
		id: "slot_2",
		slotLabel: {
			en: "Breakfast Time",
			hi: "नाश्ते के समय",
			pa: "ਨਾਸ਼ਤੇ ਵੇਲੇ"
		},
		saltId: "ferr-phos",
		focus: {
			en: "Daytime oxygenation & stamina",
			hi: "रक्त ऑक्सीजन व प्रातः स्फूर्ति",
			pa: "ਆਕਸੀਜਨ ਤੇ ਦਿਨ ਦੀ ਊਰਜਾ"
		}
	},
	{
		id: "slot_3",
		slotLabel: {
			en: "Mid-Morning",
			hi: "मध्य-प्रातः (१०–११ बजे)",
			pa: "ਦੁਪਹਿਰ ਤੋਂ ਪਹਿਲਾਂ"
		},
		saltId: "calc-phos",
		focus: {
			en: "Nutrient assimilation & vitality",
			hi: "पोषण अवशोषण व अस्थि बल",
			pa: "ਪੋਸ਼ਣ ਜਜ਼ਬ ਕਰਨ ਤੇ ਤਾਕਤ"
		}
	},
	{
		id: "slot_4",
		slotLabel: {
			en: "Lunch Time",
			hi: "दोपहर भोजन समय",
			pa: "ਦੁਪਹਿਰ ਦੇ ਖਾਣੇ ਵੇਲੇ"
		},
		saltId: "nat-phos",
		focus: {
			en: "Acid-alkaline food digestion (replaces wheel typo Nat Fluor)",
			hi: "भोजन पाचन व अम्ल संतुलन",
			pa: "ਭੋਜਨ ਹਜ਼ਮ ਤੇ ਤੇਜ਼ਾਬ ਸੰਤੁਲਨ"
		}
	},
	{
		id: "slot_5",
		slotLabel: {
			en: "Afternoon",
			hi: "अपराह्न (दोपहर बाद)",
			pa: "ਬਾਅਦ ਦੁਪਹਿਰ"
		},
		saltId: "kali-mur",
		focus: {
			en: "Glandular & sinus clearance",
			hi: "कफ व लसीका ग्रंथि संतुलन",
			pa: "ਬਲਗਮ ਤੇ ਗ੍ਰੰਥੀਆਂ ਦੀ ਸਫਾਈ"
		}
	},
	{
		id: "slot_6",
		slotLabel: {
			en: "Evening",
			hi: "संध्याकाल",
			pa: "ਸ਼ਾਮ ਵੇਲੇ"
		},
		saltId: "kali-phos",
		focus: {
			en: "Unwind mental work fatigue",
			hi: "दैनिक मानसिक तनाव शांति",
			pa: "ਦਿਮਾਗੀ ਥਕਾਵਟ ਤੋਂ ਆਰਾਮ"
		}
	},
	{
		id: "slot_7",
		slotLabel: {
			en: "After Dinner",
			hi: "रात्रि भोजन के बाद",
			pa: "ਰਾਤ ਦੇ ਖਾਣੇ ਤੋਂ ਬਾਅਦ"
		},
		saltId: "mag-phos",
		focus: {
			en: "Relaxed muscles & gentle gut comfort",
			hi: "मांसपेशी व उदर विश्राम",
			pa: "ਮਾਸਪੇਸ਼ੀਆਂ ਤੇ ਪੇਟ ਦਾ ਆਰਾਮ"
		}
	},
	{
		id: "slot_8",
		slotLabel: {
			en: "Before Sleep",
			hi: "शयन से पूर्व",
			pa: "ਸੌਣ ਤੋਂ ਪਹਿਲਾਂ"
		},
		saltId: "silicea",
		focus: {
			en: "Overnight skin, nail & connective repair",
			hi: "रात्रि ऊतक, त्वचा व केश पुनर्निर्माण",
			pa: "ਰਾਤ ਨੂੰ ਟਿਸ਼ੂ ਤੇ ਚਮੜੀ ਮੁਰੰਮਤ"
		}
	}
];
var WEEKLY_ROTATION_SCHEDULE = [
	{
		days: {
			en: "Mon / Thu",
			hi: "सोमवार / गुरुवार",
			pa: "ਸੋਮਵਾਰ / ਵੀਰਵਾਰ"
		},
		saltId: "calc-fluor",
		focus: {
			en: "Elastic fascia, teeth & veins",
			hi: "स्नायु लोच, दांत व नसें",
			pa: "ਲਚਕ, ਦੰਦ ਤੇ ਨਾੜਾਂ"
		}
	},
	{
		days: {
			en: "Tue / Fri",
			hi: "मंगलवार / शुक्रवार",
			pa: "ਮੰਗਲਵਾਰ / ਸ਼ੁੱਕਰਵਾਰ"
		},
		saltId: "calc-sulph",
		focus: {
			en: "Skin clarity & blood purification",
			hi: "त्वचा व रक्त शुद्धि",
			pa: "ਚਮੜੀ ਤੇ ਖੂਨ ਸਫਾਈ"
		}
	},
	{
		days: {
			en: "Wed / Sat",
			hi: "बुधवार / शनिवार",
			pa: "ਬੁੱਧਵਾਰ / ਸ਼ਨੀਵਾਰ"
		},
		saltId: "kali-sulph",
		focus: {
			en: "Cellular skin breathing & renewal",
			hi: "कोशिकीय ऑक्सीजन व त्वचा",
			pa: "ਸੈੱਲ ਆਕਸੀਜਨ ਤੇ ਚਮੜੀ"
		}
	},
	{
		days: {
			en: "Sunday",
			hi: "रविवार",
			pa: "ਐਤਵਾਰ"
		},
		saltId: "nat-mur",
		focus: {
			en: "Weekly cellular hydration reset",
			hi: "कोशिकीय जल संतुलन विश्राम",
			pa: "ਹਫ਼ਤਾਵਾਰੀ ਪਾਣੀ ਸੰਤੁਲਨ"
		}
	}
];
var PRACTICAL_DECISION_STEPS = [
	{
		en: "1. Observe key signs clearly (redness/heat vs thick white vs yellow vs spasms vs dryness).",
		hi: "१. स्पष्ट लक्षण पहचानें (लालिमा/गर्मी बनाम सफेद लेप बनाम पीला स्राव बनाम ऐंठन)।",
		pa: "1. ਸਾਫ਼ ਲੱਛਣ ਪਛਾਣੋ (ਲਾਲੀ ਬਨਾਮ ਚਿੱਟੀ ਪਰਤ ਬਨਾਮ ਪੀਲਾਪਣ ਬਨਾਮ ਕੜਵੱਲ)।"
	},
	{
		en: "2. First Rule: Suddens/early acute heat starts with Ferrum Phos; nerve exhaustion often pairs with Kali Phos.",
		hi: "२. प्रथम नियम: प्रारंभिक गर्मी/ज्वर में फेरम फॉस; मानसिक थकान में काली फॉस देखें।",
		pa: "2. ਪਹਿਲਾ ਨਿਯਮ: ਸ਼ੁਰੂਆਤੀ ਗਰਮੀ ਵਿੱਚ ਫੇਰਮ ਫ਼ਾਸ; ਦਿਮਾਗੀ ਥਕਾਵਟ ਵਿੱਚ ਕਾਲੀ ਫ਼ਾਸ ਦੇਖੋ।"
	},
	{
		en: "3. Check modalities: Worse damp -> Nat Sulph; better warmth -> Mag Phos; worse warm room -> Kali Sulph.",
		hi: "३. घटन-वर्धन जांचें: नमी में बढ़े -> नैट सल्फ; सिकाई से आराम -> मैग फॉस; बंद कमरे में बढ़े -> काली सल्फ।",
		pa: "3. ਵਾਧਾ-ਘਾਟਾ ਦੇਖੋ: ਨਮੀ ਵਿੱਚ ਵਧੇ -> ਨੈਟ ਸਲਫ਼; ਗਰਮੀ ਨਾਲ ਆਰਾਮ -> ਮੈਗ ਫ਼ਾਸ।"
	},
	{
		en: "4. Choose standard 6X dissolved in clean lukewarm water (fully dissolve for young children).",
		hi: "४. मानक 6X शक्ति गुनगुने पानी में घोलकर लें (बच्चों हेतु पूर्णतः घोलें)।",
		pa: "4. ਮਿਆਰੀ 6X ਤਾਕਤ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਲਓ।"
	},
	{
		en: "5. Stop & seek medical doctor immediately for >104°F fever, chest pain, breathing distress, or worsening symptoms.",
		hi: "५. १०४°F+ बुखार, सीने में दर्द, सांस फूलने या लक्षण बढ़ने पर तुरंत डॉक्टर/अस्पताल जाएं।",
		pa: "5. 104°F+ ਬੁਖਾਰ, ਛਾਤੀ ਦਰਦ ਜਾਂ ਸਾਹ ਔਖਾ ਹੋਣ ਤੇ ਤੁਰੰਤ ਡਾਕਟਰ ਕੋਲ ਜਾਓ।"
	}
];
var PRACTICAL_HOUSEHOLD_KITS = [
	{
		id: "kit_fever",
		title: {
			en: "1. Fever & Acute Heat Support",
			hi: "१. बुखार व प्रारंभिक ताप सहायता",
			pa: "1. ਬੁਖਾਰ ਤੇ ਸ਼ੁਰੂਆਤੀ ਗਰਮੀ"
		},
		saltIds: ["ferr-phos", "kali-mur"],
		guidance: {
			en: "Stage 1 & 2 support alongside thermometer monitoring & hydration.",
			hi: "थर्मामीटर निगरानी व जल के साथ प्रथम व द्वितीय चरण सहयोग।",
			pa: "ਥਰਮਾਮੀਟਰ ਜਾਂਚ ਤੇ ਪਾਣੀ ਦੇ ਨਾਲ ਸਹਾਇਕ।"
		}
	},
	{
		id: "kit_cold",
		title: {
			en: "2. Cold, Cough & Nasal Catarrh",
			hi: "२. सर्दी, खांसी व जुकाम",
			pa: "2. ਜ਼ੁਕਾਮ ਤੇ ਖੰਘ"
		},
		saltIds: [
			"ferr-phos",
			"kali-mur",
			"nat-mur"
		],
		guidance: {
			en: "Watery -> Nat Mur; white thick -> Kali Mur; early rawness -> Ferr Phos.",
			hi: "पतला पानी -> नैट म्यूर; सफेद गाढ़ा -> काली म्यूर; गला दर्द -> फेरम फॉस।",
			pa: "ਪਤਲਾ ਜ਼ੁਕਾਮ -> ਨੈਟ ਮਿਊਰ; ਚਿੱਟਾ ਬਲਗਮ -> ਕਾਲੀ ਮਿਊਰ।"
		}
	},
	{
		id: "kit_digestion",
		title: {
			en: "3. Acidity, Gas & Biliousness",
			hi: "३. एसिडिटी, गैस व पित्त",
			pa: "3. ਐਸਿਡਿਟੀ, ਗੈਸ ਤੇ ਪਿੱਤ"
		},
		saltIds: [
			"nat-phos",
			"nat-sulph",
			"mag-phos"
		],
		guidance: {
			en: "Sour reflux -> Nat Phos; bitter/liver -> Nat Sulph; griping colic -> Mag Phos.",
			hi: "खट्टी डकार -> नैट फॉस; कड़वा पित्त -> नैट सल्फ; मरोड़ -> मैग फॉस।",
			pa: "ਖੱਟੇ ਡਕਾਰ -> ਨੈਟ ਫ਼ਾਸ; ਕੌੜਾ ਪਿੱਤ -> ਨੈਟ ਸਲਫ਼; ਮਰੋੜ -> ਮੈਗ ਫ਼ਾਸ।"
		}
	},
	{
		id: "kit_stress",
		title: {
			en: "4. Mental Stress & Sleep Calm",
			hi: "४. मानसिक तनाव व नींद शांति",
			pa: "4. ਮਾਨਸਿਕ ਤਣਾਅ ਤੇ ਨੀਂਦ"
		},
		saltIds: ["kali-phos", "mag-phos"],
		guidance: {
			en: "Evening nerve support with screen-free wind-down.",
			hi: "संध्या समय शांत मन व गहरी नींद हेतु सहायक।",
			pa: "ਸ਼ਾਮ ਨੂੰ ਸ਼ਾਂਤ ਨੀਂਦ ਲਈ ਸਹਾਇਕ।"
		}
	},
	{
		id: "kit_pain",
		title: {
			en: "5. Muscle Cramps & Spasmodic Ache",
			hi: "५. मांसपेशी ऐंठन व नस दर्द",
			pa: "5. ਮਾਸਪੇਸ਼ੀ ਕੜਵੱਲ ਤੇ ਦਰਦ"
		},
		saltIds: ["mag-phos", "calc-fluor"],
		guidance: {
			en: "Hot water Mag Phos + connective support Calc Fluor.",
			hi: "गर्म पानी में मैग फॉस व लचीलेपन हेतु कैल्क फ्लोर।",
			pa: "ਗਰਮ ਪਾਣੀ ਵਿੱਚ ਮੈਗ ਫ਼ਾਸ ਤੇ ਲਚਕ ਲਈ ਕੈਲਕ ਫ਼ਲੋਰ।"
		}
	},
	{
		id: "kit_skin",
		title: {
			en: "6. Skin Spots, Scaling & Boils",
			hi: "६. त्वचा दाने, पपड़ी व फोड़े",
			pa: "6. ਚਮੜੀ, ਸਿਕਰੀ ਤੇ ਫਿਨਸੀਆਂ"
		},
		saltIds: [
			"kali-sulph",
			"calc-sulph",
			"silicea"
		],
		guidance: {
			en: "Clean hygiene + medical care for spreading redness or high fever.",
			hi: "स्वच्छता व फैलते संक्रमण में चिकित्सक जांच अनिवार्य।",
			pa: "ਸਫਾਈ ਅਤੇ ਵਧਦੀ ਲਾਗ ਵਿੱਚ ਡਾਕਟਰੀ ਜਾਂਚ ਜ਼ਰੂਰੀ।"
		}
	},
	{
		id: "kit_bones",
		title: {
			en: "7. Bones, Joints & Teething",
			hi: "७. हड्डियां, जोड़ व दांत निकलना",
			pa: "7. ਹੱਡੀਆਂ, ਜੋੜ ਤੇ ਦੰਦ"
		},
		saltIds: [
			"calc-phos",
			"calc-fluor",
			"silicea"
		],
		guidance: {
			en: "Growth & structural nourishment alongside Vitamin D & calcium food.",
			hi: "विटामिन-D व कैल्शियम युक्त आहार के साथ अस्थि पोषण।",
			pa: "ਵਿਟਾਮਿਨ-D ਤੇ ਕੈਲਸ਼ੀਅਮ ਖੁਰਾਕ ਨਾਲ ਹੱਡੀਆਂ ਦੀ ਤਾਕਤ।"
		}
	},
	{
		id: "kit_women",
		title: {
			en: "8. Period Cramps & Iron Vitality",
			hi: "८. मासिक ऐंठन व रक्ताल्पता संदर्भ",
			pa: "8. ਮਾਹਵਾਰੀ ਕੜਵੱਲ ਤੇ ਖੂਨ"
		},
		saltIds: [
			"mag-phos",
			"ferr-phos",
			"calc-phos"
		],
		guidance: {
			en: "Spasmodic discomfort -> Mag Phos; heavy bleeding requires gynecologist check.",
			hi: "हल्की ऐंठन में मैग फॉस; भारी रक्तस्राव में स्त्री रोग विशेषज्ञ से मिलें।",
			pa: "ਜ਼ਿਆਦਾ ਖੂਨ ਪੈਣ ਤੇ ਤੁਰੰਤ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।"
		}
	},
	{
		id: "kit_study",
		title: {
			en: "9. Student Focus & Memory Support",
			hi: "९. विद्यार्थी एकाग्रता व स्मृति",
			pa: "9. ਵਿਦਿਆਰਥੀ ਇਕਾਗਰਤਾ ਤੇ ਯਾਦਦਾਸ਼ਤ"
		},
		saltIds: ["kali-phos", "calc-phos"],
		guidance: {
			en: "Supports exam fatigue alongside soaked almonds & steady sleep.",
			hi: "भीगे बादाम व समय पर नींद के साथ अध्ययन थकान में सहायक।",
			pa: "ਭਿੱਜੇ ਬਦਾਮ ਤੇ ਪੂਰੀ ਨੀਂਦ ਨਾਲ ਪੜ੍ਹਾਈ ਦੀ ਥਕਾਵਟ ਵਿੱਚ ਸਹਾਇਕ।"
		}
	},
	{
		id: "kit_recovery",
		title: {
			en: "10. General Debility & Recovery",
			hi: "१०. कमजोरी व स्वास्थ्य-लाभ",
			pa: "10. ਕਮਜ਼ੋਰੀ ਤੇ ਰਿਕਵਰੀ"
		},
		saltIds: [
			"calc-phos",
			"kali-phos",
			"ferr-phos"
		],
		guidance: {
			en: "Restorative nutrition triad (BC-28) with warm cooked meals.",
			hi: "ताज़े पौष्टिक भोजन के साथ स्वास्थ्य-लाभ त्रयी (BC-28)।",
			pa: "ਤਾਜ਼ੇ ਪੌਸ਼ਟਿਕ ਭੋਜਨ ਦੇ ਨਾਲ ਰਿਕਵਰੀ ਤ੍ਰਿਏ (BC-28)।"
		}
	}
];
var FIVE_ELEMENTS_HERBS_DATA = {
	"calc-fluor": {
		saltId: "calc-fluor",
		wuXingElement: {
			en: "Water (Shen / Elasticity)",
			hi: "जल (लचीलापन व आधार)",
			pa: "ਪਾਣੀ (ਲਚਕ ਤੇ ਅਧਾਰ)"
		},
		organPair: {
			en: "Bones, Tendons, Teeth & Veins",
			hi: "हड्डियां, स्नायु, दांत व नसें",
			pa: "ਹੱਡੀਆਂ, ਨਾੜਾਂ, ਦੰਦ ਤੇ ਨਸਾਂ"
		},
		meridianClock: {
			en: "Kidney / Gallbladder · 5–7 PM & 11 PM–1 AM (Educational Model)",
			hi: "वृक्क / पित्ताशय मेरिडियन (शैक्षिक मॉडल)",
			pa: "ਗੁਰਦੇ / ਪਿੱਤਾ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)"
		},
		chakra: {
			en: "Muladhara (Root Chakra — Structural Grounding)",
			hi: "मूलाधार चक्र (संरचनात्मक आधार)",
			pa: "ਮੂਲਾਧਾਰ ਚੱਕਰ (ਬੁਨਿਆਦੀ ਮਜ਼ਬੂਤੀ)"
		},
		ayurvedicHerbs: {
			en: "Ashwagandha, Hadjod (Cissus), Sesame seeds",
			hi: "अश्वगंधा, हड़जोड़, काले तिल",
			pa: "ਅਸ਼ਵਗੰਧਾ, ਹੱਡਜੋੜ, ਤਿਲ"
		},
		wholeFoodSources: {
			en: "Spinach, cabbage, avocado, whole rye & green vegetables",
			hi: "पालक, पत्तागोभी, एवोकाडो व साबुत राई",
			pa: "ਪਾਲਕ, ਪੱਤਾਗੋਭੀ, ਐਵੋਕਾਡੋ ਤੇ ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ"
		},
		wellnessNote: {
			en: "Pairs elastic tissue support with warm oil massage and grounded rest.",
			hi: "गर्म तेल मालिश व संतुलित विश्राम के साथ ऊतक लचीलेपन में सहायक।",
			pa: "ਗਰਮ ਤੇਲ ਮਾਲਿਸ਼ ਤੇ ਆਰਾਮ ਨਾਲ ਲਚਕ ਬਣਾਈ ਰੱਖਣ ਵਿੱਚ ਸਹਾਇਕ।"
		}
	},
	"calc-phos": {
		saltId: "calc-phos",
		wuXingElement: {
			en: "Earth + Water (Building & Nourishment)",
			hi: "पृथ्वी व जल (पोषण निर्माण)",
			pa: "ਧਰਤੀ ਤੇ ਪਾਣੀ (ਪੋਸ਼ਣ)"
		},
		organPair: {
			en: "Spleen/Stomach, Bones & Marrow",
			hi: "पाचन, अस्थियां व मज्जा",
			pa: "ਪਾਚਨ, ਹੱਡੀਆਂ ਤੇ ਮੱਜਾ"
		},
		meridianClock: {
			en: "Kidney / Spleen · 9–11 AM & 5–7 PM (Educational Model)",
			hi: "प्लीहा / वृक्क मेरिडियन (शैक्षिक मॉडल)",
			pa: "ਤਿੱਲੀ / ਗੁਰਦਾ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)"
		},
		chakra: {
			en: "Svadhisthana & Muladhara (Vitality & Growth)",
			hi: "स्वाधिष्ठान व मूलाधार चक्र (पोषण व विकास)",
			pa: "ਸਵਾਧਿਸ਼ਠਾਨ ਤੇ ਮੂਲਾਧਾਰ ਚੱਕਰ (ਪੋਸ਼ਣ)"
		},
		ayurvedicHerbs: {
			en: "Shatavari, Amla, Ragi & Soaked Almonds",
			hi: "शतावरी, आंवला, रागी व भीगे बादाम",
			pa: "ਸ਼ਤਾਵਰੀ, ਆਂਵਲਾ, ਰਾਗੀ ਤੇ ਭਿੱਜੇ ਬਦਾਮ"
		},
		wholeFoodSources: {
			en: "Alfalfa, celery, spinach, kale, yogurt & sesame",
			hi: "अल्फाल्फा, अजमोद (Celery), पालक, दही व तिल",
			pa: "ਅਲਫਾਲਫਾ, ਪਾਲਕ, ਦਹੀਂ ਤੇ ਤਿਲ"
		},
		wellnessNote: {
			en: "Supports nutrient assimilation during growth, recovery, and senior years.",
			hi: "विकास, स्वास्थ्य-लाभ व वृद्धावस्था में पोषण अवशोषण को सहारा देता है।",
			pa: "ਵਾਧੇ ਤੇ ਰਿਕਵਰੀ ਦੌਰਾਨ ਪੋਸ਼ਣ ਜਜ਼ਬ ਕਰਨ ਵਿੱਚ ਸਹਾਇਕ।"
		}
	},
	"calc-sulph": {
		saltId: "calc-sulph",
		wuXingElement: {
			en: "Metal + Fire (Purification & Skin)",
			hi: "धातु व अग्नि (त्वचा व रक्त शुद्धि)",
			pa: "ਧਾਤੂ ਤੇ ਅੱਗ (ਚਮੜੀ ਸਫਾਈ)"
		},
		organPair: {
			en: "Skin, Blood & Mucous Surfaces",
			hi: "त्वचा, रक्त व श्लेष्मा झिल्ली",
			pa: "ਚਮੜੀ ਤੇ ਖੂਨ"
		},
		meridianClock: {
			en: "Triple Warmer / Lung · 9–11 PM & 3–5 AM (Educational Model)",
			hi: "लिवर / फेफड़े शुद्धि मेरिडियन (शैक्षिक मॉडल)",
			pa: "ਜਿਗਰ / ਫੇਫੜੇ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)"
		},
		chakra: {
			en: "Manipura & Svadhisthana (Metabolic Cleansing)",
			hi: "मणिपुर व स्वाधिष्ठान चक्र (शुद्धि)",
			pa: "ਮਨੀਪੁਰ ਚੱਕਰ (ਸ਼ੁੱਧੀ)"
		},
		ayurvedicHerbs: {
			en: "Neem, Manjistha, Turmeric (culinary)",
			hi: "नीम, मंजिष्ठा, हल्दी (आहार में)",
			pa: "ਨੀਮ, ਮੰਜੀਠ, ਹਲਦੀ"
		},
		wholeFoodSources: {
			en: "Garlic, onions, radishes, cauliflower & watercress",
			hi: "लहसुन, प्याज, मूली, फूलगोभी व हरी पत्तेदार सब्जियां",
			pa: "ਲਸਣ, ਪਿਆਜ਼, ਮੂਲੀ, ਗੋਭੀ ਤੇ ਹਰੇ ਪੱਤੇ"
		},
		wellnessNote: {
			en: "Supports gentle tissue clearing alongside clean hygiene and physician care for infections.",
			hi: "स्वच्छता व चिकित्सक सलाह के साथ त्वचा शुद्धि में सहायक।",
			pa: "ਸਫਾਈ ਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਨਾਲ ਚਮੜੀ ਲਈ ਸਹਾਇਕ।"
		}
	},
	"ferr-phos": {
		saltId: "ferr-phos",
		wuXingElement: {
			en: "Fire + Metal (Oxygen & Circulation)",
			hi: "अग्नि व धातु (ऑक्सीजन व संचार)",
			pa: "ਅੱਗ ਤੇ ਧਾਤੂ (ਆਕਸੀਜਨ)"
		},
		organPair: {
			en: "Blood Vessels, Lungs & Heart Flow",
			hi: "रक्तवाहिनियां, फेफड़े व हृदय प्रवाह",
			pa: "ਖੂਨ ਨਾੜੀਆਂ, ਫੇਫੜੇ ਤੇ ਦਿਲ"
		},
		meridianClock: {
			en: "Heart / Lung · 3–5 AM & 11 AM–1 PM (Educational Model)",
			hi: "हृदय / फेफड़े ऑक्सीजन मेरिडियन (शैक्षिक मॉडल)",
			pa: "ਦਿਲ / ਫੇਫੜੇ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)"
		},
		chakra: {
			en: "Anahata (Heart Chakra — Prana & Circulation)",
			hi: "अनाहत (हृदय चक्र — प्राण व रक्त संचार)",
			pa: "ਅਨਾਹਤ (ਦਿਲ ਚੱਕਰ — ਪ੍ਰਾਣ ਤੇ ਖੂਨ)"
		},
		ayurvedicHerbs: {
			en: "Punarnava, Amla (Vit C), Dates & Beetroot",
			hi: "पुनर्नवा, आंवला, खजूर व चुकंदर",
			pa: "ਪੁਨਰਨਵਾ, ਆਂਵਲਾ, ਖਜੂਰ ਤੇ ਚੁਕੰਦਰ"
		},
		wholeFoodSources: {
			en: "Spinach, beetroot, strawberries, dates & lentils",
			hi: "पालक, चुकंदर, खजूर, दालें व स्ट्रॉबेरी",
			pa: "ਪਾਲਕ, ਚੁਕੰਦਰ, ਖਜੂਰ, ਦਾਲਾਂ ਤੇ ਸਟ੍ਰਾਬੇਰੀ"
		},
		wellnessNote: {
			en: "First-stage cooling oxygenation aid; never substitute urgent care for >104°F fever.",
			hi: "प्रथम अवस्था ऑक्सीजन सहायक; १०४°F से अधिक बुखार में तुरंत अस्पताल जाएं।",
			pa: "104°F ਤੋਂ ਵੱਧ ਬੁਖਾਰ ਵਿੱਚ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।"
		}
	},
	"kali-mur": {
		saltId: "kali-mur",
		wuXingElement: {
			en: "Metal (Lung / Mucus Clearance)",
			hi: "धातु (फेफड़े व कफ शुद्धि)",
			pa: "ਧਾਤੂ (ਫੇਫੜੇ ਤੇ ਬਲਗਮ)"
		},
		organPair: {
			en: "Lungs, Lymph Glands & Throat",
			hi: "फेफड़े, लसीका ग्रंथियां व गला",
			pa: "ਫੇਫੜੇ, ਗ੍ਰੰਥੀਆਂ ਤੇ ਗਲਾ"
		},
		meridianClock: {
			en: "Lung / Large Intestine · 3–7 AM (Educational Model)",
			hi: "फेफड़े व बृहदांत्र मेरिडियन (शैक्षिक मॉडल)",
			pa: "ਫੇਫੜੇ ਤੇ ਵੱਡੀ ਆਂਤੜੀ (ਸਿੱਖਿਆ ਮਾਡਲ)"
		},
		chakra: {
			en: "Vishuddha (Throat Chakra — Mucosa & Clarity)",
			hi: "विशुद्धि (कंठ चक्र — गला व श्वसन शुद्धि)",
			pa: "ਵਿਸ਼ੁੱਧੀ (ਗਲਾ ਚੱਕਰ — ਸਾਹ ਸਫਾਈ)"
		},
		ayurvedicHerbs: {
			en: "Tulsi, Mulethi (Licorice), Ginger",
			hi: "तुलसी, मुलेठी, अदरक",
			pa: "ਤੁਲਸੀ, ਮੁਲੱਠੀ, ਅਦਰਕ"
		},
		wholeFoodSources: {
			en: "Green beans, carrots, beets, asparagus & peach",
			hi: "हरी फलियां, गाजर, चुकंदर व आड़ू",
			pa: "ਫਲੀਆਂ, ਗਾਜਰ, ਚੁਕੰਦਰ ਤੇ ਆੜੂ"
		},
		wellnessNote: {
			en: "Classical partner for thick white congestion alongside warm gargles and steam.",
			hi: "गुनगुने गरारे व भाप के साथ गाढ़े सफेद कफ में सहायक।",
			pa: "ਗਰਾਰੇ ਤੇ ਭਾਫ ਨਾਲ ਚਿੱਟੇ ਬਲਗਮ ਵਿੱਚ ਸਹਾਇਕ।"
		}
	},
	"kali-phos": {
		saltId: "kali-phos",
		wuXingElement: {
			en: "Wood + Fire (Nerve & Mind Calm)",
			hi: "काष्ठ व अग्नि (स्नायु व मन शांति)",
			pa: "ਲੱਕੜ ਤੇ ਅੱਗ (ਨਸਾਂ ਤੇ ਮਨ)"
		},
		organPair: {
			en: "Brain, Nerves & Emotional Center",
			hi: "मस्तिष्क, नसें व भाव केंद्र",
			pa: "ਦਿਮਾਗ, ਨਸਾਂ ਤੇ ਮਨ"
		},
		meridianClock: {
			en: "Pericardium / Heart · 7–9 PM & 11 AM–1 PM (Educational Model)",
			hi: "मस्तिष्क व हृदय पेरिकार्डियम (शैक्षिक मॉडल)",
			pa: "ਦਿਮਾਗ ਤੇ ਦਿਲ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)"
		},
		chakra: {
			en: "Ajna (Third Eye — Nerve Light & Calm)",
			hi: "आज्ञा चक्र (स्नायु शांत व मानसिक स्पष्टता)",
			pa: "ਆਗਿਆ ਚੱਕਰ (ਦਿਮਾਗੀ ਸ਼ਾਂਤੀ)"
		},
		ayurvedicHerbs: {
			en: "Brahmi, Shankhpushpi, Jatamansi",
			hi: "ब्राह्मी, शंखपुष्पी, जटामांसी",
			pa: "ਬ੍ਰਾਹਮੀ, ਸ਼ੰਖਪੁਸ਼ਪੀ"
		},
		wholeFoodSources: {
			en: "Walnuts, celery, lemon, lettuce & whole almonds",
			hi: "अखरोट, अजमोद (Celery), नींबू, सलाद व बादाम",
			pa: "ਅਖਰੋਟ, ਸਲਾਦ, ਨਿੰਬੂ ਤੇ ਬਦਾਮ"
		},
		wellnessNote: {
			en: "Supports calm sleep and mental stamina during exams or heavy caregiving.",
			hi: "परीक्षा व मानसिक थकान में शांत एकाग्रता व नींद में सहायक।",
			pa: "ਪ੍ਰੀਖਿਆ ਤੇ ਥਕਾਵਟ ਵਿੱਚ ਸ਼ਾਂਤੀ ਤੇ ਨੀਂਦ ਲਈ ਸਹਾਇਕ।"
		}
	},
	"kali-sulph": {
		saltId: "kali-sulph",
		wuXingElement: {
			en: "Metal (Skin Breathing & Renewal)",
			hi: "धातु (त्वचा श्वसन व नवीनीकरण)",
			pa: "ਧਾਤੂ (ਚਮੜੀ ਤੇ ਸਾਹ)"
		},
		organPair: {
			en: "Epidermis, Scalp & Airways",
			hi: "बाहरी त्वचा, सिर की त्वचा व श्वासनली",
			pa: "ਚਮੜੀ, ਵਾਲਾਂ ਦੀ ਜੜ੍ਹ ਤੇ ਸਾਹ"
		},
		meridianClock: {
			en: "Lung / Small Intestine · 3–5 AM & 1–3 PM (Educational Model)",
			hi: "त्वचा व श्वसन मेरिडियन (शैक्षिक मॉडल)",
			pa: "ਚਮੜੀ ਤੇ ਸਾਹ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)"
		},
		chakra: {
			en: "Anahata & Vishuddha (Surface Oxygen Exchange)",
			hi: "अनाहत व विशुद्धि चक्र (सतही ऑक्सीजन)",
			pa: "ਅਨਾਹਤ ਤੇ ਵਿਸ਼ੁੱਧੀ (ਆਕਸੀਜਨ ਵਹਾਅ)"
		},
		ayurvedicHerbs: {
			en: "Giloy, Haritaki, Triphala (gentle)",
			hi: "गिलोय, हरीतकी, त्रिफला",
			pa: "ਗਿਲੋਏ, ਤ੍ਰਿਫਲਾ"
		},
		wholeFoodSources: {
			en: "Dandelion greens, oats, whole grains & endive",
			hi: "सिंहपर्णी पत्ते, ओट्स, साबुत अनाज व हरी सब्जियां",
			pa: "ਓਟਸ, ਸਾਬਤ ਅਨਾਜ ਤੇ ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ"
		},
		wellnessNote: {
			en: "Thrives with fresh outdoor air, proper ventilation, and light seasonal foods.",
			hi: "ताज़ी हवा, हवादार कमरे व हल्के मौसमी आहार के साथ श्रेष्ठ लाभ।",
			pa: "ਤਾਜ਼ੀ ਹਵਾ ਤੇ ਹਲਕੇ ਭੋਜਨ ਨਾਲ ਵਧੀਆ ਅਸਰ।"
		}
	},
	"mag-phos": {
		saltId: "mag-phos",
		wuXingElement: {
			en: "Wood (Smooth Flow / Anti-Spasm)",
			hi: "काष्ठ (सहज प्रवाह व ऐंठन मुक्ति)",
			pa: "ਲੱਕੜ (ਕੜਵੱਲ ਮੁਕਤੀ)"
		},
		organPair: {
			en: "Liver/Smooth Muscles & Peripheral Nerves",
			hi: "मांसपेशियां व संवेदी नसें",
			pa: "ਮਾਸਪੇਸ਼ੀਆਂ ਤੇ ਨਸਾਂ"
		},
		meridianClock: {
			en: "Gallbladder / Stomach · 11 PM–1 AM & 7–9 AM (Educational Model)",
			hi: "पित्ताशय व स्नायु मेरिडियन (शैक्षिक मॉडल)",
			pa: "ਪਿੱਤਾ ਤੇ ਮਾਸਪੇਸ਼ੀ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)"
		},
		chakra: {
			en: "Manipura (Solar Plexus — Muscle Release)",
			hi: "मणिपुर चक्र (स्नायु व उदर ऐंठन शांति)",
			pa: "ਮਨੀਪੁਰ ਚੱਕਰ (ਕੜਵੱਲ ਮੁਕਤੀ)"
		},
		ayurvedicHerbs: {
			en: "Ajwain (carom), Fennel, Pumpkin seeds",
			hi: "अजवायन, सौंफ, कद्दू के बीज",
			pa: "ਅਜਵੈਨ, ਸੌਂਫ, ਕੱਦੂ ਦੇ ਬੀਜ"
		},
		wholeFoodSources: {
			en: "Figs, almonds, tomatoes, pumpkin seeds & spinach",
			hi: "अंजीर, बादाम, टमाटर, कद्दू के बीज व पालक",
			pa: "ਅੰਜੀਰ, ਬਦਾਮ, ਟਮਾਟਰ, ਕੱਦੂ ਦੇ ਬੀਜ ਤੇ ਪਾਲਕ"
		},
		wellnessNote: {
			en: "Best remembered with warmth and gentle stretching (\"hot Mag Phos\").",
			hi: "गर्म सिकाई व गुनगुने पानी के साथ ऐंठन/मरोड़ शांत करने में सहायक।",
			pa: "ਗਰਮ ਸਿਕਾਈ ਤੇ ਕੋਸੇ ਪਾਣੀ ਨਾਲ ਕੜਵੱਲ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।"
		}
	},
	"nat-mur": {
		saltId: "nat-mur",
		wuXingElement: {
			en: "Water (Fluid Equilibrium)",
			hi: "जल (कोशिकीय जल संतुलन)",
			pa: "ਪਾਣੀ (ਜਲ ਸੰਤੁਲਨ)"
		},
		organPair: {
			en: "Kidneys, Tear/Mucus Glands & Skin Moisture",
			hi: "गुर्दे, जल ग्रंथियां व त्वचा नमी",
			pa: "ਗੁਰਦੇ, ਨਮੀ ਤੇ ਚਮੜੀ"
		},
		meridianClock: {
			en: "Bladder / Stomach · 3–5 PM & 7–9 AM (Educational Model)",
			hi: "मूत्राशय व जल वितरण मेरिडियन (शैक्षिक मॉडल)",
			pa: "ਬਲੈਡਰ ਤੇ ਪਾਣੀ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)"
		},
		chakra: {
			en: "Vishuddha & Svadhisthana (Fluid Harmony)",
			hi: "विशुद्धि व स्वाधिष्ठान (जल सामंजस्य)",
			pa: "ਵਿਸ਼ੁੱਧੀ ਤੇ ਸਵਾਧਿਸ਼ਠਾਨ (ਜਲ ਸੰਤੁਲਨ)"
		},
		ayurvedicHerbs: {
			en: "Coriander seed water, Amla, Kokum/Melons",
			hi: "धनिया पानी, आंवला, मौसमी रसदार फल",
			pa: "ਧਨੀਆ ਪਾਣੀ, ਆਂਵਲਾ, ਰਸਦਾਰ ਫਲ"
		},
		wholeFoodSources: {
			en: "Sea vegetables, celery, cabbage, spinach & tomatoes",
			hi: "समुद्री सब्जियां, अजमोद, पत्तागोभी, पालक व टमाटर",
			pa: "ਪੱਤਾਗੋਭੀ, ਪਾਲਕ, ਟਮਾਟਰ ਤੇ ਰਸਦਾਰ ਫਲ"
		},
		wellnessNote: {
			en: "Steady hydration beats gulping; follow doctor sodium advice for BP/kidney care.",
			hi: "थोड़ा-थोड़ा जल पीना उत्तम; हाई BP/किडनी रोग में डॉक्टर की नमक सीमा मानें।",
			pa: "ਹਾਈ ਬੀਪੀ/ਕਿਡਨੀ ਰੋਗ ਵਿੱਚ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਮੰਨੋ।"
		}
	},
	"nat-phos": {
		saltId: "nat-phos",
		wuXingElement: {
			en: "Earth (Stomach Acid-Alkaline Balance)",
			hi: "पृथ्वी (अम्ल-क्षार संतुलन)",
			pa: "ਧਰਤੀ (ਤੇਜ਼ਾਬੀ-ਖਾਰੀ ਸੰਤੁਲਨ)"
		},
		organPair: {
			en: "Stomach, Joints & Lipid Metabolism",
			hi: "आमाशय, जोड़ व वसा पाचन",
			pa: "ਪੇਟ, ਜੋੜ ਤੇ ਪਾਚਨ"
		},
		meridianClock: {
			en: "Stomach / Spleen · 7–11 AM (Educational Model)",
			hi: "आमाशय / प्लीहा मेरिडियन (शैक्षिक मॉडल)",
			pa: "ਪੇਟ / ਤਿੱਲੀ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)"
		},
		chakra: {
			en: "Manipura (Digestive Fire Balance)",
			hi: "मणिपुर चक्र (जठराग्नि व अम्ल संतुलन)",
			pa: "ਮਨੀਪੁਰ ਚੱਕਰ (ਪਾਚਨ ਤੇ ਤੇਜ਼ਾਬ ਸੰਤੁਲਨ)"
		},
		ayurvedicHerbs: {
			en: "Fennel, Licorice (small), Lauki & Cucumber",
			hi: "सौंफ, लौकी, खीरा, हल्का जीरा",
			pa: "ਸੌਂਫ, ਘੀਆ, ਖੀਰਾ, ਜੀਰਾ"
		},
		wholeFoodSources: {
			en: "Alfalfa, celery, raisins, coconut & beets",
			hi: "अल्फाल्फा, अजमोद, किशमिश, नारियल व चुकंदर",
			pa: "ਕਿਸ਼ਮਿਸ਼, ਨਾਰੀਅਲ, ਚੁਕੰਦਰ ਤੇ ਸਬਜ਼ੀਆਂ"
		},
		wellnessNote: {
			en: "Supports acid-alkaline calm after rich meals; never ignore chest pain as simple gas.",
			hi: "सीने में दर्द को गैस न समझें—संदेह होने पर तुरंत अस्पताल जाएं।",
			pa: "ਛਾਤੀ ਦੇ ਦਰਦ ਨੂੰ ਗੈਸ ਨਾ ਸਮਝੋ—ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।"
		}
	},
	"nat-sulph": {
		saltId: "nat-sulph",
		wuXingElement: {
			en: "Wood + Water (Liver & Bile Detox)",
			hi: "काष्ठ व जल (यकृत व पित्त शुद्धि)",
			pa: "ਲੱਕੜ ਤੇ ਪਾਣੀ (ਜਿਗਰ ਸਫਾਈ)"
		},
		organPair: {
			en: "Liver, Gallbladder & Pancreas Support",
			hi: "लिवर, पित्ताशय व जल निष्कासन",
			pa: "ਜਿਗਰ ਤੇ ਪਿੱਤਾ"
		},
		meridianClock: {
			en: "Liver / Large Intestine · 1–3 AM & 5–7 AM (Educational Model)",
			hi: "यकृत व पित्ताशय मेरिडियन (शैक्षिक मॉडल)",
			pa: "ਜਿਗਰ ਤੇ ਪਿੱਤਾ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)"
		},
		chakra: {
			en: "Manipura (Bile & Tissue Fluid Clearing)",
			hi: "मणिपुर चक्र (यकृत व अतिरिक्त जल निकास)",
			pa: "ਮਨੀਪੁਰ ਚੱਕਰ (ਜਿਗਰ ਤੇ ਪਾਣੀ ਨਿਕਾਸ)"
		},
		ayurvedicHerbs: {
			en: "Bhumi Amla, Kutki (under Vaidya), Methi",
			hi: "भूमि आंवला, मेथी दाना, हरी सब्जियां",
			pa: "ਭੂਮੀ ਆਂਵਲਾ, ਮੇਥੀ, ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ"
		},
		wholeFoodSources: {
			en: "Cauliflower, celery, radishes, cucumbers & chard",
			hi: "फूलगोभी, अजमोद, मूली, खीरा व हरी सब्जियां",
			pa: "ਗੋਭੀ, ਮੂਲੀ, ਖੀਰਾ ਤੇ ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ"
		},
		wellnessNote: {
			en: "Classical damp-weather and bilious helper; jaundice always needs urgent medical care.",
			hi: "पीलिया (पीली आंखें/पेशाब) में तुरंत योग्य चिकित्सक से उपचार कराएं।",
			pa: "ਪੀਲੀਏ ਵਿੱਚ ਤੁਰੰਤ ਡਾਕਟਰ ਕੋਲ ਜਾਓ।"
		}
	},
	"silicea": {
		saltId: "silicea",
		wuXingElement: {
			en: "Earth + Metal (Structure & Courage)",
			hi: "पृथ्वी व धातु (संरचना व आत्मबल)",
			pa: "ਧਰਤੀ ਤੇ ਧਾਤੂ (ਮਜ਼ਬੂਤੀ)"
		},
		organPair: {
			en: "Hair, Nails, Dermis & Connective Matrix",
			hi: "बाल, नाखून, त्वचा व संयोजी ऊतक",
			pa: "ਵਾਲ, ਨਹੁੰ ਤੇ ਚਮੜੀ"
		},
		meridianClock: {
			en: "Large Intestine / Small Intestine · 5–7 AM & 1–3 PM (Educational Model)",
			hi: "त्वचा व आंत्र मेरिडियन (शैक्षिक मॉडल)",
			pa: "ਚਮੜੀ ਤੇ ਆਂਤੜੀ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)"
		},
		chakra: {
			en: "Sahasrara & Ajna (Clarity, Poise & Integrity)",
			hi: "सहस्रार व आज्ञा चक्र (आत्मबल व संरचना)",
			pa: "ਸਹਸ੍ਰਾਰ ਤੇ ਆਗਿਆ (ਆਤਮ-ਵਿਸ਼ਵਾਸ)"
		},
		ayurvedicHerbs: {
			en: "Horsetail (traditional), Oats, Millet, Bamboo shoot",
			hi: "ओट्स, बाजरा, खीरे का छिलका, तिल",
			pa: "ਓਟਸ, ਬਾਜਰਾ, ਖੀਰਾ, ਤਿਲ"
		},
		wholeFoodSources: {
			en: "Oats, barley, millet, blackstrap molasses & dandelion",
			hi: "जई (Oats), जौ, बाजरा, गुड़/राभ व खीरे का छिलका",
			pa: "ਓਟਸ, ਜੌਂ, ਬਾਜਰਾ, ਖੀਰਾ ਤੇ ਗੁੜ"
		},
		wellnessNote: {
			en: "Gentle reminder: consult practitioner before use if you have surgical implants or stents.",
			hi: "यदि शरीर में सर्जिकल इम्प्लांट/स्टेंट हो तो डॉक्टर की देखरेख में ही लें।",
			pa: "ਇਮਪਲਾਂਟ ਜਾਂ ਸਟੈਂਟ ਹੋਣ ਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਬਿਨਾਂ ਨਾ ਲਓ।"
		}
	}
};
var PREGNANCY_MONTH_GUIDES = [
	{
		month: 1,
		title: {
			en: "Month 1 — Foundation",
			hi: "माह १ — आधार निर्माण",
			pa: "ਮਹੀਨਾ 1 — ਨੀਂਹ"
		},
		recommendedSalts: [
			"calc-fluor",
			"mag-phos",
			"ferr-phos"
		],
		focusArea: {
			en: "Gentle structural elasticity, calm nerves & oxygen flow.",
			hi: "ऊतक लचीलापन, शांत स्नायु व रक्त संचार।",
			pa: "ਲਚਕ, ਸ਼ਾਂਤ ਨਸਾਂ ਤੇ ਆਕਸੀਜਨ।"
		},
		gentleNote: {
			en: "Always take OB/GYN-prescribed folic acid & prenatal vitamins.",
			hi: "चिकित्सक द्वारा दी गई फोलिक एसिड व प्रीनेटल दवा अवश्य जारी रखें।",
			pa: "ਡਾਕਟਰ ਦੀ ਫੋਲਿਕ ਐਸਿਡ ਦਵਾਈ ਜ਼ਰੂਰ ਲਓ।"
		}
	},
	{
		month: 2,
		title: {
			en: "Month 2 — Early Cellular Form",
			hi: "माह २ — कोशिकीय गठन",
			pa: "ਮਹੀਨਾ 2 — ਸੈੱਲ ਬਣਤਰ"
		},
		recommendedSalts: [
			"calc-fluor",
			"mag-phos",
			"ferr-phos"
		],
		focusArea: {
			en: "Morning nausea calm & early tissue resilience.",
			hi: "शुरुआती उल्टी/थकान में सहारा व कोमल पोषण।",
			pa: "ਸ਼ੁਰੂਆਤੀ ਥਕਾਵਟ ਵਿੱਚ ਸਹਾਰਾ।"
		},
		gentleNote: {
			en: "Persistent vomiting or spotting needs immediate OB review.",
			hi: "लगातार उल्टी या रक्तस्राव पर तुरंत डॉक्टर से मिलें।",
			pa: "ਲਗਾਤਾਰ ਉਲਟੀ/ਖੂਨ ਤੇ ਤੁਰੰਤ ਡਾਕਟਰ ਕੋਲ ਜਾਓ।"
		}
	},
	{
		month: 3,
		title: {
			en: "Month 3 — Oxygen & Ease",
			hi: "माह ३ — ऑक्सीजन व आराम",
			pa: "ਮਹੀਨਾ 3 — ਆਕਸੀਜਨ ਤੇ ਆਰਾਮ"
		},
		recommendedSalts: [
			"calc-fluor",
			"mag-phos",
			"nat-mur"
		],
		focusArea: {
			en: "Elasticity, mild cramp comfort & steady hydration.",
			hi: "लचीलापन, हल्के खिंचाव में आराम व जल संतुलन।",
			pa: "ਲਚਕ ਤੇ ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ।"
		},
		gentleNote: {
			en: "Never skip first-trimester ultrasound or blood tests.",
			hi: "प्रथम तिमाही के अल्ट्रासाउंड व खून जांच समय पर कराएं।",
			pa: "ਪਹਿਲੀ ਤਿਮਾਹੀ ਦੇ ਟੈਸਟ ਸਮੇਂ ਸਿਰ ਕਰਵਾਓ।"
		}
	},
	{
		month: 4,
		title: {
			en: "Month 4 — Bones & Fluid",
			hi: "माह ४ — अस्थि व जल संतुलन",
			pa: "ਮਹੀਨਾ 4 — ਹੱਡੀਆਂ ਤੇ ਪਾਣੀ"
		},
		recommendedSalts: [
			"calc-fluor",
			"nat-mur",
			"silicea"
		],
		focusArea: {
			en: "Fluid distribution, skin comfort & connective tissue.",
			hi: "त्वचा नमी, जल वितरण व संयोजी ऊतक पोषण।",
			pa: "ਚਮੜੀ ਨਮੀ ਤੇ ਟਿਸ਼ੂ ਪੋਸ਼ਣ।"
		},
		gentleNote: {
			en: "Pair with prescribed calcium & balanced protein diet.",
			hi: "चिकित्सक द्वारा सुझाए कैल्शियम व प्रोटीन आहार जारी रखें।",
			pa: "ਕੈਲਸ਼ੀਅਮ ਤੇ ਪ੍ਰੋਟੀਨ ਖੁਰਾਕ ਜਾਰੀ ਰੱਖੋ।"
		}
	},
	{
		month: 5,
		title: {
			en: "Month 5 — Strength & Blood",
			hi: "माह ५ — शक्ति व रक्त",
			pa: "ਮਹੀਨਾ 5 — ਤਾਕਤ ਤੇ ਖੂਨ"
		},
		recommendedSalts: [
			"calc-fluor",
			"ferr-phos",
			"silicea"
		],
		focusArea: {
			en: "Supporting oxygen supply & healthy hair/skin tone.",
			hi: "ऑक्सीजन आपूर्ति एवं त्वचा/बाल स्वास्थ्य संदर्भ।",
			pa: "ਆਕਸੀਜਨ ਤੇ ਚਮੜੀ ਸੰਤੁਲਨ।"
		},
		gentleNote: {
			en: "Monitor hemoglobin regularly with your maternity doctor.",
			hi: "हीमोग्लोबिन की नियमित जांच डॉक्टर से करवाएं।",
			pa: "ਹੀਮੋਗਲੋਬਿਨ ਦੀ ਨਿਯਮਤ ਜਾਂਚ ਕਰਵਾਓ।"
		}
	},
	{
		month: 6,
		title: {
			en: "Month 6 — Calm Energy",
			hi: "माह ६ — शांत ऊर्जा",
			pa: "ਮਹੀਨਾ 6 — ਸ਼ਾਂਤ ਊਰਜਾ"
		},
		recommendedSalts: [
			"calc-fluor",
			"mag-phos",
			"ferr-phos"
		],
		focusArea: {
			en: "Leg cramp comfort & warm restful sleep.",
			hi: "पैरों की ऐंठन में आराम व गहरी नींद हेतु सहायक।",
			pa: "ਲੱਤਾਂ ਦੇ ਕੜਵੱਲ ਤੇ ਨੀਂਦ ਲਈ ਸਹਾਇਕ।"
		},
		gentleNote: {
			en: "Watch for sudden swelling or high BP—consult OB immediately.",
			hi: "अचानक सूजन या हाई BP होने पर तुरंत अस्पताल जाएं।",
			pa: "ਅਚਾਨਕ ਸੋਜ ਜਾਂ ਹਾਈ BP ਤੇ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।"
		}
	},
	{
		month: 7,
		title: {
			en: "Month 7 — Mineral Reserve",
			hi: "माह ७ — खनिज संचय",
			pa: "ਮਹੀਨਾ 7 — ਖਣਿਜ ਸੰਚਾਰ"
		},
		recommendedSalts: [
			"calc-fluor",
			"calc-phos",
			"mag-phos"
		],
		focusArea: {
			en: "Bone mineralization & smooth muscular comfort.",
			hi: "अस्थि पोषण एवं मांसपेशी विश्राम का पारंपरिक चरण।",
			pa: "ਹੱਡੀਆਂ ਤੇ ਮਾਸਪੇਸ਼ੀ ਆਰਾਮ।"
		},
		gentleNote: {
			en: "Attend scheduled glucose screening (GTT) & prenatal visits.",
			hi: "शुगर जांच व नियमित गर्भ जांच अवश्य पूरी करें।",
			pa: "ਸ਼ੂਗਰ ਤੇ ਨਿਯਮਤ ਜਾਂਚ ਜ਼ਰੂਰ ਕਰਵਾਓ।"
		}
	},
	{
		month: 8,
		title: {
			en: "Month 8 — Elasticity & Rest",
			hi: "माह ८ — लचीलापन व विश्राम",
			pa: "ਮਹੀਨਾ 8 — ਲਚਕ ਤੇ ਆਰਾਮ"
		},
		recommendedSalts: [
			"calc-fluor",
			"calc-phos",
			"ferr-phos"
		],
		focusArea: {
			en: "Pelvic tissue elasticity & maternal stamina.",
			hi: "प्रसव पूर्व ऊर्जा व ऊतक लचीलेपन में सहायक।",
			pa: "ਜਣੇਪੇ ਤੋਂ ਪਹਿਲਾਂ ਊਰਜਾ ਤੇ ਲਚਕ।"
		},
		gentleNote: {
			en: "Use only with OB/GYN knowledge; track baby movement daily.",
			hi: "शिशु की हलचल प्रतिदिन ध्यान दें व डॉक्टर की सलाह लें।",
			pa: "ਬੱਚੇ ਦੀ ਹਲਚਲ ਧਿਆਨ ਰੱਖੋ।"
		}
	},
	{
		month: 9,
		title: {
			en: "Month 9 — Gentle Readiness",
			hi: "माह ९ — कोमल तैयारी",
			pa: "ਮਹੀਨਾ 9 — ਤਿਆਰੀ"
		},
		recommendedSalts: [
			"calc-fluor",
			"kali-phos",
			"silicea"
		],
		focusArea: {
			en: "Emotional calm, nerve stamina & tissue readiness (BC-26 context).",
			hi: "मानसिक धैर्य, आत्मबल व कोमल ऊतक तैयारी (BC-26 संदर्भ)।",
			pa: "ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਤੇ ਤਿਆਰੀ (BC-26)।"
		},
		gentleNote: {
			en: "Severe pain, fluid leak, or bleeding = go to maternity hospital immediately!",
			hi: "पानी छूटना, तेज़ दर्द या रक्तस्राव होने पर तुरंत अस्पताल जाएं!",
			pa: "ਤੇਜ਼ ਦਰਦ ਜਾਂ ਪਾਣੀ/ਖੂਨ ਪੈਣ ਤੇ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ!"
		}
	}
];
var PRIVATE_CHART_KNOWLEDGE_SLOTS = [
	{
		chartId: "core_schuessler_12",
		topic: {
			en: "Core 12 Tissue Salts & 10-Chart Clinical Synthesis",
			hi: "मूल १२ टिश्यू सॉल्ट व १०-चार्ट समग्र संहिता",
			pa: "ਮੂਲ 12 ਟਿਸ਼ੂ ਸਾਲਟ ਤੇ 10-ਚਾਰਟ ਸੰਪੂਰਨ ਸਾਰ"
		},
		sourceLabel: "Verified Dr. W.H. Schüssler Classic Reference",
		verifiedFacts: [{
			en: "All 12 salts, chemical formulas (3 Calc + 3 Kali + 3 Nat + Ferr Phos, Mag Phos, Silicea), potencies (3X/6X/12X/200X), and BC 1–28 integrated.",
			hi: "सभी १२ लवण, सूत्र (३ कैल्क + ३ काली + ३ नैट + अन्य ३), शक्तियां व बायो-कॉम्बिनेशन BC 1–28 संकलित।",
			pa: "ਸਾਰੇ 12 ਲੂਣ, ਫਾਰਮੂਲੇ (3 ਕੈਲਕ + 3 ਕਾਲੀ + 3 ਨੈਟ + ਹੋਰ 3) ਤੇ BC 1–28 ਸ਼ਾਮਲ।"
		}],
		linkedSaltIds: [
			"calc-fluor",
			"calc-phos",
			"calc-sulph",
			"ferr-phos",
			"kali-mur",
			"kali-phos",
			"kali-sulph",
			"mag-phos",
			"nat-mur",
			"nat-phos",
			"nat-sulph",
			"silicea"
		],
		status: "verified"
	},
	{
		chartId: "four_stage_and_mind_map",
		topic: {
			en: "4-Stage Cellular System, Memory Mnemonics & Quick Pairs",
			hi: "४-चरणीय प्रणाली, स्मृति सूत्र व ६ त्वरित युग्म",
			pa: "4-ਪੜਾਵੀ ਪ੍ਰਣਾਲੀ, ਯਾਦ-ਸੂਤਰ ਤੇ 6 ਤੁਰੰਤ ਜੋੜੇ"
		},
		sourceLabel: "Mind Map, 4-Stage Framework & Clinical Guide Charts (Audited)",
		verifiedFacts: [{
			en: "Maps Stage 1 Purification (Calc Sulph, Kali Mur, Kali Sulph), Stage 2 Balance (Nat Phos, Nat Mur, Nat Sulph), Stage 3 Energy (Kali Phos, Ferr Phos, Mag Phos), and Stage 4 Structure (Calc Phos, Calc Fluor, Silicea) with 45–90 minute separation.",
			hi: "चरण १ शुद्धि, चरण २ संतुलन, चरण ३ ऊर्जा व चरण ४ संरचना को ४५–९० मिनट अंतराल नियम के साथ जोड़ा गया है।",
			pa: "ਪੜਾਅ 1 ਸਫਾਈ, ਪੜਾਅ 2 ਸੰਤੁਲਨ, ਪੜਾਅ 3 ਊਰਜਾ ਤੇ ਪੜਾਅ 4 ਮਜ਼ਬੂਤੀ 45–90 ਮਿੰਟ ਦੇ ਨਿਯਮ ਨਾਲ ਜੁੜੇ ਹਨ।"
		}, {
			en: "Includes 12 salt memory hooks (Flexible, Power, Cleaning, First, Milk White, Keep Calm, Yellow, Magic Relaxant, Water, Acid Neutralizer, Detox, Strength Inside).",
			hi: "सभी १२ लवणों के त्वरित स्मृति-सूत्र व ६ व्यावहारिक युग्म शामिल हैं।",
			pa: "ਸਾਰੇ 12 ਲੂਣਾਂ ਦੇ ਸੌਖੇ ਯਾਦ-ਸੂਤਰ ਅਤੇ 6 ਜੋੜੇ ਸ਼ਾਮਲ ਹਨ।"
		}],
		linkedSaltIds: [
			"calc-fluor",
			"calc-phos",
			"calc-sulph",
			"ferr-phos",
			"kali-mur",
			"kali-phos",
			"kali-sulph",
			"mag-phos",
			"nat-mur",
			"nat-phos",
			"nat-sulph",
			"silicea"
		],
		status: "verified"
	},
	{
		chartId: "master_regimen_and_correction",
		topic: {
			en: "8-Slot Daily Routine, Weekly Plan & Wheel Typo Correction",
			hi: "८-समय दैनिक दिनचर्या, साप्ताहिक योजना व त्रुटि सुधार",
			pa: "8-ਵੇਲੇ ਰੋਜ਼ਾਨਾ ਨਿਯਮ, ਹਫ਼ਤਾਵਾਰੀ ਯੋਜਨਾ ਤੇ ਸੁਧਾਰ"
		},
		sourceLabel: "Master Reference Guide & Handbook Charts (Audited)",
		verifiedFacts: [{
			en: "Integrates 8 daily wellness time slots, 4 weekly rotation anchors, 5-step decision tree, 10 practical kits, and whole-food plant mineral sources.",
			hi: "८ दैनिक समय, साप्ताहिक चक्र, ५-चरणीय चयन नियम, १० घरेलू किट व प्राकृतिक आहार स्रोत जोड़े गए।",
			pa: "8 ਰੋਜ਼ਾਨਾ ਸਮੇਂ, ਹਫ਼ਤਾਵਾਰੀ ਚੱਕਰ, 5-ਪੜਾਵੀ ਨਿਯਮ, 10 ਕਿੱਟਾਂ ਤੇ ਕੁਦਰਤੀ ਖੁਰਾਕ ਸਰੋਤ ਸ਼ਾਮਲ।"
		}, {
			en: "AUDIT CORRECTION: Source wheel typo “NAT FLUOR” corrected to Natrum Phosphoricum (Nat Phos); Gold Bi-Chloride & disease-cure claims excluded strictly for patient safety.",
			hi: "त्रुटि सुधार: चार्ट में “NAT FLUOR” की त्रुटि को शुद्ध करके “Nat Phos” किया गया तथा असुरक्षित रोग-उन्मूलन दावे हटाए गए।",
			pa: "ਸੁਧਾਰ: ਚਾਰਟ ਵਿੱਚ “NAT FLUOR” ਦੀ ਗ਼ਲਤੀ ਨੂੰ ਸੁਧਾਰ ਕੇ “Nat Phos” ਕੀਤਾ ਗਿਆ ਤੇ ਗ਼ੈਰ-ਸੁਰੱਖਿਅਤ ਦਾਅਵੇ ਹਟਾਏ ਗਏ।"
		}],
		linkedSaltIds: [
			"nat-sulph",
			"ferr-phos",
			"calc-phos",
			"nat-phos",
			"kali-mur",
			"kali-phos",
			"mag-phos",
			"silicea"
		],
		status: "verified"
	},
	{
		chartId: "cultural_holistic_correlations",
		topic: {
			en: "Educational Meridian, Chakra, 5-Element & Cosmic Context",
			hi: "शैक्षिक मेरिडियन, चक्र, पंचतत्व व आध्यात्मिक संदर्भ",
			pa: "ਸਿੱਖਿਆਤਮਕ ਮੈਰੀਡੀਅਨ, ਚੱਕਰ, ਪੰਜ-ਤੱਤ ਤੇ ਅਧਿਆਤਮਕ ਸੰਦਰਭ"
		},
		sourceLabel: "Meridian Atlas, Cosmic, Pind-Brahmand & Ten Origin Charts (Cultural Model)",
		verifiedFacts: [{
			en: "Educational / Cultural Holistic Correlation Model (Not Classical Medical Mapping): Links chakras, Yin/Yang organ clock pairs, and traditional Tam/cosmic reflections to mindful wellness habits while correcting “Kali Muriaticum” spelling.",
			hi: "शैक्षिक/सांस्कृतिक सहसंबंध मॉडल (शास्त्रीय चिकित्सा प्रतिस्थापन नहीं): चक्रों, अंग-घड़ी व आध्यात्मिक चिंतन को जीवनशैली से जोड़ता है।",
			pa: "ਸਿੱਖਿਆਤਮਕ/ਸੱਭਿਆਚਾਰਕ ਮਾਡਲ (ਡਾਕਟਰੀ ਜਾਂਚ ਦਾ ਬਦਲ ਨਹੀਂ): ਚੱਕਰਾਂ ਤੇ ਜੀਵਨਸ਼ੈਲੀ ਸਬੰਧਾਂ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ।"
		}],
		linkedSaltIds: [
			"calc-fluor",
			"calc-phos",
			"calc-sulph",
			"ferr-phos",
			"kali-mur",
			"kali-phos",
			"kali-sulph",
			"mag-phos",
			"nat-mur",
			"nat-phos",
			"nat-sulph",
			"silicea"
		],
		status: "verified"
	},
	{
		chartId: "audit_boericke_1897",
		topic: {
			en: "Classical Cellular Foundations & Trituration (Boericke, 1897)",
			hi: "शास्त्रीय कोशिकीय सिद्धांत एवं ट्रिट्यूरेशन (बोरिके, 1897)",
			pa: "ਸ਼ਾਸਤਰੀ ਸੈੱਲ ਸਿਧਾਂਤ ਅਤੇ ਟ੍ਰਿਟਿਊਰੇਸ਼ਨ (ਬੋਰੀਕੇ, 1897)"
		},
		sourceLabel: "Historical Materia Medica Treatise (1897, public domain)",
		verifiedFacts: [{
			en: "Classifies the 12 tissue salts into 5 chemical groups (5 Phosphates, 2 Chlorides, 3 Sulphates, 1 Fluoride, 1 Silicic Oxide) and preserves safety rules against toxic potassium chlorate confusion.",
			hi: "१२ लवणों का ५ रासायनिक समूहों में वर्गीकरण और काली म्यूर (KCl) बनाम विषैले क्लोरेट की सुरक्षा चेतावनी।",
			pa: "12 ਲੂਣਾਂ ਦਾ 5 ਰਸਾਇਣਕ ਸਮੂਹਾਂ ਵਿੱਚ ਵਰਗੀਕਰਨ ਤੇ KCl ਸੁਰੱਖਿਆ ਚੇਤਾਵਨੀ।"
		}],
		linkedSaltIds: [
			"calc-phos",
			"ferr-phos",
			"kali-phos",
			"mag-phos",
			"nat-phos",
			"kali-mur",
			"nat-mur",
			"calc-sulph",
			"kali-sulph",
			"nat-sulph",
			"calc-fluor",
			"silicea"
		],
		status: "verified"
	},
	{
		chartId: "audit_carey_dimri",
		topic: {
			en: "Zodiac Color Spectrum & Pisces Review Correction",
			hi: "राशि रंग-स्पेक्ट्रम व मीन राशि त्रुटि सुधार",
			pa: "ਰਾਸ਼ੀ ਰੰਗ-ਸਪੈਕਟ੍ਰਮ ਤੇ ਮੀਨ ਰਾਸ਼ੀ ਸੁਧਾਰ"
		},
		sourceLabel: "Carey & Perry (1932) + Cross-Verified Review (Corrected)",
		verifiedFacts: [{
			en: "Pisces corrected from erroneous “Ferrous sulphate” to authentic Ferrum phosphoricum (FePO4); pregnancy schedule pairs mandatory OB/GYN prenatal care warnings.",
			hi: "मीन राशि हेतु त्रुटिपूर्ण “Ferrous sulphate” को सुधरकर प्रामाणिक फेरम फॉस (FePO4) किया गया।",
			pa: "ਮੀਨ ਰਾਸ਼ੀ ਲਈ ਗ਼ਲਤ “Ferrous sulphate” ਨੂੰ ਸੁਧਾਰ ਕੇ ਫੇਰਮ ਫ਼ਾਸ (FePO4) ਕੀਤਾ ਗਿਆ।"
		}],
		linkedSaltIds: ["ferr-phos"],
		status: "verified"
	},
	{
		chartId: "batch2_tam_ten_origin_and_cravings",
		topic: {
			en: "Ten Origin Theory (TAM), Cravings Clinical Guide & Panch Mahabhuta",
			hi: "दस मूल सिद्धांत (TAM), भोजन इच्छा (Cravings) व पंचमहाभूत संहिता",
			pa: "ਦਸ ਮੂਲ ਸਿਧਾਂਤ (TAM), ਭੋਜਨ ਇੱਛਾਵਾਂ ਤੇ ਪੰਜ-ਮਹਾਭੂਤ ਸੰਹਿਤਾ"
		},
		sourceLabel: "Ten Origin Theory (TAM) & Biochemic Cravings Master Guide (Audited)",
		verifiedFacts: [{
			en: "Adds all 10 TAM stages (Origin → Atma) with Yin/Yang/Balanced mappings, 11 food craving categories, 6-step Golden Clinical Formula, 4 clinical cases, and \"Treat the Person, Not the Craving\".",
			hi: "सभी १० TAM अवस्थाएं, ११ भोजन-इच्छा वर्ग, ६-चरणीय क्लिनिकल सूत्र व ४ उदाहरण जोड़े गए।",
			pa: "ਸਾਰੀਆਂ 10 TAM ਅਵਸਥਾਵਾਂ, 11 ਭੋਜਨ ਇੱਛਾ ਵਰਗ ਅਤੇ 6-ਪੜਾਵੀ ਸੂਤਰ ਸ਼ਾਮਲ।"
		}],
		linkedSaltIds: [
			"calc-fluor",
			"calc-phos",
			"calc-sulph",
			"ferr-phos",
			"kali-mur",
			"kali-phos",
			"kali-sulph",
			"mag-phos",
			"nat-mur",
			"nat-phos",
			"nat-sulph",
			"silicea"
		],
		status: "verified"
	},
	{
		chartId: "batch2_handbooks_potency_sangam_face",
		topic: {
			en: "Clinical Summary, Mental/Spiritual Sangam, Potency Selection & Face Signs",
			hi: "क्लिनिकल सारांश, आयुर्वेद संगम, पोटेंसी चयन व मुखाकृति पहचान (सत्यापित)",
			pa: "ਕਲੀਨੀਕਲ ਸਾਰ, ਆਯੁਰਵੇਦ ਸੰਗਮ, ਪੋਟੈਂਸੀ ਚੋਣ ਤੇ ਚਿਹਰਾ ਪਛਾਣ"
		},
		sourceLabel: "Handbooks, Potency Guide, Conditions Chart, Face Diagnosis & Ayurveda Sangam (Audited)",
		verifiedFacts: [{
			en: "Adds Constitutional Disorders, Worse/Better Modalities, Dhatu/Tridosha & 3 Satguru Kabir Saheb messages, Potency Selection (13 factors), System Conditions & Combinations, 10 Golden Rules, and 10 new face signs.",
			hi: "संवैधानिक विकार, घटन-वर्धन, धातु/त्रिदोष, ३ सतगुरु कबीर वाणी संदेश, १३-बिंदु पोटेंसी चयन, प्रणाली संयोजन व १० सुनहरे नियम जोड़े गए।",
			pa: "ਸੰਵਿਧਾਨਕ ਵਿਕਾਰ, ਧਾਤੂ/ਤ੍ਰਿਦੋਸ਼, 3 ਸਤਗੁਰੂ ਕਬੀਰ ਵਾਣੀ ਸੰਦੇਸ਼, 13-ਬਿੰਦੂ ਪੋਟੈਂਸੀ ਚੋਣ ਤੇ 10 ਸੁਨਹਿਰੀ ਨਿਯਮ ਸ਼ਾਮਲ।"
		}, {
			en: "AUDIT CORRECTIONS: Fixed source chart typos (\"Nali Phos\"→Kali Phos, \"Oalc Sulph\"→Calc Sulph, duplicate Ferr Phos in Hair Fall→Kali Mur/Kali Sulph/Ferr Phos/Silicea, garbled Nat Phos OCR line→oily skin & blackheads) and kept strict medical/ER disclaimers.",
			hi: "त्रुटि सुधार: स्रोत चार्ट की मुद्रण त्रुटियां सुधारी गईं तथा गंभीर स्थितियों हेतु स्पष्ट चिकित्सकीय चेतावनी जोड़ी गई।",
			pa: "ਸੁਧਾਰ: ਸਰੋਤ ਚਾਰਟ ਦੀਆਂ ਗ਼ਲਤੀਆਂ ਸੁਧਾਰੀਆਂ ਗਈਆਂ ਅਤੇ ਸਖ਼ਤ ਡਾਕਟਰੀ ਚੇਤਾਵਨੀਆਂ ਜੋੜੀਆਂ ਗਈਆਂ।"
		}],
		linkedSaltIds: [
			"calc-fluor",
			"calc-phos",
			"calc-sulph",
			"ferr-phos",
			"kali-mur",
			"kali-phos",
			"kali-sulph",
			"mag-phos",
			"nat-mur",
			"nat-phos",
			"nat-sulph",
			"silicea"
		],
		status: "verified"
	},
	{
		chartId: "batch3_jeevan_ghadi_yinyang_kabir",
		topic: {
			en: "24-Hour Jeevan Ghadi, Yin-Yang Fixed Atlas & Satguru Kabir Prerana",
			hi: "२४ घंटे जीवन-घड़ी, यिन-यांग स्थिर जोड़ी एटलस व सतगुरु कबीर प्रेरणा",
			pa: "24 ਘੰਟੇ ਜੀਵਨ-ਘੜੀ, ਯਿਨ-ਯਾਂਗ ਐਟਲਸ ਤੇ ਸਤਗੁਰੂ ਕਬੀਰ ਪ੍ਰੇਰਨਾ"
		},
		sourceLabel: "Jeevan Ghadi, Yin-Yang Pairing Atlas & Mind-Spirit-Soul Charts (Audited)",
		verifiedFacts: [{
			en: "Adds 6 fixed Yin↔Yang complementary pairs, 24-Hour TCM organ routine, 7 Morning Steps, Food Wisdom, 7 Emotion Transformations, 6 Healing Sounds, Inner Smile, 7 Golden Habits, Naam-Sumiran cues, and 4 additional Satguru Kabir Dohas.",
			hi: "६ स्थिर यिन-यांग जोड़ियां, २४-घंटे दिनचर्या, ७ प्रातः चरण, भोजन ज्ञान, ६ उपचारक ध्वनियां, Inner Smile, ७ स्वर्णिम आदतें व ४ अतिरिक्त सतगुरु कबीर दोहे जोड़े गए।",
			pa: "6 ਪੱਕੀਆਂ ਯਿਨ-ਯਾਂਗ ਜੋੜੀਆਂ, 24 ਘੰਟੇ ਦਿਨਚਰਿਆ, 6 ਉਪਚਾਰਕ ਧੁਨੀਆਂ, 7 ਸੁਨਹਿਰੀ ਆਦਤਾਂ ਤੇ 4 ਵਾਧੂ ਸਤਗੁਰੂ ਕਬੀਰ ਦੋਹੇ ਸ਼ਾਮਲ।"
		}],
		linkedSaltIds: [
			"calc-fluor",
			"calc-phos",
			"calc-sulph",
			"ferr-phos",
			"kali-mur",
			"kali-phos",
			"kali-sulph",
			"mag-phos",
			"nat-mur",
			"nat-phos",
			"nat-sulph",
			"silicea"
		],
		status: "verified"
	},
	{
		chartId: "batch3_repertory_lifestyle_digital_cravings",
		topic: {
			en: "Age Groups, Seasons, Modern Lifestyle, Digital/Reels Repertory & Extended Cravings",
			hi: "आयु वर्ग, ऋतुएं, आधुनिक जीवनशैली, डिजिटल/रील्स रिपर्टरी व अतिरिक्त इच्छाएं",
			pa: "ਉਮਰ ਵਰਗ, ਰੁੱਤਾਂ, ਡਿਜੀਟਲ/ਰੀਲਜ਼ ਰਿਪਰਟਰੀ ਤੇ ਵਾਧੂ ਖੁਰਾਕ ਇੱਛਾਵਾਂ"
		},
		sourceLabel: "Master Repertory, Digital Craving Repertory, Quick Reference & Clinical Chart (2 Batch-2 duplicates skipped)",
		verifiedFacts: [{
			en: "Adds 5 age stages, 6 seasonal guides, 10 modern lifestyle patterns, 9 digital/reels addiction entries, extended cravings (bananas, ice chewing with mandatory anemia check, bitter, pungent, bread), 5 functional groups, Bioplasma & Hot 8 Mag Phos notes.",
			hi: "५ आयु वर्ग, ६ ऋतु मार्गदर्शिका, १० आधुनिक पैटर्न, ९ डिजिटल/रील्स प्रविष्टियां, अतिरिक्त इच्छाएं (बर्फ चबाने हेतु अनिवार्य एनीमिया जांच), बायोप्लाज्मा व हॉट-8 विधि जोड़ी गई।",
			pa: "5 ਉਮਰ ਵਰਗ, 6 ਰੁੱਤਾਂ, 9 ਡਿਜੀਟਲ/ਰੀਲਜ਼ ਸੰਕੇਤ, ਅਨੀਮੀਆ ਜਾਂਚ ਚੇਤਾਵਨੀ, ਬਾਇਓਪਲਾਜ਼ਮਾ ਤੇ ਹੌਟ-8 ਵਿਧੀ ਸ਼ਾਮਲ।"
		}, {
			en: "AUDIT CORRECTIONS: Fixed source typos (\"Nog Phos\"→Mag Phos, \"Forrum Phos\"→Ferrum Phos, \"Thin bolt\"→thin build) and skipped 2 exact duplicates from Batch 2.",
			hi: "त्रुटि सुधार: मुद्रण त्रुटियां सुधारी गईं (Nog Phos→Mag Phos, Forrum Phos→Ferrum Phos) और २ दोहरे चार्ट छोड़े गए।",
			pa: "ਸੁਧਾਰ: Nog Phos→Mag Phos ਅਤੇ Forrum Phos→Ferrum Phos ਸੁਧਾਰ ਕੇ 2 ਡੁਪਲੀਕੇਟ ਚਾਰਟ ਛੱਡੇ ਗਏ।"
		}],
		linkedSaltIds: [
			"calc-fluor",
			"calc-phos",
			"calc-sulph",
			"ferr-phos",
			"kali-mur",
			"kali-phos",
			"kali-sulph",
			"mag-phos",
			"nat-mur",
			"nat-phos",
			"nat-sulph",
			"silicea"
		],
		status: "verified"
	}
];
//#endregion
//#region src/data/biochemicFoundationsData.ts
var BIOCHEMIC_HISTORY = {
	heading: {
		en: "What is Biochemic Medicine? Origin, Founder & Timeline",
		hi: "जैव-चिकित्सा (बायोकेमिक मेडिसिन) क्या है? उत्पत्ति, खोजकर्ता और इतिहास",
		pa: "ਬਾਇਓਕੈਮਿਕ ਮੈਡੀਸਨ ਕੀ ਹੈ? ਉਤਪਤੀ, ਖੋਜਕਰਤਾ ਅਤੇ ਇਤਿਹਾਸ"
	},
	definition: {
		en: "Biochemic Medicine (Dr. Schüssler’s Cellular Therapy) uses 12 inorganic mineral (\"tissue\" or \"cell\") salts naturally found in human blood and tissue ash. Roughly 1/20th of body matter consists of these inorganic minerals, while the remainder is water and organic substances. In classical Biochemic theory, water and organic matter remain inert without balanced inorganic cell salts; deficiency disturbs cellular molecular motion and metabolism, so supplying fine triturated doses supports normal tissue function.",
		hi: "जैव-चिकित्सा (डॉ. शूसलर की कोशिकीय चिकित्सा) मानव रक्त और ऊतकों की राख में प्राकृतिक रूप से पाए जाने वाले 12 अकार्बनिक खनिज (“टिश्यू” या “सेल”) लवणों पर आधारित है। शरीर के कुल पदार्थ का लगभग 1/20वां भाग ये खनिज लवण होते हैं और शेष जल तथा कार्बनिक पदार्थ हैं। शास्त्रीय सिद्धांत के अनुसार, संतुलित अकार्बनिक लवणों के बिना जल व कार्बनिक तत्व निष्क्रिय रहते हैं; इनकी कमी से कोशिकीय आणविक गति बिगड़ती है और सूक्ष्म ट्रिट्यूरेटेड (पिसे हुए) लवण सामान्य ऊतक संतुलन में सहायता करते हैं।",
		pa: "ਬਾਇਓਕੈਮਿਕ ਮੈਡੀਸਨ (ਡਾ. ਸ਼ੂਸਲਰ ਦੀ ਸੈੱਲ ਥੈਰੇਪੀ) ਮਨੁੱਖੀ ਖੂਨ ਅਤੇ ਟਿਸ਼ੂਆਂ ਦੀ ਰਾਖ ਵਿੱਚ ਕੁਦਰਤੀ ਤੌਰ ’ਤੇ ਮਿਲਣ ਵਾਲੇ 12 ਅਕਾਰਬਨਿਕ ਖਣਿਜ (“ਟਿਸ਼ੂ” ਜਾਂ “ਸੈੱਲ”) ਲੂਣਾਂ ’ਤੇ ਆਧਾਰਿਤ ਹੈ। ਸਰੀਰ ਦੇ ਲਗਭਗ 1/20ਵੇਂ ਹਿੱਸੇ ਵਿੱਚ ਇਹ ਖਣਿਜ ਲੂਣ ਹੁੰਦੇ ਹਨ ਅਤੇ ਬਾਕੀ ਪਾਣੀ ਤੇ ਕਾਰਬਨਿਕ ਪਦਾਰਥ ਹਨ। ਸ਼ਾਸਤਰੀ ਸਿਧਾਂਤ ਅਨੁਸਾਰ, ਸੰਤੁਲਿਤ ਖਣਿਜ ਲੂਣਾਂ ਤੋਂ ਬਿਨਾਂ ਪਾਣੀ ਅਤੇ ਕਾਰਬਨਿਕ ਤੱਤ ਨਿਸ਼ਕ੍ਰਿਅ ਰਹਿੰਦੇ ਹਨ; ਇਨ੍ਹਾਂ ਦੀ ਕਮੀ ਸੈੱਲਾਂ ਦੀ ਗਤੀਵਿਧੀ ਵਿਗਾੜਦੀ ਹੈ ਅਤੇ ਬਾਰੀਕ ਟ੍ਰਿਟਿਊਰੇਟਿਡ ਖੁਰਾਕਾਂ ਸਧਾਰਨ ਟਿਸ਼ੂ ਸੰਤੁਲਨ ਵਿੱਚ ਮਦਦ ਕਰਦੀਆਂ ਹਨ।"
	},
	founder: {
		name: "Dr. Wilhelm Heinrich Schüssler (Schuessler)",
		dates: "August 21, 1821 – March 30, 1898",
		birthPlace: {
			en: "Born in Bad Zwischenahn, Germany; practiced in Oldenburg (died aged 76).",
			hi: "जन्म: बैड ज़्विचेनान, जर्मनी; चिकित्सा अभ्यास: ओल्डेनबर्ग (76 वर्ष की आयु में निधन)।",
			pa: "ਜਨਮ: ਬੈਡ ਜ਼ਵਿਚੇਨਾਨ, ਜਰਮਨੀ; ਡਾਕਟਰੀ ਅਭਿਆਸ: ਓਲਡੇਨਬਰਗ (76 ਸਾਲ ਦੀ ਉਮਰ ਵਿੱਚ ਦਿਹਾਂਤ)।"
		},
		bio: {
			en: "Originally a schoolteacher and gifted linguist, Schüssler studied medicine in Paris, Berlin, Giessen, and Prague. Licensed in 1859, he practiced homeopathy in Oldenburg. Drawing on cellular pathology and physiological chemistry, he distilled hundreds of remedies down to 12 essential inorganic tissue salts in 1873.",
			hi: "आरंभ में एक शिक्षक और भाषाविद, डॉ. शूसलर ने पेरिस, बर्लिन, गीसेन और प्राग में चिकित्सा की शिक्षा प्राप्त की। 1859 में लाइसेंस मिलने के बाद उन्होंने ओल्डेनबर्ग में होम्योपैथी का अभ्यास किया। कोशिकीय विकृति विज्ञान और शरीर-रसायन विज्ञान से प्रेरित होकर उन्होंने 1873 में 12 अनिवार्य अकार्बनिक टिश्यू साल्ट्स की प्रणाली प्रस्तुत की।",
			pa: "ਸ਼ੁਰੂ ਵਿੱਚ ਇੱਕ ਅਧਿਆਪਕ ਅਤੇ ਭਾਸ਼ਾ ਵਿਗਿਆਨੀ, ਡਾ. ਸ਼ੂਸਲਰ ਨੇ ਪੈਰਿਸ, ਬਰਲਿਨ, ਗੀਸਨ ਅਤੇ ਪ੍ਰਾਗ ਵਿੱਚ ਡਾਕਟਰੀ ਦੀ ਪੜ੍ਹਾਈ ਕੀਤੀ। 1859 ਵਿੱਚ ਲਾਇਸੈਂਸ ਮਿਲਣ ਤੋਂ ਬਾਅਦ ਉਨ੍ਹਾਂ ਨੇ ਓਲਡੇਨਬਰਗ ਵਿੱਚ ਹੋਮਿਓਪੈਥੀ ਦਾ ਅਭਿਆਸ ਕੀਤਾ। ਸੈੱਲ ਪੈਥੋਲੋਜੀ ਅਤੇ ਫਿਜ਼ੀਓਲੋਜੀਕਲ ਕੈਮਿਸਟਰੀ ਦੇ ਆਧਾਰ ’ਤੇ ਉਨ੍ਹਾਂ ਨੇ 1873 ਵਿੱਚ 12 ਜ਼ਰੂਰੀ ਅਕਾਰਬਨਿਕ ਟਿਸ਼ੂ ਸਾਲਟਸ ਦੀ ਪ੍ਰਣਾਲੀ ਪੇਸ਼ ਕੀਤੀ।"
		}
	},
	precursors: [
		{
			name: "Jacob Moleschott (1852)",
			note: {
				en: "Dutch physiologist who emphasized that inorganic mineral salts are indispensable building blocks of living human tissues.",
				hi: "डच शरीर-विज्ञानी जिन्होंने स्पष्ट किया कि अकार्बनिक खनिज लवण जीवित मानव ऊतकों के अनिवार्य आधार हैं।",
				pa: "ਡੱਚ ਸਰੀਰ-ਵਿਗਿਆਨੀ ਜਿਨ੍ਹਾਂ ਨੇ ਦੱਸਿਆ ਕਿ ਅਕਾਰਬਨਿਕ ਖਣਿਜ ਲੂਣ ਜੀਵਿਤ ਮਨੁੱਖੀ ਟਿਸ਼ੂਆਂ ਦੇ ਲਾਜ਼ਮੀ ਆਧਾਰ ਹਨ।"
			}
		},
		{
			name: "Rudolf Virchow (1858)",
			note: {
				en: "German physician whose landmark Cellular Pathology showed that disease originates in altered states of individual living cells.",
				hi: "जर्मन चिकित्सक जिनकी ‘सेलुलर पैथोलॉजी’ ने सिद्ध किया कि रोग की शुरुआत जीवित कोशिकाओं के असंतुलन से होती है।",
				pa: "ਜਰਮਨ ਡਾਕਟਰ ਜਿਨ੍ਹਾਂ ਦੀ ‘ਸੈਲੂਲਰ ਪੈਥੋਲੋਜੀ’ ਨੇ ਦਰਸਾਇਆ ਕਿ ਰੋਗ ਦੀ ਸ਼ੁਰੂਆਤ ਜੀਵਿਤ ਸੈੱਲਾਂ ਦੇ ਅਸੰਤੁਲਨ ਨਾਲ ਹੁੰਦੀ ਹੈ।"
			}
		},
		{
			name: "Samuel Hahnemann",
			note: {
				en: "Founder of homeopathy. Schüssler kept Hahnemann’s gentle decimal trituration process, while substituting minerals physiologically rather than strictly following “like cures like”.",
				hi: "होम्योपैथी के जनक। डॉ. शूसलर ने हैनिमैन की सूक्ष्म दशमलव ट्रिट्यूरेशन विधि अपनाई, किंतु “समः समं शमयति” के बजाय शरीर-क्रियात्मक खनिज पूर्ति का सिद्धांत चुना।",
				pa: "ਹੋਮਿਓਪੈਥੀ ਦੇ ਜਨਕ। ਡਾ. ਸ਼ੂਸਲਰ ਨੇ ਹੈਨੀਮੈਨ ਦੀ ਬਾਰੀਕ ਦਸ਼ਮਲਵ ਟ੍ਰਿਟਿਊਰੇਸ਼ਨ ਵਿਧੀ ਅਪਣਾਈ, ਪਰ “ਸਮਾਨ ਹੀ ਸਮਾਨ ਦਾ ਇਲਾਜ” ਦੀ ਬਜਾਏ ਸਰੀਰਕ ਖਣਿਜ ਪੂਰਤੀ ਦਾ ਸਿਧਾਂਤ ਚੁਣਿਆ।"
			}
		}
	],
	timeline: [
		{
			year: "1852",
			title: {
				en: "Moleschott’s Mineral Principle",
				hi: "मोलेशॉट का खनिज सिद्धांत",
				pa: "ਮੋਲੇਸ਼ੌਟ ਦਾ ਖਣਿਜ ਸਿਧਾਂਤ"
			},
			detail: {
				en: "Highlighted the vital physiological role of inorganic tissue salts in human structure and vitality.",
				hi: "मानव शरीर की संरचना और जीवनशक्ति में अकार्बनिक खनिज लवणों की अनिवार्य भूमिका रेखांकित की।",
				pa: "ਮਨੁੱਖੀ ਢਾਂਚੇ ਅਤੇ ਜੀਵਨ ਸ਼ਕਤੀ ਵਿੱਚ ਅਕਾਰਬਨਿਕ ਖਣਿਜ ਲੂਣਾਂ ਦੀ ਅਹਿਮ ਭੂਮਿਕਾ ਉਜਾਗਰ ਕੀਤੀ।"
			}
		},
		{
			year: "1858",
			title: {
				en: "Virchow’s Cellular Pathology",
				hi: "विरचो की कोशिकीय पैथोलॉजी",
				pa: "ਵਿਰਚੋ ਦੀ ਸੈਲੂਲਰ ਪੈਥੋਲੋਜੀ"
			},
			detail: {
				en: "Established that every health disturbance reflects altered function within cells.",
				hi: "स्थापित किया कि स्वास्थ्य विकार का मूल कोशिकीय स्तर के परिवर्तन में निहित है।",
				pa: "ਸਥਾਪਿਤ ਕੀਤਾ ਕਿ ਸਿਹਤ ਵਿਗਾੜ ਦੀ ਜੜ੍ਹ ਸੈੱਲਾਂ ਦੇ ਅੰਦਰੂਨੀ ਬਦਲਾਅ ਵਿੱਚ ਹੁੰਦੀ ਹੈ।"
			}
		},
		{
			year: "1859",
			title: {
				en: "Dr. Schüssler Licensed",
				hi: "डॉ. शूसलर को चिकित्सा लाइसेंस",
				pa: "ਡਾ. ਸ਼ੂਸਲਰ ਨੂੰ ਡਾਕਟਰੀ ਲਾਇਸੈਂਸ"
			},
			detail: {
				en: "Began homeopathic medical practice in Oldenburg, Germany after training in Paris, Berlin, Giessen & Prague.",
				hi: "पेरिस, बर्लिन, गीसेन और प्राग में अध्ययन के बाद ओल्डेनबर्ग में अभ्यास आरंभ किया।",
				pa: "ਪੈਰਿਸ, ਬਰਲਿਨ, ਗੀਸਨ ਅਤੇ ਪ੍ਰਾਗ ਵਿੱਚ ਪੜ੍ਹਾਈ ਮਗਰੋਂ ਓਲਡੇਨਬਰਗ ਵਿੱਚ ਅਭਿਆਸ ਸ਼ੁਰੂ ਕੀਤਾ।"
			}
		},
		{
			year: "Mar 1873",
			title: {
				en: "First Announcement of 12 Salts",
				hi: "12 लवणों की प्रथम घोषणा",
				pa: "12 ਲੂਣਾਂ ਦੀ ਪਹਿਲੀ ਘੋਸ਼ਣਾ"
			},
			detail: {
				en: "Published his German homeopathic journal paper introducing the 12 Biochemic tissue remedies.",
				hi: "जर्मन होम्योपैथिक पत्रिका में 12 बायोकेमिक टिश्यू साल्ट्स का पहला शोध लेख प्रकाशित किया।",
				pa: "ਜਰਮਨ ਹੋਮਿਓਪੈਥਿਕ ਜਰਨਲ ਵਿੱਚ 12 ਬਾਇਓਕੈਮਿਕ ਟਿਸ਼ੂ ਸਾਲਟਸ ਦਾ ਪਹਿਲਾ ਲੇਖ ਪ੍ਰਕਾਸ਼ਿਤ ਕੀਤਾ।"
			}
		},
		{
			year: "1874",
			title: {
				en: "Eine abgekürzte Therapie",
				hi: "संक्षिप्त चिकित्सा (पुस्तक)",
				pa: "ਸੰਖੇਪ ਇਲਾਜ (ਕਿਤਾਬ)"
			},
			detail: {
				en: "Published “An Abridged Therapy”, formalizing Biochemic cellular therapeutics worldwide.",
				hi: "“एन एब्रिज्ड थेरेपी” प्रकाशित कर जैव-चिकित्सा पद्धति को विश्वभर में व्यवस्थित किया।",
				pa: "“ਐਨ ਐਬ੍ਰਿਜਡ ਥੈਰੇਪੀ” ਪ੍ਰਕਾਸ਼ਿਤ ਕਰਕੇ ਬਾਇਓਕੈਮਿਕ ਪ੍ਰਣਾਲੀ ਨੂੰ ਦੁਨੀਆ ਭਰ ਵਿੱਚ ਪੇਸ਼ ਕੀਤਾ।"
			}
		},
		{
			year: "1888",
			title: {
				en: "Boericke & Dewey Compendium",
				hi: "बोरिक एवं ड्यूई का ग्रंथ",
				pa: "ਬੋਰਿਕ ਅਤੇ ਡਿਊਈ ਦਾ ਗ੍ਰੰਥ"
			},
			detail: {
				en: "Published “The Twelve Tissue Remedies of Schüssler”, bringing the system to English-speaking practitioners.",
				hi: "“द ट्वेल्व टिश्यू रेमेडीज़ ऑफ़ शूसलर” ने इस पद्धति को अंग्रेज़ी जगत में लोकप्रिय बनाया।",
				pa: "“ਦ ਟਵੈਲਵ ਟਿਸ਼ੂ ਰੈਮਿਡੀਜ਼ ਆਫ਼ ਸ਼ੂਸਲਰ” ਨੇ ਇਸ ਪ੍ਰਣਾਲੀ ਨੂੰ ਅੰਗਰੇਜ਼ੀ ਜਗਤ ਵਿੱਚ ਪ੍ਰਸਿੱਧ ਕੀਤਾ।"
			}
		},
		{
			year: "1894",
			title: {
				en: "Dr. George W. Carey",
				hi: "डॉ. जॉर्ज डब्ल्यू. कैरी",
				pa: "ਡਾ. ਜਾਰਜ ਡਬਲਯੂ. ਕੈਰੀ"
			},
			detail: {
				en: "Authored “The Biochemic System of Medicine” (1845–1924). Memorial 1932 edition with Inez Eudora Perry added zodiac & color-spectrum symbolism.",
				hi: "“द बायोकेमिक सिस्टम ऑफ़ मेडिसिन” लिखी; 1932 के स्मृति संस्करण में राशि व वर्ण-स्पेक्ट्रम प्रतीकवाद जोड़ा गया।",
				pa: "“ਦ ਬਾਇਓਕੈਮਿਕ ਸਿਸਟਮ ਆਫ਼ ਮੈਡੀਸਨ” ਲਿਖੀ; 1932 ਦੇ ਯਾਦਗਾਰੀ ਐਡੀਸ਼ਨ ਵਿੱਚ ਰਾਸ਼ੀ ਅਤੇ ਰੰਗ-ਸਪੈਕਟ੍ਰਮ ਪ੍ਰਤੀਕਵਾਦ ਜੁੜਿਆ।"
			}
		},
		{
			year: "1897",
			title: {
				en: "Dr. William Boericke Treatise",
				hi: "डॉ. विलियम बोरिक का ग्रंथ",
				pa: "ਡਾ. ਵਿਲੀਅਮ ਬੋਰਿਕ ਦਾ ਗ੍ਰੰਥ"
			},
			detail: {
				en: "Published “The Treatment of Disease with the Twelve Tissue Remedies” in San Francisco (public-domain classic).",
				hi: "सैन फ्रांसिस्को में “द ट्रीटमेंट ऑफ़ डिज़ीज़ विद द ट्वेल्व टिश्यू रेमेडीज़” प्रकाशित हुई (पब्लिक-डोमेन क्लासिक)।",
				pa: "ਸੈਨ ਫਰਾਂਸਿਸਕੋ ਵਿੱਚ “ਦ ਟ੍ਰੀਟਮੈਂਟ ਆਫ਼ ਡਿਜ਼ੀਜ਼ ਵਿਦ ਦ ਟਵੈਲਵ ਟਿਸ਼ੂ ਰੈਮਿਡੀਜ਼” ਪ੍ਰਕਾਸ਼ਿਤ ਹੋਈ (ਪਬਲਿਕ-ਡੋਮੇਨ ਕਲਾਸਿਕ)।"
			}
		}
	],
	searchKeywords: [
		"history",
		"discover",
		"discovered",
		"founder",
		"schussler",
		"schuessler",
		"1873",
		"1874",
		"1821",
		"1898",
		"1852",
		"1858",
		"1888",
		"1897",
		"1894",
		"moleschott",
		"virchow",
		"hahnemann",
		"boericke",
		"carey",
		"oldenburg",
		"trituration",
		"potency",
		"6x",
		"3x",
		"12x",
		"chemical group",
		"phosphates",
		"chlorides",
		"sulphates",
		"chlorate",
		"poison",
		"who made",
		"when was",
		"इतिहास",
		"खोज",
		"किसने",
		"कब",
		"शूसलर",
		"ट्रिट्यूरेशन",
		"पोटेंसी",
		"पोटेशियम क्लोरेट",
		"ਇਤਿਹਾਸ",
		"ਖੋਜ",
		"ਕਿਸਨੇ",
		"ਕਦੋਂ",
		"ਸ਼ੂਸਲਰ",
		"ਟ੍ਰਿਟਿਊਰੇਸ਼ਨ",
		"ਪੋਟੈਂਸੀ"
	]
};
var CHEMICAL_GROUPS = [
	{
		id: "phosphates",
		count: 5,
		name: {
			en: "5 Phosphates",
			hi: "5 फॉस्फेट (Phosphates)",
			pa: "5 ਫਾਸਫੇਟ (Phosphates)"
		},
		role: {
			en: "Cell building, nerve nutrition, bone formation, oxygen binding, muscle relaxation & acid neutralization.",
			hi: "कोशिका निर्माण, तंत्रिका पोषण, अस्थि विकास, ऑक्सीजन वहन, पेशी शिथिलता और अम्ल संतुलन।",
			pa: "ਸੈੱਲ ਨਿਰਮਾਣ, ਨਸਾਂ ਦਾ ਪੋਸ਼ਣ, ਹੱਡੀਆਂ ਦਾ ਵਿਕਾਸ, ਆਕਸੀਜਨ ਵਾਹਕ, ਪੱਠਿਆਂ ਦਾ ਆਰਾਮ ਅਤੇ ਐਸਿਡ ਸੰਤੁਲਨ।"
		},
		salts: [
			{
				id: "calc-phos",
				label: "Calc. Phos.",
				formula: "CaHPO₄·2H₂O"
			},
			{
				id: "ferr-phos",
				label: "Ferr. Phos.",
				formula: "FePO₄·4H₂O"
			},
			{
				id: "kali-phos",
				label: "Kali Phos.",
				formula: "KH₂PO₄"
			},
			{
				id: "mag-phos",
				label: "Mag. Phos.",
				formula: "MgHPO₄·3H₂O"
			},
			{
				id: "nat-phos",
				label: "Nat. Phos.",
				formula: "Na₂HPO₄·12H₂O"
			}
		]
	},
	{
		id: "chlorides",
		count: 2,
		name: {
			en: "2 Chlorides",
			hi: "2 क्लोराइड (Chlorides)",
			pa: "2 ਕਲੋਰਾਈਡ (Chlorides)"
		},
		role: {
			en: "Fibrin metabolism (second stage of inflammation) and body-wide water distribution.",
			hi: "फाइब्रिन संतुलन (सूजन का दूसरा चरण) और पूरे शरीर में जल का वितरण।",
			pa: "ਫਾਈਬ੍ਰਿਨ ਸੰਤੁਲਨ (ਸੋਜ ਦਾ ਦੂਜਾ ਪੜਾਅ) ਅਤੇ ਸਾਰੇ ਸਰੀਰ ਵਿੱਚ ਪਾਣੀ ਦੀ ਵੰਡ।"
		},
		salts: [{
			id: "kali-mur",
			label: "Kali Mur.",
			formula: "KCl"
		}, {
			id: "nat-mur",
			label: "Nat. Mur.",
			formula: "NaCl"
		}]
	},
	{
		id: "sulphates",
		count: 3,
		name: {
			en: "3 Sulphates",
			hi: "3 सल्फेट (Sulphates)",
			pa: "3 ਸਲਫੇਟ (Sulphates)"
		},
		role: {
			en: "Cellular waste clearance, suppuration stage, internal cellular respiration & bile/excess-fluid elimination.",
			hi: "कोशिकीय अपशिष्ट निस्तारण, पीप का चरण, आंतरिक श्वसन और पित्त व अतिरिक्त द्रव निष्कासन।",
			pa: "ਸੈੱਲਾਂ ਦੇ ਕਚਰੇ ਦਾ ਨਿਕਾਸ, ਪੀਪ ਦਾ ਪੜਾਅ, ਅੰਦਰੂਨੀ ਸਾਹ ਅਤੇ ਪਿੱਤ/ਵਾਧੂ ਤਰਲ ਦਾ ਨਿਕਾਸ।"
		},
		salts: [
			{
				id: "calc-sulph",
				label: "Calc. Sulph.",
				formula: "CaSO₄·2H₂O"
			},
			{
				id: "kali-sulph",
				label: "Kali Sulph.",
				formula: "K₂SO₄"
			},
			{
				id: "nat-sulph",
				label: "Nat. Sulph.",
				formula: "Na₂SO₄"
			}
		]
	},
	{
		id: "fluoride",
		count: 1,
		name: {
			en: "1 Fluoride",
			hi: "1 फ्लोराइड (Fluoride)",
			pa: "1 ਫਲੋਰਾਈਡ (Fluoride)"
		},
		role: {
			en: "Elastic fibers, blood vessel walls, ligaments, tooth enamel & outer bone surfaces.",
			hi: "लचीले ऊतक, रक्तवाहिकाओं की दीवारें, स्नायुबंधन, दाँतों का इनेमल और अस्थि सतह।",
			pa: "ਲਚਕੀਲੇ ਟਿਸ਼ੂ, ਖੂਨ ਦੀਆਂ ਨਾੜੀਆਂ ਦੀਆਂ ਕੰਧਾਂ, ਲਿਗਾਮੈਂਟ, ਦੰਦਾਂ ਦਾ ਇਨੇਮਲ ਅਤੇ ਹੱਡੀ ਦੀ ਸਤਹ।"
		},
		salts: [{
			id: "calc-fluor",
			label: "Calc. Fluor.",
			formula: "CaF₂"
		}]
	},
	{
		id: "silicate",
		count: 1,
		name: {
			en: "1 Silicic Oxide",
			hi: "1 सिलिकिक ऑक्साइड (Silica)",
			pa: "1 ਸਿਲੀਕਿਕ ਆਕਸਾਈਡ (Silica)"
		},
		role: {
			en: "Connective tissue structure, skin, hair, nails, nerve sheaths & maturation of pus/foreign matter.",
			hi: "संयोजी ऊतक, त्वचा, बाल, नाखून, तंत्रिका आवरण और फोड़े/अवांछित तत्वों को बाहर निकालना।",
			pa: "ਕਨੈਕਟਿਵ ਟਿਸ਼ੂ, ਚਮੜੀ, ਵਾਲ, ਨਹੁੰ, ਨਸਾਂ ਦੇ ਢੱਕਣ ਅਤੇ ਫੋੜੇ/ਬਾਹਰੀ ਤੱਤਾਂ ਦਾ ਨਿਕਾਸ।"
		},
		salts: [{
			id: "silicea",
			label: "Silicea",
			formula: "SiO₂·xH₂O"
		}]
	}
];
var TRITURATION_AND_DOSING = {
	heading: {
		en: "Trituration (1X–12X), Classical Dosing & Chemical Safety",
		hi: "ट्रिट्यूरेशन (1X–12X), शास्त्रीय खुराक और रासायनिक सुरक्षा",
		pa: "ਟ੍ਰਿਟਿਊਰੇਸ਼ਨ (1X–12X), ਸ਼ਾਸਤਰੀ ਖੁਰਾਕ ਅਤੇ ਰਸਾਇਣਕ ਸੁਰੱਖਿਆ"
	},
	potencies: [
		{
			potency: "1X",
			dilution: "1 : 10",
			usage: {
				en: "1 part mineral salt finely ground with 9 parts milk sugar (lactose). Base decimal trituration; usually too coarse for general cellular uptake.",
				hi: "1 भाग खनिज लवण और 9 भाग दुग्ध शर्करा (लैक्टोज़) की सूक्ष्म पिसाई। मूल दशमलव मानक; सामान्यतः सीधे उपयोग से पहले और सूक्ष्म किया जाता है।",
				pa: "1 ਹਿੱਸਾ ਖਣਿਜ ਲੂਣ ਅਤੇ 9 ਹਿੱਸੇ ਲੈਕਟੋਜ਼ ਦੀ ਬਾਰੀਕ ਪਿਸਾਈ। ਮੂਲ ਦਸ਼ਮਲਵ ਮਾਪ; ਆਮ ਤੌਰ ’ਤੇ ਅੱਗੇ ਹੋਰ ਬਾਰੀਕ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।"
			}
		},
		{
			potency: "3X",
			dilution: "1 : 1,000",
			usage: {
				en: "Lower/nutritional potency traditionally used for acute tissue demand or salts like Calc. Phos. and Kali Mur.",
				hi: "तीव्र पोषण आवश्यकता और कैल्क फॉस या काली म्यूर जैसे लवणों के लिए पारंपरिक निम्न पोटेंसी।",
				pa: "ਤੇਜ਼ ਪੋਸ਼ਣ ਲੋੜ ਅਤੇ ਕੈਲਕ ਫਾਸ ਜਾਂ ਕਾਲੀ ਮਿਊਰ ਵਰਗੇ ਲੂਣਾਂ ਲਈ ਰਵਾਇਤੀ ਹੇਠਲੀ ਪੋਟੈਂਸੀ।"
			}
		},
		{
			potency: "6X",
			dilution: "1 : 1,000,000",
			usage: {
				en: "Standard everyday potency (one-millionth part) recommended across Boericke 1897 and classical New Era handbooks.",
				hi: "दैनिक व सामान्य उपयोग के लिए मानक पोटेंसी (दस लाखवां भाग) — बोरिक 1897 व न्यू एरा पुस्तिका में सर्वाधिक अनुशंसित।",
				pa: "ਰੋਜ਼ਾਨਾ ਅਤੇ ਸਧਾਰਨ ਵਰਤੋਂ ਲਈ ਮਿਆਰੀ ਪੋਟੈਂਸੀ (ਦਸ ਲੱਖਵਾਂ ਹਿੱਸਾ) — ਬੋਰਿਕ 1897 ਅਤੇ ਨਿਊ ਐਰਾ ਕਿਤਾਬਾਂ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਸਿਫਾਰਸ਼ ਕੀਤੀ।"
			}
		},
		{
			potency: "12X",
			dilution: "1 : 10¹²",
			usage: {
				en: "Higher decimal potency traditionally chosen by practitioners for long-standing chronic, nervous, or deep constitutional patterns.",
				hi: "दीर्घकालिक, तंत्रिका-संबंधी या गहरी संवैधानिक प्रवृत्तियों हेतु पारंपरिक उच्च पोटेंसी।",
				pa: "ਲੰਬੇ ਸਮੇਂ ਦੀਆਂ, ਨਸਾਂ ਨਾਲ ਜੁੜੀਆਂ ਜਾਂ ਗਹਿਰੀਆਂ ਸਰੀਰਕ ਸਥਿਤੀਆਂ ਲਈ ਰਵਾਇਤੀ ਉੱਚ ਪੋਟੈਂਸੀ।"
			}
		}
	],
	classicalRules: [
		{
			en: "Classical New Era table: Adults 4 tablets · Children 2 tablets · Infants 1 tablet (crush and dissolve in a spoon of clean lukewarm water for ages 0–5; never give dry whole pills to infants).",
			hi: "शास्त्रीय खुराक नियम: वयस्क 4 गोली · बच्चे 2 गोली · शिशु 1 गोली (0–5 वर्ष के बच्चों को हमेशा साफ़ गुनगुने पानी में घोलकर दें; सूखी साबुत गोली न दें)।",
			pa: "ਸ਼ਾਸਤਰੀ ਖੁਰਾਕ ਨਿਯਮ: ਬਾਲਗ 4 ਗੋਲੀਆਂ · ਬੱਚੇ 2 ਗੋਲੀਆਂ · ਸ਼ਿਸ਼ੂ 1 ਗੋਲੀ (0–5 ਸਾਲ ਦੇ ਬੱਚਿਆਂ ਨੂੰ ਸਾਫ਼ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਦਿਓ; ਸੁੱਕੀ ਸਾਬਤ ਗੋਲੀ ਨਾ ਦਿਓ)।"
		},
		{
			en: "Timing & alternation: Acute discomfort — every 30 min to 2 hrs (if alternating 2 salts, A on the hour, B on the half-hour). Chronic support — 3 times daily, at least 15 minutes away from food, coffee, mint, camphor, or strong odors.",
			hi: "समय और अदल-बदल: तीव्र स्थिति में हर 30 मिनट से 2 घंटे (2 लवण हों तो A घंटे पर, B आधे घंटे पर)। दीर्घकालिक सहयोग में दिन में 3 बार, भोजन, कॉफी, पुदीना या कपूर से 15 मिनट दूर।",
			pa: "ਸਮਾਂ ਅਤੇ ਵਾਰੀ: ਤੇਜ਼ ਸਥਿਤੀ ਵਿੱਚ ਹਰ 30 ਮਿੰਟ ਤੋਂ 2 ਘੰਟੇ (2 ਲੂਣ ਹੋਣ ਤਾਂ A ਘੰਟੇ ’ਤੇ, B ਅੱਧੇ ਘੰਟੇ ’ਤੇ)। ਲੰਬੇ ਸਮੇਂ ਦੇ ਸਹਿਯੋਗ ਲਈ ਦਿਨ ਵਿੱਚ 3 ਵਾਰ, ਭੋਜਨ, ਕੌਫੀ, ਪੁਦੀਨਾ ਜਾਂ ਕਪੂਰ ਤੋਂ 15 ਮਿੰਟ ਦੂਰ।"
		},
		{
			en: "Hygiene rule (Boericke 1897): Use separate tumblers and spoons for different dissolved salts, keep tumblers covered, and mix fresh water solutions daily.",
			hi: "स्वच्छता नियम (बोरिक 1897): अलग-अलग घुले लवणों के लिए अलग गिलास और चम्मच रखें, ढककर रखें और प्रतिदिन ताज़ा घोल बनाएं।",
			pa: "ਸਫ਼ਾਈ ਨਿਯਮ (ਬੋਰਿਕ 1897): ਵੱਖ-ਵੱਖ ਘੋਲੇ ਲੂਣਾਂ ਲਈ ਵੱਖਰੇ ਗਲਾਸ ਅਤੇ ਚਮਚ ਵਰਤੋ, ਢੱਕ ਕੇ ਰੱਖੋ ਅਤੇ ਰੋਜ਼ ਤਾਜ਼ਾ ਘੋਲ ਬਣਾਓ।"
		},
		{
			en: "External supportive forms: Dry crushed powder (e.g., Ferr. Phos. on minor cleansed scrapes), lotion (dissolved in cooled boiled water as compress), or simple salve (10 crushed tablets mixed well into 1 tsp petroleum jelly). Seek medical care for deep wounds, severe burns, or spreading infection.",
			hi: "बाह्य सहयोगी प्रयोग: बारीक चूर्ण (साफ़ की गई हल्की खरोंच पर फेरम फॉस), लोशन (उबालकर ठंडे किए पानी में घोल की पट्टी), या सरल मरहम (10 कुटी गोलियाँ 1 चम्मच पेट्रोलियम जेली में)। गहरे घाव, गंभीर जलन या संक्रमण में तुरंत डॉक्टर से मिलें।",
			pa: "ਬਾਹਰੀ ਸਹਿਯੋਗੀ ਵਰਤੋਂ: ਬਾਰੀਕ ਪਾਊਡਰ (ਸਾਫ਼ ਕੀਤੀ ਹਲਕੀ ਖਰੋਚ ’ਤੇ ਫੇਰਮ ਫਾਸ), ਲੋਸ਼ਨ (ਉਬਾਲ ਕੇ ਠੰਢੇ ਕੀਤੇ ਪਾਣੀ ਦੀ ਪੱਟੀ), ਜਾਂ ਸਾਦਾ ਮੱਲ੍ਹਮ (10 ਪੀਸੀਆਂ ਗੋਲੀਆਂ 1 ਚਮਚ ਪੈਟਰੋਲੀਅਮ ਜੈਲੀ ਵਿੱਚ)। ਡੂੰਘੇ ਜ਼ਖ਼ਮ, ਗੰਭੀਰ ਸੜਨ ਜਾਂ ਇਨਫੈਕਸ਼ਨ ਵਿੱਚ ਤੁਰੰਤ ਡਾਕਟਰ ਨੂੰ ਦਿਖਾਓ।"
		}
	],
	safetyWarnings: [
		{
			title: {
				en: "Critical Warning: Kali Muriaticum (KCl) ≠ Potassium Chlorate",
				hi: "गंभीर चेतावनी: काली म्यूरिएटिकम (KCl) ≠ पोटेशियम क्लोरेट",
				pa: "ਗੰਭੀਰ ਚੇਤਾਵਨੀ: ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ (KCl) ≠ ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰੇਟ"
			},
			detail: {
				en: "Kali Muriaticum is potassium chloride (KCl). It must NEVER be confused with potassium chlorate, which is a dangerous poison.",
				hi: "काली म्यूरिएटिकम पोटेशियम क्लोराइड (KCl) है। इसे कभी भी पोटेशियम क्लोरेट न समझें — पोटेशियम क्लोरेट एक खतरनाक विष है।",
				pa: "ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰਾਈਡ (KCl) ਹੈ। ਇਸਨੂੰ ਕਦੇ ਵੀ ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰੇਟ ਨਾ ਸਮਝੋ — ਉਹ ਇੱਕ ਖ਼ਤਰਨਾਕ ਜ਼ਹਿਰ ਹੈ।"
			}
		},
		{
			title: {
				en: "Chemical Correction: Ferrum Phosphoricum ≠ Ferrous Sulphate",
				hi: "रासायनिक सुधार: फेरम फॉस्फोरिकम ≠ फेरस सल्फेट",
				pa: "ਰਸਾਇਣਕ ਸੁਧਾਰ: ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ ≠ ਫੇਰਸ ਸਲਫੇਟ"
			},
			detail: {
				en: "The Biochemic iron salt is Ferrum Phosphoricum (iron phosphate, FePO₄·4H₂O). Do NOT confuse it with ferrous sulphate (a harsh industrial/iron supplement salt erroneously printed in one reviewed astro-vitamin paper).",
				hi: "जैव-चिकित्सा का लौह लवण फेरम फॉस्फोरिकम (आयरन फॉस्फेट, FePO₄·4H₂O) है। इसे फेरस सल्फेट से कभी भ्रमित न करें (एक समीक्षा लेख में यह त्रुटिपूर्ण नाम छपा था)।",
				pa: "ਬਾਇਓਕੈਮਿਕ ਲੋਹ ਲੂਣ ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ (ਆਇਰਨ ਫਾਸਫੇਟ, FePO₄·4H₂O) ਹੈ। ਇਸਨੂੰ ਫੇਰਸ ਸਲਫੇਟ ਨਾਲ ਕਦੇ ਨਾ ਮਿਲਾਓ (ਇੱਕ ਸਮੀਖਿਆ ਲੇਖ ਵਿੱਚ ਇਹ ਗ਼ਲਤ ਨਾਮ ਛਪਿਆ ਸੀ)।"
			}
		},
		{
			title: {
				en: "Pediatric & Emergency Rule: If in Doubt, Consult Your Doctor",
				hi: "बाल सुरक्षा नियम: कोई भी संदेह होने पर तुरंत डॉक्टर से मिलें",
				pa: "ਬਾਲ ਸੁਰੱਖਿਆ ਨਿਯਮ: ਕੋਈ ਵੀ ਸ਼ੱਕ ਹੋਣ ’ਤੇ ਤੁਰੰਤ ਡਾਕਟਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ"
			},
			detail: {
				en: "As emphasized in classical family guides: tissue salts are gentle supportive wellness aids. High fever (>104°F), chest pain, breathing distress, blue lips, severe dehydration, stiff neck, unconsciousness, or serious infection require immediate hospital care.",
				hi: "टिश्यू साल्ट्स केवल कोमल सहायक स्वास्थ्य साधन हैं। तेज़ बुखार (>104°F), सीने में दर्द, साँस लेने में तकलीफ, होंठ नीले पड़ना, गंभीर निर्जलीकरण, बेहोशी या गंभीर संक्रमण में तुरंत अस्पताल जाएं।",
				pa: "ਟਿਸ਼ੂ ਸਾਲਟਸ ਸਿਰਫ਼ ਨਰਮ ਸਹਿਯੋਗੀ ਸਾਧਨ ਹਨ। ਤੇਜ਼ ਬੁਖਾਰ (>104°F), ਛਾਤੀ ਵਿੱਚ ਦਰਦ, ਸਾਹ ਲੈਣ ਵਿੱਚ ਤਕਲੀਫ਼, ਬੁੱਲ੍ਹ ਨੀਲੇ ਪੈਣਾ, ਪਾਣੀ ਦੀ ਗੰਭੀਰ ਕਮੀ, ਬੇਹੋਸ਼ੀ ਜਾਂ ਗੰਭੀਰ ਇਨਫੈਕਸ਼ਨ ਵਿੱਚ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।"
			}
		}
	]
};
var NEW_ERA_COMBINATIONS = [
	{
		code: "A",
		saltIds: [
			"ferr-phos",
			"kali-phos",
			"mag-phos"
		],
		saltLabels: [
			"Ferr. Phos.",
			"Kali Phos.",
			"Mag. Phos."
		],
		focus: {
			en: "Neuralgia, neuritis, sciatica and nerve-pain comfort.",
			hi: "तंत्रिकाशूल (न्यूराल्जिया), न्यूरिटिस और साइटिका में आराम।",
			pa: "ਨਸਾਂ ਦਾ ਦਰਦ (ਨਿਊਰਾਲਜੀਆ), ਨਿਊਰਾਈਟਿਸ ਅਤੇ ਸਾਈਟਿਕਾ ਵਿੱਚ ਆਰਾਮ।"
		}
	},
	{
		code: "B",
		saltIds: [
			"calc-phos",
			"kali-phos",
			"ferr-phos"
		],
		saltLabels: [
			"Calc. Phos.",
			"Kali Phos.",
			"Ferr. Phos."
		],
		focus: {
			en: "General debility, nervous exhaustion and recovery after illness.",
			hi: "सामान्य कमज़ोरी, मानसिक थकान और बीमारी के बाद स्वास्थ्य लाभ।",
			pa: "ਆਮ ਕਮਜ਼ੋਰੀ, ਨਸਾਂ ਦੀ ਥਕਾਵਟ ਅਤੇ ਬਿਮਾਰੀ ਤੋਂ ਬਾਅਦ ਰਿਕਵਰੀ।"
		}
	},
	{
		code: "C",
		saltIds: [
			"mag-phos",
			"nat-phos",
			"nat-sulph",
			"silicea"
		],
		saltLabels: [
			"Mag. Phos.",
			"Nat. Phos.",
			"Nat. Sulph.",
			"Silicea"
		],
		focus: {
			en: "Acidity, heartburn and acid dyspepsia support.",
			hi: "एसिडिटी, सीने की जलन और अम्लीय अपच में सहयोग।",
			pa: "ਐਸੀਡਿਟੀ, ਛਾਤੀ ਦੀ ਜਲਣ ਅਤੇ ਖੱਟੀ ਬਦਹਜ਼ਮੀ ਵਿੱਚ ਸਹਿਯੋਗ।"
		}
	},
	{
		code: "D",
		saltIds: [
			"kali-mur",
			"kali-sulph",
			"calc-sulph",
			"silicea"
		],
		saltLabels: [
			"Kali Mur.",
			"Kali Sulph.",
			"Calc. Sulph.",
			"Silicea"
		],
		focus: {
			en: "Minor skin ailments, scalp eruptions, eczema, acne and scaling.",
			hi: "सामान्य त्वचा समस्याएँ, पपड़ी, एक्जिमा और मुँहासे।",
			pa: "ਆਮ ਚਮੜੀ ਸਮੱਸਿਆਵਾਂ, ਛਿਲਕੇ, ਐਕਜ਼ੀਮਾ ਅਤੇ ਫਿੰਸੀਆਂ।"
		}
	},
	{
		code: "E",
		saltIds: [
			"calc-phos",
			"mag-phos",
			"nat-phos",
			"nat-sulph"
		],
		saltLabels: [
			"Calc. Phos.",
			"Mag. Phos.",
			"Nat. Phos.",
			"Nat. Sulph."
		],
		focus: {
			en: "Flatulence, simple colic and indigestion comfort.",
			hi: "गैस, सामान्य पेट दर्द (कोलिक) और अपच में राहत।",
			pa: "ਗੈਸ, ਸਾਦਾ ਪੇਟ ਦਰਦ (ਕੋਲਿਕ) ਅਤੇ ਬਦਹਜ਼ਮੀ ਵਿੱਚ ਰਾਹਤ।"
		}
	},
	{
		code: "F",
		saltIds: [
			"kali-phos",
			"mag-phos",
			"nat-mur",
			"silicea"
		],
		saltLabels: [
			"Kali Phos.",
			"Mag. Phos.",
			"Nat. Mur.",
			"Silicea"
		],
		focus: {
			en: "Nervous headaches and migraine associated with nervous weakness.",
			hi: "तनाव/तंत्रिका दुर्बलता से जुड़ा सिरदर्द और माइग्रेन।",
			pa: "ਤਣਾਅ/ਨਸਾਂ ਦੀ ਕਮਜ਼ੋਰੀ ਨਾਲ ਜੁੜਿਆ ਸਿਰਦਰਦ ਅਤੇ ਮਾਈਗ੍ਰੇਨ।"
		}
	},
	{
		code: "G",
		saltIds: [
			"calc-fluor",
			"calc-phos",
			"kali-phos",
			"nat-mur"
		],
		saltLabels: [
			"Calc. Fluor.",
			"Calc. Phos.",
			"Kali Phos.",
			"Nat. Mur."
		],
		focus: {
			en: "Backache, lumbago, piles and relaxed elastic tissues.",
			hi: "कमर दर्द, लम्बेगो, बवासीर और ऊतकों में ढीलापन।",
			pa: "ਕਮਰ ਦਰਦ, ਲੰਬੇਗੋ, ਬਵਾਸੀਰ ਅਤੇ ਟਿਸ਼ੂਆਂ ਦੀ ਢਿੱਲ।"
		}
	},
	{
		code: "H",
		saltIds: [
			"mag-phos",
			"nat-mur",
			"silicea"
		],
		saltLabels: [
			"Mag. Phos.",
			"Nat. Mur.",
			"Silicea"
		],
		focus: {
			en: "Hay fever and allergic sneezing discomfort.",
			hi: "हे फीवर और एलर्जी से जुड़ी छींकें।",
			pa: "ਹੇ ਫੀਵਰ ਅਤੇ ਐਲਰਜੀ ਵਾਲੀਆਂ ਛਿੱਕਾਂ।"
		}
	},
	{
		code: "I",
		saltIds: [
			"ferr-phos",
			"kali-sulph",
			"mag-phos"
		],
		saltLabels: [
			"Ferr. Phos.",
			"Kali Sulph.",
			"Mag. Phos."
		],
		focus: {
			en: "Fibrositis and everyday muscular aches.",
			hi: "फाइब्रोसाइटिस और मांसपेशियों का दर्द।",
			pa: "ਫਾਈਬਰੋਸਾਈਟਿਸ ਅਤੇ ਪੱਠਿਆਂ ਦਾ ਦਰਦ।"
		}
	},
	{
		code: "J",
		saltIds: [
			"ferr-phos",
			"kali-mur",
			"nat-mur"
		],
		saltLabels: [
			"Ferr. Phos.",
			"Kali Mur.",
			"Nat. Mur."
		],
		focus: {
			en: "Coughs, colds, catarrh and minor chestiness.",
			hi: "खांसी, जुकाम, नज़ला और सीने में जकड़न।",
			pa: "ਖੰਘ, ਜ਼ੁਕਾਮ, ਨਜ਼ਲਾ ਅਤੇ ਛਾਤੀ ਵਿੱਚ ਜਕੜਨ।"
		},
		seasonal: {
			en: "Winter Seasonal",
			hi: "शीतकालीन सूत्र",
			pa: "ਸਰਦੀਆਂ ਦਾ ਸੂਤਰ"
		}
	},
	{
		code: "K",
		saltIds: [
			"kali-sulph",
			"nat-mur",
			"silicea"
		],
		saltLabels: [
			"Kali Sulph.",
			"Nat. Mur.",
			"Silicea"
		],
		focus: {
			en: "Brittle nails and falling hair nutrition support.",
			hi: "कमज़ोर नाखून और झड़ते बालों का पोषण सहयोग।",
			pa: "ਕਮਜ਼ੋਰ ਨਹੁੰ ਅਤੇ ਝੜਦੇ ਵਾਲਾਂ ਲਈ ਪੋਸ਼ਣ ਸਹਿਯੋਗ।"
		}
	},
	{
		code: "L",
		saltIds: [
			"calc-fluor",
			"ferr-phos",
			"nat-mur"
		],
		saltLabels: [
			"Calc. Fluor.",
			"Ferr. Phos.",
			"Nat. Mur."
		],
		focus: {
			en: "Over-relaxed veins/arteries and sluggish circulation support.",
			hi: "ढीली नसों और धीमे रक्त संचार के लिए सहयोग।",
			pa: "ਢਿੱਲੀਆਂ ਨਾੜੀਆਂ ਅਤੇ ਹੌਲੀ ਖੂਨ ਸੰਚਾਰ ਲਈ ਸਹਿਯੋਗ।"
		}
	},
	{
		code: "M",
		saltIds: [
			"nat-phos",
			"nat-sulph",
			"kali-mur",
			"calc-phos"
		],
		saltLabels: [
			"Nat. Phos.",
			"Nat. Sulph.",
			"Kali Mur.",
			"Calc. Phos."
		],
		focus: {
			en: "Joint stiffness and everyday rheumatic comfort.",
			hi: "जोड़ों की जकड़न और गठियानुमा दर्द में सहयोग।",
			pa: "ਜੋੜਾਂ ਦੀ ਜਕੜਨ ਅਤੇ ਗਠੀਏ ਵਰਗੇ ਦਰਦ ਵਿੱਚ ਸਹਿਯੋਗ।"
		}
	},
	{
		code: "N",
		saltIds: [
			"calc-phos",
			"kali-mur",
			"kali-phos",
			"mag-phos"
		],
		saltLabels: [
			"Calc. Phos.",
			"Kali Mur.",
			"Kali Phos.",
			"Mag. Phos."
		],
		focus: {
			en: "Menstrual cramps and period discomfort.",
			hi: "मासिक धर्म के दौरान ऐंठन और दर्द में आराम।",
			pa: "ਮਾਹਵਾਰੀ ਦੇ ਦਰਦ ਅਤੇ ਮਰੋੜਾਂ ਵਿੱਚ ਆਰਾਮ।"
		}
	},
	{
		code: "P",
		saltIds: [
			"calc-fluor",
			"calc-phos",
			"kali-phos",
			"mag-phos"
		],
		saltLabels: [
			"Calc. Fluor.",
			"Calc. Phos.",
			"Kali Phos.",
			"Mag. Phos."
		],
		focus: {
			en: "Aching feet/legs, poor circulation and minor chilblains.",
			hi: "पैरों में दर्द, कमजोर रक्त संचार और ठंड से सूजन।",
			pa: "ਪੈਰਾਂ ਵਿੱਚ ਦਰਦ, ਕਮਜ਼ੋਰ ਸੰਚਾਰ ਅਤੇ ਠੰਢ ਨਾਲ ਸੋਜ।"
		}
	},
	{
		code: "Q",
		saltIds: [
			"ferr-phos",
			"kali-mur",
			"kali-sulph",
			"nat-mur"
		],
		saltLabels: [
			"Ferr. Phos.",
			"Kali Mur.",
			"Kali Sulph.",
			"Nat. Mur."
		],
		focus: {
			en: "Catarrh and minor sinus congestion comfort.",
			hi: "नज़ला और साइनस की जकड़न में आराम।",
			pa: "ਨਜ਼ਲਾ ਅਤੇ ਸਾਈਨਸ ਦੀ ਜਕੜਨ ਵਿੱਚ ਆਰਾਮ।"
		}
	},
	{
		code: "R",
		saltIds: [
			"calc-fluor",
			"calc-phos",
			"ferr-phos",
			"mag-phos",
			"silicea"
		],
		saltLabels: [
			"Calc. Fluor.",
			"Calc. Phos.",
			"Ferr. Phos.",
			"Mag. Phos.",
			"Silicea"
		],
		focus: {
			en: "Infants’ teething discomfort and healthy dentition support (dissolved in water; consult pediatrician for high fever).",
			hi: "शिशुओं के दाँत निकलने की परेशानी में सहयोग (पानी में घोलकर दें; तेज़ बुखार होने पर बाल चिकित्सक से मिलें)।",
			pa: "ਬੱਚਿਆਂ ਦੇ ਦੰਦ ਨਿਕਲਣ ਦੀ ਤਕਲੀਫ਼ ਵਿੱਚ ਸਹਿਯੋਗ (ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਦਿਓ; ਤੇਜ਼ ਬੁਖਾਰ ’ਤੇ ਡਾਕਟਰ ਨੂੰ ਦਿਖਾਓ)।"
		}
	},
	{
		code: "S",
		saltIds: [
			"kali-mur",
			"nat-phos",
			"nat-sulph"
		],
		saltLabels: [
			"Kali Mur.",
			"Nat. Phos.",
			"Nat. Sulph."
		],
		focus: {
			en: "Stomach upset, biliousness and sick headache.",
			hi: "पेट की खराबी, पित्त विकार और मितली वाला सिरदर्द।",
			pa: "ਪੇਟ ਦੀ ਖਰਾਬੀ, ਪਿੱਤ ਵਿਗਾੜ ਅਤੇ ਉਲਟੀ ਵਾਲਾ ਸਿਰਦਰਦ।"
		},
		seasonal: {
			en: "Summer Seasonal",
			hi: "ग्रीष्मकालीन सूत्र",
			pa: "ਗਰਮੀਆਂ ਦਾ ਸੂਤਰ"
		}
	}
];
var CAREY_SPECTRUM_GUIDE = [
	{
		sign: "Aries",
		signLocalized: {
			en: "Aries",
			hi: "मेष",
			pa: "ਮੇਖ"
		},
		dates: "Mar 21 – Apr 21",
		planet: {
			en: "Mars",
			hi: "मंगल",
			pa: "ਮੰਗਲ"
		},
		element: {
			en: "Fire",
			hi: "अग्नि",
			pa: "ਅੱਗ"
		},
		saltId: "kali-phos",
		saltLabel: "Kali Phos.",
		colorName: {
			en: "Red",
			hi: "लाल",
			pa: "ਲਾਲ"
		},
		colorHex: "#DC2626",
		wavelength: "620–750 nm",
		frequency: "400–484 THz",
		keyTheme: {
			en: "I Am",
			hi: "मैं हूँ",
			pa: "ਮੈਂ ਹਾਂ"
		},
		esotericVitamin: "Vit K (traditional esoteric note)"
	},
	{
		sign: "Taurus",
		signLocalized: {
			en: "Taurus",
			hi: "वृषभ",
			pa: "ਬ੍ਰਿਖ"
		},
		dates: "Apr 21 – May 21",
		planet: {
			en: "Venus",
			hi: "शुक्र",
			pa: "ਸ਼ੁੱਕਰ"
		},
		element: {
			en: "Earth",
			hi: "पृथ्वी",
			pa: "ਧਰਤੀ"
		},
		saltId: "nat-sulph",
		saltLabel: "Nat. Sulph.",
		colorName: {
			en: "Red-Orange",
			hi: "लाल-नारंगी",
			pa: "ਲਾਲ-ਸੰਤਰੀ"
		},
		colorHex: "#EA580C",
		keyTheme: {
			en: "I Have",
			hi: "मेरे पास है",
			pa: "ਮੇਰੇ ਕੋਲ ਹੈ"
		},
		esotericVitamin: "Vit E (traditional esoteric note)"
	},
	{
		sign: "Gemini",
		signLocalized: {
			en: "Gemini",
			hi: "मिथुन",
			pa: "ਮਿਥੁਨ"
		},
		dates: "May 21 – Jun 21",
		planet: {
			en: "Mercury",
			hi: "बुध",
			pa: "ਬੁੱਧ"
		},
		element: {
			en: "Air",
			hi: "वायु",
			pa: "ਹਵਾ"
		},
		saltId: "kali-mur",
		saltLabel: "Kali Mur.",
		colorName: {
			en: "Orange",
			hi: "नारंगी",
			pa: "ਸੰਤਰੀ"
		},
		colorHex: "#F97316",
		wavelength: "590–620 nm",
		frequency: "484–508 THz",
		keyTheme: {
			en: "I Think",
			hi: "मैं सोचता हूँ",
			pa: "ਮੈਂ ਸੋਚਦਾ ਹਾਂ"
		},
		esotericVitamin: "Vit C / Thiamine (traditional note)"
	},
	{
		sign: "Cancer",
		signLocalized: {
			en: "Cancer",
			hi: "कर्क",
			pa: "ਕਰਕ"
		},
		dates: "Jun 21 – Jul 22",
		planet: {
			en: "Moon",
			hi: "चंद्र",
			pa: "ਚੰਦਰਮਾ"
		},
		element: {
			en: "Water",
			hi: "जल",
			pa: "ਪਾਣੀ"
		},
		saltId: "calc-fluor",
		saltLabel: "Calc. Fluor.",
		colorName: {
			en: "Orange-Yellow",
			hi: "नारंगी-पीला",
			pa: "ਸੰਤਰੀ-ਪੀਲਾ"
		},
		colorHex: "#F59E0B",
		keyTheme: {
			en: "I Feel",
			hi: "मैं अनुभव करता हूँ",
			pa: "ਮੈਂ ਮਹਿਸੂਸ ਕਰਦਾ ਹਾਂ"
		},
		esotericVitamin: "Vit B (traditional esoteric note)"
	},
	{
		sign: "Leo",
		signLocalized: {
			en: "Leo",
			hi: "सिंह",
			pa: "ਸਿੰਘ"
		},
		dates: "Jul 22 – Aug 23",
		planet: {
			en: "Sun",
			hi: "सूर्य",
			pa: "ਸੂਰਜ"
		},
		element: {
			en: "Fire",
			hi: "अग्नि",
			pa: "ਅੱਗ"
		},
		saltId: "mag-phos",
		saltLabel: "Mag. Phos.",
		colorName: {
			en: "Yellow",
			hi: "पीला",
			pa: "ਪੀਲਾ"
		},
		colorHex: "#EAB308",
		wavelength: "570–590 nm",
		frequency: "508–526 THz",
		keyTheme: {
			en: "I Will",
			hi: "मैं संकल्प करता हूँ",
			pa: "ਮੈਂ ਸੰਕਲਪ ਕਰਦਾ ਹਾਂ"
		},
		esotericVitamin: "Vit A (traditional esoteric note)"
	},
	{
		sign: "Virgo",
		signLocalized: {
			en: "Virgo",
			hi: "कन्या",
			pa: "ਕੰਨਿਆ"
		},
		dates: "Aug 23 – Sep 23",
		planet: {
			en: "Mercury",
			hi: "बुध",
			pa: "ਬੁੱਧ"
		},
		element: {
			en: "Earth",
			hi: "पृथ्वी",
			pa: "ਧਰਤੀ"
		},
		saltId: "kali-sulph",
		saltLabel: "Kali Sulph.",
		colorName: {
			en: "Yellow-Green",
			hi: "पीला-हरा",
			pa: "ਪੀਲਾ-ਹਰਾ"
		},
		colorHex: "#84CC16",
		keyTheme: {
			en: "I Analyze",
			hi: "मैं विश्लेषण करता हूँ",
			pa: "ਮੈਂ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਦਾ ਹਾਂ"
		},
		esotericVitamin: "Vit C / Thiamine (traditional note)"
	},
	{
		sign: "Libra",
		signLocalized: {
			en: "Libra",
			hi: "तुला",
			pa: "ਤੁਲਾ"
		},
		dates: "Sep 23 – Oct 23",
		planet: {
			en: "Venus",
			hi: "शुक्र",
			pa: "ਸ਼ੁੱਕਰ"
		},
		element: {
			en: "Air",
			hi: "वायु",
			pa: "ਹਵਾ"
		},
		saltId: "nat-phos",
		saltLabel: "Nat. Phos.",
		colorName: {
			en: "Green",
			hi: "हरा",
			pa: "ਹਰਾ"
		},
		colorHex: "#16A34A",
		wavelength: "495–570 nm",
		frequency: "526–606 THz",
		keyTheme: {
			en: "I Balance",
			hi: "मैं संतुलन बनाता हूँ",
			pa: "ਮੈਂ ਸੰਤੁਲਨ ਰੱਖਦਾ ਹਾਂ"
		},
		esotericVitamin: "Vit E (traditional esoteric note)"
	},
	{
		sign: "Scorpio",
		signLocalized: {
			en: "Scorpio",
			hi: "वृश्चिक",
			pa: "ਬ੍ਰਿਸ਼ਚਕ"
		},
		dates: "Oct 23 – Nov 22",
		planet: {
			en: "Mars & Pluto",
			hi: "मंगल एवं प्लूटो",
			pa: "ਮੰਗਲ ਅਤੇ ਪਲੂਟੋ"
		},
		element: {
			en: "Water",
			hi: "जल",
			pa: "ਪਾਣੀ"
		},
		saltId: "calc-sulph",
		saltLabel: "Calc. Sulph.",
		colorName: {
			en: "Green-Blue",
			hi: "हरा-नीला",
			pa: "ਹਰਾ-ਨੀਲਾ"
		},
		colorHex: "#0D9488",
		keyTheme: {
			en: "I Desire",
			hi: "मैं इच्छा रखता हूँ",
			pa: "ਮੈਂ ਇੱਛਾ ਰੱਖਦਾ ਹਾਂ"
		},
		esotericVitamin: "Vit K / Vit B, E (traditional note)"
	},
	{
		sign: "Sagittarius",
		signLocalized: {
			en: "Sagittarius",
			hi: "धनु",
			pa: "ਧਨੁ"
		},
		dates: "Nov 22 – Dec 22",
		planet: {
			en: "Jupiter",
			hi: "बृहस्पति",
			pa: "ਬ੍ਰਹਿਸਪਤੀ"
		},
		element: {
			en: "Fire",
			hi: "अग्नि",
			pa: "ਅੱਗ"
		},
		saltId: "silicea",
		saltLabel: "Silicea",
		colorName: {
			en: "Blue",
			hi: "नीला",
			pa: "ਨੀਲਾ"
		},
		colorHex: "#2563EB",
		wavelength: "450–495 nm",
		frequency: "606–668 THz",
		keyTheme: {
			en: "I Perceive",
			hi: "मैं बोध करता हूँ",
			pa: "ਮੈਂ ਸਮਝਦਾ ਹਾਂ"
		},
		esotericVitamin: "Vit P / Flavonoids (traditional note)"
	},
	{
		sign: "Capricorn",
		signLocalized: {
			en: "Capricorn",
			hi: "मकर",
			pa: "ਮਕਰ"
		},
		dates: "Dec 22 – Jan 21",
		planet: {
			en: "Saturn",
			hi: "शनि",
			pa: "ਸ਼ਨੀ"
		},
		element: {
			en: "Earth",
			hi: "पृथ्वी",
			pa: "ਧਰਤੀ"
		},
		saltId: "calc-phos",
		saltLabel: "Calc. Phos.",
		colorName: {
			en: "Blue-Violet-Purple",
			hi: "नीला-बैंगनी",
			pa: "ਨੀਲਾ-ਜਾਮਣੀ"
		},
		colorHex: "#6366F1",
		keyTheme: {
			en: "I Use",
			hi: "मैं उपयोग करता हूँ",
			pa: "ਮੈਂ ਵਰਤੋਂ ਕਰਦਾ ਹਾਂ"
		},
		esotericVitamin: "Vit D (traditional esoteric note)"
	},
	{
		sign: "Aquarius",
		signLocalized: {
			en: "Aquarius",
			hi: "कुंभ",
			pa: "ਕੁੰਭ"
		},
		dates: "Jan 21 – Feb 20",
		planet: {
			en: "Saturn & Uranus",
			hi: "शनि एवं यूरेनस",
			pa: "ਸ਼ਨੀ ਅਤੇ ਯੂਰੇਨਸ"
		},
		element: {
			en: "Air",
			hi: "वायु",
			pa: "ਹਵਾ"
		},
		saltId: "nat-mur",
		saltLabel: "Nat. Mur.",
		colorName: {
			en: "Violet",
			hi: "बैंगनी",
			pa: "ਜਾਮਣੀ"
		},
		colorHex: "#7C3AED",
		wavelength: "380–450 nm",
		frequency: "668–789 THz",
		keyTheme: {
			en: "I Know",
			hi: "मैं जानता हूँ",
			pa: "ਮੈਂ ਜਾਣਦਾ ਹਾਂ"
		},
		esotericVitamin: "Vit D / Vit A (traditional note)"
	},
	{
		sign: "Pisces",
		signLocalized: {
			en: "Pisces",
			hi: "मीन",
			pa: "ਮੀਨ"
		},
		dates: "Feb 20 – Mar 21",
		planet: {
			en: "Neptune",
			hi: "नेप्च्यून (वरुण)",
			pa: "ਨੈਪਚਿਊਨ"
		},
		element: {
			en: "Water",
			hi: "जल",
			pa: "ਪਾਣੀ"
		},
		saltId: "ferr-phos",
		saltLabel: "Ferr. Phos.",
		colorName: {
			en: "Purple-Red / Magenta",
			hi: "मैजेंटा / बैंगनी-लाल",
			pa: "ਮੈਜੈਂਟਾ / ਜਾਮਣੀ-ਲਾਲ"
		},
		colorHex: "#C026D3",
		keyTheme: {
			en: "I Believe",
			hi: "मैं विश्वास करता हूँ",
			pa: "ਮੈਂ ਵਿਸ਼ਵਾਸ ਕਰਦਾ ਹਾਂ"
		},
		esotericVitamin: "Vit C (traditional esoteric note)",
		correctionNote: {
			en: "Corrected to Ferrum Phosphoricum (Iron Phosphate), rejecting an erroneous “Ferrous sulphate” listing in a reviewed article.",
			hi: "एक लेख में छपे गलत नाम “फेरस सल्फेट” को सुधारकर सही लवण फेरम फॉस्फोरिकम (आयरन फॉस्फेट) दर्ज किया गया।",
			pa: "ਇੱਕ ਲੇਖ ਵਿੱਚ ਛਪੇ ਗ਼ਲਤ ਨਾਮ “ਫੇਰਸ ਸਲਫੇਟ” ਨੂੰ ਸੁਧਾਰ ਕੇ ਸਹੀ ਲੂਣ ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ (ਆਇਰਨ ਫਾਸਫੇਟ) ਦਰਜ ਕੀਤਾ ਗਿਆ।"
		}
	}
];
var VERIFIED_SOURCE_AUDIT = [
	{
		id: "boericke_1897",
		sourceLabel: {
			en: "1897 Treatise — Dr. Wm. Boericke, M.D. (Public Domain Classic)",
			hi: "1897 ग्रंथ — डॉ. विलियम बोरिक, एम.डी. (पब्लिक डोमेन क्लासिक)",
			pa: "1897 ਗ੍ਰੰਥ — ਡਾ. ਵਿਲੀਅਮ ਬੋਰਿਕ, ਐਮ.ਡੀ. (ਪਬਲਿਕ ਡੋਮੇਨ ਕਲਾਸਿਕ)"
		},
		status: "verified",
		statusLabel: {
			en: "Cross-Verified",
			hi: "सत्यापित",
			pa: "ਤਸਦੀਕਸ਼ੁਦਾ"
		},
		extracted: {
			en: "Core 1/20th ash cellular principle, 5 chemical groups, decimal trituration (1X–12X), fresh daily water hygiene & clean tongue indicators.",
			hi: "1/20 खनिज राख सिद्धांत, 5 रासायनिक समूह, दशमलव ट्रिट्यूरेशन (1X–12X), स्वच्छ जल विधि और जिह्वा संकेत।",
			pa: "1/20 ਖਣਿਜ ਰਾਖ ਸਿਧਾਂਤ, 5 ਰਸਾਇਣਕ ਸਮੂਹ, ਦਸ਼ਮਲਵ ਟ੍ਰਿਟਿਊਰੇਸ਼ਨ (1X–12X), ਸਾਫ਼ ਪਾਣੀ ਨਿਯਮ ਅਤੇ ਜੀਭ ਸੰਕੇਤ।"
		},
		excluded: {
			en: "Excluded unsafe 19th-century home-cure claims for cancer, angina, diphtheria, true croup & severe infections, plus alcohol/carbolic-acid tips.",
			hi: "कैंसर, एंजाइना, डिप्थीरिया, गंभीर संक्रमण के 19वीं सदी के असुरक्षित घरेलू दावे और शराब/कार्बोलिक एसिड सुझाव हटाए गए।",
			pa: "ਕੈਂਸਰ, ਐਂਜਾਈਨਾ, ਡਿਪਥੀਰੀਆ, ਗੰਭੀਰ ਇਨਫੈਕਸ਼ਨ ਦੇ 19ਵੀਂ ਸਦੀ ਦੇ ਅਸੁਰੱਖਿਅਤ ਦਾਅਵੇ ਅਤੇ ਸ਼ਰਾਬ/ਕਾਰਬੋਲਿਕ ਐਸਿਡ ਸੁਝਾਅ ਹਟਾਏ ਗਏ।"
		}
	},
	{
		id: "new_era_handbook_bundle",
		sourceLabel: {
			en: "Classical Biochemic Handbook Compendium (New Era Edition)",
			hi: "शास्त्रीय बायोकेमिक हैंडबुक संकलन (न्यू एरा संस्करण)",
			pa: "ਸ਼ਾਸਤਰੀ ਬਾਇਓਕੈਮਿਕ ਹੈਂਡਬੁੱਕ ਸੰਕਲਨ (ਨਿਊ ਐਰਾ ਐਡੀਸ਼ਨ)"
		},
		status: "verified",
		statusLabel: {
			en: "Deduplicated & Verified",
			hi: "डुप्लिकेट-मुक्त सत्यापित",
			pa: "ਡੁਪਲੀਕੇਟ-ਮੁਕਤ ਤਸਦੀਕਸ਼ੁਦਾ"
		},
		extracted: {
			en: "Origin timeline, adult/child/infant dosing rules, alternating acute schedule, external lotion/salve/powder guidance, pediatric “if in doubt, consult your GP” caution & Combinations A–S.",
			hi: "उत्पत्ति समयरेखा, वयस्क/बच्चे/शिशु खुराक, अदल-बदल समय सारणी, बाह्य लोशन/मरहम/चूर्ण, बाल चेतावनी और संयोजन A–S।",
			pa: "ਉਤਪਤੀ ਸਮਾਂ-ਰੇਖਾ, ਬਾਲਗ/ਬੱਚੇ/ਸ਼ਿਸ਼ੂ ਖੁਰਾਕ, ਵਾਰੀ ਅਨੁਸਾਰ ਸਮਾਂ, ਬਾਹਰੀ ਲੋਸ਼ਨ/ਮੱਲ੍ਹਮ/ਪਾਊਡਰ, ਬਾਲ ਚੇਤਾਵਨੀ ਅਤੇ ਕੰਬੀਨੇਸ਼ਨ A–S।"
		},
		excluded: {
			en: "Skipped duplicate 12-salt chapters already in Pothi; excluded unverified radiation-sickness and serious-disease home-cure anecdotes.",
			hi: "पोथी में पहले से मौजूद दोहराए गए अध्याय छोड़े गए; विकिरण व गंभीर रोगों के असत्यापित किस्से हटाए गए।",
			pa: "ਪੋਥੀ ਵਿੱਚ ਪਹਿਲਾਂ ਮੌਜੂਦ ਦੁਹਰਾਏ ਅਧਿਆਏ ਛੱਡੇ ਗਏ; ਰੇਡੀਏਸ਼ਨ ਅਤੇ ਗੰਭੀਰ ਬਿਮਾਰੀਆਂ ਦੇ ਅਤਸਦੀਕਸ਼ੁਦਾ ਕਿੱਸੇ ਹਟਾਏ ਗਏ।"
		}
	},
	{
		id: "quick_ref_bhms",
		sourceLabel: {
			en: "Quick Reference Table (12 Salts, Formulas & Discharges)",
			hi: "त्वरित संदर्भ तालिका (12 लवण, सूत्र और स्राव)",
			pa: "ਤੁਰੰਤ ਹਵਾਲਾ ਸਾਰਣੀ (12 ਲੂਣ, ਫਾਰਮੂਲੇ ਅਤੇ ਸ੍ਰਾਵ)"
		},
		status: "verified",
		statusLabel: {
			en: "Cross-Verified",
			hi: "सत्यापित",
			pa: "ਤਸਦੀਕਸ਼ੁਦਾ"
		},
		extracted: {
			en: "Cross-checked chemical formulas (CaF₂ through SiO₂·xH₂O) and consistent tongue/discharge markers against Boericke 1897.",
			hi: "सभी 12 रासायनिक सूत्रों और जिह्वा/स्राव संकेतों का बोरिक 1897 के साथ मिलान सत्यापित।",
			pa: "ਸਾਰੇ 12 ਰਸਾਇਣਕ ਫਾਰਮੂਲਿਆਂ ਅਤੇ ਜੀਭ/ਸ੍ਰਾਵ ਸੰਕੇਤਾਂ ਦਾ ਬੋਰਿਕ 1897 ਨਾਲ ਮਿਲਾਨ ਤਸਦੀਕਸ਼ੁਦਾ।"
		},
		excluded: {
			en: "Corrected spelling typo “FLOURIDE” → Fluoride (Calcarea Fluorica).",
			hi: "वर्तनी त्रुटि “FLOURIDE” को सुधारकर सही Fluoride किया गया।",
			pa: "ਸਪੈਲਿੰਗ ਗ਼ਲਤੀ “FLOURIDE” ਨੂੰ ਸੁਧਾਰ ਕੇ ਸਹੀ Fluoride ਕੀਤਾ ਗਿਆ।"
		}
	},
	{
		id: "carey_perry_1932",
		sourceLabel: {
			en: "Zodiac & Salts Memorial Summary — Carey & Perry (1932)",
			hi: "राशि एवं लवण स्मृति सारांश — कैरी एवं पेरी (1932)",
			pa: "ਰਾਸ਼ੀ ਅਤੇ ਲੂਣ ਯਾਦਗਾਰੀ ਸਾਰ — ਕੈਰੀ ਅਤੇ ਪੈਰੀ (1932)"
		},
		status: "verified",
		statusLabel: {
			en: "Symbolism + Safety Verified",
			hi: "प्रतीकवाद एवं सुरक्षा सत्यापित",
			pa: "ਪ੍ਰਤੀਕਵਾਦ ਅਤੇ ਸੁਰੱਖਿਆ ਤਸਦੀਕਸ਼ੁਦਾ"
		},
		extracted: {
			en: "12 zodiac Key Themes (“I Am”–“I Believe”), color-spectrum wavelengths/frequencies, and the vital safety warning that Kali Mur (KCl) is NOT potassium chlorate.",
			hi: "12 राशि मूल वाक्य (“मैं हूँ”–“मैं विश्वास करता हूँ”), रंग-स्पेक्ट्रम तरंगदैर्घ्य व काली म्यूर (KCl) बनाम पोटेशियम क्लोरेट चेतावनी।",
			pa: "12 ਰਾਸ਼ੀ ਮੂਲ ਵਾਕ (“ਮੈਂ ਹਾਂ”–“ਮੈਂ ਵਿਸ਼ਵਾਸ ਕਰਦਾ ਹਾਂ”), ਰੰਗ-ਸਪੈਕਟ੍ਰਮ ਵੇਵਲੈਂਥ ਅਤੇ ਕਾਲੀ ਮਿਊਰ (KCl) ਬਨਾਮ ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰੇਟ ਚੇਤਾਵਨੀ।"
		},
		excluded: {
			en: "Excluded esoteric claims of curing cancer, STIs, heart failure, Bright’s disease, and anti-quarantine/anti-vaccine remarks.",
			hi: "कैंसर, यौन रोग, हृदय विफलता, ब्राइट रोग के दावे और क्वारंटीन-विरोधी टिप्पणियाँ हटाई गईं।",
			pa: "ਕੈਂਸਰ, ਜਿਨਸੀ ਰੋਗ, ਹਾਰਟ ਫੇਲ੍ਹ, ਬ੍ਰਾਈਟ ਰੋਗ ਦੇ ਦਾਅਵੇ ਅਤੇ ਕੁਆਰੰਟੀਨ-ਵਿਰੋਧੀ ਟਿੱਪਣੀਆਂ ਹਟਾਈਆਂ ਗਈਆਂ।"
		}
	},
	{
		id: "dimri_kush_2020",
		sourceLabel: {
			en: "Astrological Biochemistry of Vitamins Review (2020)",
			hi: "विटामिनों की ज्योतिषीय जैव-रसायन समीक्षा (2020)",
			pa: "ਵਿਟਾਮਿਨਾਂ ਦੀ ਜੋਤਿਸ਼ ਬਾਇਓਕੈਮਿਸਟਰੀ ਸਮੀਖਿਆ (2020)"
		},
		status: "partial_corrected",
		statusLabel: {
			en: "Error Corrected · Non-Clinical",
			hi: "त्रुटि सुधार · गैर-नैदानिक",
			pa: "ਗ਼ਲਤੀ ਸੁਧਾਰੀ · ਗੈਰ-ਨੈਦਾਨਿਕ"
		},
		extracted: {
			en: "Planetary-vitamin associations included strictly as traditional esoteric reference notes (not lab or diagnostic replacements).",
			hi: "ग्रह-विटामिन संबंध केवल पारंपरिक आध्यात्मिक/ज्योतिषीय संदर्भ के रूप में रखे गए हैं (लैब जाँच के विकल्प नहीं)।",
			pa: "ਗ੍ਰਹਿ-ਵਿਟਾਮਿਨ ਸਬੰਧ ਸਿਰਫ਼ ਰਵਾਇਤੀ ਜੋਤਿਸ਼ ਹਵਾਲੇ ਵਜੋਂ ਰੱਖੇ ਗਏ ਹਨ (ਲੈਬ ਜਾਂਚ ਦਾ ਬਦਲ ਨਹੀਂ)।"
		},
		excluded: {
			en: "CAUGHT & CORRECTED: Table 1 wrongly listed Pisces as “Ferrous sulphate” instead of Ferrum phosphoricum (iron phosphate).",
			hi: "पकड़ी व सुधारी गई त्रुटि: तालिका 1 में मीन राशि के लिए गलत “फेरस सल्फेट” लिखा था; सही लवण फेरम फॉस्फोरिकम है।",
			pa: "ਫੜੀ ਤੇ ਸੁਧਾਰੀ ਗਈ ਗ਼ਲਤੀ: ਸਾਰਣੀ 1 ਵਿੱਚ ਮੀਨ ਰਾਸ਼ੀ ਲਈ ਗ਼ਲਤ “ਫੇਰਸ ਸਲਫੇਟ” ਲਿਖਿਆ ਸੀ; ਸਹੀ ਲੂਣ ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ ਹੈ।"
		}
	},
	{
		id: "mcq_200_booklet",
		sourceLabel: {
			en: "Attached 200-Question Tissue Salts MCQ Booklet",
			hi: "संलग्न 200-प्रश्नीय टिश्यू साल्ट्स MCQ पुस्तिका",
			pa: "ਨੱਥੀ 200-ਸਵਾਲਾਂ ਵਾਲੀ ਟਿਸ਼ੂ ਸਾਲਟਸ MCQ ਕਿਤਾਬਚੀ"
		},
		status: "rejected",
		statusLabel: {
			en: "100% Rejected (Corrupted Key)",
			hi: "100% अस्वीकृत (दोषपूर्ण उत्तर)",
			pa: "100% ਰੱਦ (ਗ਼ਲਤ ਉੱਤਰ)"
		},
		extracted: {
			en: "None. Replaced completely by our 20-question verified trilingual quiz below.",
			hi: "कुछ भी नहीं। नीचे दी गई 20-प्रश्नीय सत्यापित त्रिभाषी प्रश्नोत्तरी से पूर्णतः प्रतिस्थापित।",
			pa: "ਕੁਝ ਵੀ ਨਹੀਂ। ਹੇਠਾਂ ਦਿੱਤੀ 20-ਸਵਾਲਾਂ ਦੀ ਤਸਦੀਕਸ਼ੁਦਾ ਤ੍ਰੈ-ਭਾਸ਼ੀ ਕੁਇਜ਼ ਨਾਲ ਪੂਰੀ ਤਰ੍ਹਾਂ ਬਦਲੀ ਗਈ।"
		},
		excluded: {
			en: "Its answer key blindly cycled the 12 salts in fixed order (Q1–Q12 repeating), causing dangerous errors like watery discharge → Nat Sulph (true: Nat Mur), cramps → Nat Mur (true: Mag Phos), acidity → Calc Phos (true: Nat Phos).",
			hi: "इसकी उत्तर-कुंजी बिना पढ़े 12 लवणों को क्रम से दोहरा रही थी, जैसे पतला स्राव → नेट सल्फ (सही: नेट म्यूर), ऐंठन → नेट म्यूर (सही: मैग फॉस), एसिडिटी → कैल्क फॉस (सही: नेट फॉस)।",
			pa: "ਇਸਦੀ ਉੱਤਰ-ਕੁੰਜੀ ਬਿਨਾਂ ਜਾਂਚੇ 12 ਲੂਣਾਂ ਨੂੰ ਕ੍ਰਮਵਾਰ ਦੁਹਰਾ ਰਹੀ ਸੀ, ਜਿਵੇਂ ਪਤਲਾ ਪਾਣੀ → ਨੈਟ ਸਲਫ (ਸਹੀ: ਨੈਟ ਮਿਊਰ), ਮਰੋੜ → ਨੈਟ ਮਿਊਰ (ਸਹੀ: ਮੈਗ ਫਾਸ), ਐਸੀਡਿਟੀ → ਕੈਲਕ ਫਾਸ (ਸਹੀ: ਨੈਟ ਫਾਸ)।"
		}
	}
];
var VERIFIED_QUIZ_QUESTIONS = [
	{
		id: "q1",
		topic: "history",
		question: {
			en: "Who introduced the 12 Biochemic Tissue Salts and in which year did he first publish them?",
			hi: "12 बायोकेमिक टिश्यू साल्ट्स की प्रणाली किसने और किस वर्ष प्रस्तुत की?",
			pa: "12 ਬਾਇਓਕੈਮਿਕ ਟਿਸ਼ੂ ਸਾਲਟਸ ਦੀ ਪ੍ਰਣਾਲੀ ਕਿਸਨੇ ਅਤੇ ਕਿਸ ਸਾਲ ਪੇਸ਼ ਕੀਤੀ?"
		},
		options: [
			{
				id: "a",
				label: {
					en: "Dr. W. H. Schüssler in 1873",
					hi: "डॉ. डब्ल्यू. एच. शूसलर, 1873",
					pa: "ਡਾ. ਡਬਲਯੂ. ਐਚ. ਸ਼ੂਸਲਰ, 1873"
				}
			},
			{
				id: "b",
				label: {
					en: "Dr. William Boericke in 1852",
					hi: "डॉ. विलियम बोरिक, 1852",
					pa: "ਡਾ. ਵਿਲੀਅਮ ਬੋਰਿਕ, 1852"
				}
			},
			{
				id: "c",
				label: {
					en: "Rudolf Virchow in 1897",
					hi: "रुडोल्फ विरचो, 1897",
					pa: "ਰੁਡੋਲਫ ਵਿਰਚੋ, 1897"
				}
			},
			{
				id: "d",
				label: {
					en: "Dr. George W. Carey in 1859",
					hi: "डॉ. जॉर्ज डब्ल्यू. कैरी, 1859",
					pa: "ਡਾ. ਜਾਰਜ ਡਬਲਯੂ. ਕੈਰੀ, 1859"
				}
			}
		],
		correctOptionId: "a",
		explanation: {
			en: "Dr. Wilhelm Heinrich Schüssler of Oldenburg, Germany published his 12-salt system in March 1873, followed by “Eine abgekürzte Therapie” in 1874.",
			hi: "जर्मनी के डॉ. विल्हेम हेनरिक शूसलर ने मार्च 1873 में 12 लवणों की घोषणा की और 1874 में अपनी पुस्तक प्रकाशित की।",
			pa: "ਜਰਮਨੀ ਦੇ ਡਾ. ਵਿਲਹੈਮ ਹੈਨਰਿਕ ਸ਼ੂਸਲਰ ਨੇ ਮਾਰਚ 1873 ਵਿੱਚ 12 ਲੂਣਾਂ ਦੀ ਘੋਸ਼ਣਾ ਕੀਤੀ ਅਤੇ 1874 ਵਿੱਚ ਆਪਣੀ ਕਿਤਾਬ ਪ੍ਰਕਾਸ਼ਿਤ ਕੀਤੀ।"
		}
	},
	{
		id: "q2",
		topic: "chemistry",
		question: {
			en: "According to Boericke (1897), how are the 12 tissue salts grouped chemically?",
			hi: "बोरिक (1897) के अनुसार 12 टिश्यू साल्ट्स का सही रासायनिक वर्गीकरण क्या है?",
			pa: "ਬੋਰਿਕ (1897) ਅਨੁਸਾਰ 12 ਟਿਸ਼ੂ ਸਾਲਟਸ ਦਾ ਸਹੀ ਰਸਾਇਣਕ ਵਰਗੀਕਰਨ ਕੀ ਹੈ?"
		},
		options: [
			{
				id: "a",
				label: {
					en: "4 Phosphates, 4 Chlorides, 4 Sulphates",
					hi: "4 फॉस्फेट, 4 क्लोराइड, 4 सल्फेट",
					pa: "4 ਫਾਸਫੇਟ, 4 ਕਲੋਰਾਈਡ, 4 ਸਲਫੇਟ"
				}
			},
			{
				id: "b",
				label: {
					en: "5 Phosphates, 2 Chlorides, 3 Sulphates, 1 Fluoride, 1 Silicic Oxide",
					hi: "5 फॉस्फेट, 2 क्लोराइड, 3 सल्फेट, 1 फ्लोराइड, 1 सिलिकिक ऑक्साइड",
					pa: "5 ਫਾਸਫੇਟ, 2 ਕਲੋਰਾਈਡ, 3 ਸਲਫੇਟ, 1 ਫਲੋਰਾਈਡ, 1 ਸਿਲੀਕਿਕ ਆਕਸਾਈਡ"
				}
			},
			{
				id: "c",
				label: {
					en: "6 Phosphates, 3 Chlorides, 3 Oxides",
					hi: "6 फॉस्फेट, 3 क्लोराइड, 3 ऑक्साइड",
					pa: "6 ਫਾਸਫੇਟ, 3 ਕਲੋਰਾਈਡ, 3 ਆਕਸਾਈਡ"
				}
			},
			{
				id: "d",
				label: {
					en: "3 Phosphates, 5 Sulphates, 2 Fluorides, 2 Chlorides",
					hi: "3 फॉस्फेट, 5 सल्फेट, 2 फ्लोराइड, 2 क्लोराइड",
					pa: "3 ਫਾਸਫੇਟ, 5 ਸਲਫੇਟ, 2 ਫਲੋਰਾਈਡ, 2 ਕਲੋਰਾਈਡ"
				}
			}
		],
		correctOptionId: "b",
		explanation: {
			en: "5 + 2 + 3 + 1 + 1 = 12: five phosphates, two chlorides, three sulphates, calcium fluoride, and silicic oxide (Silicea).",
			hi: "5 + 2 + 3 + 1 + 1 = 12: पाँच फॉस्फेट, दो क्लोराइड, तीन सल्फेट, एक फ्लोराइड और एक सिलिकिक ऑक्साइड।",
			pa: "5 + 2 + 3 + 1 + 1 = 12: ਪੰਜ ਫਾਸਫੇਟ, ਦੋ ਕਲੋਰਾਈਡ, ਤਿੰਨ ਸਲਫੇਟ, ਇੱਕ ਫਲੋਰਾਈਡ ਅਤੇ ਇੱਕ ਸਿਲੀਕਿਕ ਆਕਸਾਈਡ।"
		}
	},
	{
		id: "q3",
		saltId: "ferr-phos",
		topic: "symptom",
		question: {
			en: "Which tissue salt is the first-stage inflammatory & oxygen-carrying aid with a clean, red tongue?",
			hi: "सूजन/हल्के बुखार के प्रथम चरण और साफ़ लाल जिह्वा के लिए कौन-सा ऑक्सीजन-वाहक लवण है?",
			pa: "ਸੋਜ/ਹਲਕੇ ਬੁਖਾਰ ਦੇ ਪਹਿਲੇ ਪੜਾਅ ਅਤੇ ਸਾਫ਼ ਲਾਲ ਜੀਭ ਲਈ ਕਿਹੜਾ ਆਕਸੀਜਨ-ਵਾਹਕ ਲੂਣ ਹੈ?"
		},
		options: [
			{
				id: "a",
				label: {
					en: "Ferrum Phosphoricum",
					hi: "फेरम फॉस्फोरिकम",
					pa: "ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ"
				}
			},
			{
				id: "b",
				label: {
					en: "Kali Sulphuricum",
					hi: "काली सल्फ्यूरिकम",
					pa: "ਕਾਲੀ ਸਲਫਿਊਰੀਕਮ"
				}
			},
			{
				id: "c",
				label: {
					en: "Silicea",
					hi: "सिलिसिया",
					pa: "ਸਿਲੀਸੀਆ"
				}
			},
			{
				id: "d",
				label: {
					en: "Calcarea Fluorica",
					hi: "कैल्केरिया फ्लोरिका",
					pa: "ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ"
				}
			}
		],
		correctOptionId: "a",
		explanation: {
			en: "Ferrum Phosphoricum (FePO₄·4H₂O) corresponds to the initial stage of inflammation with redness, heat, and a clean red tongue.",
			hi: "फेरम फॉस्फोरिकम (FePO₄·4H₂O) सूजन की प्रथम अवस्था, लाली और साफ़ लाल जीभ का मुख्य लवण है।",
			pa: "ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ (FePO₄·4H₂O) ਸੋਜ ਦੇ ਪਹਿਲੇ ਪੜਾਅ, ਲਾਲੀ ਅਤੇ ਸਾਫ਼ ਲਾਲ ਜੀਭ ਦਾ ਮੁੱਖ ਲੂਣ ਹੈ।"
		}
	},
	{
		id: "q4",
		saltId: "kali-mur",
		topic: "tongue",
		question: {
			en: "Thick white/milky mucus discharge with a grayish-white coated tongue points to which salt?",
			hi: "गाढ़ा सफ़ेद कफ और सफ़ेद/सलेटी परत वाली जिह्वा किस लवण का संकेत है?",
			pa: "ਗਾੜ੍ਹਾ ਚਿੱਟਾ ਬਲਗਮ ਅਤੇ ਚਿੱਟੀ/ਸਲੇਟੀ ਪਰਤ ਵਾਲੀ ਜੀਭ ਕਿਸ ਲੂਣ ਦਾ ਸੰਕੇਤ ਹੈ?"
		},
		options: [
			{
				id: "a",
				label: {
					en: "Natrum Sulphuricum",
					hi: "नेट्रम सल्फ्यूरिकम",
					pa: "ਨੈਟ੍ਰਮ ਸਲਫਿਊਰੀਕਮ"
				}
			},
			{
				id: "b",
				label: {
					en: "Kali Muriaticum",
					hi: "काली म्यूरिएटिकम",
					pa: "ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ"
				}
			},
			{
				id: "c",
				label: {
					en: "Natrum Phosphoricum",
					hi: "नेट्रम फॉस्फोरिकम",
					pa: "ਨੈਟ੍ਰਮ ਫਾਸਫੋਰਿਕਮ"
				}
			},
			{
				id: "d",
				label: {
					en: "Magnesia Phosphorica",
					hi: "मैग्नीशिया फॉस्फोरिका",
					pa: "ਮੈਗਨੀਸ਼ੀਆ ਫਾਸਫੋਰਿਕਾ"
				}
			}
		],
		correctOptionId: "b",
		explanation: {
			en: "Kali Muriaticum (KCl) is the classic second-stage remedy with thick white fibrinous discharges and a white/grayish-white tongue coating.",
			hi: "काली म्यूरिएटिकम (KCl) दूसरे चरण की सूजन, गाढ़े सफ़ेद स्राव और सफ़ेद परत वाली जीभ से जुड़ा है।",
			pa: "ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ (KCl) ਦੂਜੇ ਪੜਾਅ ਦੀ ਸੋਜ, ਗਾੜ੍ਹੇ ਚਿੱਟੇ ਸ੍ਰਾਵ ਅਤੇ ਚਿੱਟੀ ਪਰਤ ਵਾਲੀ ਜੀਭ ਨਾਲ ਜੁੜਿਆ ਹੈ।"
		}
	},
	{
		id: "q5",
		saltId: "kali-sulph",
		topic: "tongue",
		question: {
			en: "A slimy yellow tongue coating, peeling skin & symptoms worse in warm rooms indicate:",
			hi: "चिपचिपी पीली परत, त्वचा का छिलना और गर्म कमरे में परेशानी बढ़ना किसका संकेत है?",
			pa: "ਚਿਪਚਿਪੀ ਪੀਲੀ ਪਰਤ, ਚਮੜੀ ਦਾ ਛਿੱਲਣਾ ਅਤੇ ਗਰਮ ਕਮਰੇ ਵਿੱਚ ਤਕਲੀਫ਼ ਵਧਣਾ ਕਿਸਦਾ ਸੰਕੇਤ ਹੈ?"
		},
		options: [
			{
				id: "a",
				label: {
					en: "Natrum Muriaticum",
					hi: "नेट्रम म्यूरिएटिकम",
					pa: "ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ"
				}
			},
			{
				id: "b",
				label: {
					en: "Calcarea Phosphorica",
					hi: "कैल्केरिया फॉस्फोरिका",
					pa: "ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ"
				}
			},
			{
				id: "c",
				label: {
					en: "Kali Sulphuricum",
					hi: "काली सल्फ्यूरिकम",
					pa: "ਕਾਲੀ ਸਲਫਿਊਰੀਕਮ"
				}
			},
			{
				id: "d",
				label: {
					en: "Ferrum Phosphoricum",
					hi: "फेरम फॉस्फोरिकम",
					pa: "ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ"
				}
			}
		],
		correctOptionId: "c",
		explanation: {
			en: "Kali Sulphuricum (K₂SO₄) matches the third stage with yellow slimy discharge, scaling skin, and evening/warm-room aggravation (better in cool open air).",
			hi: "काली सल्फ्यूरिकम (K₂SO₄) पीले चिपचिपे स्राव, पपड़ीदार त्वचा और शाम/गर्म कमरे में बढ़ने वाले लक्षणों का लवण है।",
			pa: "ਕਾਲੀ ਸਲਫਿਊਰੀਕਮ (K₂SO₄) ਪੀਲੇ ਚਿਪਚਿਪੇ ਸ੍ਰਾਵ, ਛਿਲਕੇ ਵਾਲੀ ਚਮੜੀ ਅਤੇ ਸ਼ਾਮ/ਗਰਮ ਕਮਰੇ ਵਿੱਚ ਵਧਣ ਵਾਲੇ ਲੱਛਣਾਂ ਦਾ ਲੂਣ ਹੈ।"
		}
	},
	{
		id: "q6",
		saltId: "nat-mur",
		topic: "symptom",
		question: {
			en: "Profuse, clear, watery nasal discharge with frothy bubbles at the edges of the tongue points to:",
			hi: "अत्यधिक साफ़ पानी जैसा नज़ला और जीभ के किनारों पर झागदार बुलबुले किस लवण से जुड़ते हैं?",
			pa: "ਬਹੁਤ ਜ਼ਿਆਦਾ ਸਾਫ਼ ਪਾਣੀ ਵਰਗਾ ਨਜ਼ਲਾ ਅਤੇ ਜੀਭ ਦੇ ਕਿਨਾਰਿਆਂ ’ਤੇ ਝੱਗਦਾਰ ਬੁਲਬੁਲੇ ਕਿਸ ਲੂਣ ਨਾਲ ਜੁੜਦੇ ਹਨ?"
		},
		options: [
			{
				id: "a",
				label: {
					en: "Natrum Sulphuricum",
					hi: "नेट्रम सल्फ्यूरिकम",
					pa: "ਨੈਟ੍ਰਮ ਸਲਫਿਊਰੀਕਮ"
				}
			},
			{
				id: "b",
				label: {
					en: "Natrum Muriaticum",
					hi: "नेट्रम म्यूरिएटिकम",
					pa: "ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ"
				}
			},
			{
				id: "c",
				label: {
					en: "Kali Phosphoricum",
					hi: "काली फॉस्फोरिकम",
					pa: "ਕਾਲੀ ਫਾਸਫੋਰਿਕਮ"
				}
			},
			{
				id: "d",
				label: {
					en: "Calcarea Sulphurica",
					hi: "कैल्केरिया सल्फ्यूरिका",
					pa: "ਕੈਲਕੇਰੀਆ ਸਲਫਿਊਰੀਕਾ"
				}
			}
		],
		correctOptionId: "b",
		explanation: {
			en: "Natrum Muriaticum (NaCl) is the water-distributing salt — watery, clear discharges or dryness and frothy bubbles along the tongue edges.",
			hi: "नेट्रम म्यूरिएटिकम (NaCl) जल-वितरक लवण है; साफ़ पानी जैसे स्राव और जीभ पर झागदार बुलबुले इसके मुख्य संकेत हैं।",
			pa: "ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ (NaCl) ਪਾਣੀ-ਵੰਡਣ ਵਾਲਾ ਲੂਣ ਹੈ; ਸਾਫ਼ ਪਾਣੀ ਵਰਗੇ ਸ੍ਰਾਵ ਅਤੇ ਜੀਭ ’ਤੇ ਝੱਗਦਾਰ ਬੁਲਬੁਲੇ ਇਸਦੇ ਮੁੱਖ ਸੰਕੇਤ ਹਨ।"
		}
	},
	{
		id: "q7",
		saltId: "mag-phos",
		topic: "modality",
		question: {
			en: "Sharp, shooting cramps and colic relieved by warmth and firm pressure indicate:",
			hi: "तेज़ ऐंठन और मरोड़ वाला दर्द जिसमें गरमाहट और दबाव से आराम मिले:",
			pa: "ਤੇਜ਼ ਮਰੋੜ ਅਤੇ ਚੁੱਭਣ ਵਾਲਾ ਦਰਦ ਜਿਸ ਵਿੱਚ ਗਰਮੀ ਅਤੇ ਦਬਾਅ ਨਾਲ ਆਰਾਮ ਮਿਲੇ:"
		},
		options: [
			{
				id: "a",
				label: {
					en: "Natrum Muriaticum",
					hi: "नेट्रम म्यूरिएटिकम",
					pa: "ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ"
				}
			},
			{
				id: "b",
				label: {
					en: "Calcarea Fluorica",
					hi: "कैल्केरिया फ्लोरिका",
					pa: "ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ"
				}
			},
			{
				id: "c",
				label: {
					en: "Magnesia Phosphorica",
					hi: "मैग्नीशिया फॉस्फोरिका",
					pa: "ਮੈਗਨੀਸ਼ੀਆ ਫਾਸਫੋਰਿਕਾ"
				}
			},
			{
				id: "d",
				label: {
					en: "Kali Muriaticum",
					hi: "काली म्यूरिएटिकम",
					pa: "ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ"
				}
			}
		],
		correctOptionId: "c",
		explanation: {
			en: "Magnesia Phosphorica (MgHPO₄·3H₂O) is the anti-spasmodic tissue salt, classically taken in warm water for cramps and colic.",
			hi: "मैग्नीशिया फॉस्फोरिका (MgHPO₄·3H₂O) ऐंठन-रोधी लवण है; इसे गुनगुने पानी में लेने की परंपरा है।",
			pa: "ਮੈਗਨੀਸ਼ੀਆ ਫਾਸਫੋਰਿਕਾ (MgHPO₄·3H₂O) ਮਰੋੜ-ਰੋਧੀ ਲੂਣ ਹੈ; ਇਸਨੂੰ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਲੈਣ ਦੀ ਪਰੰਪਰਾ ਹੈ।"
		}
	},
	{
		id: "q8",
		saltId: "kali-phos",
		topic: "symptom",
		question: {
			en: "Mental fatigue (“brain-fag”), irritability, sleeplessness & a brownish dry tongue match:",
			hi: "मानसिक थकान, चिड़चिड़ापन, अनिद्रा और सूखी भूरी जीभ किस लवण से संबंधित हैं?",
			pa: "ਮਾਨਸਿਕ ਥਕਾਵਟ, ਚਿੜਚਿੜਾਪਨ, ਨੀਂਦ ਨਾ ਆਉਣਾ ਅਤੇ ਸੁੱਕੀ ਭੂਰੀ ਜੀਭ ਕਿਸ ਲੂਣ ਨਾਲ ਸਬੰਧਤ ਹਨ?"
		},
		options: [
			{
				id: "a",
				label: {
					en: "Kali Muriaticum",
					hi: "काली म्यूरिएटिकम",
					pa: "ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ"
				}
			},
			{
				id: "b",
				label: {
					en: "Kali Phosphoricum",
					hi: "काली फॉस्फोरिकम",
					pa: "ਕਾਲੀ ਫਾਸਫੋਰਿਕਮ"
				}
			},
			{
				id: "c",
				label: {
					en: "Natrum Sulphuricum",
					hi: "नेट्रम सल्फ्यूरिकम",
					pa: "ਨੈਟ੍ਰਮ ਸਲਫਿਊਰੀਕਮ"
				}
			},
			{
				id: "d",
				label: {
					en: "Calcarea Sulphurica",
					hi: "कैल्केरिया सल्फ्यूरिका",
					pa: "ਕੈਲਕੇਰੀਆ ਸਲਫਿਊਰੀਕਾ"
				}
			}
		],
		correctOptionId: "b",
		explanation: {
			en: "Kali Phosphoricum (KH₂PO₄) is the classic nerve nutrient for exhaustion, restlessness, sleeplessness, and a dry brownish tongue.",
			hi: "काली फॉस्फोरिकम (KH₂PO₄) तंत्रिका पोषक लवण है — मानसिक थकान, बेचैनी और सूखी भूरी जीभ के लिए प्रसिद्ध।",
			pa: "ਕਾਲੀ ਫਾਸਫੋਰਿਕਮ (KH₂PO₄) ਨਸਾਂ ਦਾ ਪੋਸ਼ਕ ਲੂਣ ਹੈ — ਮਾਨਸਿਕ ਥਕਾਵਟ, ਬੇਚੈਨੀ ਅਤੇ ਸੁੱਕੀ ਭੂਰੀ ਜੀਭ ਲਈ ਪ੍ਰਸਿੱਧ।"
		}
	},
	{
		id: "q9",
		saltId: "nat-phos",
		topic: "tongue",
		question: {
			en: "Acid heartburn, sour taste & a moist, golden-yellow creamy coating on the back of the tongue indicate:",
			hi: "खट्टी डकार/जलन और जीभ के पिछले भाग पर सुनहरी-पीली मलाईदार परत किसका संकेत है?",
			pa: "ਖੱਟੇ ਡਕਾਰ/ਜਲਣ ਅਤੇ ਜੀਭ ਦੇ ਪਿਛਲੇ ਹਿੱਸੇ ’ਤੇ ਸੁਨਹਿਰੀ-ਪੀਲੀ ਮਲਾਈਦਾਰ ਪਰਤ ਕਿਸਦਾ ਸੰਕੇਤ ਹੈ?"
		},
		options: [
			{
				id: "a",
				label: {
					en: "Natrum Phosphoricum",
					hi: "नेट्रम फॉस्फोरिकम",
					pa: "ਨੈਟ੍ਰਮ ਫਾਸਫੋਰਿਕਮ"
				}
			},
			{
				id: "b",
				label: {
					en: "Calcarea Phosphorica",
					hi: "कैल्केरिया फॉस्फोरिका",
					pa: "ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ"
				}
			},
			{
				id: "c",
				label: {
					en: "Silicea",
					hi: "सिलिसिया",
					pa: "ਸਿਲੀਸੀਆ"
				}
			},
			{
				id: "d",
				label: {
					en: "Ferrum Phosphoricum",
					hi: "फेरम फॉस्फोरिकम",
					pa: "ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ"
				}
			}
		],
		correctOptionId: "a",
		explanation: {
			en: "Natrum Phosphoricum (Na₂HPO₄·12H₂O) is the Biochemic acid neutralizer with the signature golden-yellow creamy tongue coating.",
			hi: "नेट्रम फॉस्फोरिकम (Na₂HPO₄·12H₂O) अम्ल-संतुलक लवण है; इसकी मुख्य पहचान सुनहरी-पीली मलाईदार जीभ परत है।",
			pa: "ਨੈਟ੍ਰਮ ਫਾਸਫੋਰਿਕਮ (Na₂HPO₄·12H₂O) ਐਸਿਡ-ਸੰਤੁਲਕ ਲੂਣ ਹੈ; ਇਸਦੀ ਮੁੱਖ ਪਛਾਣ ਸੁਨਹਿਰੀ-ਪੀਲੀ ਮਲਾਈਦਾਰ ਜੀਭ ਪਰਤ ਹੈ।"
		}
	},
	{
		id: "q10",
		saltId: "nat-sulph",
		topic: "tongue",
		question: {
			en: "A greenish-brown coating, bitter taste, biliousness & aggravation in damp weather point to:",
			hi: "हरी-भूरी परत, मुँह का कड़वा स्वाद, पित्त विकार और नम मौसम में तकलीਫ਼ बढ़ना:",
			pa: "ਹਰੀ-ਭੂਰੀ ਪਰਤ, ਮੂੰਹ ਦਾ ਕੌੜਾ ਸਵਾਦ, ਪਿੱਤ ਵਿਗਾੜ ਅਤੇ ਨਮੀ ਵਾਲੇ ਮੌਸਮ ਵਿੱਚ ਤਕਲੀਫ਼ ਵਧਣਾ:"
		},
		options: [
			{
				id: "a",
				label: {
					en: "Calcarea Fluorica",
					hi: "कैल्केरिया फ्लोरिका",
					pa: "ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ"
				}
			},
			{
				id: "b",
				label: {
					en: "Natrum Sulphuricum",
					hi: "नेट्रम सल्फ्यूरिकम",
					pa: "ਨੈਟ੍ਰਮ ਸਲਫਿਊਰੀਕਮ"
				}
			},
			{
				id: "c",
				label: {
					en: "Kali Muriaticum",
					hi: "काली म्यूरिएटिकम",
					pa: "ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ"
				}
			},
			{
				id: "d",
				label: {
					en: "Calcarea Phosphorica",
					hi: "कैल्केरिया फॉस्फोरिका",
					pa: "ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ"
				}
			}
		],
		correctOptionId: "b",
		explanation: {
			en: "Natrum Sulphuricum (Na₂SO₄) regulates intercellular water removal and bile flow, worse in damp/rainy weather.",
			hi: "नेट्रम सल्फ्यूरिकम (Na₂SO₄) अतिरिक्त द्रव व पित्त निष्कासन में सहायक है और नमी/वर्षा में तकलीफ बढ़ने पर उपयोगी है।",
			pa: "ਨੈਟ੍ਰਮ ਸਲਫਿਊਰੀਕਮ (Na₂SO₄) ਵਾਧੂ ਤਰਲ ਅਤੇ ਪਿੱਤ ਦੇ ਨਿਕਾਸ ਵਿੱਚ ਸਹਾਇਕ ਹੈ ਅਤੇ ਨਮੀ/ਮੀਂਹ ਵਿੱਚ ਤਕਲੀਫ਼ ਵਧਣ ’ਤੇ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ।"
		}
	},
	{
		id: "q11",
		saltId: "calc-phos",
		topic: "symptom",
		question: {
			en: "Which tissue salt primarily supports bone growth, delayed dentition & convalescence?",
			hi: "हड्डियों की वृद्धि, बच्चों में देर से दाँत निकलना और कमजोरी से उबरने का मुख्य लवण कौन-सा है?",
			pa: "ਹੱਡੀਆਂ ਦੇ ਵਾਧੇ, ਬੱਚਿਆਂ ਵਿੱਚ ਦੇਰ ਨਾਲ ਦੰਦ ਨਿਕਲਣ ਅਤੇ ਕਮਜ਼ੋਰੀ ਤੋਂ ਉਭਰਨ ਦਾ ਮੁੱਖ ਲੂਣ ਕਿਹੜਾ ਹੈ?"
		},
		options: [
			{
				id: "a",
				label: {
					en: "Calcarea Sulphurica",
					hi: "कैल्केरिया सल्फ्यूरिका",
					pa: "ਕੈਲਕੇਰੀਆ ਸਲਫਿਊਰੀਕਾ"
				}
			},
			{
				id: "b",
				label: {
					en: "Calcarea Phosphorica",
					hi: "कैल्केरिया फॉस्फोरिका",
					pa: "ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ"
				}
			},
			{
				id: "c",
				label: {
					en: "Natrum Phosphoricum",
					hi: "नेट्रम फॉस्फोरिकम",
					pa: "ਨੈਟ੍ਰਮ ਫਾਸਫੋਰਿਕਮ"
				}
			},
			{
				id: "d",
				label: {
					en: "Kali Sulphuricum",
					hi: "काली सल्फ्यूरिकम",
					pa: "ਕਾਲੀ ਸਲਫਿਊਰੀਕਮ"
				}
			}
		],
		correctOptionId: "b",
		explanation: {
			en: "Calcarea Phosphorica (CaHPO₄·2H₂O) is the primary bone and nutrition salt, essential during growth, teething, and recovery.",
			hi: "कैल्केरिया फॉस्फोरिका (CaHPO₄·2H₂O) मुख्य अस्थि एवं पोषण लवण है।",
			pa: "ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ (CaHPO₄·2H₂O) ਮੁੱਖ ਹੱਡੀ ਅਤੇ ਪੋਸ਼ਣ ਲੂਣ ਹੈ।"
		}
	},
	{
		id: "q12",
		saltId: "calc-fluor",
		topic: "symptom",
		question: {
			en: "Loss of tissue elasticity, varicose veins, cracked palms & thin tooth enamel indicate:",
			hi: "ऊतकों में लचीलेपन की कमी, उभरी नसें (वैरिकोज़), फटी हथेलियाँ और कमज़ोर दाँत का इनेमल:",
			pa: "ਟਿਸ਼ੂਆਂ ਦੀ ਲਚਕ ਵਿੱਚ ਕਮੀ, ਉਭਰੀਆਂ ਨਾੜੀਆਂ (ਵੈਰੀਕੋਜ਼), ਫਟੀਆਂ ਹਥੇਲੀਆਂ ਅਤੇ ਕਮਜ਼ੋਰ ਦੰਦਾਂ ਦਾ ਇਨੇਮਲ:"
		},
		options: [
			{
				id: "a",
				label: {
					en: "Silicea",
					hi: "सिलिसिया",
					pa: "ਸਿਲੀਸੀਆ"
				}
			},
			{
				id: "b",
				label: {
					en: "Ferrum Phosphoricum",
					hi: "फेरम फॉस्फोरिकम",
					pa: "ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ"
				}
			},
			{
				id: "c",
				label: {
					en: "Calcarea Fluorica",
					hi: "कैल्केरिया फ्लोरिका",
					pa: "ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ"
				}
			},
			{
				id: "d",
				label: {
					en: "Kali Muriaticum",
					hi: "काली म्यूरिएटिकम",
					pa: "ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ"
				}
			}
		],
		correctOptionId: "c",
		explanation: {
			en: "Calcarea Fluorica (CaF₂) preserves elastic fibers, vessel walls, ligaments, and tooth enamel.",
			hi: "कैल्केरिया फ्लोरिका (CaF₂) लचीले ऊतकों, रक्तवाहिकाओं और दाँतों के इनेमल की रक्षा करता है।",
			pa: "ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ (CaF₂) ਲਚਕੀਲੇ ਟਿਸ਼ੂਆਂ, ਖੂਨ ਦੀਆਂ ਨਾੜੀਆਂ ਅਤੇ ਦੰਦਾਂ ਦੇ ਇਨੇਮਲ ਦੀ ਰੱਖਿਆ ਕਰਦਾ ਹੈ।"
		}
	},
	{
		id: "q13",
		saltId: "calc-sulph",
		topic: "symptom",
		question: {
			en: "Thick yellow pus discharge with a vent/opening that heals slowly calls for:",
			hi: "खुले घाव/फोड़े से लगातार गाढ़ा पीला पीप निकलना और धीमे भरना किस लवण का संकेत है?",
			pa: "ਖੁੱਲ੍ਹੇ ਜ਼ਖ਼ਮ/ਫੋੜੇ ਤੋਂ ਲਗਾਤਾਰ ਗਾੜ੍ਹੀ ਪੀਲੀ ਪੀਪ ਨਿਕਲਣਾ ਅਤੇ ਹੌਲੀ ਭਰਨਾ ਕਿਸ ਲੂਣ ਦਾ ਸੰਕੇਤ ਹੈ?"
		},
		options: [
			{
				id: "a",
				label: {
					en: "Natrum Phosphoricum",
					hi: "नेट्रम फॉस्फोरिकम",
					pa: "ਨੈਟ੍ਰਮ ਫਾਸਫੋਰਿਕਮ"
				}
			},
			{
				id: "b",
				label: {
					en: "Calcarea Sulphurica",
					hi: "कैल्केरिया सल्फ्यूरिका",
					pa: "ਕੈਲਕੇਰੀਆ ਸਲਫਿਊਰੀਕਾ"
				}
			},
			{
				id: "c",
				label: {
					en: "Magnesia Phosphorica",
					hi: "मैग्नीशिया फॉस्फोरिका",
					pa: "ਮੈਗਨੀਸ਼ੀਆ ਫਾਸਫੋਰਿਕਾ"
				}
			},
			{
				id: "d",
				label: {
					en: "Kali Phosphoricum",
					hi: "काली फॉस्फोरिकम",
					pa: "ਕਾਲੀ ਫਾਸਫੋਰਿਕਮ"
				}
			}
		],
		correctOptionId: "b",
		explanation: {
			en: "Calcarea Sulphurica (CaSO₄·2H₂O) corresponds to lingering suppuration where pus has a clear vent to discharge.",
			hi: "कैल्केरिया सल्फ्यूरिका (CaSO₄·2H₂O) तब उपयोगी होता है जब पीप बाहर निकलने का मार्ग खुल चुका हो।",
			pa: "ਕੈਲਕੇਰੀਆ ਸਲਫਿਊਰੀਕਾ (CaSO₄·2H₂O) ਤਦ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ ਜਦੋਂ ਪੀਪ ਨਿਕਲਣ ਦਾ ਰਾਹ ਖੁੱਲ੍ਹ ਚੁੱਕਾ ਹੋਵੇ।"
		}
	},
	{
		id: "q14",
		saltId: "silicea",
		topic: "symptom",
		question: {
			en: "Brittle nails, dull/falling hair, chilliness & ripening an unopened boil indicate:",
			hi: "भंगुर नाखून, कमज़ोर बाल, अत्यधिक ठंड लगना और बिना फूटे फोड़े को पकाना:",
			pa: "ਟੁੱਟਦੇ ਨਹੁੰ, ਕਮਜ਼ੋਰ ਵਾਲ, ਬਹੁਤ ਠੰਢ ਲੱਗਣਾ ਅਤੇ ਬਿਨਾਂ ਫੁੱਟੇ ਫੋੜੇ ਨੂੰ ਪਕਾਉਣਾ:"
		},
		options: [
			{
				id: "a",
				label: {
					en: "Ferrum Phosphoricum",
					hi: "फेरम फॉस्फोरिकम",
					pa: "ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ"
				}
			},
			{
				id: "b",
				label: {
					en: "Silicea",
					hi: "सिलिसिया",
					pa: "ਸਿਲੀਸੀਆ"
				}
			},
			{
				id: "c",
				label: {
					en: "Natrum Muriaticum",
					hi: "नेट्रम म्यूरिएटिकम",
					pa: "ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ"
				}
			},
			{
				id: "d",
				label: {
					en: "Natrum Sulphuricum",
					hi: "नेट्रम सल्फ्यूरिकम",
					pa: "ਨੈਟ੍ਰਮ ਸਲਫਿਊਰੀਕਮ"
				}
			}
		],
		correctOptionId: "b",
		explanation: {
			en: "Silicea (SiO₂·xH₂O) supports hair, nails, connective tissue, and acts as the classic “cleanser & eliminator” (seek medical advice for deep abscesses/foreign bodies).",
			hi: "सिलिसिया (SiO₂·xH₂O) बाल, नाखून और संयोजी ऊतक को सहारा देता है और अपशिष्ट निष्कासन में सहायक है।",
			pa: "ਸਿਲੀਸੀਆ (SiO₂·xH₂O) ਵਾਲ, ਨਹੁੰ ਅਤੇ ਕਨੈਕਟਿਵ ਟਿਸ਼ੂ ਨੂੰ ਸਹਾਰਾ ਦਿੰਦਾ ਹੈ ਅਤੇ ਕਚਰੇ ਦੇ ਨਿਕਾਸ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ।"
		}
	},
	{
		id: "q15",
		topic: "chemistry",
		question: {
			en: "What is the standard everyday decimal potency (dilution ratio) in classical Biochemic guides?",
			hi: "शास्त्रीय बायोकेमिक पुस्तिकाओं में सामान्य दैनिक उपयोग की मानक पोटेंसी कौन-सी है?",
			pa: "ਸ਼ਾਸਤਰੀ ਬਾਇਓਕੈਮਿਕ ਕਿਤਾਬਾਂ ਵਿੱਚ ਆਮ ਰੋਜ਼ਾਨਾ ਵਰਤੋਂ ਦੀ ਮਿਆਰੀ ਪੋਟੈਂਸੀ ਕਿਹੜੀ ਹੈ?"
		},
		options: [
			{
				id: "a",
				label: {
					en: "6X (1 part in 1,000,000)",
					hi: "6X (दस लाख में 1 भाग)",
					pa: "6X (ਦਸ ਲੱਖ ਵਿੱਚ 1 ਹਿੱਸਾ)"
				}
			},
			{
				id: "b",
				label: {
					en: "1X crude raw mineral",
					hi: "1X अपरिष्कृत खनिज",
					pa: "1X ਕੱਚਾ ਖਣਿਜ"
				}
			},
			{
				id: "c",
				label: {
					en: "100% pure crystal",
					hi: "100% शुद्ध क्रिस्टल",
					pa: "100% ਸ਼ੁੱਧ ਕ੍ਰਿਸਟਲ"
				}
			},
			{
				id: "d",
				label: {
					en: "50X",
					hi: "50X",
					pa: "50X"
				}
			}
		],
		correctOptionId: "a",
		explanation: {
			en: "Both Boericke (1897) and the New Era Handbook recommend 6X (one-millionth decimal trituration) as the most generally useful potency.",
			hi: "बोरिक (1897) और न्यू एरा पुस्तिका दोनों ने 6X को सामान्य दैनिक उपयोग हेतु सबसे उपयोगी बताया है।",
			pa: "ਬੋਰਿਕ (1897) ਅਤੇ ਨਿਊ ਐਰਾ ਕਿਤਾਬ ਦੋਵਾਂ ਨੇ 6X ਨੂੰ ਆਮ ਵਰਤੋਂ ਲਈ ਸਭ ਤੋਂ ਵਧੀਆ ਦੱਸਿਆ ਹੈ।"
		}
	},
	{
		id: "q16",
		topic: "safety",
		question: {
			en: "Which critical safety distinction applies to Kali Muriaticum (KCl)?",
			hi: "काली म्यूरिएटिकम (KCl) के विषय में कौन-सी गंभीर सुरक्षा सावधानी अनिवार्य है?",
			pa: "ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ (KCl) ਬਾਰੇ ਕਿਹੜੀ ਗੰਭੀਰ ਸੁਰੱਖਿਆ ਸਾਵਧਾਨੀ ਲਾਜ਼ਮੀ ਹੈ?"
		},
		options: [
			{
				id: "a",
				label: {
					en: "It is the same as potassium chlorate",
					hi: "यह पोटेशियम क्लोरेट के समान है",
					pa: "ਇਹ ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰੇਟ ਦੇ ਸਮਾਨ ਹੈ"
				}
			},
			{
				id: "b",
				label: {
					en: "It must NEVER be confused with potassium chlorate, which is poisonous",
					hi: "इसे कभी पोटेशियम क्लोरेट न समझें — वह विष है",
					pa: "ਇਸਨੂੰ ਕਦੇ ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰੇਟ ਨਾ ਸਮਝੋ — ਉਹ ਜ਼ਹਿਰ ਹੈ"
				}
			},
			{
				id: "c",
				label: {
					en: "It should replace blood-pressure medicines",
					hi: "इससे ब्लड प्रेशर की दवा बंद कर देनी चाहिए",
					pa: "ਇਸ ਨਾਲ ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ ਦੀ ਦਵਾਈ ਬੰਦ ਕਰ ਦੇਣੀ ਚਾਹੀਦੀ ਹੈ"
				}
			},
			{
				id: "d",
				label: {
					en: "It must be given dry whole to newborns",
					hi: "इसे नवजात को सूखी साबुत देना चाहिए",
					pa: "ਇਸਨੂੰ ਨਵਜੰਮੇ ਬੱਚੇ ਨੂੰ ਸੁੱਕੀ ਸਾਬਤ ਦੇਣਾ ਚਾਹੀਦਾ ਹੈ"
				}
			}
		],
		correctOptionId: "b",
		explanation: {
			en: "Kali Muriaticum is potassium chloride (KCl). Potassium chlorate is a completely different toxic chemical — never confuse them.",
			hi: "काली म्यूरिएटिकम पोटेशियम क्लोराइड (KCl) है; पोटेशियम क्लोरेट एक खतरनाक विषैला रसायन है।",
			pa: "ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰਾਈਡ (KCl) ਹੈ; ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰੇਟ ਇੱਕ ਖ਼ਤਰਨਾਕ ਜ਼ਹਿਰੀਲਾ ਰਸਾਇਣ ਹੈ।"
		}
	},
	{
		id: "q17",
		saltId: "ferr-phos",
		topic: "safety",
		question: {
			en: "What is the correct chemical identity of the Biochemic iron salt linked to Pisces?",
			hi: "मीन राशि से संबंधित सही जैव-चिकित्सा लौह लवण का रासायनिक नाम क्या है?",
			pa: "ਮੀਨ ਰਾਸ਼ੀ ਨਾਲ ਸਬੰਧਤ ਸਹੀ ਬਾਇਓਕੈਮਿਕ ਲੋਹ ਲੂਣ ਦਾ ਰਸਾਇਣਕ ਨਾਮ ਕੀ ਹੈ?"
		},
		options: [
			{
				id: "a",
				label: {
					en: "Ferrous sulphate",
					hi: "फेरस सल्फेट",
					pa: "ਫੇਰਸ ਸਲਫੇਟ"
				}
			},
			{
				id: "b",
				label: {
					en: "Ferrum phosphoricum (Iron phosphate)",
					hi: "फेरम फॉस्फोरिकम (आयरन फॉस्फेट)",
					pa: "ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ (ਆਇਰਨ ਫਾਸਫੇਟ)"
				}
			},
			{
				id: "c",
				label: {
					en: "Ferric chloride",
					hi: "फेरिक क्लोराइड",
					pa: "ਫੇਰਿਕ ਕਲੋਰਾਈਡ"
				}
			},
			{
				id: "d",
				label: {
					en: "Potassium chlorate",
					hi: "पोटेशियम क्लोरेट",
					pa: "ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰੇਟ"
				}
			}
		],
		correctOptionId: "b",
		explanation: {
			en: "Dr. Schüssler’s iron tissue salt is Ferrum phosphoricum (FePO₄·4H₂O), NOT ferrous sulphate.",
			hi: "डॉ. शूसलर का लौह टिश्यू साल्ट फेरम फॉस्फोरिकम (FePO₄·4H₂O) है, फेरस सल्फेट नहीं।",
			pa: "ਡਾ. ਸ਼ੂਸਲਰ ਦਾ ਲੋਹ ਟਿਸ਼ੂ ਸਾਲਟ ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ (FePO₄·4H₂O) ਹੈ, ਫੇਰਸ ਸਲਫੇਟ ਨਹੀਂ।"
		}
	},
	{
		id: "q18",
		topic: "safety",
		question: {
			en: "How should Biochemic tissue salt tablets be given to infants and toddlers (ages 0–5)?",
			hi: "0–5 वर्ष के शिशुओं और छोटे बच्चों को टिश्यू साल्ट्स कैसे देना चाहिए?",
			pa: "0–5 ਸਾਲ ਦੇ ਸ਼ਿਸ਼ੂਆਂ ਅਤੇ ਛੋਟੇ ਬੱਚਿਆਂ ਨੂੰ ਟਿਸ਼ੂ ਸਾਲਟਸ ਕਿਵੇਂ ਦੇਣੇ ਚਾਹੀਦੇ ਹਨ?"
		},
		options: [
			{
				id: "a",
				label: {
					en: "Crushed & dissolved in clean lukewarm water (never dry whole pills)",
					hi: "पीसकर साफ़ गुनगुने पानी में घोलकर (साबुत सूखी गोली नहीं)",
					pa: "ਪੀਸ ਕੇ ਸਾਫ਼ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ (ਸਾਬਤ ਸੁੱਕੀ ਗੋਲੀ ਨਹੀਂ)"
				}
			},
			{
				id: "b",
				label: {
					en: "Mixed into strong coffee",
					hi: "तेज़ कॉफी में मिलाकर",
					pa: "ਤੇਜ਼ ਕੌਫੀ ਵਿੱਚ ਮਿਲਾ ਕੇ"
				}
			},
			{
				id: "c",
				label: {
					en: "Triple the adult dose",
					hi: "वयस्क की तिगुनी खुराक",
					pa: "ਬਾਲਗ ਦੀ ਤਿੰਨ ਗੁਣਾ ਖੁਰਾਕ"
				}
			},
			{
				id: "d",
				label: {
					en: "Used instead of emergency hospital care for high fever",
					hi: "तेज़ बुखार में अस्पताल जाने के बजाय",
					pa: "ਤੇਜ਼ ਬੁਖਾਰ ਵਿੱਚ ਹਸਪਤਾਲ ਜਾਣ ਦੀ ਬਜਾਏ"
				}
			}
		],
		correctOptionId: "a",
		explanation: {
			en: "Crushing and dissolving the tablet in a spoon of clean lukewarm water prevents choking risk; always consult a doctor if unsure.",
			hi: "गुनगुने पानी में घोलकर देने से गले में अटकने का खतरा नहीं होता; कोई संदेह हो तो तुरंत बाल चिकित्सक से मिलें।",
			pa: "ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਦੇਣ ਨਾਲ ਗਲੇ ਵਿੱਚ ਅਟਕਣ ਦਾ ਖ਼ਤਰਾ ਨਹੀਂ ਰਹਿੰਦਾ; ਸ਼ੱਕ ਹੋਣ ’ਤੇ ਤੁਰੰਤ ਡਾਕਟਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।"
		}
	},
	{
		id: "q19",
		topic: "safety",
		question: {
			en: "If someone has chest pain, breathing distress, blue lips, or fever above 104°F, what is the ONLY safe action?",
			hi: "सीने में दर्द, साँस की तकलीफ, होंठ नीले पड़ना या >104°F बुखार में एकमात्र सुरक्षित कदम क्या है?",
			pa: "ਛਾਤੀ ਵਿੱਚ ਦਰਦ, ਸਾਹ ਦੀ ਤਕਲੀਫ਼, ਬੁੱਲ੍ਹ ਨੀਲੇ ਪੈਣਾ ਜਾਂ >104°F ਬੁਖਾਰ ਵਿੱਚ ਇੱਕੋ-ਇੱਕ ਸੁਰੱਖਿਅਤ ਕਦਮ ਕੀ ਹੈ?"
		},
		options: [
			{
				id: "a",
				label: {
					en: "Take cell salts every 5 minutes at home",
					hi: "घर पर हर 5 मिनट में गोली लें",
					pa: "ਘਰ ਵਿੱਚ ਹਰ 5 ਮਿੰਟ ਬਾਅਦ ਗੋਲੀ ਲਓ"
				}
			},
			{
				id: "b",
				label: {
					en: "Seek immediate emergency hospital / qualified doctor care",
					hi: "तुरंत आपातकालीन अस्पताल / योग्य डॉक्टर से संपर्क करें",
					pa: "ਤੁਰੰਤ ਐਮਰਜੈਂਸੀ ਹਸਪਤਾਲ / ਯੋਗ ਡਾਕਟਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ"
				}
			},
			{
				id: "c",
				label: {
					en: "Wait 3 days for home improvement",
					hi: "3 दिन घर पर इंतज़ार करें",
					pa: "3 ਦਿਨ ਘਰ ਵਿੱਚ ਉਡੀਕ ਕਰੋ"
				}
			},
			{
				id: "d",
				label: {
					en: "Stop all prescribed hospital medicines",
					hi: "डॉक्टर की दवाएँ तुरंत रोक दें",
					pa: "ਡਾਕਟਰ ਦੀਆਂ ਦਵਾਈਆਂ ਤੁਰੰਤ ਰੋਕ ਦਿਓ"
				}
			}
		],
		correctOptionId: "b",
		explanation: {
			en: "Emergency red flags always require immediate professional hospital care. Biochemic salts are supportive wellness aids and never replace doctors.",
			hi: "आपातकालीन लक्षणों में सदैव तुरंत अस्पताल जाएं। बायोकेमिक लवण कभी डॉक्टर के इलाज का विकल्प नहीं हैं।",
			pa: "ਐਮਰਜੈਂਸੀ ਲੱਛਣਾਂ ਵਿੱਚ ਹਮੇਸ਼ਾ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ। ਬਾਇਓਕੈਮਿਕ ਲੂਣ ਕਦੇ ਵੀ ਡਾਕਟਰੀ ਇਲਾਜ ਦਾ ਬਦਲ ਨਹੀਂ ਹਨ।"
		}
	},
	{
		id: "q20",
		topic: "history",
		question: {
			en: "Which classical New Era combination letter is the winter seasonal formula for coughs, colds & catarrh?",
			hi: "खांसी, जुकाम और नज़ले के लिए न्यू एरा का कौन-सा शीतकालीन संयोजन (कॉम्बिनेशन) प्रसिद्ध है?",
			pa: "ਖੰਘ, ਜ਼ੁਕਾਮ ਅਤੇ ਨਜ਼ਲੇ ਲਈ ਨਿਊ ਐਰਾ ਦਾ ਕਿਹੜਾ ਸਰਦੀਆਂ ਦਾ ਕੰਬੀਨੇਸ਼ਨ ਪ੍ਰਸਿੱਧ ਹੈ?"
		},
		options: [
			{
				id: "a",
				label: {
					en: "Combination J (Ferr. Phos., Kali Mur., Nat. Mur.)",
					hi: "कॉम्बिनेशन J (फेरम फॉस, काली म्यूर, नेट म्यूर)",
					pa: "ਕੰਬੀਨੇਸ਼ਨ J (ਫੇਰਮ ਫਾਸ, ਕਾਲੀ ਮਿਊਰ, ਨੈਟ ਮਿਊਰ)"
				}
			},
			{
				id: "b",
				label: {
					en: "Combination S (Summer seasonal)",
					hi: "कॉम्बिनेशन S (ग्रीष्मकालीन)",
					pa: "ਕੰਬੀਨੇਸ਼ਨ S (ਗਰਮੀਆਂ ਵਾਲਾ)"
				}
			},
			{
				id: "c",
				label: {
					en: "Combination K (Brittle nails & hair)",
					hi: "कॉम्बिनेशन K (नाखून और बाल)",
					pa: "ਕੰਬੀਨੇਸ਼ਨ K (ਨਹੁੰ ਅਤੇ ਵਾਲ)"
				}
			},
			{
				id: "d",
				label: {
					en: "Combination R (Teething)",
					hi: "कॉम्बिनेशन R (दाँत निकलना)",
					pa: "ਕੰਬੀਨੇਸ਼ਨ R (ਦੰਦ ਨਿਕਲਣਾ)"
				}
			}
		],
		correctOptionId: "a",
		explanation: {
			en: "Combination J (Ferr. Phos., Kali Mur., Nat. Mur.) is the classical winter seasonal formula; Combination S is the summer seasonal formula.",
			hi: "कॉम्बिनेशन J (फेरम फॉस, काली म्यूर, नेट म्यूर) शीतकालीन सूत्र है; कॉम्बिनेशन S ग्रीष्मकालीन सूत्र है।",
			pa: "ਕੰਬੀਨੇਸ਼ਨ J (ਫੇਰਮ ਫਾਸ, ਕਾਲੀ ਮਿਊਰ, ਨੈਟ ਮਿਊਰ) ਸਰਦੀਆਂ ਦਾ ਸੂਤਰ ਹੈ; ਕੰਬੀਨੇਸ਼ਨ S ਗਰਮੀਆਂ ਦਾ ਸੂਤਰ ਹੈ।"
		}
	}
];
function formatHistoryReplyText(lang) {
	const timelineSummary = BIOCHEMIC_HISTORY.timeline.slice(0, 6).map((t) => `${t.year}: ${t.title[lang]}`).join(" · ");
	if (lang === "hi") return `${BIOCHEMIC_HISTORY.heading.hi}\n\n${BIOCHEMIC_HISTORY.definition.hi}\n\nप्रमुख समयरेखा: ${timelineSummary} · 1894 (कैरी) · 1897 (बोरिक)।\n\nसुरक्षा नियम: मानक पोटेंसी 6X (1:10,00,000)। काली म्यूरिएटिकम (KCl) को कभी भी पोटेशियम क्लोरेट (विष) न समझें, और फेरम फॉस्फोरिकम को फेरस सल्फेट न समझें।`;
	if (lang === "pa") return `${BIOCHEMIC_HISTORY.heading.pa}\n\n${BIOCHEMIC_HISTORY.definition.pa}\n\nਮੁੱਖ ਸਮਾਂ-ਰੇਖਾ: ${timelineSummary} · 1894 (ਕੈਰੀ) · 1897 (ਬੋਰਿਕ)।\n\nਸੁਰੱਖਿਆ ਨਿਯਮ: ਮਿਆਰੀ ਪੋਟੈਂਸੀ 6X (1:10,00,000)। ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ (KCl) ਨੂੰ ਕਦੇ ਵੀ ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰੇਟ (ਜ਼ਹਿਰ) ਨਾ ਸਮਝੋ, ਅਤੇ ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ ਨੂੰ ਫੇਰਸ ਸਲਫੇਟ ਨਾ ਸਮਝੋ।`;
	return `${BIOCHEMIC_HISTORY.heading.en}\n\n${BIOCHEMIC_HISTORY.definition.en}\n\nKey Timeline: ${timelineSummary} · 1894 (Carey) · 1897 (Boericke).\n\nSafety Rule: Standard potency is 6X (1 in 1,000,000). Never confuse Kali Muriaticum (KCl) with potassium chlorate (a poison), nor Ferrum Phosphoricum with ferrous sulphate.`;
}
//#endregion
//#region src/data/holisticAtlasBatch3Data.ts
var YIN_YANG_MASTER_PRINCIPLE = {
	en: "Traditional holistic educational model: Each salt holds a fixed Yin (structure, substance, preservation) or Yang (movement, function, transformation) identity. Yin never becomes Yang; balance comes from complementary pairing.",
	hi: "पारंपरिक शैक्षिक मॉडल: प्रत्येक लवण की अपनी स्थिर यिन (संरचना, पोषण, संचय) या यांग (गति, कार्य, परिवर्तन) प्रकृति होती है। यिन कभी यांग नहीं बनता; संतुलन पूरक जोड़ी से आता है।",
	pa: "ਪਰੰਪਰਾਗਤ ਸਿੱਖਿਆ ਮਾਡਲ: ਹਰੇਕ ਲੂਣ ਦੀ ਪੱਕੀ ਯਿਨ (ਢਾਂਚਾ, ਪੋਸ਼ਣ) ਜਾਂ ਯਾਂਗ (ਗਤੀ, ਕਾਰਜ) ਪ੍ਰਕਿਰਤੀ ਹੁੰਦੀ ਹੈ। ਸੰਤੁਲਨ ਪੂਰਕ ਜੋੜੀ ਨਾਲ ਬਣਦਾ ਹੈ।"
};
var YIN_YANG_DEFICIENCY_GUIDE = {
	yin: {
		en: "Yin Deficiency (Structure): Weak tissue frame, poor nourishment, loss of stability or wear → focus on structural Yin salts with wholesome diet.",
		hi: "यिन न्यूनता (संरचना): कमजोर ऊतक, पोषण की कमी व अस्थिरता → संरचनात्मक यिन लवणों व पौष्टिक आहार पर ध्यान दें।",
		pa: "ਯਿਨ ਕਮੀ (ਢਾਂਚਾ): ਕਮਜ਼ੋਰ ਟਿਸ਼ੂ ਤੇ ਪੋਸ਼ਣ ਦੀ ਘਾਟ → ਢਾਂਚਾਗਤ ਯਿਨ ਲੂਣਾਂ ਅਤੇ ਪੌਸ਼ਟਿਕ ਖੁਰਾਕ ਤੇ ਧਿਆਨ ਦਿਓ।"
	},
	yang: {
		en: "Yang Deficiency (Function): Low energy, sluggish circulation, reduced activity or damp congestion → focus on functional Yang salts with movement & rest.",
		hi: "यांग न्यूनता (कार्य): कम ऊर्जा, सुस्त संचार, थकान या अवरोध → क्रियाशील यांग लवणों, हल्के व्यायाम व विश्राम पर ध्यान दें।",
		pa: "ਯਾਂਗ ਕਮੀ (ਕਾਰਜ): ਘੱਟ ਊਰਜਾ ਤੇ ਸੁਸਤ ਸੰਚਾਰ → ਕਿਰਿਆਸ਼ੀਲ ਯਾਂਗ ਲੂਣਾਂ ਤੇ ਹਲਕੀ ਕਸਰਤ ਤੇ ਧਿਆਨ ਦਿਓ।"
	}
};
var YIN_YANG_FIXED_PAIRS = [
	{
		id: "yy_growth_energy",
		theme: {
			en: "Growth & Energy",
			hi: "वृद्धि एवं ऊर्जा",
			pa: "ਵਾਧਾ ਅਤੇ ਊਰਜਾ"
		},
		axis: {
			en: "Structure ↔ Function",
			hi: "संरचना ↔ कार्य",
			pa: "ਢਾਂਚਾ ↔ ਕਾਰਜ"
		},
		yinSaltId: "calc-phos",
		yangSaltId: "kali-phos",
		yinRole: {
			en: "Builds bone, blood & cellular substance",
			hi: "हड्डी, रक्त व कोशिकीय संरचना का निर्माण",
			pa: "ਹੱਡੀਆਂ ਤੇ ਖੂਨ ਦਾ ਨਿਰਮਾਣ"
		},
		yangRole: {
			en: "Activates nerve fire & mental drive",
			hi: "स्नायु ऊर्जा व मानसिक सक्रियता",
			pa: "ਨਸਾਂ ਤੇ ਦਿਮਾਗੀ ਊਰਜਾ"
		},
		balanceInsight: {
			en: "Classic student, growth, and recovery synergy: nourishes the vessel while energizing the mind.",
			hi: "विद्यार्थी, बाल विकास व स्वास्थ्य-लाभ की श्रेष्ठ जोड़ी: शरीर का पोषण और मन की स्फूर्ति।",
			pa: "ਵਿਦਿਆਰਥੀਆਂ ਤੇ ਰਿਕਵਰੀ ਲਈ ਉੱਤਮ ਜੋੜੀ: ਸਰੀਰ ਦਾ ਪੋਸ਼ਣ ਤੇ ਮਨ ਦੀ ਤਾਜ਼ਗੀ।"
		}
	},
	{
		id: "yy_elasticity_circ",
		theme: {
			en: "Elasticity & Circulation",
			hi: "लचीलापन एवं रक्त संचार",
			pa: "ਲਚਕ ਅਤੇ ਖੂਨ ਸੰਚਾਰ"
		},
		axis: {
			en: "Structure ↔ Movement",
			hi: "संरचना ↔ गति",
			pa: "ਢਾਂਚਾ ↔ ਗਤੀ"
		},
		yinSaltId: "calc-fluor",
		yangSaltId: "ferr-phos",
		yinRole: {
			en: "Maintains elastic vessel walls, fascia & enamel",
			hi: "रक्तवाहिनियों, नसों व इनेमल की लोच",
			pa: "ਨਾੜਾਂ ਤੇ ਹੱਡੀਆਂ ਦੀ ਲਚਕ"
		},
		yangRole: {
			en: "Carries fresh oxygen & acute vascular response",
			hi: "ऑक्सीजन संचार व प्रथम चरण सुरक्षा",
			pa: "ਆਕਸੀਜਨ ਤੇ ਖੂਨ ਪ੍ਰਵਾਹ"
		},
		balanceInsight: {
			en: "Supports vascular tone and joint resilience together with gentle circulation.",
			hi: "नसों की मजबूती और रक्त में ऑक्सीजन प्रवाह का संतुलित संगम।",
			pa: "ਨਾੜਾਂ ਦੀ ਮਜ਼ਬੂਤੀ ਤੇ ਆਕਸੀਜਨ ਪ੍ਰਵਾਹ ਦਾ ਸੰਤੁਲਨ।"
		}
	},
	{
		id: "yy_water_drain",
		theme: {
			en: "Water Balance & Drainage",
			hi: "जल संतुलन एवं निष्कासन",
			pa: "ਪਾਣੀ ਸੰਤੁਲਨ ਅਤੇ ਨਿਕਾਸ"
		},
		axis: {
			en: "Retention ↔ Elimination",
			hi: "धारण ↔ निष्कासन",
			pa: "ਧਾਰਨ ↔ ਨਿਕਾਸ"
		},
		yinSaltId: "nat-mur",
		yangSaltId: "nat-sulph",
		yinRole: {
			en: "Distributes cellular moisture & hydrates tissues",
			hi: "कोशिकाओं में जल धारण व नमी वितरण",
			pa: "ਸੈੱਲਾਂ ਵਿੱਚ ਨਮੀ ਸੰਤੁਲਨ"
		},
		yangRole: {
			en: "Drains excess water, damp & bilious waste",
			hi: "अतिरिक्त जल, नमी व पित्त का निष्कासन",
			pa: "ਵਾਧੂ ਪਾਣੀ ਤੇ ਪਿੱਤ ਦਾ ਨਿਕਾਸ"
		},
		balanceInsight: {
			en: "Inflow paired with outflow — keeps fluids balanced without dryness or water-logging.",
			hi: "जल का ग्रहण व निकास साथ-साथ — न सूखापन और न ही भारी जमाव।",
			pa: "ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ — ਨਾ ਖੁਸ਼ਕੀ ਅਤੇ ਨਾ ਵਾਧੂ ਭਾਰੀਪਨ।"
		}
	},
	{
		id: "yy_tissue_oxygen",
		theme: {
			en: "Tissue Formation & Oxygen",
			hi: "ऊतक निर्माण एवं ऑक्सीजन विनिमय",
			pa: "ਟਿਸ਼ੂ ਨਿਰਮਾਣ ਅਤੇ ਆਕਸੀਜਨ"
		},
		axis: {
			en: "Formation ↔ Transformation",
			hi: "निर्माण ↔ रूपांतरण",
			pa: "ਨਿਰਮਾਣ ↔ ਬਦਲਾਅ"
		},
		yinSaltId: "kali-mur",
		yangSaltId: "kali-sulph",
		yinRole: {
			en: "Shapes fibrin & clears thick white Stage-2 mucus",
			hi: "फाइब्रिन संतुलन व द्वितीय चरण सफेद कफ",
			pa: "ਚਿੱਟੇ ਬਲਗਮ ਤੇ ਟਿਸ਼ੂ ਦਾ ਸੰਤੁਲਨ"
		},
		yangRole: {
			en: "Carries oxygen into skin & clears Stage-3 scaling",
			hi: "त्वचा श्वसन व तृतीय चरण पीला स्राव",
			pa: "ਚਮੜੀ ਨੂੰ ਆਕਸੀਜਨ ਤੇ ਸਫਾਈ"
		},
		balanceInsight: {
			en: "Natural progression from congestion clearance (Kali Mur) into full tissue renewal (Kali Sulph).",
			hi: "द्वितीय चरण कफ शांति से तृतीय चरण पूर्ण कोशिकीय नवीनीकरण तक का सेतु।",
			pa: "ਦੂਜੇ ਪੜਾਅ ਤੋਂ ਤੀਜੇ ਪੜਾਅ ਦੀ ਪੂਰਨ ਸਫਾਈ ਵੱਲ ਸੰਤੁਲਿਤ ਜੋੜੀ।"
		}
	},
	{
		id: "yy_repair_acid",
		theme: {
			en: "Repair & Acid-Alkaline",
			hi: "मरम्मत एवं अम्ल-क्षार संतुलन",
			pa: "ਮੁਰੰਮਤ ਅਤੇ ਐਸਿਡ-ਖਾਰ"
		},
		axis: {
			en: "Repair ↔ Regulation",
			hi: "मरम्मत ↔ नियमन",
			pa: "ਮੁਰੰਮਤ ↔ ਨਿਯਮ"
		},
		yinSaltId: "calc-sulph",
		yangSaltId: "nat-phos",
		yinRole: {
			en: "Supports slow-healing skin & blood tissue repair",
			hi: "त्वचा शुद्धि व धीरे भरने वाले घावों की मरम्मत",
			pa: "ਚਮੜੀ ਤੇ ਟਿਸ਼ੂ ਦੀ ਮੁਰੰਮਤ"
		},
		yangRole: {
			en: "Neutralizes lactic/gastric acid excess",
			hi: "अम्लता (Acidity) व लैक्टिक एसिड का संतुलन",
			pa: "ਤੇਜ਼ਾਬ ਤੇ ਐਸਿਡ ਦਾ ਸੰਤੁਲਨ"
		},
		balanceInsight: {
			en: "Clean metabolic terrain (Nat Phos) supports calm external healing (Calc Sulph).",
			hi: "अंदरूनी अम्ल संतुलन होने पर बाहरी त्वचा मरम्मत सहज होती है।",
			pa: "ਅੰਦਰੂਨੀ ਐਸਿਡ ਸ਼ਾਂਤ ਹੋਣ ਤੇ ਬਾਹਰੀ ਚਮੜੀ ਜਲਦੀ ਠੀਕ ਹੁੰਦੀ ਹੈ।"
		}
	},
	{
		id: "yy_deep_nerve",
		theme: {
			en: "Deep Structure & Nerve Activity",
			hi: "गहरी संरचना एवं स्नायु-मांसपेशी क्रिया",
			pa: "ਗਹਿਰਾ ਢਾਂਚਾ ਤੇ ਨਸ-ਕਿਰਿਆ"
		},
		axis: {
			en: "Structure ↔ Activity",
			hi: "संरचना ↔ क्रियाशीलता",
			pa: "ਢਾਂਚਾ ↔ ਕਿਰਿਆ"
		},
		yinSaltId: "silicea",
		yangSaltId: "mag-phos",
		yinRole: {
			en: "Strengthens hair, nails, deep fascia & resilience",
			hi: "बाल, नाखून, संयोजी ऊतक व आंतरिक दृढ़ता",
			pa: "ਵਾਲ, ਨਹੁੰ ਤੇ ਅੰਦਰੂਨੀ ਮਜ਼ਬੂਤੀ"
		},
		yangRole: {
			en: "Relaxes muscle cramps & sharp nerve impulses",
			hi: "ऐंठन, मरोड़ व संवेदी नसों की शांति",
			pa: "ਕੜਵੱਲ ਤੇ ਨਸਾਂ ਦੀ ਸ਼ਾਂਤੀ"
		},
		balanceInsight: {
			en: "Resilient deep foundation paired with smooth, cramp-free nervous signaling.",
			hi: "सुदृढ़ भीतरी आधार और तनाव-मुक्त, सहज स्नायु संचालन।",
			pa: "ਮਜ਼ਬੂਤ ਬੁਨਿਆਦ ਅਤੇ ਕੜਵੱਲ-ਮੁਕਤ ਨਸ ਪ੍ਰਣਾਲੀ।"
		}
	}
];
var JEEVAN_GHADI_DISCLAIMER = {
	en: "Traditional TCM & Taoist Educational Framework — for mindful daily routine, breathwork & self-reflection only. Do NOT read as a medical diagnostic clock.",
	hi: "पारंपरिक TCM एवं ताओवाद शैक्षिक मॉडल — यह केवल स्वस्थ दिनचर्या, श्वास व आत्मचिंतन हेतु है; इसे आधुनिक मेडिकल घड़ी न मानें।",
	pa: "ਪਰੰਪਰਾਗਤ TCM ਅਤੇ ਸਿੱਖਿਆਤਮਕ ਮਾਡਲ — ਇਹ ਸਿਰਫ਼ ਚੰਗੀ ਦਿਨਚਰਿਆ ਅਤੇ ਸਵੈ-ਚਿੰਤਨ ਲਈ ਹੈ; ਡਾਕਟਰੀ ਘੜੀ ਨਹੀਂ।"
};
var JEEVAN_GHADI_24H_CLOCK = [
	{
		id: "jg_liver",
		timeRange: "12–2 AM (std 1–3 AM)",
		organ: {
			en: "Liver",
			hi: "यकृत (Liver)",
			pa: "ਜਿਗਰ"
		},
		focus: {
			en: "Deep restorative sleep & cleansing rest",
			hi: "गहरी नींद में आंतरिक विश्राम व शुद्धि",
			pa: "ਗਹਿਰੀ ਨੀਂਦ ਵਿੱਚ ਆਰਾਮ ਤੇ ਸਫਾਈ"
		},
		linkedSaltIds: ["nat-sulph"]
	},
	{
		id: "jg_lung",
		timeRange: "2–4 AM (std 3–5 AM)",
		organ: {
			en: "Lungs",
			hi: "फेफड़े (Lung)",
			pa: "ਫੇਫੜੇ"
		},
		focus: {
			en: "Steady breathing & quiet pre-dawn oxygenation",
			hi: "गहरा श्वास व ऑक्सीजन नवीनीकरण",
			pa: "ਸਹਿਜ ਸਾਹ ਤੇ ਆਕਸੀਜਨ"
		},
		linkedSaltIds: ["kali-sulph", "ferr-phos"]
	},
	{
		id: "jg_li",
		timeRange: "6–8 AM (std 5–7 AM)",
		organ: {
			en: "Large Intestine",
			hi: "बड़ी आंत",
			pa: "ਵੱਡੀ ਆਂਤੜੀ"
		},
		focus: {
			en: "Morning hydration & regular elimination",
			hi: "गुनगुना जल व प्रातः मलत्याग शुद्धि",
			pa: "ਕੋਸਾ ਪਾਣੀ ਤੇ ਸਵੇਰ ਦੀ ਸਫਾਈ"
		},
		linkedSaltIds: ["kali-mur", "nat-sulph"]
	},
	{
		id: "jg_stomach",
		timeRange: "8–10 AM (std 7–9 AM)",
		organ: {
			en: "Stomach",
			hi: "आमाशय (Stomach)",
			pa: "ਮਿਹਦਾ (ਪੇਟ)"
		},
		focus: {
			en: "Warm balanced breakfast, no rush",
			hi: "संतुलित व समय पर प्रातः नाश्ता",
			pa: "ਸੰਤੁਲਿਤ ਤੇ ਸਮੇਂ ਸਿਰ ਨਾਸ਼ਤਾ"
		},
		linkedSaltIds: ["nat-phos", "calc-phos"]
	},
	{
		id: "jg_heart",
		timeRange: "11 AM–1 PM",
		organ: {
			en: "Heart",
			hi: "हृदय (Heart)",
			pa: "ਦਿਲ"
		},
		focus: {
			en: "Focused calm work & joyful lightness",
			hi: "शांत मन से कार्य व प्रसन्नता",
			pa: "ਸ਼ਾਂਤ ਮਨ ਨਾਲ ਕੰਮ ਤੇ ਖੁਸ਼ੀ"
		},
		linkedSaltIds: ["ferr-phos", "kali-phos"]
	},
	{
		id: "jg_si",
		timeRange: "2–4 PM (std 1–3 PM)",
		organ: {
			en: "Small Intestine",
			hi: "छोटी आंत",
			pa: "ਛੋਟੀ ਆਂਤੜੀ"
		},
		focus: {
			en: "Nutrient sorting & gentle midday hydration",
			hi: "पोषण अवशोषण व हल्का विश्राम",
			pa: "ਪੋਸ਼ਣ ਜਜ਼ਬ ਤੇ ਹਲਕਾ ਆਰਾਮ"
		},
		linkedSaltIds: ["calc-phos", "kali-sulph"]
	},
	{
		id: "jg_bladder",
		timeRange: "4–6 PM (std 3–5 PM)",
		organ: {
			en: "Bladder",
			hi: "मूत्राशय",
			pa: "ਬਲੈਡਰ"
		},
		focus: {
			en: "Light walk, water & evening reset",
			hi: "हल्की सैर, जल व शाम की स्फूर्ति",
			pa: "ਹਲਕੀ ਸੈਰ ਤੇ ਪਾਣੀ"
		},
		linkedSaltIds: ["nat-mur"]
	},
	{
		id: "jg_kidney",
		timeRange: "6–8 PM (std 5–7 PM)",
		organ: {
			en: "Kidneys",
			hi: "गुर्दे (Kidney)",
			pa: "ਗੁਰਦੇ"
		},
		focus: {
			en: "Light early dinner & family calm",
			hi: "हल्का रात्रि भोजन व शांत पारिवारिक समय",
			pa: "ਹਲਕਾ ਰਾਤ ਦਾ ਖਾਣਾ ਤੇ ਸ਼ਾਂਤੀ"
		},
		linkedSaltIds: ["calc-fluor", "mag-phos"]
	},
	{
		id: "jg_pericardium",
		timeRange: "8–10 PM (std 7–9 PM)",
		organ: {
			en: "Pericardium",
			hi: "पेरिकार्डियम",
			pa: "ਪੈਰੀਕਾਰਡੀਅਮ"
		},
		focus: {
			en: "Screen-free wind-down & gratitude",
			hi: "स्क्रीन बंद करें व शांत ध्यान/कृतज्ञता",
			pa: "ਸਕ੍ਰੀਨ ਬੰਦ ਤੇ ਧਿਆਨ"
		},
		linkedSaltIds: ["kali-phos"]
	},
	{
		id: "jg_sanjiao",
		timeRange: "10 PM–12 AM (std 9–11 PM)",
		organ: {
			en: "Triple Burner (San Jiao)",
			hi: "त्रि-दाहक (San Jiao)",
			pa: "ਤ੍ਰਿ-ਦਾਹਕ (San Jiao)"
		},
		focus: {
			en: "Sleep on time for cellular rebuilding",
			hi: "समय पर नींद ताकि शरीर का पुनर्निर्माण हो",
			pa: "ਸਮੇਂ ਸਿਰ ਗਹਿਰੀ ਨੀਂਦ"
		},
		linkedSaltIds: ["silicea", "calc-sulph"]
	}
];
var MORNING_POWER_7_STEPS = [
	{
		en: "1. Wake on time consistently",
		hi: "१. नियमित समय पर जागें",
		pa: "1. ਸਮੇਂ ਸਿਰ ਜਾਗੋ"
	},
	{
		en: "2. Receive gentle natural morning sunlight",
		hi: "२. प्रातः प्राकृतिक धूप/प्रकाश लें",
		pa: "2. ਸਵੇਰ ਦੀ ਕੁਦਰਤੀ ਧੁੱਪ ਲਓ"
	},
	{
		en: "3. Drink clean lukewarm water",
		hi: "३. स्वच्छ गुनगुना जल पिएं",
		pa: "3. ਸਾਫ਼ ਕੋਸਾ ਪਾਣੀ ਪੀਓ"
	},
	{
		en: "4. Light movement or stretching",
		hi: "४. हल्का व्यायाम व स्ट्रेचिंग करें",
		pa: "4. ਹਲਕੀ ਕਸਰਤ ਕਰੋ"
	},
	{
		en: "5. Personal hygiene & calm breath",
		hi: "५. स्वच्छता अपनाएं व शांत श्वास लें",
		pa: "5. ਸਫਾਈ ਤੇ ਸ਼ਾਂਤ ਸਾਹ"
	},
	{
		en: "6. Balanced, unhurried breakfast",
		hi: "६. संतुलित व ताज़ा नाश्ता करें",
		pa: "6. ਸੰਤੁਲਿਤ ਨਾਸ਼ਤਾ ਕਰੋ"
	},
	{
		en: "7. Morning affirmation: \"Today I will honor my time, body, and mind.\"",
		hi: "७. प्रातः संकल्प: \"आज हम अपने समय, शरीर और मन का सम्मान करेंगे।\"",
		pa: "7. ਸੰਕਲਪ: \"ਅੱਜ ਅਸੀਂ ਆਪਣੇ ਸਮੇਂ, ਸਰੀਰ ਅਤੇ ਮਨ ਦਾ ਸਤਿਕਾਰ ਕਰਾਂਗੇ।\""
	}
];
var FOOD_WISDOM_PRINCIPLE = {
	proverb: {
		en: "“Friend of the tongue is often the enemy of the stomach; restraint on the tongue befriends digestion.”",
		hi: "“जीभ का सज्जन, पेट का दुश्मन। जीभ का दुश्मन, पेट का सज्जन!”",
		pa: "“ਜੀਭ ਦਾ ਸੱਜਣ, ਪੇਟ ਦਾ ਦੁਸ਼ਮਣ। ਜੀਭ ਦਾ ਦੁਸ਼ਮਣ, ਪੇਟ ਦਾ ਸੱਜਣ!”"
	},
	morningLine: {
		en: "Early-morning simplicity supports lasting energy and freedom from sluggishness.",
		hi: "स्वाद संयम · पोषण प्राथमिकता · अति त्याज्य (प्रातः हल्की दिनचर्या से स्फूर्ति)।",
		pa: "ਸੁਆਦ ਸੰਜਮ · ਪੋਸ਼ਣ ਪਹਿਲ · ਵੱਧ ਤੋਂ ਪਰਹੇਜ਼।"
	},
	question: {
		en: "Pause before eating and ask: “Is this only for taste, or truly for my body?”",
		hi: "खाने से पहले पूछिए: “क्या यह केवल स्वाद के लिए है, या शरीर के लिए भी?”",
		pa: "ਖਾਣ ਤੋਂ ਪਹਿਲਾਂ ਪੁੱਛੋ: “ਕੀ ਇਹ ਸਿਰਫ਼ ਸੁਆਦ ਲਈ ਹੈ, ਜਾਂ ਸਰੀਰ ਲਈ ਵੀ?”"
	}
};
var EMOTION_TRANSFORM_MAP = [
	{
		from: {
			en: "Anger",
			hi: "क्रोध",
			pa: "ਕ੍ਰੋਧ"
		},
		to: {
			en: "Compassion",
			hi: "करुणा",
			pa: "ਕਰੁਣਾ"
		},
		element: {
			en: "Wood",
			hi: "काष्ठ",
			pa: "ਲੱਕੜ"
		}
	},
	{
		from: {
			en: "Jealousy",
			hi: "ईर्ष्या",
			pa: "ਈਰਖਾ"
		},
		to: {
			en: "Generosity",
			hi: "उदारता",
			pa: "ਉਦਾਰਤਾ"
		},
		element: {
			en: "Wood",
			hi: "काष्ठ",
			pa: "ਲੱਕੜ"
		}
	},
	{
		from: {
			en: "Hatred",
			hi: "घृणा",
			pa: "ਨਫ਼ਰਤ"
		},
		to: {
			en: "Love",
			hi: "प्रेम",
			pa: "ਪਿਆਰ"
		},
		element: {
			en: "Fire",
			hi: "अग्नि",
			pa: "ਅੱਗ"
		}
	},
	{
		from: {
			en: "Impatience",
			hi: "अधीरता",
			pa: "ਬੇਸਬਰੀ"
		},
		to: {
			en: "Patience",
			hi: "धैर्य",
			pa: "ਸਬਰ"
		},
		element: {
			en: "Fire",
			hi: "अग्नि",
			pa: "ਅੱਗ"
		}
	},
	{
		from: {
			en: "Worry",
			hi: "चिंता",
			pa: "ਚਿੰਤਾ"
		},
		to: {
			en: "Trust",
			hi: "विश्वास",
			pa: "ਭਰੋਸਾ"
		},
		element: {
			en: "Earth",
			hi: "पृथ्वी",
			pa: "ਧਰਤੀ"
		}
	},
	{
		from: {
			en: "Sadness",
			hi: "उदासी",
			pa: "ਉਦਾਸੀ"
		},
		to: {
			en: "Courage",
			hi: "साहस",
			pa: "ਹੌਸਲਾ"
		},
		element: {
			en: "Metal",
			hi: "धातु",
			pa: "ਧਾਤੂ"
		}
	},
	{
		from: {
			en: "Fear",
			hi: "भय",
			pa: "ਡਰ"
		},
		to: {
			en: "Peace",
			hi: "शांति",
			pa: "ਸ਼ਾਂਤੀ"
		},
		element: {
			en: "Water",
			hi: "जल",
			pa: "ਪਾਣੀ"
		}
	}
];
var SIX_HEALING_SOUNDS = [
	{
		id: "hs_wood",
		element: {
			en: "Wood",
			hi: "काष्ठ (प्रकृति)",
			pa: "ਲੱਕੜ"
		},
		organs: {
			en: "Liver / Gallbladder",
			hi: "यकृत / पित्ताशय",
			pa: "ਜਿਗਰ / ਪਿੱਤਾ"
		},
		sound: "SHHHHH",
		quality: {
			en: "Releases tension & invites kindness",
			hi: "क्रोध शांति व उदारता",
			pa: "ਗੁੱਸੇ ਦੀ ਸ਼ਾਂਤੀ ਤੇ ਉਦਾਰਤਾ"
		}
	},
	{
		id: "hs_fire",
		element: {
			en: "Fire",
			hi: "अग्नि",
			pa: "ਅੱਗ"
		},
		organs: {
			en: "Heart / Small Intestine",
			hi: "हृदय / छोटी आंत",
			pa: "ਦਿਲ / ਛੋਟੀ ਆਂਤੜੀ"
		},
		sound: "HAWWWW",
		quality: {
			en: "Cools haste & invites love/joy",
			hi: "अधीरता शांति व आनंद",
			pa: "ਬੇਸਬਰੀ ਸ਼ਾਂਤੀ ਤੇ ਪਿਆਰ"
		}
	},
	{
		id: "hs_earth",
		element: {
			en: "Earth",
			hi: "पृथ्वी",
			pa: "ਧਰਤੀ"
		},
		organs: {
			en: "Spleen / Stomach",
			hi: "प्लीहा / आमाशय",
			pa: "ਤਿੱਲੀ / ਮਿਹਦਾ"
		},
		sound: "WHOOOO",
		quality: {
			en: "Settles worry & invites trust",
			hi: "चिंता मुक्ति व विश्वास",
			pa: "ਚਿੰਤਾ ਮੁਕਤੀ ਤੇ ਭਰੋਸਾ"
		}
	},
	{
		id: "hs_metal",
		element: {
			en: "Metal",
			hi: "धातु",
			pa: "ਧਾਤੂ"
		},
		organs: {
			en: "Lungs / Large Intestine",
			hi: "फेफड़े / बड़ी आंत",
			pa: "ਫੇਫੜੇ / ਵੱਡੀ ਆਂਤੜੀ"
		},
		sound: "SSSSSS",
		quality: {
			en: "Clears grief & invites courage",
			hi: "उदासी मुक्ति व साहस",
			pa: "ਉਦਾਸੀ ਮੁਕਤੀ ਤੇ ਹੌਸਲਾ"
		}
	},
	{
		id: "hs_water",
		element: {
			en: "Water",
			hi: "जल",
			pa: "ਪਾਣੀ"
		},
		organs: {
			en: "Kidneys / Bladder",
			hi: "गुर्दे / मूत्राशय",
			pa: "ਗੁਰਦੇ / ਬਲੈਡਰ"
		},
		sound: "CHOOOO",
		quality: {
			en: "Calms fear & invites peace",
			hi: "भय शांति व सौम्यता",
			pa: "ਡਰ ਸ਼ਾਂਤੀ ਤੇ ਸਹਿਜਤਾ"
		}
	},
	{
		id: "hs_sanjiao",
		element: {
			en: "San Jiao",
			hi: "त्रि-दाहक",
			pa: "ਤ੍ਰਿ-ਦਾਹਕ"
		},
		organs: {
			en: "Whole-Body Breath",
			hi: "संपूर्ण शरीर ऊर्जा",
			pa: "ਪੂਰਾ ਸਰੀਰ"
		},
		sound: "Heeeee (soft sigh)",
		quality: {
			en: "Harmonizes heat, breath & stillness",
			hi: "श्वास, ध्यान व आत्म-जागरूकता",
			pa: "ਸਾਹ, ਧਿਆਨ ਤੇ ਸੰਤੁਲਨ"
		}
	}
];
var INNER_SMILE_5_STEPS = [
	{
		en: "1. Pause — honor the body as a respected companion, not a flaw to fix.",
		hi: "१. रुकिए — शरीर को सम्मान योग्य साथी मानें।",
		pa: "1. ਰੁਕੋ — ਸਰੀਰ ਦਾ ਸਤਿਕਾਰ ਕਰੋ।"
	},
	{
		en: "2. Soften your breath gently.",
		hi: "२. श्वास को सहज और धीमा कीजिए।",
		pa: "2. ਸਾਹ ਨੂੰ ਨਰਮ ਅਤੇ ਸਹਿਜ ਕਰੋ।"
	},
	{
		en: "3. Feel warmth inside the body.",
		hi: "३. शरीर के भीतर की शांति महसूस कीजिए।",
		pa: "3. ਸਰੀਰ ਦੇ ਅੰਦਰ ਸ਼ਾਂਤੀ ਮਹਿਸੂਸ ਕਰੋ।"
	},
	{
		en: "4. Rest in inner quietude before seeking peace outside.",
		hi: "४. बाहर शांति खोजने से पहले कुछ क्षण भीतर देखिए।",
		pa: "4. ਬਾਹਰ ਸ਼ਾਂਤੀ ਲੱਭਣ ਤੋਂ ਪਹਿਲਾਂ ਅੰਦਰ ਝਾਤ ਮਾਰੋ।"
	},
	{
		en: "5. Hold quiet gratitude.",
		hi: "५. हृदय में कृतज्ञता का भाव रखिए।",
		pa: "5. ਮਨ ਵਿੱਚ ਸ਼ੁਕਰਾਨੇ ਦਾ ਭਾਵ ਰੱਖੋ।"
	}
];
var SEVEN_GOLDEN_HABITS = [
	{
		en: "1. Sleep on time",
		hi: "१. समय पर सोना",
		pa: "1. ਸਮੇਂ ਸਿਰ ਸੌਣਾ"
	},
	{
		en: "2. Wake on time",
		hi: "२. समय पर जागना",
		pa: "2. ਸਮੇਂ ਸਿਰ ਜਾਗਣਾ"
	},
	{
		en: "3. Receive morning natural light",
		hi: "३. सुबह प्राकृतिक प्रकाश लेना",
		pa: "3. ਸਵੇਰ ਦੀ ਕੁਦਰਤੀ ਧੁੱਪ ਲੈਣਾ"
	},
	{
		en: "4. Mindful, balanced diet",
		hi: "४. भोजन में संयम व संतुलन",
		pa: "4. ਖੁਰਾਕ ਵਿੱਚ ਸੰਜਮ ਤੇ ਸੰਤੁਲਨ"
	},
	{
		en: "5. At least 30 min daily movement",
		hi: "५. रोज़ कम से कम 30 मिनट गति/व्यायाम",
		pa: "5. ਰੋਜ਼ਾਨਾ 30 ਮਿੰਟ ਸੈਰ/ਕਸਰਤ"
	},
	{
		en: "6. Emotional awareness & clarity",
		hi: "६. भावनाओं की जागरूकता व शुद्धि",
		pa: "6. ਭਾਵਨਾਵਾਂ ਦੀ ਸੂਝ ਤੇ ਸ਼ੁੱਧੀ"
	},
	{
		en: "7. Screen-free restful night sleep",
		hi: "७. रात को स्क्रीन-रहित गहरी नींद",
		pa: "7. ਰਾਤ ਨੂੰ ਸਕ੍ਰੀਨ-ਮੁਕਤ ਗਹਿਰੀ ਨੀਂਦ"
	}
];
var SIX_DAILY_MICRO_ACTIONS = [
	{
		en: "Drink 1 glass of water",
		hi: "१ गिलास पानी पिएं",
		pa: "1 ਗਲਾਸ ਪਾਣੀ ਪੀਓ"
	},
	{
		en: "5 min deep breathing",
		hi: "५ मिनट गहरी श्वास लें",
		pa: "5 ਮਿੰਟ ਡੂੰਘਾ ਸਾਹ ਲਓ"
	},
	{
		en: "10 min gentle walk",
		hi: "१० मिनट टहलें",
		pa: "10 ਮਿੰਟ ਸੈਰ ਕਰੋ"
	},
	{
		en: "1 nutritious meal",
		hi: "१ अच्छा पौष्टिक भोजन चुनें",
		pa: "1 ਪੌਸ਼ਟਿਕ ਭੋਜਨ ਚੁਣੋ"
	},
	{
		en: "Write 1 calm thought",
		hi: "१ शांत विचार लिखें",
		pa: "1 ਸ਼ਾਂਤ ਵਿਚਾਰ ਲਿਖੋ"
	},
	{
		en: "Support someone kindly",
		hi: "किसी का प्रेम से सहारा बनें",
		pa: "ਕਿਸੇ ਦੀ ਮਦਦ ਕਰੋ"
	}
];
var SALT_SPIRITUAL_KABIR_MAP = {
	"calc-fluor": {
		saltId: "calc-fluor",
		mentalSigns: [{
			en: "Inner insecurity masked by outer rigidity",
			hi: "भीतर असुरक्षा, बाहर कठोरता",
			pa: "ਅੰਦਰ ਅਸੁਰੱਖਿਆ, ਬਾਹਰ ਸਖ਼ਤੀ"
		}, {
			en: "Stubbornness & fear of showing weakness",
			hi: "जिद्दी स्वभाव व कमजोरी छिपाना",
			pa: "ਜ਼ਿੱਦੀ ਸੁਭਾਅ ਤੇ ਕਮਜ਼ੋਰੀ ਲੁਕਾਉਣਾ"
		}],
		spiritualCue: {
			en: "Loosen excessive control; practice flexible acceptance.",
			hi: "अत्यधिक पकड़ ढीली कर स्वीकार सीखें।",
			pa: "ਵੱਧ ਕੰਟਰੋਲ ਛੱਡ ਕੇ ਸਵੀਕਾਰ ਸਿੱਖੋ।"
		},
		kabirQuote: {
			en: "“The art of accepting what is meant to be.”",
			hi: "“जो होना है, उसे स्वीकार करने की कला।”",
			pa: "“ਜੋ ਹੋਣਾ ਹੈ, ਉਸਨੂੰ ਸਵੀਕਾਰ ਕਰਨ ਦੀ ਕਲਾ।”"
		},
		shortSutra: {
			en: "Accept what is, not rigid control.",
			hi: "जो होना है, उसे स्वीकार करो।",
			pa: "ਜੋ ਹੋਣਾ ਹੈ, ਸਵੀਕਾਰ ਕਰੋ।"
		},
		emotionalExtra: {
			en: "Indecision, low self-esteem, lack of flexibility in body & mind.",
			hi: "अनिर्णय, कम आत्मसम्मान व शरीर-मन में लचीलेपन की कमी।",
			pa: "ਫ਼ੈਸਲੇ ਵਿੱਚ ਝਿਜਕ ਤੇ ਲਚਕ ਦੀ ਘਾਟ।"
		}
	},
	"calc-phos": {
		saltId: "calc-phos",
		mentalSigns: [{
			en: "Easily bored, craves constant change",
			hi: "जल्दी ऊब जाना, परिवर्तन की चाह",
			pa: "ਛੇਤੀ ਅੱਕ ਜਾਣਾ, ਬਦਲਾਅ ਦੀ ਚਾਹ"
		}, {
			en: "Restless worry about the future",
			hi: "भविष्य की चिंता व चंचलता",
			pa: "ਭਵਿੱਖ ਦੀ ਚਿੰਤਾ ਤੇ ਬੇਚੈਨੀ"
		}],
		spiritualCue: {
			en: "Cultivate patience and steady perseverance in sadhana.",
			hi: "धैर्य व साधना में स्थिरता विकसित करें।",
			pa: "ਸਬਰ ਤੇ ਸਾਧਨਾ ਵਿੱਚ ਸਥਿਰਤਾ ਰੱਖੋ।"
		},
		kabirQuote: {
			en: "“Dheere dheere re mana, dheere sab kuch hoy.”",
			hi: "“धीरे-धीरे रे मना, धीरे सब कुछ होय।”",
			pa: "“ਧੀਰੇ ਧੀਰੇ ਰੇ ਮਨਾ, ਧੀਰੇ ਸਭ ਕੁਛ ਹੋਇ।”"
		},
		shortSutra: {
			en: "Grow steadily with patience, never rush.",
			hi: "धैर्य से बढ़ो, जल्दबाजी से नहीं।",
			pa: "ਸਬਰ ਨਾਲ ਵਧੋ, ਕਾਹਲੀ ਨਾ ਕਰੋ।"
		},
		emotionalExtra: {
			en: "Lack of motivation, restlessness during growth or recovery.",
			hi: "उत्साह में कमी व विकास काल में बेचैनी।",
			pa: "ਉਤਸ਼ਾਹ ਦੀ ਘਾਟ ਤੇ ਬੇਚੈਨੀ।"
		}
	},
	"calc-sulph": {
		saltId: "calc-sulph",
		mentalSigns: [{
			en: "Cannot release past experiences",
			hi: "पुराने अनुभव छोड़ न पाना",
			pa: "ਪੁਰਾਣੇ ਅਨੁਭਵ ਛੱਡ ਨਾ ਸਕਣਾ"
		}, {
			en: "Stores old grievances internally",
			hi: "शिकायतें भीतर जमा रखना",
			pa: "ਸ਼ਿਕਾਇਤਾਂ ਮਨ ਵਿੱਚ ਰੱਖਣਾ"
		}],
		spiritualCue: {
			en: "Practice forgiveness and cleanse mental clutter.",
			hi: "क्षमा का अभ्यास व मन की सफाई।",
			pa: "ਮਾਫ਼ੀ ਦਾ ਅਭਿਆਸ ਤੇ ਮਨ ਦੀ ਸਫਾਈ।"
		},
		kabirQuote: {
			en: "“Forgiveness is the ornament of the brave; it purifies the mind.”",
			hi: "“क्षमा वीर का भूषण है, मन को निर्मल कर देगा।”",
			pa: "“ਖਿਮਾ ਵੀਰ ਦਾ ਗਹਿਣਾ ਹੈ, ਮਨ ਨੂੰ ਨਿਰਮਲ ਕਰਦਾ ਹੈ।”"
		},
		shortSutra: {
			en: "Forgive and let go.",
			hi: "क्षमा करो और मुक्त हो जाओ।",
			pa: "ਮਾਫ਼ ਕਰੋ ਅਤੇ ਮੁਕਤ ਹੋ ਜਾਓ।"
		},
		emotionalExtra: {
			en: "Oversensitive nerves, anxious over imaginary problems, sluggish fatigue.",
			hi: "काल्पनिक चिंताओं से व्याकुलता व आलस्य/थकान।",
			pa: "ਕਾਲਪਨਿਕ ਚਿੰਤਾਵਾਂ ਤੇ ਸੁਸਤੀ।"
		}
	},
	"ferr-phos": {
		saltId: "ferr-phos",
		mentalSigns: [{
			en: "Enthusiastic yet quickly exhausted",
			hi: "उत्साही लेकिन जल्दी थकने वाला",
			pa: "ਉਤਸ਼ਾਹੀ ਪਰ ਛੇਤੀ ਥੱਕਣ ਵਾਲਾ"
		}, {
			en: "Flares up over small triggers",
			hi: "छोटी बातों में उत्तेजना व क्रोध",
			pa: "ਛੋਟੀਆਂ ਗੱਲਾਂ ਤੇ ਗੁੱਸਾ"
		}],
		spiritualCue: {
			en: "Choose mindful awareness over quick reactivity.",
			hi: "प्रतिक्रिया की जगह शांत सजगता चुनें।",
			pa: "ਪ੍ਰਤੀਕਿਰਿਆ ਦੀ ਥਾਂ ਸੁਚੇਤ ਰਹੋ।"
		},
		kabirQuote: {
			en: "“As the vision, so the world; as the feeling, so the state.”",
			hi: "“जैसी दृष्टि, वैसी सृष्टि; जैसा भाव, वैसा भव।”",
			pa: "“ਜੈਸੀ ਦ੍ਰਿਸ਼ਟੀ, ਵੈਸੀ ਸ੍ਰਿਸ਼ਟੀ।”"
		},
		shortSutra: {
			en: "Choose awareness, not reaction.",
			hi: "प्रतिक्रिया नहीं, सजगता चुनो।",
			pa: "ਪ੍ਰਤੀਕਿਰਿਆ ਨਹੀਂ, ਸੁਚੇਤਤਾ ਚੁਣੋ।"
		},
		emotionalExtra: {
			en: "Lethargy after excitement, irritable fatigue at onset of stress.",
			hi: "उत्तेजना के बाद सुस्ती व थकान।",
			pa: "ਉਤਸ਼ਾਹ ਤੋਂ ਬਾਅਦ ਸੁਸਤੀ।"
		}
	},
	"kali-mur": {
		saltId: "kali-mur",
		mentalSigns: [{
			en: "Suppresses feelings & unspoken thoughts",
			hi: "भावनाएं दबाकर रखना व मन की बात न कहना",
			pa: "ਭਾਵਨਾਵਾਂ ਦਬਾ ਕੇ ਰੱਖਣਾ"
		}],
		spiritualCue: {
			en: "Simplicity, truth, and gentle emotional openness.",
			hi: "सरलता, सत्य और खुलापन।",
			pa: "ਸਰਲਤਾ, ਸੱਚ ਤੇ ਖੁੱਲ੍ਹਾਪਨ।"
		},
		kabirQuote: {
			en: "“Untie the knots of the mind; speak truth and become simple.”",
			hi: "“मन की गांठ खोल दे, सत्य कहे, सरल होय।”",
			pa: "“ਮਨ ਦੀ ਗੰਢ ਖੋਲ੍ਹ ਦੇ, ਸੱਚ ਕਹਿ ਸਰਲ ਹੋ।”"
		},
		shortSutra: {
			en: "Untie inner knots with truth.",
			hi: "मन की गांठें खोलो।",
			pa: "ਮਨ ਦੀਆਂ ਗੰਢਾਂ ਖੋਲ੍ਹੋ।"
		},
		emotionalExtra: {
			en: "Homesickness, apathy, health worry (hypochondria).",
			hi: "घर की याद (Homesickness), उदासीनता व अनावश्यक रोग-भय।",
			pa: "ਘਰ ਦੀ ਯਾਦ ਤੇ ਉਦਾਸੀਨਤਾ।"
		}
	},
	"kali-phos": {
		saltId: "kali-phos",
		mentalSigns: [{
			en: "Mental fatigue, worry, fear & overthinking",
			hi: "मानसिक थकान, चिंता, भय व अधिक सोच",
			pa: "ਮਾਨਸਿਕ ਥਕਾਵਟ, ਚਿੰਤਾ ਤੇ ਡਰ"
		}],
		spiritualCue: {
			en: "Anchor the restless mind in Satyanaam & quiet rest.",
			hi: "मन को सत्यनाम और शांत विश्राम में टिकाना।",
			pa: "ਮਨ ਨੂੰ ਸਤਯਨਾਮ ਵਿੱਚ ਟਿਕਾਓ।"
		},
		kabirQuote: {
			en: "“What is life without Naam? Naam alone is life’s foundation.”",
			hi: "“नाम बिना क्या जीवन, नाम ही जीवन आधार।”",
			pa: "“ਨਾਮ ਬਿਨਾਂ ਕੀ ਜੀਵਨ, ਨਾਮ ਹੀ ਜੀਵਨ ਆਧਾਰ।”"
		},
		shortSutra: {
			en: "Anchor the mind in Naam.",
			hi: "मन को नाम में टिकाओ।",
			pa: "ਮਨ ਨੂੰ ਨਾਮ ਵਿੱਚ ਟਿਕਾਓ।"
		},
		emotionalExtra: {
			en: "Burnout, night terrors/bad dreams, self-doubt, mood swings & screen fatigue.",
			hi: "बर्नआउट, बुरे सपने/डर, आत्म-संदेह व मूड स्विंग्स।",
			pa: "ਬਰਨਆਉਟ, ਡਰਾਉਣੇ ਸੁਪਨੇ ਤੇ ਆਤਮ-ਸ਼ੱਕ।"
		}
	},
	"kali-sulph": {
		saltId: "kali-sulph",
		mentalSigns: [{
			en: "Restlessness, cannot stay still",
			hi: "बेचैनी व स्थिर न रह पाना",
			pa: "ਬੇਚੈਨੀ ਤੇ ਟਿਕ ਕੇ ਨਾ ਬੈਠਣਾ"
		}, {
			en: "Craves constant change & fresh air",
			hi: "बार-बार बदलाव की इच्छा",
			pa: "ਵਾਰ-ਵਾਰ ਬਦਲਾਅ ਦੀ ਚਾਹ"
		}],
		spiritualCue: {
			en: "Learn to rest happily in the present moment.",
			hi: "वर्तमान क्षण में रहना सीखना।",
			pa: "ਵਰਤਮਾਨ ਪਲ ਵਿੱਚ ਰਹਿਣਾ ਸਿੱਖੋ।"
		},
		kabirQuote: {
			en: "“Drop tomorrow’s worry; live today and find joy.”",
			hi: "“कल की चिंता छोड़ दे, आज में जी, आनंद पाव।”",
			pa: "“ਕੱਲ੍ਹ ਦੀ ਚਿੰਤਾ ਛੱਡੋ, ਅੱਜ ਵਿੱਚ ਜੀਓ।”"
		},
		shortSutra: {
			en: "Live in the present moment.",
			hi: "वर्तमान में जीओ।",
			pa: "ਵਰਤਮਾਨ ਵਿੱਚ ਜੀਓ।"
		},
		emotionalExtra: {
			en: "Timid/shy nature, dread of work, hot flashes & warm-room intolerance.",
			hi: "संकोच/शर्म, काम से जी चुराना व गर्म झोंके।",
			pa: "ਝਿਜਕ ਤੇ ਗਰਮੀ ਵਿੱਚ ਬੇਚੈਨੀ।"
		}
	},
	"mag-phos": {
		saltId: "mag-phos",
		mentalSigns: [{
			en: "High sensitivity; suppresses tension internally",
			hi: "संवेदनशीलता व तनाव को भीतर दबाना",
			pa: "ਸੰਵੇਦਨਸ਼ੀਲਤਾ ਤੇ ਤਣਾਅ ਅੰਦਰ ਦਬਾਉਣਾ"
		}],
		spiritualCue: {
			en: "Ease, surrender, and flowing smoothly with life.",
			hi: "सहजता और जीवन के साथ विश्वासपूर्वक बहना।",
			pa: "ਸਹਿਜਤਾ ਤੇ ਭਰੋਸੇ ਨਾਲ ਵਹਿਣਾ।"
		},
		kabirQuote: {
			en: "“Flow steadily with trust, like a boat guided across water.”",
			hi: "“जैसा पानी नाव में, वैसा ही पार; जीवन संग बह, रख विश्वास।”",
			pa: "“ਜੀਵਨ ਸੰਗ ਭਰੋਸੇ ਨਾਲ ਵਹੋ।”"
		},
		shortSutra: {
			en: "Flow with life in ease.",
			hi: "जीवन के साथ बहो।",
			pa: "ਜੀਵਨ ਨਾਲ ਸਹਿਜ ਵਹੋ।"
		},
		emotionalExtra: {
			en: "Impulsiveness, insomnia from mental exhaustion; “Hot 8” warm water comfort.",
			hi: "आवेगशीलता व मानसिक थकान से अनिद्रा।",
			pa: "ਦਿਮਾਗੀ ਥਕਾਵਟ ਤੋਂ ਨੀਂਦ ਨਾ ਆਉਣਾ।"
		}
	},
	"nat-mur": {
		saltId: "nat-mur",
		mentalSigns: [{
			en: "Hides grief, weeps alone, dwells on past hurts",
			hi: "दुःख छिपाना, अकेले में रोना व पुरानी चोट याद रखना",
			pa: "ਦੁੱਖ ਲੁਕਾਉਣਾ ਤੇ ਇਕੱਲੇ ਰੋਣਾ"
		}],
		spiritualCue: {
			en: "Open the heart gently and release emotional knots.",
			hi: "हृदय खोलना व भीतर की गांठें छोड़ना।",
			pa: "ਦਿਲ ਖੋਲ੍ਹਣਾ ਤੇ ਅੰਦਰੂਨੀ ਗੰਢਾਂ ਛੱਡਣਾ।"
		},
		kabirQuote: {
			en: "“Do not lock grief in a corner; open your heart with love.”",
			hi: "“दुख को कोने में मत दबा, प्रेम से हृदय को खुला बना।”",
			pa: "“ਦੁੱਖ ਨੂੰ ਕੋਨੇ ਵਿੱਚ ਨਾ ਦਬਾਓ, ਪਿਆਰ ਨਾਲ ਦਿਲ ਖੋਲ੍ਹੋ।”"
		},
		shortSutra: {
			en: "Open the heart with love.",
			hi: "हृदय खोलो।",
			pa: "ਦਿਲ ਖੋਲ੍ਹੋ।"
		},
		emotionalExtra: {
			en: "Control issues, cold sores or cracks at mouth corners from held stress.",
			hi: "नियंत्रण की प्रवृत्ति व मुंह के कोने पर दरार/छाले।",
			pa: "ਕੰਟਰੋਲ ਦੀ ਆਦਤ ਤੇ ਮੂੰਹ ਤੇ ਤਰੇੜਾਂ।"
		}
	},
	"nat-phos": {
		saltId: "nat-phos",
		mentalSigns: [{
			en: "Worry & easily upset over small matters",
			hi: "चिंता व छोटी बातों पर परेशान होना",
			pa: "ਛੋਟੀਆਂ ਗੱਲਾਂ ਤੇ ਪਰੇਸ਼ਾਨ ਹੋਣਾ"
		}],
		spiritualCue: {
			en: "Mental equilibrium; lighten unnecessary thoughts.",
			hi: "मानसिक संतुलन व अनावश्यक विचारों का हल्कापन।",
			pa: "ਮਾਨਸਿਕ ਸੰਤੁਲਨ ਤੇ ਵਿਚਾਰਾਂ ਦਾ ਹਲਕਾਪਨ।"
		},
		kabirQuote: {
			en: "“Keep the mind balanced always; only then peace is found.”",
			hi: "“मन को संतुलित रख सदा, तभी मिलेगा सुख-शांति का पता।”",
			pa: "“ਮਨ ਨੂੰ ਸੰਤੁਲਿਤ ਰੱਖੋ, ਤਾਂ ਹੀ ਸੁੱਖ-ਸ਼ਾਂਤੀ ਮਿਲੇਗੀ।”"
		},
		shortSutra: {
			en: "Keep the mind balanced.",
			hi: "संतुलन बनाए रखो।",
			pa: "ਸੰਤੁਲਨ ਬਣਾਈ ਰੱਖੋ।"
		},
		emotionalExtra: {
			en: "Low self-worth, morning joint stiffness, lactic acid soreness.",
			hi: "कम आत्म-मूल्य, सुबह जोड़ों में जकड़न व अम्लीय थकान।",
			pa: "ਸਵੇਰੇ ਜੋੜਾਂ ਦੀ ਜਕੜਨ।"
		}
	},
	"nat-sulph": {
		saltId: "nat-sulph",
		mentalSigns: [{
			en: "Sadness, discouragement & gloomy thoughts",
			hi: "उदासी, निराशा व नकारात्मक विचार",
			pa: "ਉਦਾਸੀ, ਨਿਰਾਸ਼ਾ ਤੇ ਨਕਾਰਾਤਮਕ ਸੋਚ"
		}],
		spiritualCue: {
			en: "Turn toward inner light and steady hope.",
			hi: "प्रकाश की ओर देखना व आशा बनाए रखना।",
			pa: "ਰੋਸ਼ਨੀ ਵੱਲ ਦੇਖੋ ਤੇ ਆਸ ਰੱਖੋ।"
		},
		kabirQuote: {
			en: "“Darkness clears with wisdom; light shines with faith.”",
			hi: "“अंधकार मिटेगा ज्ञान से, प्रकाश मिलेगा विश्वास से।”",
			pa: "“ਹਨੇਰਾ ਗਿਆਨ ਨਾਲ ਮਿਟਦਾ ਹੈ, ਰੋਸ਼ਨੀ ਭਰੋਸੇ ਨਾਲ ਮਿਲਦੀ ਹੈ।”"
		},
		shortSutra: {
			en: "Look toward the light.",
			hi: "प्रकाश की ओर देखो।",
			pa: "ਰੋਸ਼ਨੀ ਵੱਲ ਦੇਖੋ।"
		},
		emotionalExtra: {
			en: "Mental fog, headaches after head injury or sun exposure, weather-sensitive mood.",
			hi: "मानसिक धुंध, धूप/चोट बाद सिरदर्द व मौसम से मूड बदलना।",
			pa: "ਮੌਸਮ ਨਾਲ ਮੂਡ ਬਦਲਣਾ ਤੇ ਦਿਮਾਗੀ ਧੁੰਦ।"
		}
	},
	silicea: {
		saltId: "silicea",
		mentalSigns: [{
			en: "Shyness & doubts own inner strength",
			hi: "आत्मविश्वास की कमी व संकोच",
			pa: "ਆਤਮ-ਵਿਸ਼ਵਾਸ ਦੀ ਕਮੀ ਤੇ ਝਿਜਕ"
		}],
		spiritualCue: {
			en: "Self-assurance through patient, grounded sadhana.",
			hi: "आत्मबल और धैर्यपूर्ण साधना।",
			pa: "ਆਤਮਬਲ ਤੇ ਧੀਰਜ ਭਰੀ ਸਾਧਨਾ।"
		},
		kabirQuote: {
			en: "“Recognize your inner strength; awaken faith in yourself.”",
			hi: "“तू शक्ति स्वरूप है, पहचान ले; स्वयं पर विश्वास जगा ले।”",
			pa: "“ਆਪਣੀ ਅੰਦਰੂਨੀ ਤਾਕਤ ਪਛਾਣੋ ਤੇ ਖੁਦ ਤੇ ਭਰੋਸਾ ਕਰੋ।”"
		},
		shortSutra: {
			en: "Recognize the strength within.",
			hi: "अपने भीतर की शक्ति पहचानो।",
			pa: "ਆਪਣੀ ਅੰਦਰੂਨੀ ਸ਼ਕਤੀ ਪਛਾਣੋ।"
		},
		emotionalExtra: {
			en: "Lack of stamina, morning fatigue (better at night), athlete’s foot tendency.",
			hi: "सहनशक्ति की कमी, सुबह थकान (रात को बेहतर)।",
			pa: "ਸਵੇਰ ਦੀ ਥਕਾਵਟ ਤੇ ਘੱਟ ਸਹਿਣਸ਼ਕਤੀ।"
		}
	}
};
var SADHAK_SUTRA_QUICK = [
	{
		state: {
			en: "Excess worry, overthinking & mental fatigue",
			hi: "अधिक चिंता, विचार व मानसिक थकान",
			pa: "ਵੱਧ ਚਿੰਤਾ ਤੇ ਦਿਮਾਗੀ ਥਕਾਵਟ"
		},
		saltId: "kali-phos",
		isNaamSumiranKey: true
	},
	{
		state: {
			en: "Suppressed inner grief",
			hi: "भीतर दबा हुआ दुःख",
			pa: "ਅੰਦਰ ਦੱਬਿਆ ਦੁੱਖ"
		},
		saltId: "nat-mur",
		isNaamSumiranKey: true
	},
	{
		state: {
			en: "Restlessness / cannot sit still in meditation",
			hi: "बेचैनी / ध्यान में स्थिर न बैठ पाना",
			pa: "ਬੇਚੈਨੀ / ਟਿਕ ਕੇ ਨਾ ਬੈਠ ਸਕਣਾ"
		},
		saltId: "kali-sulph",
		isNaamSumiranKey: true
	},
	{
		state: {
			en: "Lack of confidence & shyness",
			hi: "आत्मविश्वास की कमी व संकोच",
			pa: "ਆਤਮ-ਵਿਸ਼ਵਾਸ ਦੀ ਘਾਟ"
		},
		saltId: "silicea",
		isNaamSumiranKey: true
	},
	{
		state: {
			en: "Quick anger & irritability",
			hi: "क्रोध में जल्दी आना",
			pa: "ਛੇਤੀ ਗੁੱਸਾ ਆਉਣਾ"
		},
		saltId: "ferr-phos"
	},
	{
		state: {
			en: "Tension & internal cramps",
			hi: "तनाव और ऐंठन",
			pa: "ਤਣਾਅ ਤੇ ਕੜਵੱਲ"
		},
		saltId: "mag-phos"
	},
	{
		state: {
			en: "Unreleased old grievances",
			hi: "पुरानी शिकायतें न छोड़ पाना",
			pa: "ਪੁਰਾਣੀਆਂ ਸ਼ਿਕਾਇਤਾਂ ਨਾ ਛੱਡਣਾ"
		},
		saltId: "calc-sulph"
	},
	{
		state: {
			en: "Suppressed spoken feelings",
			hi: "मन की बात दबाना",
			pa: "ਮਨ ਦੀ ਗੱਲ ਦਬਾਉਣਾ"
		},
		saltId: "kali-mur"
	},
	{
		state: {
			en: "Excessive outer rigidity",
			hi: "अत्यधिक कठोरता",
			pa: "ਵੱਧ ਸਖ਼ਤੀ"
		},
		saltId: "calc-fluor"
	},
	{
		state: {
			en: "Restless desire for change",
			hi: "परिवर्तन की बेचैनी",
			pa: "ਬਦਲਾਅ ਦੀ ਬੇਚੈਨੀ"
		},
		saltId: "calc-phos"
	},
	{
		state: {
			en: "Upset by small matters",
			hi: "छोटी बातों पर परेशान होना",
			pa: "ਛੋਟੀਆਂ ਗੱਲਾਂ ਤੇ ਪਰੇਸ਼ਾਨ"
		},
		saltId: "nat-phos"
	},
	{
		state: {
			en: "Gloom & low mood",
			hi: "निराशा व उदासी",
			pa: "ਨਿਰਾਸ਼ਾ ਤੇ ਉਦਾਸੀ"
		},
		saltId: "nat-sulph"
	}
];
var EXTRA_KABIR_DOHAS_4 = [
	{
		verse: {
			en: "Kaal kare so aaj kar, aaj kare so ab. Pal mein pralaya hoyegi, bahuri karega kab?",
			hi: "काल करे सो आज कर, आज करे सो अब। पल में प्रलय होएगी, बहुरि करेगा कब?",
			pa: "ਕਾਲ ਕਰੇ ਸੋ ਆਜ ਕਰ, ਆਜ ਕਰੇ ਸੋ ਅਬ। ਪਲ ਮੇਂ ਪਰਲੈ ਹੋਇਗੀ, ਬਹੁਰਿ ਕਰੇਗਾ ਕਬ?"
		},
		meaning: {
			en: "Do not postpone good action or self-care.",
			hi: "अच्छे कार्य और स्वास्थ्य नियम कल पर न टालें।",
			pa: "ਚੰਗੇ ਕੰਮ ਤੇ ਸਿਹਤ ਸੰਭਾਲ ਕੱਲ੍ਹ ਤੇ ਨਾ ਟਾਲੋ।"
		}
	},
	{
		verse: {
			en: "Kabira khada bazaar mein, sabki maange khair. Na kaahu se dosti, na kaahu se bair.",
			hi: "कबीर खड़ा बाजार में, सबकी मांगे खैर। ना काहू से दोस्ती, ना काहू से बैर॥",
			pa: "ਕਬੀਰ ਖੜਾ ਬਾਜ਼ਾਰ ਮੇਂ, ਸਭ ਕੀ ਮਾਂਗੇ ਖੈਰ। ਨਾ ਕਾਹੂ ਸੇ ਦੋਸਤੀ, ਨਾ ਕਾਹੂ ਸੇ ਬੈਰ॥"
		},
		meaning: {
			en: "Universal goodwill free from bias or enmity.",
			hi: "सभी के प्रति निष्पक्ष सद्भावना और प्रेम।",
			pa: "ਸਭ ਲਈ ਬਿਨਾਂ ਭੇਦਭਾਵ ਸ਼ੁਭ-ਇੱਛਾ ਤੇ ਪਿਆਰ।"
		}
	},
	{
		verse: {
			en: "Saai, yah sharir dhaag hai, jyon jal budbud baana. Kshan mein phoote dekhna, kahe Kabir mat bhoolna.",
			hi: "साईं, यह शरीर धाग है, ज्यों जल बुदबुद बाना। क्षण में फूटे देखना, कहे कबीर मत भूलना॥",
			pa: "ਸਾਈਂ, ਇਹ ਸਰੀਰ ਪਾਣੀ ਦੇ ਬੁਲਬੁਲੇ ਵਾਂਗ ਨਾਸ਼ਵਾਨ ਹੈ — ਨਿਮਰ ਰਹੋ।"
		},
		meaning: {
			en: "Remember life’s fleeting nature; walk with humility.",
			hi: "जीवन क्षणभंगुर है — अहंकार छोड़ विनम्र रहें।",
			pa: "ਜੀਵਨ ਛਿਣਭੰਗੁਰ ਹੈ — ਨਿਮਰਤਾ ਨਾਲ ਜੀਓ।"
		}
	},
	{
		verse: {
			en: "Jahan daya wahan dharma hai, jahan lobh wahan paap. Jahan krodh wahan kaal hai, jahan kshama wahan aapa.",
			hi: "जहाँ दया वहाँ धर्म है, जहाँ लोभ वहाँ पाप। जहाँ क्रोध वहाँ काल है, जहाँ क्षमा वहाँ आपा॥",
			pa: "ਜਹਾਂ ਦਇਆ ਤਹਾਂ ਧਰਮ ਹੈ, ਜਹਾਂ ਲੋਭ ਤਹਾਂ ਪਾਪ। ਜਹਾਂ ਕ੍ਰੋਧ ਤਹਾਂ ਕਾਲ ਹੈ, ਜਹਾਂ ਖਿਮਾ ਤਹਾਂ ਆਪਾ॥"
		},
		meaning: {
			en: "Compassion is true dharma; forgiveness brings deep peace.",
			hi: "दया ही सच्चा धर्म है और क्षमा में परम शांति है।",
			pa: "ਦਇਆ ਹੀ ਧਰਮ ਹੈ ਅਤੇ ਖਿਮਾ ਵਿੱਚ ਸੱਚੀ ਸ਼ਾਂਤੀ ਹੈ।"
		}
	}
];
var MIND_MEMORY_FORMULA = {
	en: "One-Line Memory Formula: “Kali Phos for worry, Nat Mur for grief, Nat Sulph for gloom, Kali Sulph for restlessness, and Silicea for inner strength.”",
	hi: "एक पंक्ति सूत्र: “Kali Phos चिंता का, Nat Mur दुःख का, Nat Sulph उदासी का, Kali Sulph बेचैनी का और Silicea आत्मबल का Salt माना जाता है।”",
	pa: "ਇੱਕ ਲਾਈਨ ਸੂਤਰ: “Kali Phos ਚਿੰਤਾ, Nat Mur ਦੁੱਖ, Nat Sulph ਉਦਾਸੀ, Kali Sulph ਬੇਚੈਨੀ ਅਤੇ Silicea ਆਤਮਬਲ ਦਾ ਸਾਲਟ ਹੈ।”"
};
var AGE_GROUP_SALTS_GUIDE = [
	{
		id: "age_infant",
		ageLabel: {
			en: "Infants (0–2 yrs)",
			hi: "शिशु (0–2 वर्ष)",
			pa: "ਸ਼ਿਸ਼ੂ (0–2 ਸਾਲ)"
		},
		saltIds: [
			"calc-phos",
			"kali-mur",
			"ferr-phos"
		],
		guidance: {
			en: "Pediatric Safety: ALWAYS dissolve completely in clean lukewarm water. Never give dry tablets.",
			hi: "शिशु सुरक्षा: हमेशा साफ गुनगुने पानी में पूर्णतः घोलकर दें, सूखी गोली कभी न दें।",
			pa: "ਸੁਰੱਖਿਆ: ਹਮੇਸ਼ਾ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਚੰਗੀ ਤਰ੍ਹਾਂ ਘੋਲ ਕੇ ਹੀ ਦਿਓ।"
		}
	},
	{
		id: "age_child",
		ageLabel: {
			en: "Children (2–12 yrs)",
			hi: "बच्चे (2–12 वर्ष)",
			pa: "ਬੱਚੇ (2–12 ਸਾਲ)"
		},
		saltIds: [
			"calc-phos",
			"ferr-phos",
			"kali-phos"
		],
		guidance: {
			en: "Supports growth, focus & minor seasonal resilience alongside balanced diet.",
			hi: "विकास, पढ़ाई एकाग्रता व मौसमी सहनशक्ति में सहायक।",
			pa: "ਵਾਧੇ, ਪੜ੍ਹਾਈ ਤੇ ਮੌਸਮੀ ਤੰਦਰੁਸਤੀ ਲਈ ਸਹਾਇਕ।"
		}
	},
	{
		id: "age_teen",
		ageLabel: {
			en: "Teenagers (13–19 yrs)",
			hi: "किशोर (13–19 वर्ष)",
			pa: "ਕਿਸ਼ੋਰ (13–19 ਸਾਲ)"
		},
		saltIds: [
			"kali-phos",
			"nat-phos",
			"mag-phos"
		],
		guidance: {
			en: "Balances study load, skin/acidity shifts & muscle cramps.",
			hi: "अध्ययन तनाव, एसिडिटी व मांसपेशी ऐंठन में सहायक।",
			pa: "ਪੜ੍ਹਾਈ ਦੇ ਤਣਾਅ, ਐਸਿਡਿਟੀ ਤੇ ਕੜਵੱਲ ਵਿੱਚ ਸਹਾਇਕ।"
		}
	},
	{
		id: "age_adult",
		ageLabel: {
			en: "Adults (20–60 yrs)",
			hi: "वयस्क (20–60 वर्ष)",
			pa: "ਬਾਲਗ (20–60 ਸਾਲ)"
		},
		saltIds: [
			"nat-mur",
			"nat-sulph",
			"kali-phos"
		],
		guidance: {
			en: "Supports hydration, liver metabolism & modern work-stress recovery.",
			hi: "जल संतुलन, लिवर पाचन व कार्य तनाव संतुलन।",
			pa: "ਪਾਣੀ ਸੰਤੁਲਨ, ਜਿਗਰ ਤੇ ਕੰਮ ਦੇ ਤਣਾਅ ਲਈ।"
		}
	},
	{
		id: "age_elder",
		ageLabel: {
			en: "Elderly (60+ yrs)",
			hi: "वरिष्ठ नागरिक (60+ वर्ष)",
			pa: "ਬਜ਼ੁਰਗ (60+ ਸਾਲ)"
		},
		saltIds: [
			"calc-fluor",
			"silicea",
			"mag-phos"
		],
		guidance: {
			en: "Gentle tissue elasticity, deep resilience & cramp comfort (check meds with doctor).",
			hi: "ऊतक लचीलापन, शक्ति व ऐंठन में आराम (दवा डॉक्टर से मिलाएं)।",
			pa: "ਲਚਕ, ਮਜ਼ਬੂਤੀ ਤੇ ਕੜਵੱਲ ਤੋਂ ਆਰਾਮ (ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਨਾਲ)।"
		}
	}
];
var SEASONS_SALTS_GUIDE = [
	{
		id: "s_winter",
		season: {
			en: "Winter",
			hi: "शीत ऋतु (सर्दियां)",
			pa: "ਸਰਦੀਆਂ"
		},
		saltIds: [
			"calc-fluor",
			"calc-phos",
			"silicea"
		],
		focus: {
			en: "Joints, warmth & deep immunity",
			hi: "जोड़, गर्माहट व आंतरिक बल",
			pa: "ਜੋੜ ਤੇ ਅੰਦਰੂਨੀ ਮਜ਼ਬੂਤੀ"
		}
	},
	{
		id: "s_spring",
		season: {
			en: "Spring",
			hi: "वसंत ऋतु",
			pa: "ਬਸੰਤ"
		},
		saltIds: [
			"nat-sulph",
			"calc-sulph",
			"kali-sulph"
		],
		focus: {
			en: "Seasonal cleansing & fresh skin breathing",
			hi: "ऋतु शुद्धि व त्वचा नवजीवन",
			pa: "ਸਫਾਈ ਤੇ ਚਮੜੀ"
		}
	},
	{
		id: "s_summer",
		season: {
			en: "Summer",
			hi: "ग्रीष्म ऋतु (गर्मियां)",
			pa: "ਗਰਮੀਆਂ"
		},
		saltIds: [
			"nat-mur",
			"ferr-phos",
			"nat-phos"
		],
		focus: {
			en: "Hydration, cooling oxygenation & acidity",
			hi: "जल संतुलन, शीतलता व एसिडिटी",
			pa: "ਪਾਣੀ ਸੰਤੁਲਨ ਤੇ ਠੰਢਕ"
		}
	},
	{
		id: "s_monsoon",
		season: {
			en: "Monsoon",
			hi: "वर्षा ऋतु (मानसून)",
			pa: "ਬਰਸਾਤ"
		},
		saltIds: [
			"kali-mur",
			"kali-sulph",
			"mag-phos"
		],
		focus: {
			en: "Damp mucus care & nerve/muscle ease",
			hi: "नमी में कफ व ऐंठन देखभाल",
			pa: "ਨਮੀ ਵਿੱਚ ਬਲਗਮ ਤੇ ਕੜਵੱਲ"
		}
	},
	{
		id: "s_autumn",
		season: {
			en: "Autumn",
			hi: "शरद ऋतु",
			pa: "ਪਤਝੜ"
		},
		saltIds: [
			"nat-phos",
			"kali-phos",
			"silicea"
		],
		focus: {
			en: "Acidity transition, calm nerves & skin",
			hi: "पाचन, स्नायु व त्वचा संतुलन",
			pa: "ਪਾਚਨ, ਨਸਾਂ ਤੇ ਚਮੜੀ"
		}
	},
	{
		id: "s_all",
		season: {
			en: "All Seasons",
			hi: "सभी ऋतुएं",
			pa: "ਸਾਰੀਆਂ ਰੁੱਤਾਂ"
		},
		saltIds: [
			"kali-phos",
			"mag-phos",
			"silicea"
		],
		focus: {
			en: "Year-round calm, ease & structural support",
			hi: "वर्षभर शांत मन व आधार सहारा",
			pa: "ਸਾਰਾ ਸਾਲ ਸ਼ਾਂਤੀ ਤੇ ਮਜ਼ਬੂਤੀ"
		}
	}
];
var MODERN_LIFESTYLE_PATTERNS = [
	{
		id: "ml_screen",
		pattern: {
			en: "Mobile / Screen Fatigue",
			hi: "मोबाइल / स्क्रीन थकान",
			pa: "ਮੋਬਾਈਲ / ਸਕ੍ਰੀਨ ਥਕਾਵਟ"
		},
		saltIds: ["kali-phos"],
		tip: {
			en: "20-20-20 eye break + screen-free hour before bed.",
			hi: "हर 20 मिनट पर आंखों को आराम व सोने से 1 घंटा पूर्व फोन बंद।",
			pa: "ਅੱਖਾਂ ਨੂੰ ਆਰਾਮ ਤੇ ਸੌਣ ਤੋਂ ਪਹਿਲਾਂ ਫੋਨ ਬੰਦ।"
		}
	},
	{
		id: "ml_exam",
		pattern: {
			en: "Exam Stress / Mental Overload",
			hi: "परीक्षा तनाव / मानसिक भार",
			pa: "ਪ੍ਰੀਖਿਆ ਤਣਾਅ"
		},
		saltIds: ["kali-phos", "calc-phos"],
		tip: {
			en: "Short focused blocks + steady sleep.",
			hi: "नियमित विश्राम व पूरी नींद।",
			pa: "ਪੂਰੀ ਨੀਂਦ ਤੇ ਛੋਟੇ ਬ੍ਰੇਕ।"
		}
	},
	{
		id: "ml_sleep",
		pattern: {
			en: "Poor Sleep / Insomnia",
			hi: "खराब नींद / अनिद्रा",
			pa: "ਨੀਂਦ ਦੀ ਕਮੀ"
		},
		saltIds: ["kali-phos", "mag-phos"],
		tip: {
			en: "Dim lights & calm breathing at night.",
			hi: "धीमी रोशनी व शांत श्वास।",
			pa: "ਸ਼ਾਂਤ ਸਾਹ ਤੇ ਹਨੇਰਾ ਕਮਰਾ।"
		}
	},
	{
		id: "ml_acid",
		pattern: {
			en: "Acidity / Fast Food",
			hi: "एसिडिटी / फास्ट फूड",
			pa: "ਐਸਿਡਿਟੀ / ਫਾਸਟ ਫੂਡ"
		},
		saltIds: ["nat-phos"],
		tip: {
			en: "Check chest pain immediately in ER if severe.",
			hi: "गंभीर सीने के दर्द को गैस न समझें।",
			pa: "ਛਾਤੀ ਦੇ ਦਰਦ ਨੂੰ ਗੈਸ ਨਾ ਸਮਝੋ।"
		}
	},
	{
		id: "ml_poll",
		pattern: {
			en: "Pollution / Detox Support",
			hi: "प्रदूषण / शुद्धि सहयोग",
			pa: "ਪ੍ਰਦੂਸ਼ਣ / ਸਫਾਈ"
		},
		saltIds: ["calc-sulph", "nat-sulph"],
		tip: {
			en: "Warm fluids, masks in heavy smog & fresh greens.",
			hi: "गुनगुना जल, स्वच्छ हवा व हरी सब्जियां।",
			pa: "ਕੋਸਾ ਪਾਣੀ ਤੇ ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ।"
		}
	},
	{
		id: "ml_sed",
		pattern: {
			en: "Sedentary Lifestyle",
			hi: "बैठकर काम (Sedentary)",
			pa: "ਬੈਠ ਕੇ ਕੰਮ"
		},
		saltIds: ["nat-sulph", "mag-phos"],
		tip: {
			en: "Stand & stretch 5 minutes every hour.",
			hi: "हर घंटे 5 मिनट उठकर टहलें।",
			pa: "ਹਰ ਘੰਟੇ 5 ਮਿੰਟ ਤੁਰੋ।"
		}
	},
	{
		id: "ml_gym",
		pattern: {
			en: "Gym / Physical Recovery",
			hi: "जिम / शारीरिक रिकवरी",
			pa: "ਜਿੰਮ / ਰਿਕਵਰੀ"
		},
		saltIds: ["calc-phos", "mag-phos"],
		tip: {
			en: "Hydrate with minerals & warm stretching.",
			hi: "पर्याप्त जल व हल्की स्ट्रेचिंग।",
			pa: "ਪਾਣੀ ਤੇ ਹਲਕੀ ਸਟ੍ਰੈਚਿੰਗ।"
		}
	},
	{
		id: "ml_imm",
		pattern: {
			en: "Frequent Colds / Low Immunity",
			hi: "बार-बार जुकाम / कम रोग-प्रतिरोध",
			pa: "ਵਾਰ-ਵਾਰ ਜ਼ੁਕਾਮ"
		},
		saltIds: ["silicea", "ferr-phos"],
		tip: {
			en: "Warm nutrition, rest & medical eval if persistent.",
			hi: "लगातार रहने पर डॉक्टर से जांच कराएं।",
			pa: "ਲਗਾਤਾਰ ਰਹਿਣ ਤੇ ਡਾਕਟਰੀ ਜਾਂਚ ਕਰਾਓ।"
		}
	},
	{
		id: "ml_joint",
		pattern: {
			en: "Joint Stiffness / Ligament Weakness",
			hi: "जोड़ों की जकड़न / स्नायु कमजोरी",
			pa: "ਜੋੜਾਂ ਦੀ ਜਕੜਨ"
		},
		saltIds: ["calc-fluor"],
		tip: {
			en: "Gentle mobility & warm compress.",
			hi: "हल्का व्यायाम व गर्म सिकाई।",
			pa: "ਹਲਕੀ ਕਸਰਤ ਤੇ ਗਰਮ ਸਿਕਾਈ।"
		}
	},
	{
		id: "ml_burn",
		pattern: {
			en: "Emotional Burnout",
			hi: "भावनात्मक थकान (Burnout)",
			pa: "ਭਾਵਨਾਤਮਕ ਥਕਾਵਟ"
		},
		saltIds: ["kali-phos", "nat-mur"],
		tip: {
			en: "Pause, breathe, share gently & seek support.",
			hi: "विश्राम लें व अपनों से मन हल्का करें।",
			pa: "ਆਰਾਮ ਕਰੋ ਤੇ ਮਨ ਹਲਕਾ ਕਰੋ।"
		}
	}
];
var DIGITAL_REELS_ADDICTION_REPERTORY = [
	{
		id: "dr_scroll",
		pattern: {
			en: "Constant screen craving / mobile scrolling",
			hi: "बार-बार मोबाइल/रील्स स्क्रॉल करने की तलब",
			pa: "ਵਾਰ-ਵਾਰ ਫੋਨ/ਰੀਲਜ਼ ਦੇਖਣ ਦੀ ਤਲਬ"
		},
		saltIds: ["kali-phos"],
		tip: {
			en: "Replace mindless loops with 5-min breathwork.",
			hi: "5 मिनट गहरी श्वास व फोन दूर रखें।",
			pa: "5 ਮਿੰਟ ਡੂੰਘਾ ਸਾਹ ਤੇ ਫੋਨ ਦੂਰ ਰੱਖੋ।"
		}
	},
	{
		id: "dr_exhaust",
		pattern: {
			en: "Mental exhaustion after scrolling",
			hi: "स्क्रॉलिंग के बाद दिमागी थकान",
			pa: "ਸਕ੍ਰੋਲਿੰਗ ਤੋਂ ਬਾਅਦ ਦਿਮਾਗੀ ਥਕਾਵਟ"
		},
		saltIds: ["kali-phos"],
		tip: {
			en: "Rest eyes outdoors in natural daylight.",
			hi: "प्राकृतिक प्रकाश में बाहर थोड़ा टहलें।",
			pa: "ਕੁਦਰਤੀ ਰੌਸ਼ਨੀ ਵਿੱਚ ਥੋੜ੍ਹਾ ਤੁਰੋ।"
		}
	},
	{
		id: "dr_restless",
		pattern: {
			en: "Restlessness without phone",
			hi: "फोन न होने पर बेचैनी",
			pa: "ਫੋਨ ਬਿਨਾਂ ਬੇਚੈਨੀ"
		},
		saltIds: ["mag-phos"],
		tip: {
			en: "Try calming tea & warm foot soak.",
			hi: "गुनगुना जल व मन को शांत संगीत।",
			pa: "ਕੋਸਾ ਪਾਣੀ ਤੇ ਸ਼ਾਂਤ ਮਾਹੌਲ।"
		}
	},
	{
		id: "dr_focus",
		pattern: {
			en: "Poor concentration / short attention span",
			hi: "एकाग्रता की कमी व ध्यान भटकना",
			pa: "ਇਕਾਗਰਤਾ ਦੀ ਘਾਟ"
		},
		saltIds: ["kali-phos", "calc-phos"],
		tip: {
			en: "Single-task reading on paper 15 min daily.",
			hi: "प्रतिदिन 15 मिनट कागज पर पढ़ें।",
			pa: "ਰੋਜ਼ 15 ਮਿੰਟ ਕਿਤਾਬ ਪੜ੍ਹੋ।"
		}
	},
	{
		id: "dr_sleep",
		pattern: {
			en: "Sleep disturbance from late-night screens",
			hi: "देर रात स्क्रीन से नींद खराब होना",
			pa: "ਦੇਰ ਰਾਤ ਸਕ੍ਰੀਨ ਨਾਲ ਨੀਂਦ ਖਰਾਬ"
		},
		saltIds: ["kali-phos"],
		tip: {
			en: "Charge phone outside the bedroom.",
			hi: "फोन बिस्तर से दूर चार्ज पर लगाएं।",
			pa: "ਫੋਨ ਬਿਸਤਰੇ ਤੋਂ ਦੂਰ ਰੱਖੋ।"
		}
	},
	{
		id: "dr_gaming",
		pattern: {
			en: "Gaming craving / binge-watching / notifications",
			hi: "गेमिंग, बिंज-वॉच व नोटिफिकेशन चेक करना",
			pa: "ਗੇਮਿੰਗ ਤੇ ਨੋਟੀਫਿਕੇਸ਼ਨ ਦੀ ਆਦਤ"
		},
		saltIds: ["kali-phos"],
		tip: {
			en: "Mute non-essential alerts.",
			hi: "गैर-जरूरी अलर्ट बंद रखें।",
			pa: "ਗੈਰ-ਜ਼ਰੂਰੀ ਅਲਰਟ ਬੰਦ ਕਰੋ।"
		}
	},
	{
		id: "dr_validation",
		pattern: {
			en: "Social media validation craving",
			hi: "सोशल मीडिया लाइक/मान्यता की चाह",
			pa: "ਸੋਸ਼ਲ ਮੀਡੀਆ ਲਾਈਕਸ ਦੀ ਚਾਹ"
		},
		saltIds: ["kali-phos"],
		tip: {
			en: "Anchor self-worth in quiet seva & real bonds.",
			hi: "असली रिश्तों व शांत सेवा में संतोष पाएं।",
			pa: "ਅਸਲੀ ਰਿਸ਼ਤਿਆਂ ਤੇ ਸੇਵਾ ਵਿੱਚ ਖੁਸ਼ੀ ਲੱਭੋ।"
		}
	},
	{
		id: "dr_shop",
		pattern: {
			en: "Online shopping compulsion",
			hi: "बार-बार ऑनलाइन शॉपिंग की आदत",
			pa: "ਆਨਲਾਈਨ ਸ਼ਾਪਿੰਗ ਦੀ ਆਦਤ"
		},
		saltIds: ["kali-phos", "nat-mur"],
		tip: {
			en: "Use a 24-hour cooling pause before buying.",
			hi: "खरीदने से पहले 24 घंटे रुककर सोचें।",
			pa: "ਖਰੀਦਣ ਤੋਂ ਪਹਿਲਾਂ 24 ਘੰਟੇ ਰੁਕੋ।"
		}
	},
	{
		id: "dr_junk",
		pattern: {
			en: "Junk food + screen binge combo",
			hi: "स्क्रीन के साथ जंक फूड खाने की आदत",
			pa: "ਸਕ੍ਰੀਨ ਨਾਲ ਜੰਕ ਫੂਡ ਦੀ ਆਦਤ"
		},
		saltIds: ["nat-phos", "kali-phos"],
		tip: {
			en: "Eat meals screen-free & mindfully.",
			hi: "भोजन बिना फोन के शांत बैठकर करें।",
			pa: "ਖਾਣਾ ਬਿਨਾਂ ਫੋਨ ਦੇ ਖਾਓ।"
		}
	}
];
var EXTENDED_CRAVINGS_BATCH3 = [
	{
		id: "ec_banana",
		craving: {
			en: "Bananas",
			hi: "केला (Bananas)",
			pa: "ਕੇਲੇ"
		},
		saltIds: ["kali-phos"],
		meaning: {
			en: "Often linked with nervous exhaustion & gentle energy need",
			hi: "स्नायु थकान व सहज ऊर्जा की मांग से जुड़ा",
			pa: "ਨਸਾਂ ਦੀ ਥਕਾਵਟ ਤੇ ਊਰਜਾ ਦੀ ਲੋੜ"
		}
	},
	{
		id: "ec_ice",
		craving: {
			en: "Ice chewing / Craving Ice",
			hi: "बर्फ चबाना / बर्फ की तीव्र इच्छा",
			pa: "ਬਰਫ਼ ਚਬਾਉਣਾ / ਬਰਫ਼ ਦੀ ਇੱਛਾ"
		},
		saltIds: ["ferr-phos"],
		meaning: {
			en: "May reflect iron deficiency / pagophagia pattern",
			hi: "आयरन की कमी / एनीमिया का संकेत हो सकता है",
			pa: "ਆਇਰਨ ਦੀ ਕਮੀ ਦਾ ਸੰਕੇਤ ਹੋ ਸਕਦਾ ਹੈ"
		},
		safetyFlag: {
			en: "Mandatory Medical Check: Test Hemoglobin / Ferritin (Anemia) with a doctor.",
			hi: "अनिवार्य डॉक्टरी जांच: हीमोग्लोबिन / आयरन (एनीमिया) अवश्य जांचें।",
			pa: "ਲਾਜ਼ਮੀ ਡਾਕਟਰੀ ਜਾਂਚ: ਹੀਮੋਗਲੋਬਿਨ / ਆਇਰਨ ਟੈਸਟ ਕਰਵਾਓ।"
		}
	},
	{
		id: "ec_hot",
		craving: {
			en: "Hot drinks / Very hot foods",
			hi: "गर्म पेय / बहुत गर्म भोजन",
			pa: "ਗਰਮ ਪੀਣ ਵਾਲੇ ਪਦਾਰਥ"
		},
		saltIds: ["mag-phos"],
		meaning: {
			en: "Spasms & chills relieved by warmth",
			hi: "गर्माहट से शांत होने वाली ऐंठन",
			pa: "ਗਰਮਾਹਟ ਨਾਲ ਆਰਾਮ ਪਾਉਣ ਵਾਲੀ ਕੜਵੱਲ"
		}
	},
	{
		id: "ec_bitter",
		craving: {
			en: "Bitter foods",
			hi: "कड़वा भोजन (Bitter)",
			pa: "ਕੌੜਾ ਭੋਜਨ"
		},
		saltIds: ["nat-sulph"],
		meaning: {
			en: "Liver / digestive sluggishness tendency",
			hi: "लिवर व पित्त पाचन सुस्ती से जुड़ा",
			pa: "ਜਿਗਰ ਤੇ ਪਾਚਨ ਸੁਸਤੀ ਨਾਲ ਸਬੰਧਤ"
		}
	},
	{
		id: "ec_pungent",
		craving: {
			en: "Pungent foods",
			hi: "तीखा/चरपरा भोजन",
			pa: "ਤਿੱਖਾ ਭੋਜਨ"
		},
		saltIds: ["kali-sulph"],
		meaning: {
			en: "Congestive / sluggish surface states",
			hi: "अवरोध व जमे हुए कफ की अवस्था",
			pa: "ਰੁਕਾਵਟ ਤੇ ਜੰਮੇ ਬਲਗਮ ਦੀ ਅਵਸਥਾ"
		}
	},
	{
		id: "ec_bread",
		craving: {
			en: "Bread / Heavy Starch",
			hi: "ब्रेड / स्टार्चयुक्त भोजन",
			pa: "ਬ੍ਰੈਡ / ਸਟਾਰਚ ਭੋਜਨ"
		},
		saltIds: ["nat-phos"],
		meaning: {
			en: "Acid-alkaline imbalance pattern",
			hi: "अम्ल-क्षार असंतुलन संकेत",
			pa: "ਐਸਿਡ-ਖਾਰ ਅਸੰਤੁਲਨ"
		}
	},
	{
		id: "ec_vcold",
		craving: {
			en: "Very cold foods / Iced drinks",
			hi: "बहुत ठंडा भोजन / कोल्ड ड्रिंक्स",
			pa: "ਬਹੁਤ ਠੰਢਾ ਭੋਜਨ"
		},
		saltIds: ["ferr-phos", "silicea"],
		meaning: {
			en: "Internal heat or reactive constitutional state",
			hi: "भीतरी ताप या संवेदनशील प्रकृति",
			pa: "ਅੰਦਰੂਨੀ ਗਰਮੀ ਜਾਂ ਸੰਵੇਦਨਸ਼ੀਲਤਾ"
		}
	},
	{
		id: "ec_smoked",
		craving: {
			en: "Smoked / Salty savory foods",
			hi: "स्मोक्ड / नमकीन स्वादिष्ट भोजन",
			pa: "ਸਮੋਕਡ / ਨਮਕੀਨ ਭੋਜਨ"
		},
		saltIds: ["calc-phos", "nat-sulph"],
		meaning: {
			en: "Mineral craving / digestive transition (follow BP salt limit)",
			hi: "खनिज चाह (हाई BP में नमक सीमा का पालन करें)",
			pa: "ਖਣਿਜ ਦੀ ਚਾਹ (ਹਾਈ BP ਵਿੱਚ ਨਮਕ ਘੱਟ ਰੱਖੋ)"
		}
	}
];
var FUNCTIONAL_5_SALT_GROUPS = [
	{
		id: "fg_struct",
		title: {
			en: "1. Structural Salts",
			hi: "१. संरचनात्मक लवण",
			pa: "1. ਢਾਂਚਾਗਤ ਲੂਣ"
		},
		saltIds: ["calc-fluor", "calc-phos"],
		role: {
			en: "Bones, teeth, veins & elastic fascia",
			hi: "हड्डियां, दांत, नसें व लचीलापन",
			pa: "ਹੱਡੀਆਂ, ਦੰਦ ਤੇ ਲਚਕ"
		}
	},
	{
		id: "fg_blood",
		title: {
			en: "2. Blood & Oxygen Salts",
			hi: "२. रक्त एवं ऑक्सीजन लवण",
			pa: "2. ਖੂਨ ਤੇ ਆਕਸੀਜਨ ਲੂਣ"
		},
		saltIds: ["ferr-phos", "kali-mur"],
		role: {
			en: "First & second stage inflammatory response",
			hi: "प्रथम व द्वितीय चरण रक्षा",
			pa: "ਪਹਿਲਾ ਤੇ ਦੂਜਾ ਪੜਾਅ ਸੁਰੱਖਿਆ"
		}
	},
	{
		id: "fg_nerve",
		title: {
			en: "3. Nervous System Salts",
			hi: "३. स्नायु तंत्र लवण",
			pa: "3. ਨਸ ਪ੍ਰਣਾਲੀ ਲੂਣ"
		},
		saltIds: ["kali-phos", "mag-phos"],
		role: {
			en: "Brain calm, sleep & anti-spasm ease",
			hi: "मस्तिष्क शांति, नींद व ऐंठन मुक्ति",
			pa: "ਦਿਮਾਗੀ ਸ਼ਾਂਤੀ, ਨੀਂਦ ਤੇ ਕੜਵੱਲ"
		}
	},
	{
		id: "fg_meta",
		title: {
			en: "4. Metabolic & Fluid Salts",
			hi: "४. चयापचय एवं जल लवण",
			pa: "4. ਮੈਟਾਬੋਲਿਜ਼ਮ ਤੇ ਪਾਣੀ ਲੂਣ"
		},
		saltIds: [
			"kali-sulph",
			"nat-mur",
			"nat-phos"
		],
		role: {
			en: "Skin oxygen, water & acid balance",
			hi: "त्वचा ऑक्सीजन, जल व अम्ल संतुलन",
			pa: "ਚਮੜੀ, ਪਾਣੀ ਤੇ ਐਸਿਡ ਸੰਤੁਲਨ"
		}
	},
	{
		id: "fg_detox",
		title: {
			en: "5. Detox & Repair Salts",
			hi: "५. शुद्धि एवं पुनर्निर्माण लवण",
			pa: "5. ਸਫਾਈ ਤੇ ਮੁਰੰਮਤ ਲੂਣ"
		},
		saltIds: [
			"calc-sulph",
			"nat-sulph",
			"silicea"
		],
		role: {
			en: "Liver drainage, skin clearing & deep strength",
			hi: "लिवर शुद्धि, त्वचा सफाई व आंतरिक बल",
			pa: "ਜਿਗਰ ਸਫਾਈ, ਚਮੜੀ ਤੇ ਮਜ਼ਬੂਤੀ"
		}
	}
];
var BIOPLASMA_NOTE = {
	en: "Bioplasma (All 12 Tissue Salts — BC-28 / Combination): Referenced educationally for general mineral replenishment, overlapping seasonal signs, or when a single dominant salt is unclear. Not a substitute for medical diagnosis.",
	hi: "बायोप्लाज्मा (सभी 12 टिश्यू सॉल्ट्स का योग — BC-28): सामान्य रखरखाव, मिले-जुले मौसमी लक्षणों या जब एक मुख्य लवण स्पष्ट न हो तब शैक्षिक संदर्भ के रूप में चर्चित।",
	pa: "ਬਾਇਓਪਲਾਜ਼ਮਾ (ਸਾਰੇ 12 ਟਿਸ਼ੂ ਸਾਲਟ — BC-28): ਆਮ ਸੰਭਾਲ ਜਾਂ ਮਿਲੇ-ਜੁਲੇ ਮੌਸਮੀ ਲੱਛਣਾਂ ਲਈ ਸਿੱਖਿਆਤਮਕ ਸੰਦਰਭ।"
};
var HOT_8_MAG_PHOS_NOTE = {
	en: "“Hot 8” Traditional Method (Mag Phos): Traditionally dissolving 4 tablets of Mag Phos 6X in warm water and sipping slowly for gentle cramp comfort (~10–15 min). Seek immediate ER care for severe abdominal pain, chest pain, or high fever!",
	hi: "“हॉट 8” पारंपरिक विधि (Mag Phos): हल्की ऐंठन में पारंपरिक रूप से Mag Phos 6X की 4 गोलियां गुनगुने पानी में घोलकर धीरे-धीरे घूंट-घूंट पिएं। तेज़ पेट दर्द, सीने में दर्द या बुखार में तुरंत अस्पताल जाएं!",
	pa: "“ਹੌਟ 8” ਤਰੀਕਾ (Mag Phos): ਹਲਕੀ ਕੜਵੱਲ ਵਿੱਚ 4 ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਹੌਲੀ-ਹੌਲੀ ਪੀਓ। ਤੇਜ਼ ਪੇਟ ਜਾਂ ਛਾਤੀ ਦੇ ਦਰਦ ਵਿੱਚ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ!"
};
var GOLDEN_MEMORY_LINE = {
	en: "Golden Memory Line: “Elasticity grows, detox cleanses, inflammation starts, white discharges settle, nerves strengthen, oxygen circulates, spasms relax, water balances, acids neutralize, liver drains, and silica strengthens.”",
	hi: "सुनहरी स्मरण पंक्ति: “लचीलापन बढ़े, पोषण बने, शुद्धि हो, सूजन थमे, सफेद कफ घटे, नसें मजबूत हों, ऑक्सीजन बहे, ऐंठन शांत हो, जल संतुलित रहे, अम्ल शांत हो, लिवर साफ रहे और सिलीशिया आधार दे।”",
	pa: "ਸੁਨਹਿਰੀ ਯਾਦਦਾਸ਼ਤ ਲਾਈਨ: “ਲਚਕ ਵਧੇ, ਪੋਸ਼ਣ ਬਣੇ, ਸਫਾਈ ਹੋਵੇ, ਸੋਜ ਰੁਕੇ, ਚਿੱਟਾ ਬਲਗਮ ਘਟੇ, ਨਸਾਂ ਮਜ਼ਬੂਤ ਹੋਣ, ਆਕਸੀਜਨ ਵਹੇ, ਕੜਵੱਲ ਸ਼ਾਂਤ ਹੋਵੇ, ਪਾਣੀ ਤੇ ਐਸਿਡ ਸੰਤੁਲਿਤ ਰਹਿਣ, ਜਿਗਰ ਸਾਫ਼ ਹੋਵੇ ਅਤੇ ਸਿਲੀਸ਼ੀਆ ਮਜ਼ਬੂਤੀ ਦੇਵੇ।”"
};
//#endregion
export { TRITURATION_AND_DOSING as A, PREGNANCY_MONTH_GUIDES as B, YIN_YANG_DEFICIENCY_GUIDE as C, CAREY_SPECTRUM_GUIDE as D, BIOCHEMIC_HISTORY as E, FIVE_ELEMENTS_HERBS_DATA as F, QUICK_PAIR_COMBINATIONS as H, FOUR_STAGE_SYSTEM as I, MIND_MAP_MNEMONICS as L, VERIFIED_SOURCE_AUDIT as M, formatHistoryReplyText as N, CHEMICAL_GROUPS as O, DAILY_REGIMEN_8_SLOTS as P, PRACTICAL_DECISION_STEPS as R, SIX_HEALING_SOUNDS as S, YIN_YANG_MASTER_PRINCIPLE as T, SACRED_HOLISTIC_VERSE as U, PRIVATE_CHART_KNOWLEDGE_SLOTS as V, WEEKLY_ROTATION_SCHEDULE as W, SADHAK_SUTRA_QUICK as _, EXTENDED_CRAVINGS_BATCH3 as a, SEVEN_GOLDEN_HABITS as b, FUNCTIONAL_5_SALT_GROUPS as c, INNER_SMILE_5_STEPS as d, JEEVAN_GHADI_24H_CLOCK as f, MORNING_POWER_7_STEPS as g, MODERN_LIFESTYLE_PATTERNS as h, EMOTION_TRANSFORM_MAP as i, VERIFIED_QUIZ_QUESTIONS as j, NEW_ERA_COMBINATIONS as k, GOLDEN_MEMORY_LINE as l, MIND_MEMORY_FORMULA as m, BIOPLASMA_NOTE as n, EXTRA_KABIR_DOHAS_4 as o, JEEVAN_GHADI_DISCLAIMER as p, DIGITAL_REELS_ADDICTION_REPERTORY as r, FOOD_WISDOM_PRINCIPLE as s, AGE_GROUP_SALTS_GUIDE as t, HOT_8_MAG_PHOS_NOTE as u, SALT_SPIRITUAL_KABIR_MAP as v, YIN_YANG_FIXED_PAIRS as w, SIX_DAILY_MICRO_ACTIONS as x, SEASONS_SALTS_GUIDE as y, PRACTICAL_HOUSEHOLD_KITS as z };

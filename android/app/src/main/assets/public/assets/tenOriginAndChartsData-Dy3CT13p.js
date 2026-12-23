//#region src/data/tenOriginAndChartsData.ts
var YIN_YANG_NATURE_KEY = {
	yin: {
		en: "YIN — Still, structural, foundational, and nourishing energy.",
		hi: "YIN — स्थिर, संरचनात्मक, आधार देने वाली व पोषक ऊर्जा।",
		pa: "YIN — ਸਥਿਰ, ਢਾਂਚਾਗਤ ਅਤੇ ਪੋਸ਼ਣ ਦੇਣ ਵਾਲੀ ਊਰਜਾ।"
	},
	yang: {
		en: "YANG — Dynamic, active, warming, and transformative energy.",
		hi: "YANG — गतिशील, सक्रिय, ऊष्म व परिवर्तनशील ऊर्जा।",
		pa: "YANG — ਗਤੀਸ਼ੀਲ, ਸਰਗਰਮ ਅਤੇ ਬਦਲਾਅ ਲਿਆਉਣ ਵਾਲੀ ਊਰਜਾ।"
	},
	balanced: {
		en: "BALANCED (YIN / YANG) — Harmonizing renewal and integrative equilibrium.",
		hi: "BALANCED (YIN / YANG) — दोनों ऊर्जाओं का समन्वय, शुद्धि व आत्मिक संतुलन।",
		pa: "BALANCED (YIN / YANG) — ਦੋਹਾਂ ਊਰਜਾਵਾਂ ਦਾ ਸੁਮੇਲ ਤੇ ਸੰਤੁਲਨ।"
	}
};
var TEN_ORIGIN_THEORY_STAGES = [
	{
		stage: 1,
		code: "ORIGIN",
		title: {
			en: "1. Origin (Root Cause)",
			hi: "1. Origin (मूल कारण)",
			pa: "1. Origin (ਮੂਲ ਕਾਰਨ)"
		},
		tamMeaning: {
			en: "Deepest root cause & seed form",
			hi: "सबसे मूल कारण, बीज रूप",
			pa: "ਸਭ ਤੋਂ ਮੂਲ ਕਾਰਨ, ਬੀਜ ਰੂਪ"
		},
		primaryQuality: {
			en: "Pure potential, primal seed strength, root of creation",
			hi: "संभावना, बीज, आद्य शक्ति, सारी सृष्टि का मूल",
			pa: "ਸੰਭਾਵਨਾ, ਬੀਜ ਤੇ ਆਦਿ ਸ਼ਕਤੀ"
		},
		nature: "yin",
		natureLabel: {
			en: "YIN (Still Seed)",
			hi: "YIN (शुद्ध संभावना, स्थिर बीज)",
			pa: "YIN (ਸਥਿਰ ਬੀਜ)"
		},
		saltIds: ["silicea"],
		matchReason: {
			en: "Silicea represents deep-level structural integrity, latent strength, and root seed energy.",
			hi: "Silicea गहरे स्तर की संरचना, छिपी हुई शक्ति और मूल बीज ऊर्जा का प्रतिनिधित्व करता है।",
			pa: "Silicea ਡੂੰਘੀ ਢਾਂਚਾਗਤ ਮਜ਼ਬੂਤੀ ਅਤੇ ਮੂਲ ਬੀਜ ਊਰਜਾ ਦਾ ਪ੍ਰਤੀਕ ਹੈ।"
		}
	},
	{
		stage: 2,
		code: "ENERGY",
		title: {
			en: "2. Energy (Prana)",
			hi: "2. Energy (ऊर्जा)",
			pa: "2. Energy (ਊਰਜਾ)"
		},
		tamMeaning: {
			en: "Life energy & vital spark",
			hi: "जीवन ऊर्जा, प्राण शक्ति",
			pa: "ਜੀਵਨ ਊਰਜਾ, ਪ੍ਰਾਣ ਸ਼ਕਤੀ"
		},
		primaryQuality: {
			en: "Activation, onset of motion, dynamic flow",
			hi: "सक्रियता, गति की शुरुआत, ऊर्जा का प्रवाह",
			pa: "ਸਰਗਰਮੀ ਅਤੇ ਊਰਜਾ ਦਾ ਪ੍ਰਵਾਹ"
		},
		nature: "yang",
		natureLabel: {
			en: "YANG (Dynamic Energy)",
			hi: "YANG (गतिशील ऊर्जा)",
			pa: "YANG (ਗਤੀਸ਼ੀਲ ਊਰਜਾ)"
		},
		saltIds: ["kali-phos"],
		matchReason: {
			en: "Kali Phos elevates mental and nerve vitality, awakening dynamic life force.",
			hi: "Kali Phos मानसिक और तंत्रिका ऊर्जा को बढ़ाता है, जीवन शक्ति को सक्रिय करता है।",
			pa: "Kali Phos ਦਿਮਾਗੀ ਤੇ ਨਸਾਂ ਦੀ ਊਰਜਾ ਵਧਾ ਕੇ ਜੀਵਨ ਸ਼ਕਤੀ ਜਗਾਉਂਦਾ ਹੈ।"
		}
	},
	{
		stage: 3,
		code: "CLOUD",
		title: {
			en: "3. Cloud (Condensation)",
			hi: "3. Cloud (बादल)",
			pa: "3. Cloud (ਬੱਦਲ)"
		},
		tamMeaning: {
			en: "Gathering of energy prior to form",
			hi: "ऊर्जा का संघनन, रूप बनने की अवस्था",
			pa: "ਊਰਜਾ ਦਾ ਇਕੱਠੇ ਹੋਣਾ ਤੇ ਰੂਪ ਦੀ ਤਿਆਰੀ"
		},
		primaryQuality: {
			en: "Condensation, readiness from unmanifest to manifest",
			hi: "संघनन, अव्यक्त से व्यक्त होने की तैयारी, संभावनाओं का समूह",
			pa: "ਅਣਦਿਸਦੇ ਤੋਂ ਦਿਸਣਯੋਗ ਬਣਨ ਦੀ ਤਿਆਰੀ"
		},
		nature: "yin",
		natureLabel: {
			en: "YIN (Condensation)",
			hi: "YIN (संघनन, अव्यक्त से व्यक्त की ओर)",
			pa: "YIN (ਸੰਘਣਤਾ)"
		},
		saltIds: ["calc-phos"],
		matchReason: {
			en: "Calcarea Phos symbolizes readiness for growth and tissue building, like moisture gathering in clouds.",
			hi: "Calcarea Phos विकास, वृद्धि और संरचना बनाने की तैयारी का प्रतीक है, जैसे बादल में जल संघनित होता है।",
			pa: "Calcarea Phos ਵਿਕਾਸ ਤੇ ਢਾਂਚਾ ਨਿਰਮਾਣ ਦੀ ਤਿਆਰੀ ਦਾ ਪ੍ਰਤੀਕ ਹੈ।"
		}
	},
	{
		stage: 4,
		code: "RAIN",
		title: {
			en: "4. Rain (Nourishment)",
			hi: "4. Rain (वर्षा)",
			pa: "4. Rain (ਵਰਖਾ)"
		},
		tamMeaning: {
			en: "Descent of energy as nourishing rain",
			hi: "ऊर्जा का अवतरण, पोषण की वर्षा",
			pa: "ਪੋਸ਼ਣ ਦੀ ਵਰਖਾ"
		},
		primaryQuality: {
			en: "Nourishment, supply, grounding vitality to earth",
			hi: "पोषण, पोषण की आपूर्ति, ऊर्जा का धरती पर गिरना",
			pa: "ਪੋਸ਼ਣ ਤੇ ਨਮੀ ਦੀ ਸਪਲਾਈ"
		},
		nature: "yin",
		natureLabel: {
			en: "YIN (Nourishing)",
			hi: "YIN (पोषण देने वाला)",
			pa: "YIN (ਪੋਸ਼ਣ ਦੇਣ ਵਾਲਾ)"
		},
		saltIds: ["nat-mur", "kali-mur"],
		matchReason: {
			en: "Natrum Mur distributes water & nourishment; Kali Mur nourishes cells and clears fibrin, like rain watering earth.",
			hi: "Natrum Mur जल संतुलन और पोषण धारण करता है। Kali Mur कोशिकाओं को पोषण पहुँचाता है, जैसे वर्षा पृथ्वी को सींचती है।",
			pa: "Natrum Mur ਪਾਣੀ ਸੰਤੁਲਨ ਰੱਖਦਾ ਹੈ ਅਤੇ Kali Mur ਸੈੱਲਾਂ ਨੂੰ ਪੋਸ਼ਣ ਦਿੰਦਾ ਹੈ।"
		}
	},
	{
		stage: 5,
		code: "GROWTH",
		title: {
			en: "5. Growth (Expansion)",
			hi: "5. Growth (विकास)",
			pa: "5. Growth (ਵਿਕਾਸ)"
		},
		tamMeaning: {
			en: "Sprouting & start of visible growth",
			hi: "अंकुरण, वृद्धि की शुरुआत",
			pa: "ਪੁੰਗਰਨਾ ਤੇ ਵਾਧੇ ਦੀ ਸ਼ੁਰੂਆਤ"
		},
		primaryQuality: {
			en: "Development, structural building, expansion of life",
			hi: "विकास, बढ़ना, संरचना बनना, जीवन का विस्तार",
			pa: "ਵਾਧਾ ਤੇ ਜੀਵਨ ਦਾ ਫੈਲਾਅ"
		},
		nature: "balanced",
		natureLabel: {
			en: "YIN / YANG (Integrated Growth)",
			hi: "YIN / YANG (विकास में दोनों का समावेश)",
			pa: "YIN / YANG (ਦੋਹਾਂ ਦਾ ਮੇਲ)"
		},
		saltIds: ["calc-phos", "calc-fluor"],
		matchReason: {
			en: "Calcarea Phos drives active growth while Calcarea Fluor supplies elasticity and stability for balanced development.",
			hi: "Calcarea Phos विकास की गति देता है। Calcarea Fluor ऊतक की लोच और स्थिरता देता है, ताकि वृद्धि स्वस्थ और संतुलित रहे।",
			pa: "Calcarea Phos ਵਾਧਾ ਦਿੰਦਾ ਹੈ ਤੇ Calcarea Fluor ਲਚਕ ਤੇ ਸਥਿਰਤਾ ਦਿੰਦਾ ਹੈ।"
		}
	},
	{
		stage: 6,
		code: "SUN",
		title: {
			en: "6. Sun (Radiant Warmth)",
			hi: "6. Sun (सूर्य)",
			pa: "6. Sun (ਸੂਰਜ)"
		},
		tamMeaning: {
			en: "Light, warmth & expansion of awareness",
			hi: "प्रकाश, गर्मी, चेतना का प्रसार",
			pa: "ਚਾਨਣ, ਗਰਮੀ ਤੇ ਚੇਤਨਾ ਦਾ ਫੈਲਾਅ"
		},
		primaryQuality: {
			en: "Illuminating, energizing, warming & awakening life",
			hi: "प्रकाश देना, ऊर्जा देना, जीवन को गरमाहट और जागरूकता देना",
			pa: "ਰੋਸ਼ਨੀ, ਊਰਜਾ ਤੇ ਗਰਮਾਹਟ ਦੇਣਾ"
		},
		nature: "yang",
		natureLabel: {
			en: "YANG (Light & Heat)",
			hi: "YANG (प्रकाश, गर्मी, सक्रियता)",
			pa: "YANG (ਚਾਨਣ ਤੇ ਗਰਮੀ)"
		},
		saltIds: ["ferr-phos"],
		matchReason: {
			en: "Ferrum Phos delivers warmth, oxygenation, and active vitality via the blood, like the sun energizing life.",
			hi: "Ferrum Phos रक्त और ऑक्सीजन के माध्यम से जीवन में ऊष्मा, लालिमा और सक्रियता लाता है, जैसे सूर्य जीवन को ऊर्जा देता है।",
			pa: "Ferrum Phos ਖੂਨ ਤੇ ਆਕਸੀਜਨ ਰਾਹੀਂ ਸਰੀਰ ਵਿੱਚ ਗਰਮੀ ਤੇ ਊਰਜਾ ਲਿਆਉਂਦਾ ਹੈ।"
		}
	},
	{
		stage: 7,
		code: "MOUNTAIN",
		title: {
			en: "7. Mountain (Foundation)",
			hi: "7. Mountain (पर्वत)",
			pa: "7. Mountain (ਪਹਾੜ)"
		},
		tamMeaning: {
			en: "Stability, foundation & structural form",
			hi: "स्थिरता, आधार, संरचना का निर्माण",
			pa: "ਸਥਿਰਤਾ ਤੇ ਆਧਾਰ ਨਿਰਮਾਣ"
		},
		primaryQuality: {
			en: "Strength, endurance, steadfastness & form",
			hi: "मजबूती, स्थायित्व, आधार बनना, ऊर्जा का रूप देना",
			pa: "ਮਜ਼ਬੂਤੀ ਤੇ ਟਿਕਾਊਪਣ"
		},
		nature: "yin",
		natureLabel: {
			en: "YIN (Stability & Form)",
			hi: "YIN (स्थिरता और संरचना)",
			pa: "YIN (ਸਥਿਰਤਾ ਤੇ ਢਾਂਚਾ)"
		},
		saltIds: ["calc-fluor"],
		matchReason: {
			en: "Calcarea Fluor provides resilient strength, elasticity, and structural steadiness like an unmoving mountain.",
			hi: "Calcarea Fluor ऊतकों को मजबूती, लोच और स्थिरता देता है, जैसे पर्वत स्थिर और अचल होता है।",
			pa: "Calcarea Fluor ਟਿਸ਼ੂਆਂ ਨੂੰ ਪਹਾੜ ਵਾਂਗ ਮਜ਼ਬੂਤੀ ਤੇ ਲਚਕ ਦਿੰਦਾ ਹੈ।"
		}
	},
	{
		stage: 8,
		code: "RIVER",
		title: {
			en: "8. River (Flow & Drainage)",
			hi: "8. River (नदी)",
			pa: "8. River (ਦਰਿਆ)"
		},
		tamMeaning: {
			en: "Flow, circulation & forward movement",
			hi: "प्रवाह, संचरण, जीवन का बहाव",
			pa: "ਪ੍ਰਵਾਹ ਤੇ ਜੀਵਨ ਦਾ ਵਹਾਅ"
		},
		primaryQuality: {
			en: "Circulation, nutrient flow, drainage & mobility",
			hi: "प्रवाह, संचार, पोषक तत्वों का वितरण, गतिशीलता",
			pa: "ਸੰਚਾਰ, ਨਿਕਾਸ ਤੇ ਗਤੀਸ਼ੀਲਤਾ"
		},
		nature: "yang",
		natureLabel: {
			en: "YANG (Flow & Motion)",
			hi: "YANG (प्रवाह और गमन)",
			pa: "YANG (ਵਹਾਅ ਤੇ ਗਤੀ)"
		},
		saltIds: ["nat-sulph"],
		matchReason: {
			en: "Natrum Sulph regulates water, bile, and elimination flow, clearing excess like a flowing river.",
			hi: "Natrum Sulph जल और पित्त/निष्कासन क्रिया का प्रवाह संतुलित करता है, जैसे नदी सब कुछ बहा कर ले जाती है।",
			pa: "Natrum Sulph ਪਾਣੀ ਤੇ ਪਿੱਤ ਦੇ ਵਹਾਅ ਨੂੰ ਦਰਿਆ ਵਾਂਗ ਸੰਤੁਲਿਤ ਰੱਖਦਾ ਹੈ।"
		}
	},
	{
		stage: 9,
		code: "OCEAN",
		title: {
			en: "9. Ocean (Depth & Equilibrium)",
			hi: "9. Ocean (समुद्र)",
			pa: "9. Ocean (ਸਮੁੰਦਰ)"
		},
		tamMeaning: {
			en: "Vastness, depth, storage & calm balance",
			hi: "विशालता, गहराई, संग्रह और संतुलन",
			pa: "ਡੂੰਘਾਈ, ਸੰਗ੍ਰਹਿ ਤੇ ਸੰਤੁਲਨ"
		},
		primaryQuality: {
			en: "Depth, mineral reserve, soothing containment",
			hi: "गहराई, भंडारण, खनिज संतुलन, असीम पोषण",
			pa: "ਖਣਿਜ ਸੰਤੁਲਨ ਤੇ ਡੂੰਘੀ ਸ਼ਾਂਤੀ"
		},
		nature: "yin",
		natureLabel: {
			en: "YIN (Depth & Reserve)",
			hi: "YIN (गहराई और संग्रह)",
			pa: "YIN (ਡੂੰਘਾਈ ਤੇ ਸੰਗ੍ਰਹਿ)"
		},
		saltIds: ["mag-phos"],
		matchReason: {
			en: "Magnesia Phos reaches deeply to calm spasms, pain, and tension, holding balance like the vast ocean.",
			hi: "Magnesia Phos गहराई में जाकर ऐंठन, दर्द और असंतुलन को शांत करता है, जैसे समुद्र सबको धारण करता है।",
			pa: "Magnesia Phos ਡੂੰਘਾਈ ਵਿੱਚ ਜਾ ਕੇ ਦਰਦ ਤੇ ਕੜਵੱਲ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।"
		}
	},
	{
		stage: 10,
		code: "ATMA",
		title: {
			en: "10. Atma (Pure Renewal)",
			hi: "10. Atma (आत्मा)",
			pa: "10. Atma (ਆਤਮਾ)"
		},
		tamMeaning: {
			en: "Consciousness, soul & supreme essence",
			hi: "चेतना, आत्मा, परम सार",
			pa: "ਚੇਤਨਾ, ਆਤਮਾ ਤੇ ਪਰਮ ਸਾਰ"
		},
		primaryQuality: {
			en: "Integration, renewal, purity & inner awakening",
			hi: "एकीकरण, पुनर्जीवन, शुद्धता, आत्मिक जागरण",
			pa: "ਏਕੀਕਰਨ, ਸ਼ੁੱਧਤਾ ਤੇ ਨਵੀਨੀਕਰਨ"
		},
		nature: "balanced",
		natureLabel: {
			en: "YIN / YANG (BALANCED)",
			hi: "YIN / YANG (आत्मिक संतुलन)",
			pa: "YIN / YANG (ਸੰਤੁਲਿਤ)"
		},
		saltIds: ["kali-sulph", "calc-sulph"],
		matchReason: {
			en: "Kali Sulph supports final purification & cellular renewal; Calcarea Sulph completes deep healing & restoration.",
			hi: "Kali Sulph अंतिम शुद्धिकरण और कोशिकीय पुनर्नवीनीकरण करता है। Calcarea Sulph दीर्घकालिक उपचार और पुनर्निर्माण कर शरीर को आत्मिक संतुलन की ओर ले जाता है।",
			pa: "Kali Sulph ਅੰਤਿਮ ਸਫਾਈ ਤੇ Calcarea Sulph ਡੂੰਘੇ ਇਲਾਜ ਰਾਹੀਂ ਸੰਤੁਲਨ ਲਿਆਉਂਦਾ ਹੈ।"
		}
	}
];
var GOLDEN_CRAVING_FORMULA = [
	{
		step: "1",
		en: "Craving = Clue",
		hi: "इच्छा = संकेत",
		pa: "ਇੱਛਾ = ਸੰਕੇਤ"
	},
	{
		step: "2",
		en: "Tongue = Confirmation",
		hi: "जीभ = पुष्टि",
		pa: "ਜੀਭ = ਪੁਸ਼ਟੀ"
	},
	{
		step: "3",
		en: "Mind Symptoms = Direction",
		hi: "मानसिक लक्षण = दिशा",
		pa: "ਮਾਨਸਿਕ ਲੱਛਣ = ਦਿਸ਼ਾ"
	},
	{
		step: "4",
		en: "Physical Symptoms = Evidence",
		hi: "शारीरिक लक्षण = प्रमाण",
		pa: "ਸਰੀਰਕ ਲੱਛਣ = ਸਬੂਤ"
	},
	{
		step: "5",
		en: "Modalities = Refinement",
		hi: "किससे बढ़ता/घटता = सूक्ष्म चयन",
		pa: "ਵਾਧਾ/ਘਾਟਾ = ਸੂਖਮ ਚੋਣ"
	},
	{
		step: "6",
		en: "Totality = Final Remedy",
		hi: "सम्पूर्ण लक्षण = अंतिम चयन",
		pa: "ਪੂਰੇ ਲੱਛਣ = ਅੰਤਿਮ ਚੋਣ"
	}
];
var MASTER_CRAVINGS_CATEGORIES = [
	{
		id: "fast_food",
		title: {
			en: "Fast Food Cravings",
			hi: "फास्ट फूड की इच्छा",
			pa: "ਫਾਸਟ ਫੂਡ ਦੀ ਇੱਛਾ"
		},
		items: [
			{
				id: "cr_pizza",
				item: {
					en: "Pizza",
					hi: "पिज़्ज़ा",
					pa: "ਪੀਜ਼ਾ"
				},
				saltIds: ["nat-phos"],
				dosha: "kapha_pitta"
			},
			{
				id: "cr_burger",
				item: {
					en: "Burger",
					hi: "बर्गर",
					pa: "ਬਰਗਰ"
				},
				saltIds: ["nat-phos"],
				dosha: "kapha_pitta"
			},
			{
				id: "cr_momos",
				item: {
					en: "Momos / Dumplings",
					hi: "मोमोज़",
					pa: "ਮੋਮੋਜ਼"
				},
				saltIds: ["nat-phos"],
				dosha: "kapha_pitta"
			},
			{
				id: "cr_noodles",
				item: {
					en: "Noodles",
					hi: "नूडल्स",
					pa: "ਨੂਡਲਜ਼"
				},
				saltIds: ["nat-phos"],
				dosha: "kapha"
			},
			{
				id: "cr_bakery",
				item: {
					en: "Bakery Items",
					hi: "बेकरी आइटम",
					pa: "ਬੇਕਰੀ ਵਸਤਾਂ"
				},
				saltIds: ["nat-phos"],
				dosha: "kapha"
			},
			{
				id: "cr_bread",
				item: {
					en: "Bread",
					hi: "ब्रेड",
					pa: "ਬ੍ਰੈੱਡ"
				},
				saltIds: ["nat-phos"],
				dosha: "kapha"
			},
			{
				id: "cr_street",
				item: {
					en: "Street Food (Chaat/Pakodi)",
					hi: "चाट-पकौड़ी (स्ट्रीट फूड)",
					pa: "ਚਾਟ-ਪਕੌੜੇ"
				},
				saltIds: ["nat-phos"],
				dosha: "kapha_pitta"
			},
			{
				id: "cr_junk",
				item: {
					en: "Junk Food (General)",
					hi: "जंक फूड",
					pa: "ਜੰਕ ਫੂਡ"
				},
				saltIds: ["nat-phos"],
				dosha: "kapha_pitta"
			}
		]
	},
	{
		id: "dairy_rich",
		title: {
			en: "Dairy & Rich Food",
			hi: "डेयरी व गरिष्ठ भोजन",
			pa: "ਡੇਅਰੀ ਤੇ ਭਾਰੀ ਭੋਜਨ"
		},
		items: [
			{
				id: "cr_cheese",
				item: {
					en: "Cheese",
					hi: "चीज़",
					pa: "ਚੀਜ਼"
				},
				saltIds: ["nat-phos"],
				dosha: "kapha"
			},
			{
				id: "cr_milk",
				item: {
					en: "Milk",
					hi: "दूध",
					pa: "ਦੁੱਧ"
				},
				saltIds: ["calc-phos"],
				dosha: "kapha"
			},
			{
				id: "cr_butter",
				item: {
					en: "Butter",
					hi: "मक्खन",
					pa: "ਮੱਖਣ"
				},
				saltIds: ["kali-mur"],
				dosha: "kapha_pitta"
			},
			{
				id: "cr_cream",
				item: {
					en: "Cream / Malai",
					hi: "मलाई",
					pa: "ਮਲਾਈ"
				},
				saltIds: ["kali-mur"],
				dosha: "kapha"
			},
			{
				id: "cr_fatty",
				item: {
					en: "Fatty / Rich Foods",
					hi: "वसायुक्त भोजन",
					pa: "ਚਰਬੀ ਵਾਲਾ ਭੋਜਨ"
				},
				saltIds: ["kali-mur"],
				dosha: "kapha_pitta"
			}
		]
	},
	{
		id: "sweet",
		title: {
			en: "Sweet Cravings",
			hi: "मीठे की इच्छा",
			pa: "ਮਿੱਠੇ ਦੀ ਇੱਛਾ"
		},
		items: [
			{
				id: "cr_chocolate",
				item: {
					en: "Chocolate",
					hi: "चॉकलेट",
					pa: "ਚੌਕਲੇਟ"
				},
				saltIds: ["kali-phos", "mag-phos"],
				dosha: "pitta"
			},
			{
				id: "cr_sweets",
				item: {
					en: "Sweets (Mithai)",
					hi: "मिठाई",
					pa: "ਮਿਠਾਈ"
				},
				saltIds: ["calc-phos", "nat-phos"],
				dosha: "kapha_pitta"
			},
			{
				id: "cr_sugar",
				item: {
					en: "Sugar",
					hi: "चीनी",
					pa: "ਖੰਡ"
				},
				saltIds: ["calc-phos"],
				dosha: "kapha"
			},
			{
				id: "cr_sweet_sour",
				item: {
					en: "Sweet & Sour Mix",
					hi: "मीठा-खट्टा भोजन",
					pa: "ਮਿੱਠਾ-ਖੱਟਾ ਭੋਜਨ"
				},
				saltIds: ["nat-phos"],
				dosha: "kapha_pitta"
			}
		]
	},
	{
		id: "salty",
		title: {
			en: "Salty Cravings",
			hi: "नमकीन की इच्छा",
			pa: "ਨਮਕੀਨ ਦੀ ਇੱਛਾ"
		},
		items: [
			{
				id: "cr_salt",
				item: {
					en: "Table Salt",
					hi: "नमक",
					pa: "ਲੂਣ"
				},
				saltIds: ["nat-mur"],
				dosha: "vata"
			},
			{
				id: "cr_chips",
				item: {
					en: "Chips / Crisps",
					hi: "चिप्स",
					pa: "ਚਿਪਸ"
				},
				saltIds: ["nat-mur"],
				dosha: "vata"
			},
			{
				id: "cr_pickles",
				item: {
					en: "Pickles (Achar)",
					hi: "अचार",
					pa: "ਅਚਾਰ"
				},
				saltIds: ["nat-mur"],
				dosha: "vata"
			},
			{
				id: "cr_burnt",
				item: {
					en: "Burnt / Charred Food",
					hi: "जला हुआ भोजन",
					pa: "ਸੜਿਆ ਹੋਇਆ ਭੋਜਨ"
				},
				saltIds: ["nat-mur"],
				dosha: "pitta"
			}
		]
	},
	{
		id: "sour",
		title: {
			en: "Sour Cravings",
			hi: "खट्टी चीज़ों की इच्छा",
			pa: "ਖੱਟੀਆਂ ਚੀਜ਼ਾਂ ਦੀ ਇੱਛਾ"
		},
		items: [
			{
				id: "cr_lemon",
				item: {
					en: "Lemon",
					hi: "नींबू",
					pa: "ਨਿੰਬੂ"
				},
				saltIds: ["nat-phos"],
				dosha: "pitta"
			},
			{
				id: "cr_sour",
				item: {
					en: "Sour Foods",
					hi: "खट्टी चीज़ें",
					pa: "ਖੱਟੀਆਂ ਚੀਜ਼ਾਂ"
				},
				saltIds: ["nat-phos"],
				dosha: "pitta"
			},
			{
				id: "cr_vinegar",
				item: {
					en: "Vinegar",
					hi: "सिरका",
					pa: "ਸਿਰਕਾ"
				},
				saltIds: ["nat-phos"],
				dosha: "pitta"
			},
			{
				id: "cr_fermented",
				item: {
					en: "Fermented Foods",
					hi: "खमीरयुक्त भोजन",
					pa: "ਖਮੀਰੀ ਭੋਜਨ"
				},
				saltIds: ["nat-phos"],
				dosha: "kapha_pitta"
			}
		]
	},
	{
		id: "spicy_fried",
		title: {
			en: "Spicy & Fried Food",
			hi: "मसालेदार व तला भोजन",
			pa: "ਮਸਾਲੇਦਾਰ ਤੇ ਤਲਿਆ ਭੋਜਨ"
		},
		items: [{
			id: "cr_spicy",
			item: {
				en: "Spicy Foods",
				hi: "मसालेदार भोजन",
				pa: "ਮਸਾਲੇਦਾਰ ਭੋਜਨ"
			},
			saltIds: ["kali-sulph", "calc-sulph"],
			dosha: "pitta"
		}, {
			id: "cr_fried",
			item: {
				en: "Fried Foods",
				hi: "तला-भुना भोजन",
				pa: "ਤਲਿਆ-ਭੁੰਨਿਆ ਭੋਜਨ"
			},
			saltIds: ["kali-sulph"],
			dosha: "kapha_pitta"
		}]
	},
	{
		id: "stimulant",
		title: {
			en: "Stimulant Cravings",
			hi: "उत्तेजक पेय की इच्छा",
			pa: "ਉਤੇਜਕ ਪੀਣ ਦੀ ਇੱਛਾ"
		},
		items: [
			{
				id: "cr_tea",
				item: {
					en: "Tea (Chai)",
					hi: "चाय",
					pa: "ਚਾਹ"
				},
				saltIds: ["kali-phos"],
				dosha: "vata"
			},
			{
				id: "cr_coffee",
				item: {
					en: "Coffee",
					hi: "कॉफी",
					pa: "ਕੌਫੀ"
				},
				saltIds: ["kali-phos"],
				dosha: "vata"
			},
			{
				id: "cr_energy",
				item: {
					en: "Energy Drinks",
					hi: "एनर्जी ड्रिंक",
					pa: "ਐਨਰਜੀ ਡ੍ਰਿੰਕ"
				},
				saltIds: ["kali-phos"],
				dosha: "pitta"
			}
		]
	},
	{
		id: "cold_drinks",
		title: {
			en: "Cold Drink Cravings",
			hi: "ठंडे पेय की इच्छा",
			pa: "ਠੰਢੇ ਪੇਅ ਦੀ ਇੱਛਾ"
		},
		items: [
			{
				id: "cr_icecream",
				item: {
					en: "Ice Cream",
					hi: "आइसक्रीम",
					pa: "ਆਈਸਕ੍ਰੀਮ"
				},
				saltIds: ["ferr-phos", "nat-sulph"],
				dosha: "pitta"
			},
			{
				id: "cr_cold_drink",
				item: {
					en: "Cold Drinks",
					hi: "ठंडे पेय",
					pa: "ਠੰਢੇ ਪੇਅ"
				},
				saltIds: ["ferr-phos", "nat-sulph"],
				dosha: "pitta"
			},
			{
				id: "cr_soft_drink",
				item: {
					en: "Soft Drinks",
					hi: "सॉफ्ट ड्रिंक",
					pa: "ਸੌਫਟ ਡ੍ਰਿੰਕ"
				},
				saltIds: ["nat-sulph"],
				dosha: "pitta"
			},
			{
				id: "cr_sweet_cold",
				item: {
					en: "Sweet Cold Drinks",
					hi: "मीठे ठंडे पेय",
					pa: "ਮਿੱਠੇ ਠੰਢੇ ਪੇਅ"
				},
				saltIds: ["nat-sulph"],
				dosha: "kapha_pitta"
			},
			{
				id: "cr_very_cold_water",
				item: {
					en: "Very Cold Water",
					hi: "बहुत ठंडा पानी",
					pa: "ਬਹੁਤ ਠੰਢਾ ਪਾਣੀ"
				},
				saltIds: ["ferr-phos"],
				dosha: "pitta"
			}
		]
	},
	{
		id: "nutrition",
		title: {
			en: "Nutrition Cravings",
			hi: "पोषण संबंधी इच्छाएं",
			pa: "ਪੋਸ਼ਣ ਸਬੰਧੀ ਇੱਛਾਵਾਂ"
		},
		items: [
			{
				id: "cr_eggs",
				item: {
					en: "Eggs",
					hi: "अंडे",
					pa: "ਆਂਡੇ"
				},
				saltIds: ["calc-phos"],
				dosha: "vata"
			},
			{
				id: "cr_meat",
				item: {
					en: "Meat / High Protein",
					hi: "प्रोटीन / मांस",
					pa: "ਪ੍ਰੋਟੀਨ / ਮਾਸ"
				},
				saltIds: ["calc-phos"],
				dosha: "vata"
			},
			{
				id: "cr_rice",
				item: {
					en: "Rice",
					hi: "चावल",
					pa: "ਚੌਲ"
				},
				saltIds: ["calc-phos"],
				dosha: "kapha"
			},
			{
				id: "cr_nuts",
				item: {
					en: "Nuts",
					hi: "मेवे",
					pa: "ਸੁੱਕੇ ਮੇਵੇ"
				},
				saltIds: ["calc-phos"],
				dosha: "vata"
			}
		]
	},
	{
		id: "emotional",
		title: {
			en: "Emotional Cravings",
			hi: "भावनात्मक भोजन इच्छा",
			pa: "ਭਾਵਨਾਤਮਕ ਭੋਜਨ ਇੱਛਾ"
		},
		items: [
			{
				id: "cr_emo_eat",
				item: {
					en: "Emotional Eating",
					hi: "भावनात्मक भोजन",
					pa: "ਭਾਵਨਾਤਮਕ ਖਾਣਾ"
				},
				saltIds: ["kali-phos"],
				dosha: "vata"
			},
			{
				id: "cr_stress_eat",
				item: {
					en: "Stress Eating",
					hi: "तनाव में भोजन",
					pa: "ਤਣਾਅ ਵਿੱਚ ਖਾਣਾ"
				},
				saltIds: ["kali-phos"],
				dosha: "vata"
			},
			{
				id: "cr_midnight",
				item: {
					en: "Midnight Cravings",
					hi: "रात्रि भोजन इच्छा",
					pa: "ਅੱਧੀ ਰਾਤ ਖਾਣ ਦੀ ਇੱਛਾ"
				},
				saltIds: ["kali-phos"],
				dosha: "vata"
			},
			{
				id: "cr_snacking",
				item: {
					en: "Repeated Snacking",
					hi: "बार-बार कुछ खाना",
					pa: "ਵਾਰ-ਵਾਰ ਖਾਣਾ"
				},
				saltIds: ["calc-phos"],
				dosha: "vata"
			}
		]
	},
	{
		id: "special",
		title: {
			en: "Special / Odd Cravings (Pica Check)",
			hi: "विशेष / अखाद्य इच्छाएं",
			pa: "ਖ਼ਾਸ / ਅਸਾਧਾਰਨ ਇੱਛਾਵਾਂ"
		},
		items: [
			{
				id: "cr_crunchy",
				item: {
					en: "Crunchy Foods",
					hi: "कुरकुरा भोजन",
					pa: "ਕੁਰਕੁਰਾ ਭੋਜਨ"
				},
				saltIds: ["calc-fluor"],
				dosha: "vata"
			},
			{
				id: "cr_smoky",
				item: {
					en: "Smoky Flavours",
					hi: "धुएं वाला स्वाद",
					pa: "ਧੂੰਏਂ ਵਾਲਾ ਸਵਾਦ"
				},
				saltIds: ["nat-sulph"],
				dosha: "pitta"
			},
			{
				id: "cr_excess_water",
				item: {
					en: "Excess Water (check diabetes too)",
					hi: "बार-बार पानी पीना (शुगर भी जांचें)",
					pa: "ਵਾਰ-ਵਾਰ ਪਾਣੀ ਪੀਣਾ (ਸ਼ੂਗਰ ਵੀ ਜਾਂਚੋ)"
				},
				saltIds: ["nat-mur"],
				dosha: "pitta"
			},
			{
				id: "cr_chalk",
				item: {
					en: "Chalk / Clay (consult doctor for iron/anemia)",
					hi: "मिट्टी, चॉक खाना (एनीमिया जांच अवश्य कराएं)",
					pa: "ਮਿੱਟੀ/ਚਾਕ ਖਾਣਾ (ਡਾਕਟਰੀ ਜਾਂਚ ਕਰਵਾਓ)"
				},
				saltIds: ["silicea"],
				dosha: "vata"
			},
			{
				id: "cr_indigestible",
				item: {
					en: "Indigestible Things (medical review required)",
					hi: "अखाद्य वस्तुएं (चिकित्सक परामर्श आवश्यक)",
					pa: "ਨਾ-ਖਾਣਯੋਗ ਚੀਜ਼ਾਂ (ਡਾਕਟਰੀ ਸਲਾਹ ਲਓ)"
				},
				saltIds: ["silicea"],
				dosha: "vata"
			}
		]
	}
];
var CRAVING_TONGUE_CONFIRMATION = [
	{
		clue: {
			en: "White Coating",
			hi: "सफेद परत",
			pa: "ਚਿੱਟੀ ਪਰਤ"
		},
		saltId: "kali-mur"
	},
	{
		clue: {
			en: "Yellow Coating",
			hi: "पीली परत",
			pa: "ਪੀਲੀ ਪਰਤ"
		},
		saltId: "kali-sulph"
	},
	{
		clue: {
			en: "Golden Creamy Coat",
			hi: "सुनहरी मलाई जैसी परत",
			pa: "ਸੁਨਹਿਰੀ ਮਲਾਈ ਵਰਗੀ ਪਰਤ"
		},
		saltId: "nat-phos"
	},
	{
		clue: {
			en: "Red Tongue",
			hi: "लाल जीभ",
			pa: "ਲਾਲ ਜੀਭ"
		},
		saltId: "ferr-phos"
	},
	{
		clue: {
			en: "Dry Tongue",
			hi: "सूखी जीभ",
			pa: "ਸੁੱਕੀ ਜੀਭ"
		},
		saltId: "nat-mur"
	},
	{
		clue: {
			en: "Pale Clean Tongue",
			hi: "फीकी साफ जीभ",
			pa: "ਫਿੱਕੀ ਸਾਫ਼ ਜੀਭ"
		},
		saltId: "calc-phos"
	}
];
var CRAVING_MIND_DIRECTION = [
	{
		clue: {
			en: "Anxiety",
			hi: "चिंता",
			pa: "ਚਿੰਤਾ"
		},
		saltId: "kali-phos"
	},
	{
		clue: {
			en: "Overthinking",
			hi: "अत्यधिक सोच",
			pa: "ਬਹੁਤ ਜ਼ਿਆਦਾ ਸੋਚਣਾ"
		},
		saltId: "kali-phos"
	},
	{
		clue: {
			en: "Silent Grief",
			hi: "दबा हुआ दुःख",
			pa: "ਦੱਬਿਆ ਹੋਇਆ ਦੁੱਖ"
		},
		saltId: "nat-mur"
	},
	{
		clue: {
			en: "Irritability",
			hi: "चिड़चिड़ापन",
			pa: "ਚਿੜਚਿੜਾਪਨ"
		},
		saltId: "mag-phos"
	},
	{
		clue: {
			en: "Lack of Confidence",
			hi: "आत्मविश्वास की कमी",
			pa: "ਆਤਮ-ਵਿਸ਼ਵਾਸ ਦੀ ਕਮੀ"
		},
		saltId: "silicea"
	},
	{
		clue: {
			en: "Dissatisfaction",
			hi: "असंतोष",
			pa: "ਅਸੰਤੁਸ਼ਟੀ"
		},
		saltId: "calc-phos"
	},
	{
		clue: {
			en: "Damp Weather Depression",
			hi: "नमी में उदासी",
			pa: "ਨਮੀ ਵਿੱਚ ਉਦਾਸੀ"
		},
		saltId: "nat-sulph"
	}
];
var CRAVING_CLINICAL_CASES = [
	{
		id: "cc_1",
		title: {
			en: "Case 1: Fast Food + Acidity",
			hi: "केस 1: पिज़्ज़ा + एसिडिटी",
			pa: "ਕੇਸ 1: ਪੀਜ਼ਾ + ਐਸਿਡਿਟੀ"
		},
		pattern: {
			en: "Pizza craving + acidity + gas + sour belching",
			hi: "पिज़्ज़ा इच्छा + एसिडिटी + गैस + खट्टी डकार",
			pa: "ਪੀਜ਼ਾ ਇੱਛਾ + ਐਸਿਡਿਟੀ + ਗੈਸ + ਖੱਟੇ ਡਕਾਰ"
		},
		saltId: "nat-phos",
		potency: "6X"
	},
	{
		id: "cc_2",
		title: {
			en: "Case 2: Craving + Stress",
			hi: "केस 2: इच्छा + मानसिक तनाव",
			pa: "ਕੇਸ 2: ਇੱਛਾ + ਤਣਾਅ"
		},
		pattern: {
			en: "Pizza craving + stress + anxiety + overthinking",
			hi: "पिज़्ज़ा इच्छा + तनाव + चिंता + अधिक विचार",
			pa: "ਪੀਜ਼ਾ ਇੱਛਾ + ਤਣਾਅ + ਚਿੰਤਾ"
		},
		saltId: "kali-phos",
		potency: "6X"
	},
	{
		id: "cc_3",
		title: {
			en: "Case 3: Growing Child",
			hi: "केस 3: बढ़ता हुआ बच्चा",
			pa: "ਕੇਸ 3: ਵਧਦਾ ਹੋਇਆ ਬੱਚਾ"
		},
		pattern: {
			en: "Fast food craving + weakness + growing child",
			hi: "फास्ट फूड इच्छा + कमजोरी + बढ़ता बच्चा",
			pa: "ਫਾਸਟ ਫੂਡ ਇੱਛਾ + ਕਮਜ਼ੋਰੀ + ਵਧਦਾ ਬੱਚਾ"
		},
		saltId: "calc-phos",
		potency: "6X"
	},
	{
		id: "cc_4",
		title: {
			en: "Case 4: Salt + Suppressed Grief",
			hi: "केस 4: नमकीन + दबा हुआ दुःख",
			pa: "ਕੇਸ 4: ਨਮਕੀਨ + ਦੱਬਿਆ ਦੁੱਖ"
		},
		pattern: {
			en: "Salted junk food + dryness + suppressed emotions",
			hi: "नमकीन जंक फूड + रूखापन + दबी भावनाएं",
			pa: "ਨਮਕੀਨ ਭੋਜਨ + ਖੁਸ਼ਕੀ + ਦੱਬੀਆਂ ਭਾਵਨਾਵਾਂ"
		},
		saltId: "nat-mur",
		potency: "6X"
	}
];
var CRAVING_FINAL_REMINDER = {
	en: "Treat the Person, Not the Craving — Craving opens the door, Tongue confirms the path, Mind shows direction, Totality selects the remedy.",
	hi: "व्यक्ति का उपचार करें, केवल इच्छा का नहीं — इच्छा संकेत देती है, जीभ पुष्टि करती है, मन दिशा देता है, सम्पूर्ण लक्षण सही टिश्यू सॉल्ट चुनते हैं।",
	pa: "ਵਿਅਕਤੀ ਦਾ ਇਲਾਜ ਕਰੋ, ਸਿਰਫ਼ ਇੱਛਾ ਦਾ ਨਹੀਂ — ਇੱਛਾ ਸੰਕੇਤ ਹੈ, ਜੀਭ ਪੁਸ਼ਟੀ ਹੈ, ਮਨ ਦਿਸ਼ਾ ਹੈ, ਪੂਰੇ ਲੱਛਣ ਸਹੀ ਟਿਸ਼ੂ ਸਾਲਟ ਚੁਣਦੇ ਹਨ।"
};
var CLINICAL_SUMMARY_12 = {
	"calc-fluor": {
		saltId: "calc-fluor",
		number: 1,
		colorCodeHex: "#1d4ed8",
		colorCodeName: {
			en: "Deep Blue",
			hi: "गहरा नीला",
			pa: "ਗੂੜ੍ਹਾ ਨੀਲਾ"
		},
		memoryKeyword: {
			en: "Fluor = Flexible",
			hi: "लोच (Elasticity)",
			pa: "ਲਚਕ (Flexible)"
		},
		memoryPhrase: {
			en: "Accept what is.",
			hi: "जो होना है, उसे स्वीकार करो।",
			pa: "ਜੋ ਹੋਣਾ ਹੈ, ਉਸ ਨੂੰ ਸਵੀਕਾਰ ਕਰੋ।"
		},
		constitutionalDisorder: {
			en: "Loss of elasticity in tissues, ligaments and blood vessels.",
			hi: "ऊतकों, स्नायुओं और रक्त वाहिकाओं की लोच में कमी।",
			pa: "ਟਿਸ਼ੂਆਂ, ਨਸਾਂ ਅਤੇ ਖੂਨ ਨਾੜੀਆਂ ਦੀ ਲਚਕ ਵਿੱਚ ਕਮੀ।"
		},
		mainOrgans: {
			en: "Elastic tissues, blood vessels, skin, tooth enamel, thyroid gland.",
			hi: "लोचदार ऊतक, रक्त वाहिकाएं, त्वचा, दांतों का इनेमल, थायरॉइड ग्रंथि।",
			pa: "ਲਚਕੀਲੇ ਟਿਸ਼ੂ, ਖੂਨ ਨਾੜੀਆਂ, ਚਮੜੀ, ਦੰਦਾਂ ਦਾ ਇਨੇਮਲ।"
		},
		worseBy: {
			en: "Damp weather",
			hi: "नम मौसम",
			pa: "ਨਮੀ ਵਾਲਾ ਮੌਸਮ"
		},
		betterBy: {
			en: "Heat, massage, rubbing",
			hi: "गर्मी, मालिश, रगड़",
			pa: "ਗਰਮੀ, ਮਾਲਿਸ਼ ਤੇ ਰਗੜ"
		},
		mentalSpiritual: [
			{
				en: "Rigidity",
				hi: "कठोरता",
				pa: "ਸਖ਼ਤੀ / ਕਠੋਰਤਾ"
			},
			{
				en: "Fear of change",
				hi: "परिवर्तन से डर",
				pa: "ਬਦਲਾਅ ਤੋਂ ਡਰ"
			},
			{
				en: "Need for control",
				hi: "नियंत्रण की प्रवृत्ति",
				pa: "ਕੰਟਰੋਲ ਰੱਖਣ ਦੀ ਆਦਤ"
			}
		],
		ayurvedaDhatu: {
			en: "Asthi, Tvak",
			hi: "अस्थि, त्वचा",
			pa: "ਅਸਥੀ, ਚਮੜੀ"
		},
		ayurvedaDosha: {
			en: "Vata–Kapha",
			hi: "वात–कफ",
			pa: "ਵਾਤ–ਕਫ਼"
		},
		oneLineAffirmation: {
			en: "Adapt gently — accept what unfolds.",
			hi: "जो होना है, उसे स्वीकार करो।",
			pa: "ਸਹਿਜਤਾ ਨਾਲ ਬਦਲਾਅ ਸਵੀਕਾਰ ਕਰੋ।"
		},
		faceQuickSigns: {
			en: "Blue lips, raised lines, brownish skin, translucent teeth, cracked lips.",
			hi: "नीले होंठ, उभरी लकीरें, भूरा-काला रंग, पारदर्शी दांत, फटे होंठ।",
			pa: "ਨੀਲੇ ਬੁੱਲ੍ਹ, ਉੱਭਰੀਆਂ ਲਕੀਰਾਂ, ਪਾਰਦਰਸ਼ੀ ਦੰਦ, ਫਟੇ ਬੁੱਲ੍ਹ।"
		},
		panchMahabhuta: {
			en: "Earth + Water",
			hi: "पृथ्वी + जल",
			pa: "ਧਰਤੀ + ਪਾਣੀ"
		}
	},
	"calc-phos": {
		saltId: "calc-phos",
		number: 2,
		colorCodeHex: "#15803d",
		colorCodeName: {
			en: "Forest Green",
			hi: "हरा",
			pa: "ਹਰਾ"
		},
		memoryKeyword: {
			en: "Phos = Power",
			hi: "वृद्धि (Growth)",
			pa: "ਵਾਧਾ (Growth)"
		},
		memoryPhrase: {
			en: "Grow with patience.",
			hi: "धैर्य में बढ़ो, जल्दबाज़ी से नहीं।",
			pa: "ਸਬਰ ਨਾਲ ਵਧੋ, ਜਲਦਬਾਜ਼ੀ ਨਾਲ ਨਹੀਂ।"
		},
		constitutionalDisorder: {
			en: "Poor nutrition of bones, muscles and teeth.",
			hi: "हड्डियों, मांसपेशियों और दांतों का अपर्याप्त पोषण।",
			pa: "ਹੱਡੀਆਂ, ਮਾਸਪੇਸ਼ੀਆਂ ਤੇ ਦੰਦਾਂ ਦਾ ਘੱਟ ਪੋਸ਼ਣ।"
		},
		mainOrgans: {
			en: "Bones, teeth, muscles, cartilage.",
			hi: "हड्डियां, दांत, मांसपेशियां, उपास्थि (Cartilage)।",
			pa: "ਹੱਡੀਆਂ, ਦੰਦ, ਮਾਸਪੇਸ਼ੀਆਂ, ਕਾਰਟੀਲੇਜ।"
		},
		worseBy: {
			en: "Cold and damp weather",
			hi: "ठंड और नमी",
			pa: "ਠੰਢ ਤੇ ਨਮੀ"
		},
		betterBy: {
			en: "Warmth and rest",
			hi: "गर्मी और आराम",
			pa: "ਗਰਮੀ ਤੇ ਆਰਾਮ"
		},
		mentalSpiritual: [
			{
				en: "Impatience",
				hi: "अधीरता",
				pa: "ਬੇਸਬਰੀ"
			},
			{
				en: "Desire for quick results",
				hi: "जल्दी परिणाम की चाह",
				pa: "ਜਲਦੀ ਨਤੀਜੇ ਦੀ ਚਾਹ"
			},
			{
				en: "Worry about future",
				hi: "भविष्य की चिंता",
				pa: "ਭਵਿੱਖ ਦੀ ਚਿੰਤਾ"
			}
		],
		ayurvedaDhatu: {
			en: "Asthi, Majja",
			hi: "अस्थि, मज्जा",
			pa: "ਅਸਥੀ, ਮੱਜਾ"
		},
		ayurvedaDosha: {
			en: "Vata",
			hi: "वात",
			pa: "ਵਾਤ"
		},
		oneLineAffirmation: {
			en: "Grow patiently, not in haste.",
			hi: "धैर्य में बढ़ो, जल्दबाज़ी से नहीं।",
			pa: "ਧੀਰਜ ਨਾਲ ਅੱਗੇ ਵਧੋ।"
		},
		faceQuickSigns: {
			en: "Waxy face, white spots on teeth & nails, waxy eyebrows, small lips.",
			hi: "मोम जैसा चेहरा, दांत व नाखूनों पर सफेद धब्बे, मोमी भौंहें, छोटे होंठ।",
			pa: "ਮੋਮ ਵਰਗਾ ਚਿਹਰਾ, ਦੰਦਾਂ ਤੇ ਨਹੁੰਆਂ ਤੇ ਚਿੱਟੇ ਧੱਬੇ।"
		},
		panchMahabhuta: {
			en: "Earth + Fire",
			hi: "पृथ्वी + अग्नि",
			pa: "ਧਰਤੀ + ਅੱਗ"
		}
	},
	"calc-sulph": {
		saltId: "calc-sulph",
		number: 3,
		colorCodeHex: "#ea580c",
		colorCodeName: {
			en: "Warm Amber Orange",
			hi: "नारंगी",
			pa: "ਸੰਤਰੀ"
		},
		memoryKeyword: {
			en: "Sulph = Cleaning",
			hi: "मवाद और घाव भरना",
			pa: "ਸਫਾਈ (Cleaning)"
		},
		memoryPhrase: {
			en: "Forgive and release.",
			hi: "क्षमा करो और मुक्त हो जाओ।",
			pa: "ਮਾਫ਼ ਕਰੋ ਤੇ ਮੁਕਤ ਹੋ ਜਾਓ।"
		},
		constitutionalDisorder: {
			en: "Tendency toward pus formation and delayed healing.",
			hi: "जहां मवाद बनता हो और घाव भरने में देरी हो।",
			pa: "ਪੀਕ ਬਣਨਾ ਤੇ ਜ਼ਖ਼ਮ ਦੇਰ ਨਾਲ ਭਰਨਾ।"
		},
		mainOrgans: {
			en: "Blood, liver, spleen, mucous membranes.",
			hi: "रक्त, यकृत, प्लीहा, श्लेष्म झिल्ली।",
			pa: "ਖੂਨ, ਜਿਗਰ, ਤਿੱਲੀ ਤੇ ਝਿੱਲੀਆਂ।"
		},
		worseBy: {
			en: "Dampness",
			hi: "नमी",
			pa: "ਨਮੀ"
		},
		betterBy: {
			en: "Warm dry air",
			hi: "गर्म और शुष्क वातावरण",
			pa: "ਗਰਮ ਤੇ ਸੁੱਕੀ ਹਵਾ"
		},
		mentalSpiritual: [
			{
				en: "Holds old griefs",
				hi: "पुराने दुख पकड़ना",
				pa: "ਪੁਰਾਣੇ ਦੁੱਖ ਫੜ ਕੇ ਰੱਖਣਾ"
			},
			{
				en: "Stores complaints",
				hi: "शिकायतें जमा रखना",
				pa: "ਸ਼ਿਕਾਇਤਾਂ ਜਮ੍ਹਾਂ ਰੱਖਣਾ"
			},
			{
				en: "Feeling of heaviness",
				hi: "मन में भारीपन",
				pa: "ਮਨ ਵਿੱਚ ਭਾਰਾਪਣ"
			}
		],
		ayurvedaDhatu: {
			en: "Rakta, Tvak",
			hi: "रक्त, त्वचा",
			pa: "ਖੂਨ, ਚਮੜੀ"
		},
		ayurvedaDosha: {
			en: "Pitta–Kapha",
			hi: "पित्त–कफ",
			pa: "ਪਿੱਤ–ਕਫ਼"
		},
		oneLineAffirmation: {
			en: "Forgive deeply and let go.",
			hi: "क्षमा करो और मुक्त हो जाओ।",
			pa: "ਮਾਫ਼ ਕਰਕੇ ਮਨ ਹਲਕਾ ਕਰੋ।"
		},
		faceQuickSigns: {
			en: "Gypsum-white face, liver spots, large pores, dirty look even after washing.",
			hi: "जिप्सम जैसा सफेद चेहरा, लिवर धब्बे, बड़े रोमछिद्र, साफ करने पर भी गंदा दिखे।",
			pa: "ਜਿਪਸਮ ਵਰਗਾ ਚਿੱਟਾ ਚਿਹਰਾ, ਵੱਡੇ ਰੋਮਛਿਦਰ ਤੇ ਦਾਗ਼।"
		},
		panchMahabhuta: {
			en: "Fire + Water",
			hi: "अग्नि + जल",
			pa: "ਅੱਗ + ਪਾਣੀ"
		}
	},
	"ferr-phos": {
		saltId: "ferr-phos",
		number: 4,
		colorCodeHex: "#dc2626",
		colorCodeName: {
			en: "Crimson Red",
			hi: "लाल",
			pa: "ਲਾਲ"
		},
		memoryKeyword: {
			en: "Ferr = First",
			hi: "सूजन (Inflammation)",
			pa: "ਪਹਿਲਾ ਪੜਾਅ (First)"
		},
		memoryPhrase: {
			en: "Respond calmly, not react.",
			hi: "प्रतिक्रिया नहीं, सहजता चुनो।",
			pa: "ਜਲਦ ਪ੍ਰਤੀਕਿਰਿਆ ਨਹੀਂ, ਸਹਿਜਤਾ ਚੁਣੋ।"
		},
		constitutionalDisorder: {
			en: "First stage of inflammation and fever.",
			hi: "सूजन और बुखार की प्रथम अवस्था।",
			pa: "ਸੋਜ ਤੇ ਬੁਖਾਰ ਦਾ ਪਹਿਲਾ ਪੜਾਅ।"
		},
		mainOrgans: {
			en: "Blood, lungs, heart.",
			hi: "रक्त, फेफड़े, हृदय।",
			pa: "ਖੂਨ, ਫੇਫੜੇ ਤੇ ਦਿਲ।"
		},
		worseBy: {
			en: "Heat, motion",
			hi: "गर्मी, चलना-फिरना",
			pa: "ਗਰਮੀ ਤੇ ਤੁਰਨਾ-ਫਿਰਨਾ"
		},
		betterBy: {
			en: "Cold applications, rest",
			hi: "ठंडी सिकाई, आराम",
			pa: "ਠੰਢੀ ਪੱਟੀ ਤੇ ਆਰਾਮ"
		},
		mentalSpiritual: [
			{
				en: "Easily excited",
				hi: "जल्दी उत्तेजित होना",
				pa: "ਛੇਤੀ ਉਤੇਜਿਤ ਹੋਣਾ"
			},
			{
				en: "Quick to react",
				hi: "तेज़ प्रतिक्रिया",
				pa: "ਤੇਜ਼ ਪ੍ਰਤੀਕਿਰਿਆ"
			},
			{
				en: "Tendency to anger",
				hi: "क्रोध की प्रवृत्ति",
				pa: "ਗੁੱਸੇ ਦੀ ਆਦਤ"
			}
		],
		ayurvedaDhatu: {
			en: "Rakta",
			hi: "रक्त",
			pa: "ਖੂਨ"
		},
		ayurvedaDosha: {
			en: "Pitta",
			hi: "पित्त",
			pa: "ਪਿੱਤ"
		},
		oneLineAffirmation: {
			en: "Choose poise over reactivity.",
			hi: "प्रतिक्रिया नहीं, सहजता चुनो।",
			pa: "ਸ਼ਾਂਤ ਰਹਿ ਕੇ ਫ਼ੈਸਲਾ ਲਓ।"
		},
		faceQuickSigns: {
			en: "Red face, dark circles, pale nose/lips, tired hangover look.",
			hi: "लाल चेहरा, काले घेरे, पीली नाक/होंठ, थका हुआ चेहरा।",
			pa: "ਲਾਲ ਚਿਹਰਾ, ਕਾਲੇ ਘੇਰੇ ਤੇ ਥੱਕਿਆ ਦਿੱਖਣਾ।"
		},
		panchMahabhuta: {
			en: "Fire",
			hi: "अग्नि",
			pa: "ਅੱਗ"
		}
	},
	"kali-mur": {
		saltId: "kali-mur",
		number: 5,
		colorCodeHex: "#475569",
		colorCodeName: {
			en: "Slate White",
			hi: "सफेद / धूसर",
			pa: "ਚਿੱਟਾ / ਸਲੇਟੀ"
		},
		memoryKeyword: {
			en: "White = Kali Mur",
			hi: "सफेद बलगम",
			pa: "ਚਿੱਟਾ ਬਲਗਮ"
		},
		memoryPhrase: {
			en: "Open the knots of the mind.",
			hi: "मन की गांठें खोलो।",
			pa: "ਮਨ ਦੀਆਂ ਗੰਢਾਂ ਖੋਲ੍ਹੋ।"
		},
		constitutionalDisorder: {
			en: "Disorders with thick white mucus and swollen glands.",
			hi: "सफेद बलगम और सूजी हुई ग्रंथियों की अवस्थाएं।",
			pa: "ਚਿੱਟਾ ਬਲਗਮ ਤੇ ਸੁੱਜੀਆਂ ਗ੍ਰੰਥੀਆਂ।"
		},
		mainOrgans: {
			en: "Glands, throat, ears, mucous membranes.",
			hi: "ग्रंथियां, गला, कान, श्लेष्म झिल्ली।",
			pa: "ਗ੍ਰੰਥੀਆਂ, ਗਲਾ, ਕੰਨ ਤੇ ਝਿੱਲੀਆਂ।"
		},
		worseBy: {
			en: "Fatty food, night",
			hi: "तेलीय भोजन, रात",
			pa: "ਤਲਿਆ ਭੋਜਨ ਤੇ ਰਾਤ"
		},
		betterBy: {
			en: "Warm applications",
			hi: "गर्मी / गर्म सिकाई",
			pa: "ਗਰਮ ਸਿਕਾਈ"
		},
		mentalSpiritual: [
			{
				en: "Suppresses emotions",
				hi: "भावनाएं दबाना",
				pa: "ਭਾਵਨਾਵਾਂ ਦਬਾਉਣਾ"
			},
			{
				en: "Doesn’t express feelings",
				hi: "मन की बात न कहना",
				pa: "ਮਨ ਦੀ ਗੱਲ ਨਾ ਕਹਿਣਾ"
			},
			{
				en: "Likes to be alone",
				hi: "एकांत पसंद करना",
				pa: "ਇਕੱਲੇ ਰਹਿਣਾ ਪਸੰਦ"
			}
		],
		ayurvedaDhatu: {
			en: "Snayu, Mamsa",
			hi: "स्नायु, मांस",
			pa: "ਨਾੜਾਂ, ਮਾਸ"
		},
		ayurvedaDosha: {
			en: "Kapha",
			hi: "कफ",
			pa: "ਕਫ਼"
		},
		oneLineAffirmation: {
			en: "Untie emotional knots with gentle honesty.",
			hi: "मन की गांठें खोलो।",
			pa: "ਦਿਲ ਦੀ ਗੱਲ ਖੁੱਲ੍ਹ ਕੇ ਕਹੋ।"
		},
		faceQuickSigns: {
			en: "Milky white face, white line above upper lip, spider veins, rough bumpy skin.",
			hi: "दूधिया सफेद चेहरा, ऊपरी होंठ पर सफेद रेखा, मकड़ी जैसी नसें, खुरदुरी त्वचा।",
			pa: "ਦੁੱਧੀਆ ਚਿੱਟਾ ਚਿਹਰਾ, ਉੱਪਰਲੇ ਬੁੱਲ੍ਹ ਤੇ ਚਿੱਟੀ ਲਕੀਰ।"
		},
		panchMahabhuta: {
			en: "Fire + Air (metabolic note)",
			hi: "अग्नि + वायु",
			pa: "ਅੱਗ + ਹਵਾ"
		}
	},
	"kali-phos": {
		saltId: "kali-phos",
		number: 6,
		colorCodeHex: "#7c3aed",
		colorCodeName: {
			en: "Royal Violet",
			hi: "बैंगनी",
			pa: "ਜਾਮਣੀ"
		},
		memoryKeyword: {
			en: "Keep Calm",
			hi: "नसें (Nerves)",
			pa: "ਸ਼ਾਂਤ ਰਹੋ (Keep Calm)"
		},
		memoryPhrase: {
			en: "Anchor the mind in Naam.",
			hi: "मन को नाम में टिकाओ।",
			pa: "ਮਨ ਨੂੰ ਨਾਮ ਵਿੱਚ ਟਿਕਾਓ।"
		},
		constitutionalDisorder: {
			en: "Nervous exhaustion and mental weakness.",
			hi: "नसों की कमजोरी और मानसिक थकावट।",
			pa: "ਨਸਾਂ ਦੀ ਕਮਜ਼ੋਰੀ ਤੇ ਦਿਮਾਗੀ ਥਕਾਵਟ।"
		},
		mainOrgans: {
			en: "Brain, nerves.",
			hi: "मस्तिष्क, तंत्रिकाएं।",
			pa: "ਦਿਮਾਗ ਤੇ ਨਸਾਂ।"
		},
		worseBy: {
			en: "Worry, noise, cold",
			hi: "चिंता, शोर, ठंड",
			pa: "ਚਿੰਤਾ, ਸ਼ੋਰ ਤੇ ਠੰਢ"
		},
		betterBy: {
			en: "Food, cheerful company",
			hi: "भोजन, प्रसन्न संगति",
			pa: "ਭੋਜਨ ਤੇ ਖੁਸ਼ਗਵਾਰ ਸੰਗਤ"
		},
		mentalSpiritual: [
			{
				en: "Mental exhaustion",
				hi: "मानसिक थकान",
				pa: "ਦਿਮਾਗੀ ਥਕਾਵਟ"
			},
			{
				en: "Over worry",
				hi: "अधिक चिंता",
				pa: "ਬਹੁਤ ਚਿੰਤਾ"
			},
			{
				en: "Poor memory",
				hi: "याददाश्त कमजोर",
				pa: "ਕਮਜ਼ੋਰ ਯਾਦਦਾਸ਼ਤ"
			}
		],
		ayurvedaDhatu: {
			en: "Majja, Snayu",
			hi: "मज्जा, स्नायु",
			pa: "ਮੱਜਾ ਤੇ ਨਸਾਂ"
		},
		ayurvedaDosha: {
			en: "Vata",
			hi: "वात",
			pa: "ਵਾਤ"
		},
		oneLineAffirmation: {
			en: "Rest the mind in Satyanaam.",
			hi: "मन को नाम में टिकाओ।",
			pa: "ਮਨ ਨੂੰ ਸਤਯਨਾਮ ਵਿੱਚ ਟਿਕਾਓ।"
		},
		faceQuickSigns: {
			en: "Ash-gray face, sunken temples, dull lifeless eyes, bad breath.",
			hi: "राख जैसा धूसर चेहरा, धंसी कनपटी, बेजान आंखें, सांस में बदबू।",
			pa: "ਰਾਖ ਵਰਗਾ ਚਿਹਰਾ, ਧੱਸੀਆਂ ਕਨਪਟੀਆਂ, ਬੇਜਾਨ ਅੱਖਾਂ।"
		},
		panchMahabhuta: {
			en: "Fire + Air",
			hi: "अग्नि + वायु",
			pa: "ਅੱਗ + ਹਵਾ"
		}
	},
	"kali-sulph": {
		saltId: "kali-sulph",
		number: 7,
		colorCodeHex: "#eab308",
		colorCodeName: {
			en: "Golden Yellow",
			hi: "पीला",
			pa: "ਪੀਲਾ"
		},
		memoryKeyword: {
			en: "Yellow = Kali Sulph",
			hi: "त्वचा (Skin)",
			pa: "ਪੀਲਾ (Yellow)"
		},
		memoryPhrase: {
			en: "Live in the present moment.",
			hi: "वर्तमान में जीओ।",
			pa: "ਵਰਤਮਾਨ ਵਿੱਚ ਜੀਓ।"
		},
		constitutionalDisorder: {
			en: "Skin scaling, yellow discharges & hormonal shifts.",
			hi: "त्वचा और हार्मोनल विकार, पीला स्राव।",
			pa: "ਚਮੜੀ ਤੇ ਹਾਰਮੋਨ ਦੇ ਵਿਕਾਰ।"
		},
		mainOrgans: {
			en: "Skin, hormonal system, scalp.",
			hi: "त्वचा, हार्मोनल प्रणाली।",
			pa: "ਚਮੜੀ ਤੇ ਹਾਰਮੋਨ ਪ੍ਰਣਾਲੀ।"
		},
		worseBy: {
			en: "Evening, warm room",
			hi: "शाम, गर्म कमरा",
			pa: "ਸ਼ਾਮ ਤੇ ਗਰਮ ਕਮਰਾ"
		},
		betterBy: {
			en: "Cool fresh air",
			hi: "ठंडी खुली हवा",
			pa: "ਠੰਢੀ ਖੁੱਲ੍ਹੀ ਹਵਾ"
		},
		mentalSpiritual: [
			{
				en: "Restlessness",
				hi: "बेचैनी",
				pa: "ਬੇਚੈਨੀ"
			},
			{
				en: "Desire for change",
				hi: "परिवर्तन की इच्छा",
				pa: "ਬਦਲਾਅ ਦੀ ਇੱਛਾ"
			},
			{
				en: "Changes mind frequently",
				hi: "बार-बार बदलाव",
				pa: "ਵਾਰ-ਵਾਰ ਮਨ ਬਦਲਣਾ"
			}
		],
		ayurvedaDhatu: {
			en: "Tvak, Romakupa",
			hi: "त्वचा, रोमकूप",
			pa: "ਚਮੜੀ ਤੇ ਰੋਮਕੂਪ"
		},
		ayurvedaDosha: {
			en: "Vata–Kapha",
			hi: "वात–कफ",
			pa: "ਵਾਤ–ਕਫ਼"
		},
		oneLineAffirmation: {
			en: "Breathe freely in the present.",
			hi: "वर्तमान में जीओ।",
			pa: "ਅੱਜ ਤੇ ਹੁਣ ਵਿੱਚ ਜੀਓ।"
		},
		faceQuickSigns: {
			en: "Brown-yellow face, pigmentation, freckles, pregnancy mask (melasma).",
			hi: "भूरा-पीला चेहरा, झाइयां, गर्भावस्था के धब्बे (मेलाज़्मा)।",
			pa: "ਭੂਰਾ-ਪੀਲਾ ਚਿਹਰਾ, ਛਾਈਆਂ ਤੇ ਦਾਗ਼।"
		},
		panchMahabhuta: {
			en: "Air + Fire",
			hi: "वायु + अग्नि",
			pa: "ਹਵਾ + ਅੱਗ"
		}
	},
	"mag-phos": {
		saltId: "mag-phos",
		number: 8,
		colorCodeHex: "#f59e0b",
		colorCodeName: {
			en: "Warm Amber",
			hi: "अंबर / गहरा पीला",
			pa: "ਅੰਬਰ"
		},
		memoryKeyword: {
			en: "Magic Pain Relief",
			hi: "ऐंठन (Spasm)",
			pa: "ਦਰਦ ਤੇ ਕੜਵੱਲ"
		},
		memoryPhrase: {
			en: "Flow gracefully with life.",
			hi: "जीवन के साथ बहो।",
			pa: "ਜੀਵਨ ਦੇ ਨਾਲ ਸਹਿਜ ਵਹੋ।"
		},
		constitutionalDisorder: {
			en: "Muscle cramps and nerve spasms.",
			hi: "मांसपेशियों की ऐंठन और नसों की ऐंठन।",
			pa: "ਮਾਸਪੇਸ਼ੀਆਂ ਤੇ ਨਸਾਂ ਦੀ ਕੜਵੱਲ।"
		},
		mainOrgans: {
			en: "Muscles, peripheral nerves.",
			hi: "मांसपेशियां, तंत्रिकाएं।",
			pa: "ਮਾਸਪੇਸ਼ੀਆਂ ਤੇ ਨਸਾਂ।"
		},
		worseBy: {
			en: "Cold air, touch",
			hi: "ठंडी हवा, स्पर्श",
			pa: "ਠੰਢੀ ਹਵਾ ਤੇ ਛੂਹਣਾ"
		},
		betterBy: {
			en: "Heat, pressure, warm drinks",
			hi: "गर्मी, दबाव, गर्म पेय",
			pa: "ਗਰਮੀ, ਦਬਾਅ ਤੇ ਗਰਮ ਪਾਣੀ"
		},
		mentalSpiritual: [
			{
				en: "Sensitive nature",
				hi: "संवेदनशीलता",
				pa: "ਸੰਵੇਦਨਸ਼ੀਲ ਸੁਭਾਅ"
			},
			{
				en: "Holds stress inside",
				hi: "तनाव को भीतर रखना",
				pa: "ਤਣਾਅ ਅੰਦਰ ਰੱਖਣਾ"
			},
			{
				en: "Easily hurt",
				hi: "आसानी से आहत होना",
				pa: "ਛੇਤੀ ਦੁਖੀ ਹੋਣਾ"
			}
		],
		ayurvedaDhatu: {
			en: "Mamsapeshi, Snayu",
			hi: "मांसपेशी, स्नायु",
			pa: "ਮਾਸਪੇਸ਼ੀ ਤੇ ਨਾੜਾਂ"
		},
		ayurvedaDosha: {
			en: "Vata",
			hi: "वात",
			pa: "ਵਾਤ"
		},
		oneLineAffirmation: {
			en: "Release tension — flow with life.",
			hi: "जीवन के साथ बहो।",
			pa: "ਤਣਾਅ ਛੱਡ ਕੇ ਸਹਿਜ ਵਹੋ।"
		},
		faceQuickSigns: {
			en: "Magnesium red face, intermittent red patches on cheeks/nose/chin, flushing.",
			hi: "लाल धब्बे (गाल, नाक, ठोड़ी पर), लाली आना-जाना।",
			pa: "ਗੱਲ੍ਹਾਂ/ਨੱਕ ਤੇ ਲਾਲ ਧੱਬੇ, ਲਾਲੀ ਆਉਣਾ-ਜਾਣਾ।"
		},
		panchMahabhuta: {
			en: "Air + Fire",
			hi: "वायु + अग्नि",
			pa: "ਹਵਾ + ਅੱਗ"
		}
	},
	"nat-mur": {
		saltId: "nat-mur",
		number: 9,
		colorCodeHex: "#0284c7",
		colorCodeName: {
			en: "Ocean Blue",
			hi: "आसमानी नीला",
			pa: "ਅਸਮਾਨੀ ਨੀਲਾ"
		},
		memoryKeyword: {
			en: "More/Less Water",
			hi: "जल संतुलन",
			pa: "ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ"
		},
		memoryPhrase: {
			en: "Open your heart safely.",
			hi: "हृदय खोलो।",
			pa: "ਦਿਲ ਖੋਲ੍ਹੋ।"
		},
		constitutionalDisorder: {
			en: "Disturbance of body fluids and moisture.",
			hi: "शरीर के जल संतुलन में गड़बड़ी।",
			pa: "ਸਰੀਰ ਵਿੱਚ ਪਾਣੀ ਦਾ ਅਸੰਤੁਲਨ।"
		},
		mainOrgans: {
			en: "Kidneys, mucosa, skin hydration, tear glands.",
			hi: "गुर्दे, श्लेष्म झिल्ली, त्वचा नमी।",
			pa: "ਗੁਰਦੇ ਤੇ ਚਮੜੀ ਨਮੀ।"
		},
		worseBy: {
			en: "Grief, morning (10 AM)",
			hi: "शोक, सुबह",
			pa: "ਦੁੱਖ ਤੇ ਸਵੇਰ"
		},
		betterBy: {
			en: "Evening, open air",
			hi: "शाम, खुली हवा",
			pa: "ਸ਼ਾਮ ਤੇ ਖੁੱਲ੍ਹੀ ਹਵਾ"
		},
		mentalSpiritual: [
			{
				en: "Suppressed grief",
				hi: "दबा हुआ दुख",
				pa: "ਦੱਬਿਆ ਹੋਇਆ ਦੁੱਖ"
			},
			{
				en: "Likes to be alone",
				hi: "अकेले में रहना",
				pa: "ਇਕੱਲੇ ਰਹਿਣਾ"
			},
			{
				en: "Dwells on the past",
				hi: "अतीत की यादें",
				pa: "ਪੁਰਾਣੀਆਂ ਯਾਦਾਂ"
			}
		],
		ayurvedaDhatu: {
			en: "Jala, Plasma (Rasa)",
			hi: "जल, प्लाज़्मा",
			pa: "ਪਾਣੀ ਤੇ ਰਸ"
		},
		ayurvedaDosha: {
			en: "Pitta–Kapha",
			hi: "पित्त–कफ",
			pa: "ਪਿੱਤ–ਕਫ਼"
		},
		oneLineAffirmation: {
			en: "Open the heart and allow renewal.",
			hi: "हृदय खोलो।",
			pa: "ਦਿਲ ਖੋਲ੍ਹ ਕੇ ਸ਼ਾਂਤੀ ਪਾਓ।"
		},
		faceQuickSigns: {
			en: "Puffy swollen face, large pores, dandruff/dry skin, redness at hairline.",
			hi: "फूला हुआ चेहरा, बड़े रोमछिद्र, रूसी, बालों की जड़ पर लालिमा।",
			pa: "ਫੁੱਲਿਆ ਚਿਹਰਾ, ਵੱਡੇ ਰੋਮਛਿਦਰ, ਸਿਕਰੀ।"
		},
		panchMahabhuta: {
			en: "Water",
			hi: "जल",
			pa: "ਪਾਣੀ"
		}
	},
	"nat-phos": {
		saltId: "nat-phos",
		number: 10,
		colorCodeHex: "#84cc16",
		colorCodeName: {
			en: "Citrus Lime",
			hi: "हल्का हरा-पीला",
			pa: "ਹਲਕਾ ਹਰਾ-ਪੀਲਾ"
		},
		memoryKeyword: {
			en: "No Acid",
			hi: "अम्लता (Acidity)",
			pa: "ਤੇਜ਼ਾਬ ਸ਼ਾਂਤ"
		},
		memoryPhrase: {
			en: "Keep inner balance.",
			hi: "संतुलन बनाए रखो।",
			pa: "ਸੰਤੁਲਨ ਬਣਾਈ ਰੱਖੋ।"
		},
		constitutionalDisorder: {
			en: "Excess acidity and acid-related disorders.",
			hi: "अधिक अम्लता और उससे जुड़ी समस्याएं।",
			pa: "ਵੱਧ ਤੇਜ਼ਾਬ ਤੇ ਸਬੰਧਤ ਸਮੱਸਿਆਵਾਂ।"
		},
		mainOrgans: {
			en: "Stomach, digestive tract, joints.",
			hi: "आमाशय, पाचन तंत्र, जोड़।",
			pa: "ਪੇਟ, ਪਾਚਨ ਤੇ ਜੋੜ।"
		},
		worseBy: {
			en: "Sweets, milk, rich fast food",
			hi: "मिठाई, दूध, फास्ट फूड",
			pa: "ਮਿਠਾਈ, ਦੁੱਧ ਤੇ ਫਾਸਟ ਫੂਡ"
		},
		betterBy: {
			en: "Warmth, after eating (moderate)",
			hi: "गर्मी, भोजन के बाद",
			pa: "ਗਰਮੀ ਤੇ ਖਾਣੇ ਮਗਰੋਂ"
		},
		mentalSpiritual: [
			{
				en: "Worry",
				hi: "चिंता",
				pa: "ਚਿੰਤਾ"
			},
			{
				en: "Troubled over small things",
				hi: "छोटी बातों पर परेशान",
				pa: "ਛੋਟੀਆਂ ਗੱਲਾਂ ਤੇ ਪਰੇਸ਼ਾਨ"
			},
			{
				en: "Burden of responsibility",
				hi: "जिम्मेदारी का बोझ",
				pa: "ਜ਼ਿੰਮੇਵਾਰੀ ਦਾ ਬੋਝ"
			}
		],
		ayurvedaDhatu: {
			en: "Rasa, Pachak Rasa",
			hi: "रस, पाचक रस",
			pa: "ਰਸ ਤੇ ਪਾਚਕ ਰਸ"
		},
		ayurvedaDosha: {
			en: "Pitta",
			hi: "पित्त",
			pa: "ਪਿੱਤ"
		},
		oneLineAffirmation: {
			en: "Maintain calm equilibrium inside.",
			hi: "संतुलन बनाए रखो।",
			pa: "ਅੰਦਰੂਨੀ ਸੰਤੁਲਨ ਰੱਖੋ।"
		},
		faceQuickSigns: {
			en: "Oily fatty face, acne, blackheads, red nose, hanging cheeks.",
			hi: "तेलीय चेहरा, मुंहासे, ब्लैकहेड्स, लाल नाक, लटके गाल।",
			pa: "ਤੇਲ ਵਾਲਾ ਚਿਹਰਾ, ਕਿੱਲ, ਬਲੈਕਹੈੱਡ, ਲਾਲ ਨੱਕ।"
		},
		panchMahabhuta: {
			en: "Fire",
			hi: "अग्नि",
			pa: "ਅੱਗ"
		}
	},
	"nat-sulph": {
		saltId: "nat-sulph",
		number: 11,
		colorCodeHex: "#047857",
		colorCodeName: {
			en: "Emerald Green",
			hi: "गहरा हरा",
			pa: "ਗੂੜ੍ਹਾ ਹਰਾ"
		},
		memoryKeyword: {
			en: "Nature's Detox",
			hi: "डिटॉक्स और यकृत",
			pa: "ਜਿਗਰ ਤੇ ਨਿਕਾਸ"
		},
		memoryPhrase: {
			en: "Look toward the light.",
			hi: "प्रकाश की ओर देखो।",
			pa: "ਚਾਨਣ ਵੱਲ ਦੇਖੋ।"
		},
		constitutionalDisorder: {
			en: "Liver congestion and retained excess fluids.",
			hi: "यकृत में रुकावट और शरीर में अतिरिक्त द्रव।",
			pa: "ਜਿਗਰ ਵਿੱਚ ਰੁਕਾਵਟ ਤੇ ਵਾਧੂ ਪਾਣੀ।"
		},
		mainOrgans: {
			en: "Liver, gallbladder, bowels.",
			hi: "यकृत, पित्ताशय, आंतें।",
			pa: "ਜਿਗਰ, ਪਿੱਤਾ ਤੇ ਆਂਤੜੀਆਂ।"
		},
		worseBy: {
			en: "Damp weather, morning",
			hi: "नम मौसम, सुबह",
			pa: "ਨਮੀ ਤੇ ਸਵੇਰ"
		},
		betterBy: {
			en: "Dry weather, open air",
			hi: "शुष्क मौसम, खुली हवा",
			pa: "ਸੁੱਕਾ ਮੌਸਮ ਤੇ ਖੁੱਲ੍ਹੀ ਹਵਾ"
		},
		mentalSpiritual: [
			{
				en: "Sadness",
				hi: "उदासी",
				pa: "ਉਦਾਸੀ"
			},
			{
				en: "Discouragement / low mood",
				hi: "निराशा, अवसाद",
				pa: "ਨਿਰਾਸ਼ਾ"
			},
			{
				en: "Negative thinking",
				hi: "नकारात्मक विचार",
				pa: "ਨਕਾਰਾਤਮਕ ਵਿਚਾਰ"
			}
		],
		ayurvedaDhatu: {
			en: "Pitta, Yakrit (Liver)",
			hi: "पित्त, यकृत",
			pa: "ਪਿੱਤ ਤੇ ਜਿਗਰ"
		},
		ayurvedaDosha: {
			en: "Pitta–Kapha",
			hi: "पित्त–कफ",
			pa: "ਪਿੱਤ–ਕਫ਼"
		},
		oneLineAffirmation: {
			en: "Turn toward hope and light.",
			hi: "प्रकाश की ओर देखो।",
			pa: "ਆਸ਼ਾ ਤੇ ਚਾਨਣ ਵੱਲ ਦੇਖੋ।"
		},
		faceQuickSigns: {
			en: "Green-yellow face, swollen eye bags, thick red nose, liver signs.",
			hi: "हरा-पीला चेहरा, आंखों के नीचे थैले, मोटी लाल नाक, लिवर कमजोरी।",
			pa: "ਹਰਾ-ਪੀਲਾ ਚਿਹਰਾ, ਅੱਖਾਂ ਹੇਠ ਸੋਜ, ਮੋਟਾ ਲਾਲ ਨੱਕ।"
		},
		panchMahabhuta: {
			en: "Water + Earth",
			hi: "जल + पृथ्वी",
			pa: "ਪਾਣੀ + ਧਰਤੀ"
		}
	},
	"silicea": {
		saltId: "silicea",
		number: 12,
		colorCodeHex: "#334155",
		colorCodeName: {
			en: "Obsidian Slate",
			hi: "काला / स्लेटी",
			pa: "ਕਾਲਾ / ਸਲੇਟੀ"
		},
		memoryKeyword: {
			en: "Strength From Inside",
			hi: "बाल, त्वचा और नाखून",
			pa: "ਅੰਦਰੂਨੀ ਮਜ਼ਬੂਤੀ"
		},
		memoryPhrase: {
			en: "Recognize your inner strength.",
			hi: "अपने भीतर की शक्ति पहचानो।",
			pa: "ਆਪਣੀ ਅੰਦਰੂਨੀ ਤਾਕਤ ਪਛਾਣੋ।"
		},
		constitutionalDisorder: {
			en: "Weak connective tissues, skin, hair and nails.",
			hi: "कमजोर संयोजी ऊतक, त्वचा, बाल और नाखून।",
			pa: "ਕਮਜ਼ੋਰ ਟਿਸ਼ੂ, ਚਮੜੀ, ਵਾਲ ਤੇ ਨਹੁੰ।"
		},
		mainOrgans: {
			en: "Hair, skin, nails, connective matrix.",
			hi: "बाल, त्वचा, नाखून, संयोजी ऊतक।",
			pa: "ਵਾਲ, ਚਮੜੀ ਤੇ ਨਹੁੰ।"
		},
		worseBy: {
			en: "Cold, night, mental exertion",
			hi: "ठंड, रात, मानसिक परिश्रम",
			pa: "ਠੰਢ, ਰਾਤ ਤੇ ਦਿਮਾਗੀ ਮਿਹਨਤ"
		},
		betterBy: {
			en: "Warmth, warm environment",
			hi: "गर्मी, गर्म वातावरण",
			pa: "ਗਰਮੀ ਤੇ ਨਿੱਘਾ ਮਾਹੌਲ"
		},
		mentalSpiritual: [
			{
				en: "Lack of confidence",
				hi: "आत्मविश्वास की कमी",
				pa: "ਆਤਮ-ਵਿਸ਼ਵਾਸ ਦੀ ਕਮੀ"
			},
			{
				en: "Shyness",
				hi: "संकोच",
				pa: "ਝਿਜਕ / ਸ਼ਰਮ"
			},
			{
				en: "Difficulty in decision",
				hi: "निर्णय में कठिनाई",
				pa: "ਫ਼ੈਸਲੇ ਵਿੱਚ ਮੁਸ਼ਕਲ"
			}
		],
		ayurvedaDhatu: {
			en: "Asthi, Nakha, Kesha",
			hi: "अस्थि, नख, केश",
			pa: "ਅਸਥੀ, ਨਹੁੰ ਤੇ ਵਾਲ"
		},
		ayurvedaDosha: {
			en: "Vata–Kapha",
			hi: "वात–कफ",
			pa: "ਵਾਤ–ਕਫ਼"
		},
		oneLineAffirmation: {
			en: "Trust the quiet strength within.",
			hi: "अपने भीतर की शक्ति पहचानो।",
			pa: "ਆਪਣੇ ਅੰਦਰ ਦੀ ਸ਼ਕਤੀ ਪਛਾਣੋ।"
		},
		faceQuickSigns: {
			en: "Deep wrinkles, sunken eyes, crow’s feet, shiny glassy skin.",
			hi: "गहरी झुर्रियां, धंसी आंखें, आंखों के कोने पर झुर्रियां, चमकदार कांच जैसी त्वचा।",
			pa: "ਡੂੰਘੀਆਂ ਝੁਰੜੀਆਂ, ਧੱਸੀਆਂ ਅੱਖਾਂ, ਕੱਚ ਵਰਗੀ ਚਮੜੀ।"
		},
		panchMahabhuta: {
			en: "Earth",
			hi: "पृथ्वी",
			pa: "ਧਰਤੀ"
		}
	}
};
var TRIDOSHA_AND_DHATU_MAP = {
	tridosha: [
		{
			label: {
				en: "Vata Predominant",
				hi: "वात प्रबल",
				pa: "ਵਾਤ ਪ੍ਰਧਾਨ"
			},
			numbers: [
				1,
				2,
				6,
				7,
				8,
				12
			],
			saltIds: [
				"calc-fluor",
				"calc-phos",
				"kali-phos",
				"kali-sulph",
				"mag-phos",
				"silicea"
			]
		},
		{
			label: {
				en: "Pitta Predominant",
				hi: "पित्त प्रबल",
				pa: "ਪਿੱਤ ਪ੍ਰਧਾਨ"
			},
			numbers: [
				3,
				4,
				9,
				10,
				11
			],
			saltIds: [
				"calc-sulph",
				"ferr-phos",
				"nat-mur",
				"nat-phos",
				"nat-sulph"
			]
		},
		{
			label: {
				en: "Kapha Predominant",
				hi: "कफ प्रबल",
				pa: "ਕਫ਼ ਪ੍ਰਧਾਨ"
			},
			numbers: [
				1,
				3,
				5,
				11,
				12
			],
			saltIds: [
				"calc-fluor",
				"calc-sulph",
				"kali-mur",
				"nat-sulph",
				"silicea"
			]
		}
	],
	dhatus: [
		{
			label: {
				en: "Asthi / Teeth",
				hi: "अस्थि / दंत",
				pa: "ਅਸਥੀ / ਦੰਦ"
			},
			saltIds: [
				"calc-fluor",
				"calc-phos",
				"silicea"
			]
		},
		{
			label: {
				en: "Rakta (Blood)",
				hi: "रक्त",
				pa: "ਖੂਨ"
			},
			saltIds: ["calc-sulph", "ferr-phos"]
		},
		{
			label: {
				en: "Mamsa / Snayu",
				hi: "मांस / स्नायु",
				pa: "ਮਾਸ / ਨਾੜਾਂ"
			},
			saltIds: [
				"kali-mur",
				"kali-phos",
				"mag-phos"
			]
		},
		{
			label: {
				en: "Rasa / Jala",
				hi: "रस / जल",
				pa: "ਰਸ / ਪਾਣੀ"
			},
			saltIds: ["nat-mur", "nat-phos"]
		},
		{
			label: {
				en: "Tvak / Romakupa",
				hi: "त्वचा / रोमकूप",
				pa: "ਚਮੜੀ / ਰੋਮਕੂਪ"
			},
			saltIds: ["kali-sulph", "nat-sulph"]
		}
	],
	principles: [
		{
			en: "Aahar Shuddhi (Pure Diet) → Man Shuddhi (Pure Mind)",
			hi: "आहार शुद्धि → मन शुद्धि",
			pa: "ਆਹਾਰ ਸ਼ੁੱਧੀ → ਮਨ ਸ਼ੁੱਧੀ"
		},
		{
			en: "Vichar Shuddhi (Pure Thoughts) → Vyavahar Shuddhi (Pure Conduct)",
			hi: "विचार शुद्धि → व्यवहार शुद्धि",
			pa: "ਵਿਚਾਰ ਸ਼ੁੱਧੀ → ਵਿਵਹਾਰ ਸ਼ੁੱਧੀ"
		},
		{
			en: "Atma Shuddhi (Inner Purity) → Jeevan Siddhi (Fulfilled Life)",
			hi: "आत्मा शुद्धि → जीवन सिद्धि",
			pa: "ਆਤਮਾ ਸ਼ੁੱਧੀ → ਜੀਵਨ ਸਿੱਧੀ"
		}
	],
	kabirMessages: [
		{
			id: "km_1",
			doha: {
				en: "Man ke haare haar hai, man ke jeete jeet. Kahe Kabir Hari paaiye, man hi ki preet.",
				hi: "मन के हारे हार है, मन के जीते जीत। कहैं कबीर हरि पाइए, मन ही की प्रीत॥",
				pa: "ਮਨ ਕੇ ਹਾਰੇ ਹਾਰ ਹੈ, ਮਨ ਕੇ ਜੀਤੇ ਜੀਤ। ਕਹੈਂ ਕਬੀਰ ਹਰਿ ਪਾਈਐ, ਮਨ ਹੀ ਕੀ ਪ੍ਰੀਤ॥"
			},
			meaning: {
				en: "Steadying and mastering the mind brings true victory and inner peace.",
				hi: "मन को जीतने वाला ही सच्ची सफलता और आत्मिक शांति पाता है।",
				pa: "ਮਨ ਨੂੰ ਜਿੱਤਣ ਵਾਲਾ ਹੀ ਸੱਚੀ ਸਫ਼ਲਤਾ ਤੇ ਸ਼ਾਂਤੀ ਪਾਉਂਦਾ ਹੈ।"
			}
		},
		{
			id: "km_2",
			doha: {
				en: "Pothi padhi padhi jag mua, pandit bhaya na koy. Dhai akhar prem ka, padhe so pandit hoy.",
				hi: "पोथी पढ़ि पढ़ि जग मुआ, पंडित भया न कोय। ढाई आखर प्रेम का, पढ़े सो पंडित होय॥",
				pa: "ਪੋਥੀ ਪੜ੍ਹਿ ਪੜ੍ਹਿ ਜਗ ਮੁਆ, ਪੰਡਿਤ ਭਯਾ ਨ ਕੋਇ। ਢਾਈ ਆਖਰ ਪ੍ਰੇਮ ਕਾ, ਪੜ੍ਹੇ ਸੋ ਪੰਡਿਤ ਹੋਇ॥"
			},
			meaning: {
				en: "The essence of all wisdom is compassionate love and humility.",
				hi: "ज्ञान का सार प्रेम है; प्रेम ही सच्चा आध्यात्मिक ज्ञान है।",
				pa: "ਸਾਰੇ ਗਿਆਨ ਦਾ ਸਾਰ ਪ੍ਰੇਮ ਤੇ ਨਿਮਰਤਾ ਹੈ।"
			}
		},
		{
			id: "km_3",
			doha: {
				en: "Bura jo dekhan main chala, bura na miliya koy. Jo man khoja aapna, mujhse bura na koy.",
				hi: "बुरा जो देखन मैं चला, बुरा न मिलिया कोय। जो मन खोजा आपना, मुझसे बुरा न कोय॥",
				pa: "ਬੁਰਾ ਜੋ ਦੇਖਨ ਮੈਂ ਚਲਾ, ਬੁਰਾ ਨ ਮਿਲਿਆ ਕੋਇ। ਜੋ ਮਨ ਖੋਜਾ ਆਪਨਾ, ਮੁਝਸੇ ਬੁਰਾ ਨ ਕੋਇ॥"
			},
			meaning: {
				en: "Self-reflection heals more than blaming others — Satguru Kabir Saheb.",
				hi: "आत्मचिंतन से सुधार होता है, दूसरों को दोष देने से नहीं — सतगुरु कबीर साहेब।",
				pa: "ਆਤਮ-ਚਿੰਤਨ ਨਾਲ ਸੁਧਾਰ ਹੁੰਦਾ ਹੈ, ਦੂਜਿਆਂ ਨੂੰ ਦੋਸ਼ ਦੇਣ ਨਾਲ ਨਹੀਂ — ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ।"
			}
		}
	]
};
var POTENCY_SELECTION_TIERS = [
	{
		id: "high",
		title: {
			en: "High Potency",
			hi: "उच्च पोटेंसी (High)",
			pa: "ਉੱਚ ਪੋਟੈਂਸੀ (High)"
		},
		range: "1M, 10M, CM, LM",
		points: [
			{
				en: "Acute / severe cases with rapid progression",
				hi: "तीव्र रोग व अचानक शुरुआत, तेज़ प्रगति",
				pa: "ਤੇਜ਼ ਤੇ ਅਚਾਨਕ ਸ਼ੁਰੂ ਹੋਣ ਵਾਲੀਆਂ ਸਥਿਤੀਆਂ"
			},
			{
				en: "High sensitivity & strong vital force",
				hi: "अत्यधिक संवेदनशील रोगी व मजबूत जीवन शक्ति",
				pa: "ਵੱਧ ਸੰਵੇਦਨਸ਼ੀਲਤਾ ਤੇ ਮਜ਼ਬੂਤ ਜੀਵਨ ਸ਼ਕਤੀ"
			},
			{
				en: "Clear, well-defined characteristic symptoms",
				hi: "स्पष्ट एवं सुस्पष्ट लक्षण",
				pa: "ਸਾਫ਼ ਤੇ ਸਪਸ਼ਟ ਲੱਛਣ"
			}
		]
	},
	{
		id: "medium",
		title: {
			en: "Medium Potency",
			hi: "मध्यम पोटेंसी (Medium)",
			pa: "ਦਰਮਿਆਨੀ ਪੋਟੈਂਸੀ (Medium)"
		},
		range: "30C, 200C",
		points: [
			{
				en: "Sub-acute / semi-chronic cases",
				hi: "उप-तीव्र व अर्ध-दीर्घकालिक रोग",
				pa: "ਦਰਮਿਆਨੀ ਤੇ ਅਰਧ-ਪੁਰਾਣੀਆਂ ਸਥਿਤੀਆਂ"
			},
			{
				en: "Moderate speed, sensitivity & vital force",
				hi: "मध्यम गति, संवेदनशीलता व जीवन शक्ति",
				pa: "ਦਰਮਿਆਨੀ ਗਤੀ ਤੇ ਜੀਵਨ ਸ਼ਕਤੀ"
			},
			{
				en: "Mixed or partly clear symptoms; functional to structural",
				hi: "मिश्रित या आंशिक स्पष्ट लक्षण; संरचनात्मक बदलाव",
				pa: "ਮਿਸ਼ਰਤ ਜਾਂ ਅਧੂਰੇ ਸਪਸ਼ਟ ਲੱਛਣ"
			}
		]
	},
	{
		id: "low",
		title: {
			en: "Low Potency (Biochemic Range)",
			hi: "निम्न पोटेंसी (Low / Biochemic)",
			pa: "ਹੇਠਲੀ ਪੋਟੈਂਸੀ (Low / Biochemic)"
		},
		range: "3X, 6X, 12X, 30X",
		points: [
			{
				en: "Chronic, long-standing, slow-progressing conditions",
				hi: "पुराने / दीर्घकालिक रोग व धीमी प्रगति",
				pa: "ਪੁਰਾਣੀਆਂ ਤੇ ਹੌਲੀ ਵਧਣ ਵਾਲੀਆਂ ਸਥਿਤੀਆਂ"
			},
			{
				en: "Low sensitivity / weaker or depleted vital force",
				hi: "कम संवेदनशीलता व कमजोर जीवन शक्ति",
				pa: "ਘੱਟ ਸੰਵੇਦਨਸ਼ੀਲਤਾ ਤੇ ਕਮਜ਼ੋਰ ਜੀਵਨ ਸ਼ਕਤੀ"
			},
			{
				en: "Advanced / structural tissue support",
				hi: "उन्नत या संरचनात्मक ऊतक सहयोग",
				pa: "ਢਾਂਚਾਗਤ ਟਿਸ਼ੂ ਸਹਿਯੋਗ"
			}
		]
	}
];
var POTENCY_DECISION_FACTORS = [
	{
		id: "pf_nature",
		factor: {
			en: "Nature of Disease",
			hi: "रोग की प्रकृति",
			pa: "ਰੋਗ ਦੀ ਪ੍ਰਕਿਰਤੀ"
		},
		high: {
			en: "Acute, sudden, severe",
			hi: "तीव्र, अचानक, गंभीर",
			pa: "ਤੇਜ਼, ਅਚਾਨਕ"
		},
		medium: {
			en: "Sub-acute, semi-chronic",
			hi: "उप-तीव्र, अर्ध-दीर्घकालिक",
			pa: "ਅਰਧ-ਪੁਰਾਣਾ"
		},
		low: {
			en: "Chronic, long-standing",
			hi: "दीर्घकालिक, पुराने रोग",
			pa: "ਪੁਰਾਣਾ, ਲੰਬੇ ਸਮੇਂ ਦਾ"
		}
	},
	{
		id: "pf_speed",
		factor: {
			en: "Speed of Disease",
			hi: "रोग की गति",
			pa: "ਰੋਗ ਦੀ ਗਤੀ"
		},
		high: {
			en: "Rapid, fast progression",
			hi: "तेज़, तीव्र प्रगति",
			pa: "ਤੇਜ਼ ਵਾਧਾ"
		},
		medium: {
			en: "Moderate speed",
			hi: "मध्यम गति",
			pa: "ਦਰਮਿਆਨੀ ਗਤੀ"
		},
		low: {
			en: "Slow, gradual progression",
			hi: "धीमी, क्रमिक प्रगति",
			pa: "ਹੌਲੀ ਵਾਧਾ"
		}
	},
	{
		id: "pf_sens",
		factor: {
			en: "Sensitivity of Patient",
			hi: "रोगी की संवेदनशीलता",
			pa: "ਸੰਵੇਦਨਸ਼ੀਲਤਾ"
		},
		high: {
			en: "High sensitivity",
			hi: "अत्यधिक संवेदनशील",
			pa: "ਬਹੁਤ ਸੰਵੇਦਨਸ਼ੀਲ"
		},
		medium: {
			en: "Moderate sensitivity",
			hi: "मध्यम संवेदनशीलता",
			pa: "ਦਰਮਿਆਨੀ"
		},
		low: {
			en: "Low sensitivity / poor reaction",
			hi: "कम संवेदनशीलता / कम प्रतिक्रिया",
			pa: "ਘੱਟ ਸੰਵੇਦਨਸ਼ੀਲ"
		}
	},
	{
		id: "pf_onset",
		factor: {
			en: "Onset (Beginning)",
			hi: "आरंभ",
			pa: "ਸ਼ੁਰੂਆਤ"
		},
		high: {
			en: "Sudden, abrupt onset",
			hi: "अचानक, तीव्र आरंभ",
			pa: "ਅਚਾਨਕ"
		},
		medium: {
			en: "Gradual but noticeable",
			hi: "धीरे-धीरे परंतु स्पष्ट",
			pa: "ਹੌਲੀ ਪਰ ਸਪਸ਼ਟ"
		},
		low: {
			en: "Insidious, very gradual",
			hi: "धीरे-धीरे, बहुत क्रमिक",
			pa: "ਬਹੁਤ ਹੌਲੀ"
		}
	},
	{
		id: "pf_symp",
		factor: {
			en: "Characteristic Symptoms",
			hi: "मुख्य लक्षण",
			pa: "ਮੁੱਖ ਲੱਛਣ"
		},
		high: {
			en: "Clear, well-marked",
			hi: "स्पष्ट, अच्छी तरह निर्धारित",
			pa: "ਬਹੁਤ ਸਪਸ਼ਟ"
		},
		medium: {
			en: "Partly clear, mixed",
			hi: "आंशिक स्पष्ट, मिश्रित",
			pa: "ਮਿਸ਼ਰਤ"
		},
		low: {
			en: "Obscure, hard to define",
			hi: "अस्पष्ट, परिभाषित करना कठिन",
			pa: "ਅਸਪਸ਼ਟ"
		}
	},
	{
		id: "pf_mind",
		factor: {
			en: "Mental Symptoms",
			hi: "मानसिक लक्षण",
			pa: "ਮਾਨਸਿਕ ਲੱਛਣ"
		},
		high: {
			en: "Marked, prominent",
			hi: "स्पष्ट, प्रमुख",
			pa: "ਪ੍ਰਮੁੱਖ"
		},
		medium: {
			en: "Present but moderate",
			hi: "उपस्थित पर मध्यम",
			pa: "ਦਰਮਿਆਨੇ"
		},
		low: {
			en: "Slight or absent",
			hi: "हल्के या अनुपस्थित",
			pa: "ਹਲਕੇ ਜਾਂ ਗ਼ੈਰ-ਹਾਜ਼ਰ"
		}
	},
	{
		id: "pf_react",
		factor: {
			en: "Reaction Capacity",
			hi: "प्रतिक्रिया क्षमता",
			pa: "ਪ੍ਰਤੀਕਿਰਿਆ ਸਮਰੱਥਾ"
		},
		high: {
			en: "Quick, strong reaction",
			hi: "तेज़, मजबूत प्रतिक्रिया",
			pa: "ਤੇਜ਼"
		},
		medium: {
			en: "Moderate reaction",
			hi: "मध्यम प्रतिक्रिया",
			pa: "ਦਰਮਿਆਨੀ"
		},
		low: {
			en: "Slow, weak reaction",
			hi: "धीमी, कमजोर प्रतिक्रिया",
			pa: "ਧੀਮੀ / ਕਮਜ਼ੋਰ"
		}
	},
	{
		id: "pf_type",
		factor: {
			en: "Patient Type",
			hi: "आयु व शरीर प्रकृति",
			pa: "ਉਮਰ ਤੇ ਪ੍ਰਕਿਰਤੀ"
		},
		high: {
			en: "Young, strong, active",
			hi: "युवा, मजबूत, सक्रिय",
			pa: "ਜਵਾਨ ਤੇ ਸਰਗਰਮ"
		},
		medium: {
			en: "Middle-aged",
			hi: "मध्यम आयु वर्ग",
			pa: "ਦਰਮਿਆਨੀ ਉਮਰ"
		},
		low: {
			en: "Elderly, weak, debilitated",
			hi: "वृद्ध, कमजोर, क्षीण",
			pa: "ਬਜ਼ੁਰਗ ਤੇ ਕਮਜ਼ੋਰ"
		}
	},
	{
		id: "pf_vital",
		factor: {
			en: "Vital Force",
			hi: "जीवन शक्ति",
			pa: "ਜੀਵਨ ਸ਼ਕਤੀ"
		},
		high: {
			en: "Strong, vigorous",
			hi: "मजबूत, सशक्त",
			pa: "ਮਜ਼ਬੂਤ"
		},
		medium: {
			en: "Moderate",
			hi: "मध्यम",
			pa: "ਦਰਮਿਆਨੀ"
		},
		low: {
			en: "Weak, depleted",
			hi: "कमजोर, क्षीणा",
			pa: "ਕਮਜ਼ੋਰ"
		}
	},
	{
		id: "pf_rev",
		factor: {
			en: "Reversibility",
			hi: "उलटने की क्षमता",
			pa: "ਮੁੜਨ ਦੀ ਸਮਰੱਥਾ"
		},
		high: {
			en: "Highly reversible",
			hi: "आसानी से उलटने योग्य",
			pa: "ਆਸਾਨੀ ਨਾਲ ਸੁਧਾਰਯੋਗ"
		},
		medium: {
			en: "Partly reversible",
			hi: "आंशिक रूप से उलटने योग्य",
			pa: "ਅੰਸ਼ਕ ਸੁਧਾਰਯੋਗ"
		},
		low: {
			en: "Less reversible",
			hi: "कम उलटने योग्य",
			pa: "ਘੱਟ ਸੁਧਾਰਯੋਗ"
		}
	},
	{
		id: "pf_stage",
		factor: {
			en: "Disease Stage",
			hi: "रोग की अवस्था",
			pa: "ਰੋਗ ਦੀ ਅਵਸਥਾ"
		},
		high: {
			en: "Functional stage",
			hi: "कार्यात्मक अवस्था",
			pa: "ਕਾਰਜਸ਼ੀਲ ਪੜਾਅ"
		},
		medium: {
			en: "Functional → Structural",
			hi: "कार्यात्मक → संरचनात्मक",
			pa: "ਕਾਰਜਸ਼ੀਲ → ਢਾਂਚਾਗਤ"
		},
		low: {
			en: "Structural → Destructive",
			hi: "संरचनात्मक → विनाशकारी",
			pa: "ਢਾਂਚਾਗਤ → ਗੰਭੀਰ"
		}
	},
	{
		id: "pf_const",
		factor: {
			en: "Constitution Type",
			hi: "शारीरिक बनावट व जीवनशैली",
			pa: "ਸਰੀਰਕ ਬਣਾਵਟ"
		},
		high: {
			en: "Sanguine, strong constitution",
			hi: "मजबूत प्रकृति",
			pa: "ਮਜ਼ਬੂਤ ਪ੍ਰਕਿਰਤੀ"
		},
		medium: {
			en: "Mixed constitution",
			hi: "मिश्रित प्रकृति",
			pa: "ਮਿਸ਼ਰਤ ਪ੍ਰਕਿਰਤੀ"
		},
		low: {
			en: "Weak, lethargic, degenerative",
			hi: "कमजोर, शिथिल, अपक्षयकारी",
			pa: "ਕਮਜ਼ੋਰ ਤੇ ਥੱਕਿਆ"
		}
	},
	{
		id: "pf_clarity",
		factor: {
			en: "Clarity of Case",
			hi: "रोग की स्पष्टता",
			pa: "ਕੇਸ ਦੀ ਸਪਸ਼ਟਤਾ"
		},
		high: {
			en: "Clear, well-defined",
			hi: "स्पष्ट, अच्छी तरह निर्धारित",
			pa: "ਸਪਸ਼ਟ ਕੇਸ"
		},
		medium: {
			en: "Moderately clear",
			hi: "मध्यम रूप से स्पष्ट",
			pa: "ਦਰਮਿਆਨੀ ਸਪਸ਼ਟ"
		},
		low: {
			en: "Confused, unclear case",
			hi: "अस्पष्ट, उलझा हुआ रोग",
			pa: "ਅਸਪਸ਼ਟ ਕੇਸ"
		}
	}
];
var POTENCY_DISCLAIMER = {
	en: "Clinical education only — individualisation is the soul of homeopathy. High potencies (30C, 200C, 1M+) should only be chosen by a qualified practitioner, never for self-treating emergencies.",
	hi: "यह मार्गदर्शिका केवल शैक्षिक उद्देश्य के लिए है। उच्च पोटेंसी (30C, 200C, 1M+) केवल योग्य चिकित्सक द्वारा व्यक्तिगत मूल्यांकन के बाद ही चुनी जानी चाहिए।",
	pa: "ਇਹ ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਸਿੱਖਿਆ ਲਈ ਹੈ। ਉੱਚ ਪੋਟੈਂਸੀ (30C, 200C, 1M+) ਸਿਰਫ਼ ਯੋਗ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਨਾਲ ਹੀ ਵਰਤੀ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ।"
};
var SYSTEM_CONDITIONS_COMBINATIONS = [
	{
		id: "teeth",
		title: {
			en: "Dental & Gum Signs",
			hi: "दांतों से संबंधित लक्षण",
			pa: "ਦੰਦਾਂ ਤੇ ਮਸੂੜਿਆਂ ਦੇ ਲੱਛਣ"
		},
		entries: [
			{
				name: {
					en: "Toothache / sensitivity",
					hi: "दांतों का दर्द, संवेदनशीलता",
					pa: "ਦੰਦ ਦਰਦ / ਸੰਵੇਦਨਸ਼ੀਲਤਾ"
				},
				saltIds: [
					"calc-fluor",
					"nat-phos",
					"nat-sulph",
					"silicea"
				]
			},
			{
				name: {
					en: "Swollen / bleeding gums",
					hi: "मसूड़ों की सूजन, खून आना",
					pa: "ਮਸੂੜਿਆਂ ਦੀ ਸੋਜ ਤੇ ਖੂਨ"
				},
				saltIds: [
					"nat-mur",
					"ferr-phos",
					"silicea"
				]
			},
			{
				name: {
					en: "Tooth decay support",
					hi: "दांतों का सड़ना",
					pa: "ਦੰਦ ਖਰਾਬ ਹੋਣਾ"
				},
				saltIds: [
					"nat-sulph",
					"silicea",
					"calc-phos"
				]
			},
			{
				name: {
					en: "Pyorrhoea / bad breath support",
					hi: "पायरिया / दुर्गंध युक्त सांस",
					pa: "ਪਾਇਰੀਆ / ਬਦਬੂਦਾਰ ਸਾਹ"
				},
				saltIds: [
					"nat-phos",
					"nat-sulph",
					"silicea"
				]
			}
		]
	},
	{
		id: "digestion",
		title: {
			en: "Digestive System",
			hi: "पाचन तंत्र से संबंधित लक्षण",
			pa: "ਪਾਚਨ ਤੰਤਰ ਦੇ ਲੱਛਣ"
		},
		entries: [
			{
				name: {
					en: "Acidity & gas",
					hi: "एसिडिटी, गैस",
					pa: "ਐਸਿਡਿਟੀ ਤੇ ਗੈਸ"
				},
				saltIds: [
					"nat-mur",
					"nat-sulph",
					"kali-phos"
				]
			},
			{
				name: {
					en: "Indigestion / heaviness",
					hi: "अपच, भारीपन",
					pa: "ਬਦਹਜ਼ਮੀ ਤੇ ਭਾਰਾਪਣ"
				},
				saltIds: [
					"ferr-phos",
					"nat-sulph",
					"kali-phos"
				]
			},
			{
				name: {
					en: "Constipation",
					hi: "कब्ज",
					pa: "ਕਬਜ਼"
				},
				saltIds: [
					"nat-mur",
					"ferr-phos",
					"silicea"
				]
			},
			{
				name: {
					en: "Loose motions (hydrate with ORS)",
					hi: "दस्त (ORS आवश्यक)",
					pa: "ਦਸਤ (ORS ਜ਼ਰੂਰੀ)"
				},
				saltIds: [
					"nat-sulph",
					"silicea",
					"calc-sulph"
				],
				safetyFlag: true
			},
			{
				name: {
					en: "Abdominal cramps",
					hi: "पेट में मरोड़",
					pa: "ਪੇਟ ਵਿੱਚ ਮਰੋੜ"
				},
				saltIds: [
					"nat-sulph",
					"silicea",
					"calc-phos"
				]
			},
			{
				name: {
					en: "Poor appetite",
					hi: "भूख कम लगना",
					pa: "ਭੁੱਖ ਘੱਟ ਲੱਗਣਾ"
				},
				saltIds: [
					"nat-phos",
					"nat-sulph",
					"silicea"
				]
			}
		]
	},
	{
		id: "head_hair",
		title: {
			en: "Head & Hair",
			hi: "सिर से संबंधित लक्षण",
			pa: "ਸਿਰ ਤੇ ਵਾਲਾਂ ਦੇ ਲੱਛਣ"
		},
		entries: [
			{
				name: {
					en: "Headache",
					hi: "सिरदर्द",
					pa: "ਸਿਰਦਰਦ"
				},
				saltIds: [
					"nat-mur",
					"nat-sulph",
					"kali-phos"
				]
			},
			{
				name: {
					en: "Migraine support",
					hi: "माइग्रेन",
					pa: "ਮਾਈਗ੍ਰੇਨ"
				},
				saltIds: [
					"ferr-phos",
					"nat-sulph",
					"kali-phos"
				]
			},
			{
				name: {
					en: "Hair fall",
					hi: "बाल झड़ना",
					pa: "ਵਾਲ ਝੜਨਾ"
				},
				saltIds: [
					"kali-mur",
					"kali-sulph",
					"ferr-phos",
					"silicea"
				]
			},
			{
				name: {
					en: "Dandruff",
					hi: "डैंड्रफ / रूसी",
					pa: "ਸਿਕਰੀ"
				},
				saltIds: [
					"calc-phos",
					"mag-phos",
					"kali-phos"
				]
			},
			{
				name: {
					en: "Weak hair roots",
					hi: "बाल कमजोर",
					pa: "ਕਮਜ਼ੋਰ ਵਾਲ"
				},
				saltIds: [
					"ferr-phos",
					"kali-mur",
					"nat-mur"
				]
			}
		]
	},
	{
		id: "skin",
		title: {
			en: "Skin",
			hi: "त्वचा से संबंधित लक्षण",
			pa: "ਚਮੜੀ ਦੇ ਲੱਛਣ"
		},
		entries: [
			{
				name: {
					en: "Acne / pimples",
					hi: "मुंहासे",
					pa: "ਮੁਹਾਂਸੇ"
				},
				saltIds: [
					"ferr-phos",
					"calc-fluor",
					"nat-phos"
				]
			},
			{
				name: {
					en: "Skin eruptions",
					hi: "त्वचा में दाने",
					pa: "ਚਮੜੀ ਦੇ ਦਾਣੇ"
				},
				saltIds: [
					"calc-phos",
					"mag-phos",
					"silicea"
				]
			},
			{
				name: {
					en: "Hives / rashes",
					hi: "चकत्ते",
					pa: "ਧੱਫੜ"
				},
				saltIds: [
					"ferr-phos",
					"kali-phos",
					"nat-phos"
				]
			},
			{
				name: {
					en: "Boils",
					hi: "फोड़े",
					pa: "ਫੋੜੇ"
				},
				saltIds: [
					"calc-phos",
					"calc-fluor",
					"kali-phos"
				]
			},
			{
				name: {
					en: "Dry skin",
					hi: "रूखी त्वचा",
					pa: "ਖੁਸ਼ਕ ਚਮੜੀ"
				},
				saltIds: [
					"mag-phos",
					"ferr-phos",
					"kali-phos"
				]
			},
			{
				name: {
					en: "Itching",
					hi: "खुजली",
					pa: "ਖੁਜਲੀ"
				},
				saltIds: [
					"ferr-phos",
					"kali-mur",
					"nat-phos"
				]
			}
		]
	},
	{
		id: "womens",
		title: {
			en: "Women's Health (OB/GYN Supportive)",
			hi: "स्त्री रोग संबंधित लक्षण (सहायक संदर्भ)",
			pa: "ਔਰਤਾਂ ਦੀ ਸਿਹਤ (ਸਹਾਇਕ ਸੰਦਰਭ)"
		},
		safetyNote: {
			en: "Always consult a qualified gynecologist for irregular/heavy bleeding, pregnancy, or severe pelvic pain.",
			hi: "अनियमित/अधिक रक्तस्राव, गर्भावस्था या तेज़ दर्द में स्त्री रोग विशेषज्ञ से परामर्श अनिवार्य है।",
			pa: "ਵੱਧ ਖੂਨ ਪੈਣ, ਗਰਭ ਅਵਸਥਾ ਜਾਂ ਤੇਜ਼ ਦਰਦ ਵਿੱਚ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਜ਼ਰੂਰੀ ਹੈ।"
		},
		entries: [
			{
				name: {
					en: "Irregular periods",
					hi: "अनियमित मासिक धर्म",
					pa: "ਅਨਿਯਮਿਤ ਮਾਹਵਾਰੀ"
				},
				saltIds: [
					"kali-sulph",
					"silicea",
					"calc-phos"
				],
				safetyFlag: true
			},
			{
				name: {
					en: "Painful periods (cramps)",
					hi: "दर्दयुक्त मासिक धर्म",
					pa: "ਦਰਦ ਵਾਲੀ ਮਾਹਵਾਰੀ"
				},
				saltIds: [
					"kali-sulph",
					"silicea",
					"calc-phos",
					"mag-phos"
				]
			},
			{
				name: {
					en: "White discharge (leucorrhoea)",
					hi: "श्वेत प्रदर",
					pa: "ਚਿੱਟਾ ਪਾਣੀ"
				},
				saltIds: [
					"kali-sulph",
					"silicea",
					"calc-phos"
				]
			},
			{
				name: {
					en: "Heavy bleeding (medical check first)",
					hi: "अधिक स्राव (डॉक्टरी जांच आवश्यक)",
					pa: "ਵੱਧ ਖੂਨ (ਡਾਕਟਰੀ ਜਾਂਚ ਜ਼ਰੂਰੀ)"
				},
				saltIds: [
					"nat-mur",
					"ferr-phos",
					"silicea"
				],
				safetyFlag: true
			},
			{
				name: {
					en: "Menopause comfort",
					hi: "रजोनिवृत्ति लक्षण",
					pa: "ਮੀਨੋਪਾਜ਼ ਆਰਾਮ"
				},
				saltIds: [
					"kali-phos",
					"nat-mur",
					"nat-phos"
				]
			}
		]
	},
	{
		id: "bones_joints",
		title: {
			en: "Bones, Joints & Muscles",
			hi: "हड्डी, जोड़ और मांसपेशी लक्षण",
			pa: "ਹੱਡੀਆਂ, ਜੋੜ ਤੇ ਮਾਸਪੇਸ਼ੀਆਂ"
		},
		entries: [
			{
				name: {
					en: "General bone ache",
					hi: "हड्डी दर्द (सामान्य)",
					pa: "ਹੱਡੀ ਦਰਦ"
				},
				saltIds: [
					"calc-phos",
					"mag-phos",
					"silicea"
				]
			},
			{
				name: {
					en: "Joint pain",
					hi: "जोड़ों में दर्द",
					pa: "ਜੋੜਾਂ ਦਾ ਦਰਦ"
				},
				saltIds: [
					"ferr-phos",
					"mag-phos",
					"kali-mur"
				]
			},
			{
				name: {
					en: "Mild swelling",
					hi: "सूजन",
					pa: "ਸੋਜ"
				},
				saltIds: [
					"ferr-phos",
					"kali-phos",
					"nat-sulph",
					"silicea"
				]
			},
			{
				name: {
					en: "Sprain / strain",
					hi: "मोच / खिंचाव",
					pa: "ਮੋਚ / ਖਿਚਾਅ"
				},
				saltIds: [
					"calc-phos",
					"kali-mur",
					"mag-phos"
				]
			},
			{
				name: {
					en: "Bone weakness support",
					hi: "हड्डी कमजोरी",
					pa: "ਹੱਡੀ ਕਮਜ਼ੋਰੀ"
				},
				saltIds: [
					"calc-phos",
					"kali-phos",
					"silicea"
				]
			},
			{
				name: {
					en: "Muscle ache",
					hi: "मांसपेशी दर्द",
					pa: "ਮਾਸਪੇਸ਼ੀ ਦਰਦ"
				},
				saltIds: [
					"kali-mur",
					"ferr-phos",
					"mag-phos"
				]
			}
		]
	},
	{
		id: "respiratory",
		title: {
			en: "Respiratory System",
			hi: "श्वसन तंत्र से संबंधित लक्षण",
			pa: "ਸਾਹ ਤੰਤਰ ਦੇ ਲੱਛਣ"
		},
		entries: [
			{
				name: {
					en: "Common cold",
					hi: "सर्दी-जुकाम",
					pa: "ਜ਼ੁਕਾਮ"
				},
				saltIds: [
					"calc-fluor",
					"kali-phos",
					"nat-phos"
				]
			},
			{
				name: {
					en: "Cough",
					hi: "खांसी",
					pa: "ਖੰਘ"
				},
				saltIds: [
					"calc-phos",
					"kali-phos",
					"nat-sulph"
				]
			},
			{
				name: {
					en: "Sore throat",
					hi: "गला खराब",
					pa: "ਗਲਾ ਖਰਾਬ"
				},
				saltIds: [
					"kali-sulph",
					"nat-mur",
					"nat-phos"
				]
			},
			{
				name: {
					en: "Asthma support (keep inhaler/ER care)",
					hi: "दमा सहयोग (इन्हेलर/चिकित्सक जारी रखें)",
					pa: "ਦਮਾ ਸਹਿਯੋਗ (ਇਨਹੇਲਰ ਜਾਰੀ ਰੱਖੋ)"
				},
				saltIds: [
					"calc-fluor",
					"kali-phos",
					"silicea",
					"nat-sulph"
				],
				safetyFlag: true
			},
			{
				name: {
					en: "Excess phlegm",
					hi: "बलगम अधिक",
					pa: "ਵੱਧ ਬਲਗਮ"
				},
				saltIds: [
					"kali-mur",
					"nat-sulph",
					"silicea"
				]
			}
		]
	},
	{
		id: "cardio_support",
		title: {
			en: "Circulation & Heart Wellness (Adjunct Only)",
			hi: "हृदय एवं रक्त संचार (केवल सहायक)",
			pa: "ਦਿਲ ਤੇ ਖੂਨ ਸੰਚਾਰ (ਸਿਰਫ਼ ਸਹਾਇਕ)"
		},
		isUrgentSupport: true,
		safetyNote: {
			en: "CRITICAL SAFETY: Chest pain, palpitations, high blood pressure, or breathlessness require prompt cardiology/ER evaluation. Never stop prescribed BP or heart medications.",
			hi: "महत्वपूर्ण सुरक्षा: सीने में दर्द, घबराहट, हाई BP या सांस फूलने पर तुरंत अस्पताल/कार्डियोलॉजिस्ट को दिखाएं। निर्धारित दवाइयां कभी बंद न करें।",
			pa: "ਗੰਭੀਰ ਸੁਰੱਖਿਆ: ਛਾਤੀ ਦਰਦ, ਹਾਈ BP ਜਾਂ ਸਾਹ ਫੁੱਲਣ ਤੇ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ। ਦਵਾਈ ਕਦੇ ਬੰਦ ਨਾ ਕਰੋ।"
		},
		entries: [{
			name: {
				en: "Mild anemia support (check Hb/iron)",
				hi: "रक्त की कमी सहयोग (Hb जांच कराएं)",
				pa: "ਖੂਨ ਦੀ ਕਮੀ ਸਹਿਯੋਗ"
			},
			saltIds: [
				"ferr-phos",
				"kali-phos",
				"nat-phos"
			],
			safetyFlag: true
		}, {
			name: {
				en: "Circulation support (under medical care)",
				hi: "रक्त संचार सहयोग (डॉक्टरी निगरानी)",
				pa: "ਖੂਨ ਸੰਚਾਰ ਸਹਿਯੋਗ"
			},
			saltIds: [
				"kali-mur",
				"kali-phos",
				"silicea"
			],
			safetyFlag: true
		}]
	},
	{
		id: "eyes_ent",
		title: {
			en: "Eyes & ENT",
			hi: "आंख, कान, नाक, गला (ENT)",
			pa: "ਅੱਖਾਂ, ਕੰਨ, ਨੱਕ ਤੇ ਗਲਾ"
		},
		entries: [
			{
				name: {
					en: "Burning eyes",
					hi: "आंखों में जलन",
					pa: "ਅੱਖਾਂ ਵਿੱਚ ਜਲਣ"
				},
				saltIds: [
					"calc-phos",
					"mag-phos",
					"nat-phos"
				]
			},
			{
				name: {
					en: "Watering eyes",
					hi: "आंखों से पानी आना",
					pa: "ਅੱਖਾਂ ਵਿੱਚੋਂ ਪਾਣੀ"
				},
				saltIds: [
					"ferr-phos",
					"kali-phos",
					"nat-mur"
				]
			},
			{
				name: {
					en: "Eye strain",
					hi: "आंखों की थकान",
					pa: "ਅੱਖਾਂ ਦੀ ਥਕਾਵਟ"
				},
				saltIds: [
					"kali-phos",
					"ferr-phos",
					"nat-phos"
				]
			},
			{
				name: {
					en: "Dark circles under eyes",
					hi: "आंखों के नीचे काले घेरे",
					pa: "ਅੱਖਾਂ ਹੇਠ ਕਾਲੇ ਘੇਰੇ"
				},
				saltIds: [
					"calc-phos",
					"kali-mur",
					"silicea"
				]
			},
			{
				name: {
					en: "Earache / blocked nose / tonsils",
					hi: "कान दर्द / नाक बंद / टॉन्सिल",
					pa: "ਕੰਨ ਦਰਦ / ਬੰਦ ਨੱਕ / ਟਾਂਸਿਲ"
				},
				saltIds: [
					"ferr-phos",
					"kali-mur",
					"nat-phos"
				]
			}
		]
	},
	{
		id: "children_immunity",
		title: {
			en: "Children & Immunity",
			hi: "बच्चों एवं प्रतिरक्षा से संबंधित",
			pa: "ਬੱਚੇ ਤੇ ਇਮਿਊਨਿਟੀ"
		},
		entries: [
			{
				name: {
					en: "Teething (dissolved in warm water)",
					hi: "दांत निकलना (पानी में घोलकर)",
					pa: "ਦੰਦ ਨਿਕਲਣਾ (ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ)"
				},
				saltIds: [
					"calc-phos",
					"mag-phos",
					"kali-phos"
				]
			},
			{
				name: {
					en: "Child stomach ache / gas",
					hi: "पेट दर्द / गैस",
					pa: "ਪੇਟ ਦਰਦ / ਗੈਸ"
				},
				saltIds: [
					"nat-phos",
					"ferr-phos",
					"kali-mur"
				]
			},
			{
				name: {
					en: "Study focus & fatigue",
					hi: "पढ़ाई में ध्यान कम / कमजोरी",
					pa: "ਪੜ੍ਹਾਈ ਵਿੱਚ ਧਿਆਨ / ਥਕਾਵਟ"
				},
				saltIds: [
					"kali-phos",
					"nat-phos",
					"calc-phos"
				]
			},
			{
				name: {
					en: "Frequent colds & weak recovery",
					hi: "बार-बार सर्दी व जल्दी थक जाना",
					pa: "ਵਾਰ-ਵਾਰ ਜ਼ੁਕਾਮ ਤੇ ਥਕਾਵਟ"
				},
				saltIds: [
					"calc-fluor",
					"kali-phos",
					"nat-phos",
					"silicea"
				]
			}
		]
	},
	{
		id: "acute_support",
		title: {
			en: "Acute First-Aid Support (Alongside Medical Care)",
			hi: "तात्कालिक सहायता संयोजन (चिकित्सा के साथ)",
			pa: "ਤੁਰੰਤ ਸਹਾਇਕ ਜੋੜੇ (ਡਾਕਟਰੀ ਇਲਾਜ ਨਾਲ)"
		},
		isUrgentSupport: true,
		safetyNote: {
			en: "EMERGENCY RULE: Severe burns, deep cuts, >104°F fever, heat stroke, severe vomiting/dehydration, or chest pain require immediate hospital ER care.",
			hi: "आपातकाल नियम: गंभीर जलन, गहरा घाव, 104°F+ बुखार, हीट स्ट्रोक, लगातार उल्टी या सीने में दर्द में तुरंत अस्पताल जाएं।",
			pa: "ਐਮਰਜੈਂਸੀ ਨਿਯਮ: ਗੰਭੀਰ ਸੜਨ, ਡੂੰਘਾ ਜ਼ਖ਼ਮ, 104°F+ ਬੁਖਾਰ, ਹੀਟ ਸਟ੍ਰੋਕ ਜਾਂ ਛਾਤੀ ਦਰਦ ਵਿੱਚ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।"
		},
		entries: [
			{
				name: {
					en: "Minor bruise / strain support",
					hi: "हल्की चोट / सूजन सहयोग",
					pa: "ਹਲਕੀ ਸੱਟ / ਸੋਜ"
				},
				saltIds: [
					"ferr-phos",
					"kali-mur",
					"mag-phos"
				],
				safetyFlag: true
			},
			{
				name: {
					en: "Minor abdominal colic (warm water)",
					hi: "पेट दर्द (गर्म पानी में मरोड़ हेतु)",
					pa: "ਪੇਟ ਮਰੋੜ (ਗਰਮ ਪਾਣੀ ਵਿੱਚ)"
				},
				saltIds: [
					"mag-phos",
					"nat-sulph",
					"ferr-phos"
				],
				safetyFlag: true
			},
			{
				name: {
					en: "Anxiety / nervousness support",
					hi: "घबराहट / चिंता सहयोग",
					pa: "ਘਬਰਾਹਟ / ਚਿੰਤਾ"
				},
				saltIds: [
					"kali-phos",
					"nat-mur",
					"nat-phos"
				]
			},
			{
				name: {
					en: "Heat exhaustion comfort (cool water + ER if severe)",
					hi: "गर्मी थकान सहयोग (गंभीर होने पर अस्पताल)",
					pa: "ਗਰਮੀ ਥਕਾਵਟ (ਗੰਭੀਰ ਹੋਣ ਤੇ ਹਸਪਤਾਲ)"
				},
				saltIds: [
					"ferr-phos",
					"nat-mur",
					"kali-mur"
				],
				safetyFlag: true
			}
		]
	}
];
var HANDBOOK_DECISION_TREE_5_STEPS = [
	{
		step: 1,
		question: {
			en: "Has the complaint just started (early acute heat/redness)?",
			hi: "क्या बीमारी अभी शुरू हुई है?",
			pa: "ਕੀ ਤਕਲੀਫ਼ ਹੁਣੇ ਸ਼ੁਰੂ ਹੋਈ ਹੈ?"
		},
		branches: [{
			clue: {
				en: "Yes (early onset)",
				hi: "हाँ → प्रथम चरण",
				pa: "ਹਾਂ → ਪਹਿਲਾ ਪੜਾਅ"
			},
			saltIds: ["ferr-phos"]
		}, {
			clue: {
				en: "No → Go to Step 2",
				hi: "नहीं → चरण 2 पर जाएं",
				pa: "ਨਹੀਂ → ਪੜਾਅ 2 ਤੇ ਜਾਓ"
			},
			saltIds: []
		}]
	},
	{
		step: 2,
		question: {
			en: "What is the discharge, phlegm, or coating color?",
			hi: "रंग क्या है (बलगम, स्राव या त्वचा)?",
			pa: "ਰੰਗ ਕੀ ਹੈ (ਬਲਗਮ, ਰਿਸਾਵ ਜਾਂ ਚਮੜੀ)?"
		},
		branches: [
			{
				clue: {
					en: "White",
					hi: "सफेद",
					pa: "ਚਿੱਟਾ"
				},
				saltIds: ["kali-mur"]
			},
			{
				clue: {
					en: "Yellow",
					hi: "पीला",
					pa: "ਪੀਲਾ"
				},
				saltIds: ["kali-sulph"]
			},
			{
				clue: {
					en: "Greenish-yellow",
					hi: "हरा / पीला-हरा",
					pa: "ਹਰਾ / ਪੀਲਾ-ਹਰਾ"
				},
				saltIds: ["nat-sulph"]
			},
			{
				clue: {
					en: "Watery / clear",
					hi: "पानी जैसा / रंगहीन",
					pa: "ਪਾਣੀ ਵਰਗਾ"
				},
				saltIds: ["nat-mur"]
			},
			{
				clue: {
					en: "Pus / matter",
					hi: "पस / मवाद",
					pa: "ਪੀਕ / ਮਵਾਦ"
				},
				saltIds: ["calc-sulph", "silicea"]
			}
		]
	},
	{
		step: 3,
		question: {
			en: "What kind of discomfort / pain is felt?",
			hi: "दर्द का प्रकार कैसा है?",
			pa: "ਦਰਦ ਦੀ ਕਿਸਮ ਕੀ ਹੈ?"
		},
		branches: [
			{
				clue: {
					en: "Cramping / spasmodic (warm water)",
					hi: "ऐंठन वाला (गर्म पानी में)",
					pa: "ਕੜਵੱਲ ਵਾਲਾ (ਗਰਮ ਪਾਣੀ)"
				},
				saltIds: ["mag-phos"]
			},
			{
				clue: {
					en: "Inflamed / swollen / throbbing",
					hi: "सूजन वाला",
					pa: "ਸੋਜ ਵਾਲਾ"
				},
				saltIds: ["ferr-phos"]
			},
			{
				clue: {
					en: "Bone / growing ache",
					hi: "हड्डी का",
					pa: "ਹੱਡੀ ਦਾ"
				},
				saltIds: ["calc-phos"]
			},
			{
				clue: {
					en: "Nerve / exhaustion ache",
					hi: "नसों का",
					pa: "ਨਸਾਂ ਦਾ"
				},
				saltIds: ["kali-phos"]
			},
			{
				clue: {
					en: "Chronic stiff joint",
					hi: "पुराना जोड़ दर्द",
					pa: "ਪੁਰਾਣਾ ਜੋੜ ਦਰਦ"
				},
				saltIds: ["calc-fluor"]
			}
		]
	},
	{
		step: 4,
		question: {
			en: "How is the mind / emotional state?",
			hi: "मानसिक स्थिति कैसी है?",
			pa: "ਮਾਨਸਿਕ ਹਾਲਤ ਕਿਵੇਂ ਹੈ?"
		},
		branches: [
			{
				clue: {
					en: "Stress, worry, mental fatigue",
					hi: "तनाव, चिंता",
					pa: "ਤਣਾਅ, ਚਿੰਤਾ"
				},
				saltIds: ["kali-phos"]
			},
			{
				clue: {
					en: "Suppressed old grief",
					hi: "पुराना दुख",
					pa: "ਪੁਰਾਣਾ ਦੁੱਖ"
				},
				saltIds: ["nat-mur"]
			},
			{
				clue: {
					en: "Irritability from acidity",
					hi: "एसिड से परेशानी",
					pa: "ਤੇਜ਼ਾਬ ਤੋਂ ਪਰੇਸ਼ਾਨੀ"
				},
				saltIds: ["nat-phos"]
			},
			{
				clue: {
					en: "Gloom / damp liver heaviness",
					hi: "उदासी, लिवर समस्या",
					pa: "ਉਦਾਸੀ, ਜਿਗਰ ਸਮੱਸਿਆ"
				},
				saltIds: ["nat-sulph"]
			},
			{
				clue: {
					en: "Low self-confidence / shyness",
					hi: "आत्मविश्वास कम",
					pa: "ਆਤਮ-ਵਿਸ਼ਵਾਸ ਘੱਟ"
				},
				saltIds: ["silicea"]
			}
		]
	},
	{
		step: 5,
		question: {
			en: "Where is the main tissue / body focus?",
			hi: "शरीर का मुख्य हिस्सा कहां है?",
			pa: "ਸਰੀਰ ਦਾ ਮੁੱਖ ਹਿੱਸਾ ਕਿੱਥੇ ਹੈ?"
		},
		branches: [
			{
				clue: {
					en: "Bones & teeth",
					hi: "हड्डी, दांत",
					pa: "ਹੱਡੀ ਤੇ ਦੰਦ"
				},
				saltIds: ["calc-phos"]
			},
			{
				clue: {
					en: "Nerves & brain",
					hi: "नसें, दिमाग",
					pa: "ਨਸਾਂ ਤੇ ਦਿਮਾਗ"
				},
				saltIds: ["kali-phos"]
			},
			{
				clue: {
					en: "Liver & bile",
					hi: "लिवर, पाचन",
					pa: "ਜਿਗਰ ਤੇ ਪਾਚਨ"
				},
				saltIds: ["nat-sulph"]
			},
			{
				clue: {
					en: "Acid & joints",
					hi: "एसिड, जोड़",
					pa: "ਤੇਜ਼ਾਬ ਤੇ ਜੋੜ"
				},
				saltIds: ["nat-phos"]
			},
			{
				clue: {
					en: "Hair & nails",
					hi: "बाल, नाखून",
					pa: "ਵਾਲ ਤੇ ਨਹੁੰ"
				},
				saltIds: ["silicea"]
			},
			{
				clue: {
					en: "Skin purification",
					hi: "त्वचा, सफाई",
					pa: "ਚਮੜੀ ਤੇ ਸਫਾਈ"
				},
				saltIds: ["calc-sulph"]
			}
		]
	}
];
var THREE_RECALL_FORMULAS = {
	groupRule: [
		{
			group: "3 Calcarea",
			salts: "Calc Fluor, Calc Phos, Calc Sulph",
			role: {
				en: "Structure, growth & skin clearing",
				hi: "शरीर का ढांचा, विकास व शुद्धि",
				pa: "ਢਾਂਚਾ, ਵਾਧਾ ਤੇ ਸਫਾਈ"
			}
		},
		{
			group: "3 Kali",
			salts: "Kali Mur, Kali Phos, Kali Sulph",
			role: {
				en: "Nerves, glands & skin",
				hi: "नसें, ग्रंथियां और त्वचा",
				pa: "ਨਸਾਂ, ਗ੍ਰੰਥੀਆਂ ਤੇ ਚਮੜੀ"
			}
		},
		{
			group: "3 Natrum",
			salts: "Nat Mur, Nat Phos, Nat Sulph",
			role: {
				en: "Water, acidity & detox",
				hi: "जल, अम्लता और विषहरण",
				pa: "ਪਾਣੀ, ਤੇਜ਼ਾਬ ਤੇ ਸਫਾਈ"
			}
		},
		{
			group: "Remaining 3",
			salts: "Ferr Phos, Mag Phos, Silicea",
			role: {
				en: "Oxygen/Heat, Spasm/Pain, Deep Repair",
				hi: "सूजन, ऐंठन-दर्द और ऊतक पुनर्निर्माण",
				pa: "ਸੋਜ, ਕੜਵੱਲ ਤੇ ਪੁਨਰ-ਨਿਰਮਾਣ"
			}
		}
	],
	firstSaltRule: [
		{
			situation: {
				en: "Early fever / onset",
				hi: "बुखार / बीमारी शुरू",
				pa: "ਬੁਖਾਰ / ਸ਼ੁਰੂਆਤ"
			},
			saltId: "ferr-phos"
		},
		{
			situation: {
				en: "Pain / cramp",
				hi: "दर्द / ऐंठन",
				pa: "ਦਰਦ / ਕੜਵੱਲ"
			},
			saltId: "mag-phos"
		},
		{
			situation: {
				en: "Stress / sleep",
				hi: "तनाव / नींद",
				pa: "ਤਣਾਅ / ਨੀਂਦ"
			},
			saltId: "kali-phos"
		},
		{
			situation: {
				en: "White phlegm",
				hi: "सफेद बलगम",
				pa: "ਚਿੱਟਾ ਬਲਗਮ"
			},
			saltId: "kali-mur"
		},
		{
			situation: {
				en: "Acidity",
				hi: "एसिडिटी",
				pa: "ਐਸਿਡਿਟੀ"
			},
			saltId: "nat-phos"
		},
		{
			situation: {
				en: "Liver / bile",
				hi: "लिवर सफाई",
				pa: "ਜਿਗਰ ਸਫਾਈ"
			},
			saltId: "nat-sulph"
		}
	]
};
var TEN_GOLDEN_RULES = [
	{
		en: "1. At the start of any acute complaint → Ferrum Phos first.",
		hi: "1. हर बीमारी में सबसे पहले Ferr Phos।",
		pa: "1. ਹਰ ਤਕਲੀਫ਼ ਦੀ ਸ਼ੁਰੂਆਤ ਵਿੱਚ Ferr Phos।"
	},
	{
		en: "2. White mucus → Kali Mur; Yellow mucus → Kali Sulph.",
		hi: "2. सफेद बलगम = Kali Mur, पीला = Kali Sulph।",
		pa: "2. ਚਿੱਟਾ ਬਲਗਮ = Kali Mur, ਪੀਲਾ = Kali Sulph।"
	},
	{
		en: "3. Cramping pain → Mag Phos dissolved in warm water.",
		hi: "3. कोई भी ऐंठन/दर्द = Mag Phos गर्म पानी में।",
		pa: "3. ਕੋਈ ਵੀ ਕੜਵੱਲ/ਦਰਦ = Mag Phos ਗਰਮ ਪਾਣੀ ਵਿੱਚ।"
	},
	{
		en: "4. Mental stress & sleeplessness → Kali Phos.",
		hi: "4. तनाव और नींद = Kali Phos।",
		pa: "4. ਤਣਾਅ ਤੇ ਨੀਂਦ = Kali Phos।"
	},
	{
		en: "5. Acidity & sour burning → Nat Phos after meals.",
		hi: "5. एसिड और जलन = Nat Phos खाने के बाद।",
		pa: "5. ਤੇਜ਼ਾਬ ਤੇ ਜਲਣ = Nat Phos ਖਾਣੇ ਮਗਰੋਂ।"
	},
	{
		en: "6. Liver & bile clearing → Nat Sulph in morning on empty stomach.",
		hi: "6. लिवर साफ = Nat Sulph सुबह खाली पेट।",
		pa: "6. ਜਿਗਰ ਸਫਾਈ = Nat Sulph ਸਵੇਰੇ ਖਾਲੀ ਪੇਟ।"
	},
	{
		en: "7. Suppressed emotional grief → Nat Mur.",
		hi: "7. भावनात्मक दुख = Nat Mur।",
		pa: "7. ਭਾਵਨਾਤਮਕ ਦੁੱਖ = Nat Mur।"
	},
	{
		en: "8. Bones, teeth & growth → Calc Phos.",
		hi: "8. हड्डी और विकास = Calc Phos।",
		pa: "8. ਹੱਡੀ ਤੇ ਵਿਕਾਸ = Calc Phos।"
	},
	{
		en: "9. Hair, nails & weak tissues → Silicea.",
		hi: "9. बाल और नाखून = Silicea।",
		pa: "9. ਵਾਲ ਤੇ ਨਹੁੰ = Silicea।"
	},
	{
		en: "10. Keep doses 30 min from food, tea, coffee, or mint; seek medical care for red flags.",
		hi: "10. भोजन, चाय, कॉफी, मिंट से 30 मिनट अंतर रखें; गंभीर लक्षणों में तुरंत डॉक्टर से मिलें।",
		pa: "10. ਖਾਣੇ, ਚਾਹ, ਕੌਫੀ ਤੇ ਪੁਦੀਨੇ ਤੋਂ 30 ਮਿੰਟ ਫ਼ਰਕ ਰੱਖੋ; ਗੰਭੀਰ ਲੱਛਣਾਂ ਵਿੱਚ ਤੁਰੰਤ ਡਾਕਟਰ ਕੋਲ ਜਾਓ।"
	}
];
var DAILY_TIMING_CHEAT_SHEET = [
	{
		timing: {
			en: "Morning empty stomach",
			hi: "सुबह खाली पेट",
			pa: "ਸਵੇਰੇ ਖਾਲੀ ਪੇਟ"
		},
		saltId: "nat-sulph",
		purpose: {
			en: "Liver & bile clearing",
			hi: "लिवर सफाई",
			pa: "ਜਿਗਰ ਸਫਾਈ"
		}
	},
	{
		timing: {
			en: "After breakfast",
			hi: "नाश्ते के बाद",
			pa: "ਨਾਸ਼ਤੇ ਮਗਰੋਂ"
		},
		saltId: "calc-phos",
		purpose: {
			en: "Growth & daily strength",
			hi: "ताकत व पोषण",
			pa: "ਤਾਕਤ ਤੇ ਪੋਸ਼ਣ"
		}
	},
	{
		timing: {
			en: "After lunch",
			hi: "दोपहर खाने के बाद",
			pa: "ਦੁਪਹਿਰ ਦੇ ਖਾਣੇ ਮਗਰੋਂ"
		},
		saltId: "nat-phos",
		purpose: {
			en: "Acid-alkaline digestion",
			hi: "एसिड संतुलन",
			pa: "ਤੇਜ਼ਾਬ ਸੰਤੁਲਨ"
		}
	},
	{
		timing: {
			en: "Before bedtime",
			hi: "रात सोने से पहले",
			pa: "ਰਾਤ ਸੌਣ ਤੋਂ ਪਹਿਲਾਂ"
		},
		saltId: "kali-phos",
		purpose: {
			en: "Calm nerves & restful sleep",
			hi: "नींद व नसें शांत",
			pa: "ਨੀਂਦ ਤੇ ਨਸਾਂ ਸ਼ਾਂਤ"
		}
	}
];
var HANDBOOK_RED_FLAGS = [
	{
		en: "Fever above 104°F (40°C)",
		hi: "बुखार 104°F से ऊपर",
		pa: "ਬੁਖਾਰ 104°F ਤੋਂ ਵੱਧ"
	},
	{
		en: "No improvement within 3 days",
		hi: "3 दिन में कोई आराम नहीं",
		pa: "3 ਦਿਨ ਵਿੱਚ ਕੋਈ ਆਰਾਮ ਨਹੀਂ"
	},
	{
		en: "High fever in young children or severe dehydration",
		hi: "बच्चों में तेज़ बुखार या गंभीर निर्जलीकरण",
		pa: "ਬੱਚਿਆਂ ਵਿੱਚ ਤੇਜ਼ ਬੁਖਾਰ ਜਾਂ ਪਾਣੀ ਦੀ ਕਮੀ"
	},
	{
		en: "Difficulty breathing or chest pain",
		hi: "सांस लेने में तकलीफ या छाती में दर्द",
		pa: "ਸਾਹ ਔਖਾ ਹੋਣਾ ਜਾਂ ਛਾਤੀ ਦਰਦ"
	},
	{
		en: "Fainting, unconsciousness, or worsening symptoms",
		hi: "बेहोशी या लक्षण लगातार बढ़ना",
		pa: "ਬੇਹੋਸ਼ੀ ਜਾਂ ਲੱਛਣ ਵਧਣਾ"
	}
];
var FACE_DIAGNOSIS_DAILY_ZONES = [
	{
		zone: {
			en: "Forehead",
			hi: "माथा",
			pa: "ਮੱਥਾ"
		},
		check: {
			en: "Shine, lines, redness, horizontal wrinkles",
			hi: "चमक, लकीरें, लालिमा, झुर्रियां",
			pa: "ਚਮਕ, ਲਕੀਰਾਂ, ਲਾਲੀ, ਝੁਰੜੀਆਂ"
		}
	},
	{
		zone: {
			en: "Eyes & Under-Eye",
			hi: "आंखें व घेरे",
			pa: "ਅੱਖਾਂ ਤੇ ਘੇਰੇ"
		},
		check: {
			en: "Dark circles, eye bags, crow’s feet, dullness",
			hi: "काले घेरे, सूजे थैले, कोनों की झुर्रियां",
			pa: "ਕਾਲੇ ਘੇਰੇ, ਸੋਜ, ਝੁਰੜੀਆਂ"
		}
	},
	{
		zone: {
			en: "Nose",
			hi: "नाक",
			pa: "ਨੱਕ"
		},
		check: {
			en: "Oiliness, blackheads, thick red tip, pale bridge",
			hi: "तेलीयता, ब्लैकहेड्स, मोटी लाल नाक",
			pa: "ਤੇਲ, ਬਲੈਕਹੈੱਡ, ਲਾਲ ਨੱਕ"
		}
	},
	{
		zone: {
			en: "Cheeks",
			hi: "गाल",
			pa: "ਗੱਲ੍ਹਾਂ"
		},
		check: {
			en: "Flushing red patches, large pores, waxy/ashy/milky tone",
			hi: "लाल धब्बे, बड़े रोमछिद्र, मोमी/दूधिया रंग",
			pa: "ਲਾਲ ਧੱਬੇ, ਰੋਮਛਿਦਰ, ਚਿੱਟਾ/ਮੋਮੀ ਰੰਗ"
		}
	},
	{
		zone: {
			en: "Mouth & Lips",
			hi: "मुख व होंठ",
			pa: "ਮੂੰਹ ਤੇ ਬੁੱਲ੍ਹ"
		},
		check: {
			en: "Blue lips, cracked lips, white line above upper lip",
			hi: "नीले/फटे होंठ, ऊपरी होंठ पर सफेद रेखा",
			pa: "ਨੀਲੇ/ਫਟੇ ਬੁੱਲ੍ਹ, ਚਿੱਟੀ ਲਕੀਰ"
		}
	},
	{
		zone: {
			en: "Chin & Jaw",
			hi: "ठोड़ी व जबड़ा",
			pa: "ਠੋਡੀ ਤੇ ਜਬਾੜਾ"
		},
		check: {
			en: "Purulent pimples, dryness, sagging, liver spots",
			hi: "मवाद वाले दाने, लिवर धब्बे, ढीलापन",
			pa: "ਦਾਣੇ, ਦਾਗ਼ ਤੇ ਢਿੱਲਾਪਣ"
		}
	}
];
//#endregion
export { TEN_ORIGIN_THEORY_STAGES as _, CRAVING_TONGUE_CONFIRMATION as a, YIN_YANG_NATURE_KEY as b, GOLDEN_CRAVING_FORMULA as c, MASTER_CRAVINGS_CATEGORIES as d, POTENCY_DECISION_FACTORS as f, TEN_GOLDEN_RULES as g, SYSTEM_CONDITIONS_COMBINATIONS as h, CRAVING_MIND_DIRECTION as i, HANDBOOK_DECISION_TREE_5_STEPS as l, POTENCY_SELECTION_TIERS as m, CRAVING_CLINICAL_CASES as n, DAILY_TIMING_CHEAT_SHEET as o, POTENCY_DISCLAIMER as p, CRAVING_FINAL_REMINDER as r, FACE_DIAGNOSIS_DAILY_ZONES as s, CLINICAL_SUMMARY_12 as t, HANDBOOK_RED_FLAGS as u, THREE_RECALL_FORMULAS as v, TRIDOSHA_AND_DHATU_MAP as y };

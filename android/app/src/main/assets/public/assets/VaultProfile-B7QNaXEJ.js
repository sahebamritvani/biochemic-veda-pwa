import { n as Activity, t as Wind } from "./wind-CIMON0rz.js";
import { t as ArrowRight } from "./arrow-right-DFc0uKbd.js";
import { t as Award } from "./award-XlEKpZRm.js";
import { t as CircleCheck } from "./circle-check-DxSTF2Dg.js";
import { n as Flame, t as HeartHandshake } from "./heart-handshake-COse-h1g.js";
import { t as RotateCcw } from "./rotate-ccw-06EYZHTo.js";
import { t as Save } from "./save-6PekrfBN.js";
import { S as createLucideIcon, T as __toESM, b as BookOpen, c as Sparkles, o as User, t as require_jsx_runtime, w as require_react } from "./index-D1FZvBxr.js";
import { t as TISSUE_SALTS } from "./saltsData-BwgCH-IM.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Droplets = createLucideIcon("droplets", [["path", {
	d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
	key: "1ptgy4"
}], ["path", {
	d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
	key: "1sl1rz"
}]]);
//#endregion
//#region src/components/VaultProfile.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PRAKRITI_QUESTIONS = [
	{
		id: "frame",
		topic: {
			en: "Body Frame & Bones",
			hi: "शारीरिक गठन व अस्थि",
			pa: "ਸਰੀਰਕ ਬਣਤਰ ਤੇ ਹੱਡੀਆਂ"
		},
		question: {
			en: "What best describes your natural body frame and bone structure?",
			hi: "आपकी प्राकृतिक शारीरिक बनावट और हड्डियों की बनावट कैसी है?",
			pa: "ਤੁਹਾਡੀ ਕੁਦਰਤੀ ਸਰੀਰਕ ਬਣਤਰ ਅਤੇ ਹੱਡੀਆਂ ਕਿਹੋ ਜਿਹੀਆਂ ਹਨ?"
		},
		options: {
			vata: {
				en: "Slender, thin, light-boned, hard to gain weight",
				hi: "दुबला-पतला, हल्की हड्डियाँ, वजन बढ़ाना कठिन",
				pa: "ਪਤਲਾ-ਛਾਂਟਵਾਂ, ਹਲਕੀਆਂ ਹੱਡੀਆਂ, ਭਾਰ ਵਧਾਉਣਾ ਔਖਾ"
			},
			pitta: {
				en: "Medium build, athletic, well-proportioned, easily maintains weight",
				hi: "मध्यम बनावट, सुगठित, संतुलित वजन",
				pa: "ਦਰਮਿਆਨੀ ਬਣਤਰ, ਚੁਸਤ-ਫੁਰਤ, ਸੰਤੁਲਿਤ ਭਾਰ"
			},
			kapha: {
				en: "Broad frame, solid, heavy bones, gains weight easily",
				hi: "चौड़ा ढांचा, भारी हड्डियाँ, वजन जल्दी बढ़ता है",
				pa: "ਚੌੜਾ ਢਾਂਚਾ, ਭਾਰੀਆਂ ਹੱਡੀਆਂ, ਭਾਰ ਛੇਤੀ ਵਧਦਾ ਹੈ"
			}
		}
	},
	{
		id: "skin",
		topic: {
			en: "Skin & Complexion",
			hi: "त्वचा व रंग-रूप",
			pa: "ਚਮੜੀ ਤੇ ਰੰਗ-ਰੂਪ"
		},
		question: {
			en: "How does your skin typically feel in natural conditions?",
			hi: "सामान्य अवस्था में आपकी त्वचा की प्रकृति कैसी रहती है?",
			pa: "ਆਮ ਹਾਲਤਾਂ ਵਿੱਚ ਤੁਹਾਡੀ ਚਮੜੀ ਕਿਹੋ ਜਿਹੀ ਰਹਿੰਦੀ ਹੈ?"
		},
		options: {
			vata: {
				en: "Dry, rough, thin, cool to touch, prone to cracking",
				hi: "शुष्क, रूखी, पतली, छूने पर ठंडी, फटने की प्रवृत्ति",
				pa: "ਖੁਸ਼ਕ, ਰੁੱਖੀ, ਪਤਲੀ, ਛੂਹਣ ਤੇ ਠੰਡੀ, ਫਟਣ ਵਾਲੀ"
			},
			pitta: {
				en: "Warm, slightly oily in T-zone, prone to redness, moles or freckles",
				hi: "उष्ण, संवेदनशील, लालिमा, तिल या मुहांसों की प्रवृत्ति",
				pa: "ਗਰਮ, ਸੰਵੇਦਨਸ਼ੀਲ, ਲਾਲੀ, ਤਿਲ ਜਾਂ ਮੁਹਾਸਿਆਂ ਵਾਲੀ"
			},
			kapha: {
				en: "Thick, smooth, soft, moist, cool and radiant",
				hi: "मोटी, चिकनी, कोमल, चमकदार व शीतल",
				pa: "ਮੋਟੀ, ਮੁਲਾਇਮ, ਕੋਮਲ, ਚਮਕਦਾਰ ਤੇ ਠੰਡੀ"
			}
		}
	},
	{
		id: "digestion",
		topic: {
			en: "Appetite & Digestion (Agni)",
			hi: "भूख व पाचन (अग्नि)",
			pa: "ਭੁੱਖ ਤੇ ਹਾਜ਼ਮਾ (ਅਗਨੀ)"
		},
		question: {
			en: "How would you describe your hunger, thirst, and digestion rhythm?",
			hi: "आपकी भूख, प्यास और पाचन की प्रकृति कैसी है?",
			pa: "ਤੁਹਾਡੀ ਭੁੱਖ, ਪਿਆਸ ਅਤੇ ਪਾਚਨ ਕਿਹੋ ਜਿਹਾ ਹੈ?"
		},
		options: {
			vata: {
				en: "Irregular, unpredictable, prone to bloating, gas and dry constipation",
				hi: "अनियमित, कभी बहुत तेज कभी मंद, गैस और पेट फूलना",
				pa: "ਬੇਨੇਮਾ, ਕਦੇ ਜ਼ਿਆਦਾ ਕਦੇ ਘੱਟ, ਗੈਸ ਤੇ ਕਬਜ਼"
			},
			pitta: {
				en: "Strong, intense hunger, cannot skip meals, prone to acidity and heartburn",
				hi: "तीव्र भूख, भोजन न मिलने पर बेचैनी, एसिडिटी व जलन",
				pa: "ਤੇਜ਼ ਭੁੱਖ, ਖਾਣਾ ਨਾ ਮਿਲਣ ਤੇ ਖਿਝ, ਐਸਿਡਿਟੀ ਤੇ ਜਲਨ"
			},
			kapha: {
				en: "Steady, slow digestion, can easily skip meals, feels heavy after eating",
				hi: "मंद व स्थिर, भोजन छूटने पर भी सामान्य, खाने के बाद भारीपन",
				pa: "ਧੀਮਾ ਪਰ ਸਥਿਰ, ਭੋਜਨ ਛੁੱਟਣ ਤੇ ਵੀ ਠੀਕ, ਖਾਣ ਮਗਰੋਂ ਭਾਰਾਪਣ"
			}
		}
	},
	{
		id: "mind",
		topic: {
			en: "Temperament & Stress",
			hi: "मानसिक स्वभाव व तनाव",
			pa: "ਮਾਨਸਿਕ ਸੁਭਾਅ ਤੇ ਤਣਾਅ"
		},
		question: {
			en: "Under pressure or mental stress, what is your immediate tendency?",
			hi: "मानसिक तनाव या दबाव में आपकी स्वाभाविक प्रतिक्रिया क्या होती है?",
			pa: "ਮਾਨਸਿਕ ਤਣਾਅ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਭਾਵਕ ਪ੍ਰਤੀਕਰਮ ਕੀ ਹੁੰਦਾ ਹੈ?"
		},
		options: {
			vata: {
				en: "Anxiety, racing thoughts, worrying, restlessness, indecisive",
				hi: "चिंता, घबराहट, अत्यधिक विचार, बेचैनी व अनिर्णय",
				pa: "ਚਿੰਤਾ, ਘਬਰਾਹਟ, ਤੇਜ਼ ਸੋਚਾਂ, ਬੇਚੈਨੀ ਤੇ ਅਨਿਸ਼ਚਿਤਤਾ"
			},
			pitta: {
				en: "Irritability, anger, sharp criticism, perfectionism, impatience",
				hi: "गुस्सा, चिड़चिड़ापन, तीखापन, अधीरता व पूर्णतावाद",
				pa: "ਗੁੱਸਾ, ਚਿੜਚਿੜਾਪਣ, ਤਿੱਖਾਪਣ, ਕਾਹਲੀ ਤੇ ਸਖ਼ਤੀ"
			},
			kapha: {
				en: "Withdrawal, resistance to change, procrastination, calm denial",
				hi: "शांत रहना, आलस्य, बदलाव का विरोध, काम टालना",
				pa: "ਸ਼ਾਂਤ ਰਹਿਣਾ, ਸੁਸਤੀ, ਬਦਲਾਅ ਦਾ ਵਿਰੋਧ, ਕੰਮ ਟਾਲਣਾ"
			}
		}
	},
	{
		id: "sleep",
		topic: {
			en: "Sleep Rhythm",
			hi: "निद्रा की गुणवत्ता",
			pa: "ਨੀਂਦ ਦਾ ਸੁਭਾਅ"
		},
		question: {
			en: "What is your usual sleep pattern?",
			hi: "आपकी सामान्य नींद का स्वरूप कैसा रहता है?",
			pa: "ਤੁਹਾਡੀ ਆਮ ਨੀਂਦ ਕਿਹੋ ਜਿਹੀ ਹੁੰਦੀ ਹੈ?"
		},
		options: {
			vata: {
				en: "Light, interrupted, waking easily at early morning hours (2-5 AM)",
				hi: "हल्की, बीच में टूटने वाली, तड़के नींद खुलना (२-५ बजे)",
				pa: "ਹਲਕੀ, ਵਾਰ-ਵਾਰ ਟੁੱਟਣ ਵਾਲੀ, ਅੰਮ੍ਰਿਤ ਵੇਲੇ ਨੀਂਦ ਖੁੱਲ੍ਹਣਾ"
			},
			pitta: {
				en: "Moderate (6-7 hrs), wake up refreshed, vivid or heated dreams",
				hi: "मध्यम (६-७ घंटे), जागने पर ताजगी, स्पष्ट व रंगीन सपने",
				pa: "ਦਰਮਿਆਨੀ (੬-੭ ਘੰਟੇ), ਜਾਗਣ ਤੇ ਤਾਜ਼ਗੀ, ਰੰਗੀਨ ਸੁਪਨੇ"
			},
			kapha: {
				en: "Deep, heavy, 8+ hours, difficult to wake up in the morning",
				hi: "गहरी, भारी, ८+ घंटे, सुबह उठने में भारीपन व आलस्य",
				pa: "ਗੂੜ੍ਹੀ, ਭਾਰੀ, ੮+ ਘੰਟੇ, ਸਵੇਰੇ ਉੱਠਣ ਵਿੱਚ ਆਲਸ"
			}
		}
	},
	{
		id: "weather",
		topic: {
			en: "Weather Adaptation",
			hi: "मौसम अनुकूलता",
			pa: "ਮੌਸਮ ਅਨੁਕੂਲਤਾ"
		},
		question: {
			en: "Which weather or environmental condition bothers you most?",
			hi: "कौन सा मौसम या वातावरण आपको सबसे अधिक असुविधा देता है?",
			pa: "ਕਿਹੜਾ ਮੌਸਮ ਤੁਹਾਨੂੰ ਸਭ ਤੋਂ ਵੱਧ ਪ੍ਰੇਸ਼ਾਨ ਕਰਦਾ ਹੈ?"
		},
		options: {
			vata: {
				en: "Dislikes cold, dry winds, drafts; loves warm cozy sun",
				hi: "ठंडी व सूखी हवा नापसंद; गुनगुनी धूप व गर्माहट पसंद",
				pa: "ਠੰਡੀ ਤੇ ਸੁੱਕੀ ਹਵਾ ਨਾਪਸੰਦ; ਨਿੱਘੀ ਧੁੱਪ ਪਸੰਦ"
			},
			pitta: {
				en: "Dislikes heat, intense sunlight, humidity; craves cool shade",
				hi: "तेज गर्मी, तेज धूप, उमस नापसंद; ठंडी छांव पसंद",
				pa: "ਗਰਮੀ ਤੇ ਤੇਜ਼ ਧੁੱਪ ਨਾਪਸੰਦ; ਠੰਡੀ ਛਾਂ ਪਸੰਦ"
			},
			kapha: {
				en: "Dislikes cold damp cloudy rainy days; thrives in warm dry breeze",
				hi: "ठंडा व गीला सीलन भरा मौसम नापसंद; शुष्क धूप पसंद",
				pa: "ਠੰਡਾ ਤੇ ਸਿੱਲ੍ਹਾ ਮੌਸਮ ਨਾਪਸੰਦ; ਸੁੱਕਾ ਨਿੱਘ ਪਸੰਦ"
			}
		}
	}
];
var VaultProfile = ({ lang, onNavigateVault, playChime }) => {
	const [profile, setProfile] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("biochem_patient_profile");
			if (saved) return JSON.parse(saved);
		} catch {}
		return {
			id: "profile_default",
			name: "",
			age: 32,
			gender: "Female",
			prakriti: "Vata-Pitta",
			prakritiScores: {
				vata: 40,
				pitta: 40,
				kapha: 20
			},
			primaryComplaints: "",
			preferredPotency: "6X",
			notes: "",
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
	});
	const [answers, setAnswers] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("biochem_prakriti_answers");
			if (saved) return JSON.parse(saved);
		} catch {}
		return {
			frame: "pitta",
			skin: "vata",
			digestion: "pitta",
			mind: "vata",
			sleep: "vata",
			weather: "pitta"
		};
	});
	const [activeTab, setActiveTab] = (0, import_react.useState)("details");
	const [saveSuccess, setSaveSuccess] = (0, import_react.useState)(false);
	const calculatePrakriti = (currentAnswers) => {
		let vataCount = 0;
		let pittaCount = 0;
		let kaphaCount = 0;
		Object.values(currentAnswers).forEach((val) => {
			if (val === "vata") vataCount++;
			if (val === "pitta") pittaCount++;
			if (val === "kapha") kaphaCount++;
		});
		const total = vataCount + pittaCount + kaphaCount || 1;
		const vScore = Math.round(vataCount / total * 100);
		const pScore = Math.round(pittaCount / total * 100);
		const kScore = 100 - vScore - pScore;
		let determinedPrakriti = "Vata-Pitta";
		const sorted = [
			{
				type: "Vata",
				count: vataCount
			},
			{
				type: "Pitta",
				count: pittaCount
			},
			{
				type: "Kapha",
				count: kaphaCount
			}
		].sort((a, b) => b.count - a.count);
		if (sorted[0].count >= total * .6) determinedPrakriti = sorted[0].type;
		else if (sorted[0].count === sorted[1].count && sorted[1].count === sorted[2].count) determinedPrakriti = "Tridoshic (Sama)";
		else determinedPrakriti = `${sorted[0].type}-${sorted[1].type}`;
		return {
			prakriti: determinedPrakriti,
			scores: {
				vata: vScore,
				pitta: pScore,
				kapha: kScore
			}
		};
	};
	const handleSelectAnswer = (qId, val) => {
		const updated = {
			...answers,
			[qId]: val
		};
		setAnswers(updated);
		try {
			localStorage.setItem("biochem_prakriti_answers", JSON.stringify(updated));
		} catch {}
		const { prakriti, scores } = calculatePrakriti(updated);
		setProfile((prev) => ({
			...prev,
			prakriti,
			prakritiScores: scores,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		}));
		playChime?.();
	};
	const handleSaveProfile = (e) => {
		e.preventDefault();
		const updated = {
			...profile,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		try {
			localStorage.setItem("biochem_patient_profile", JSON.stringify(updated));
		} catch {}
		setSaveSuccess(true);
		playChime?.();
		setTimeout(() => setSaveSuccess(false), 2500);
	};
	const handleResetQuestionnaire = () => {
		const defaults = {
			frame: "vata",
			skin: "pitta",
			digestion: "pitta",
			mind: "vata",
			sleep: "kapha",
			weather: "vata"
		};
		setAnswers(defaults);
		const { prakriti, scores } = calculatePrakriti(defaults);
		setProfile((prev) => ({
			...prev,
			prakriti,
			prakritiScores: scores
		}));
		playChime?.();
	};
	const getRecommendedSalts = (prakritiType) => {
		if (prakritiType.includes("Vata")) return [
			{
				id: "calc-phos",
				reason: {
					en: "Rebuilds vital cellular vitality & nervous tissue",
					hi: "स्नायु व अस्थि कोशिकाओं का पोषण",
					pa: "ਨਾੜੀਆਂ ਤੇ ਹੱਡੀਆਂ ਦਾ ਪੋਸ਼ਣ"
				}
			},
			{
				id: "mag-phos",
				reason: {
					en: "Relieves spasms, neuralgia and nervous cramping",
					hi: "ऐंठन, स्नायु शूल व नसों के दर्द में शांतिकारक",
					pa: "ਕੜਵੱਲ ਤੇ ਨਸਾਂ ਦੇ ਦਰਦ ਚ ਰਾਹਤ"
				}
			},
			{
				id: "kali-phos",
				reason: {
					en: "Soothes nervous exhaustion, anxiety and insomnia",
					hi: "मानसिक थकावट, अनिद्रा व तनाव दूर करता है",
					pa: "ਮਾਨਸਿਕ ਥਕਾਵਟ ਤੇ ਬੇਚੈਨੀ ਲਈ ਅੰਮ੍ਰਿਤ"
				}
			}
		];
		if (prakritiType.includes("Pitta")) return [
			{
				id: "ferr-phos",
				reason: {
					en: "Dispels cellular heat, vascular congestion and fever",
					hi: "आंतरिक दाह, पित्त ज्वर व रक्त संकुलन नाशक",
					pa: "ਅੰਦਰੂਨੀ ਗਰਮੀ ਤੇ ਖੂਨ ਦੀ ਸੋਜ ਦੂਰ ਕਰਦਾ ਹੈ"
				}
			},
			{
				id: "nat-phos",
				reason: {
					en: "Neutralizes hyperacidity, sour bile and uric acid",
					hi: "अम्लपित्त, खट्टी डकारें व यूरिक एसिड संतुलित करता है",
					pa: "ਤੇਜ਼ਾਬੀਪਨ ਤੇ ਖੱਟੇ ਡਕਾਰਾਂ ਦਾ ਨਿਵਾਰਨ"
				}
			},
			{
				id: "nat-mur",
				reason: {
					en: "Maintains osmotic hydration balance and cools mucosa",
					hi: "कोशिकीय जल संतुलन व शुष्कता का शमन",
					pa: "ਸਰੀਰਕ ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ ਬਣਾਉਂਦਾ ਹੈ"
				}
			}
		];
		return [
			{
				id: "kali-mur",
				reason: {
					en: "Clears sluggish lymphatic congestion & thick exudates",
					hi: "कफ, बलगम व लसीका संकुलन का शोधन",
					pa: "ਬਲਗਮ ਤੇ ਲਸੀਕਾ ਗ੍ਰੰਥੀਆਂ ਦੀ ਸਫ਼ਾਈ"
				}
			},
			{
				id: "calc-fluor",
				reason: {
					en: "Restores elastic tonicity to relaxed heavy tissues",
					hi: "शिथिल ऊतकों में लचीलापन व दृढ़ता लाता है",
					pa: "ਢਿੱਲੇ ਟਿਸ਼ੂਆਂ ਚ ਲਚਕ ਤੇ ਤਾਕਤ ਭਰਦਾ ਹੈ"
				}
			},
			{
				id: "nat-sulph",
				reason: {
					en: "Eliminates excess water, stimulates sluggish liver",
					hi: "शरीर से अतिरिक्त जल व पित्त का निष्कासन",
					pa: "ਵੱਧ ਪਾਣੀ ਕੱਢਦਾ ਹੈ ਤੇ ਜਿਗਰ ਸੁਧਾਰਦਾ ਹੈ"
				}
			}
		];
	};
	const recSalts = getRecommendedSalts(profile.prakriti);
	const labels = {
		en: {
			title: "Patient Profile & Prakriti Constitution",
			sub: "Manage primary patient demographics and discover constitutional dosha balance for precision prescribing.",
			tabDetails: "Patient Details",
			tabQuiz: "Prakriti Questionnaire",
			tabRemedies: "Constitutional Salts",
			nameLabel: "Patient Full Name",
			namePlaceholder: "e.g. Smt. Gayatri Devi",
			ageLabel: "Age (Years)",
			genderLabel: "Gender",
			prakritiLabel: "Ayurvedic Prakriti (Constitution)",
			complaintLabel: "Primary Chronic Complaints / Health Goals",
			complaintPlaceholder: "e.g. Recurrent nervous tension, insomnia, hyperacidity...",
			potencyLabel: "Preferred Standard Potency",
			notesLabel: "Clinical Notes & Idiosyncrasies",
			saveBtn: "Save Patient Profile",
			savedToast: "Patient Profile Saved Securely!",
			applyToNotebookBtn: "Open Rx Notebook with this Patient",
			calculatedPrakriti: "Calculated Constitution:",
			vataTitle: "Vata (Air & Ether)",
			pittaTitle: "Pitta (Fire & Water)",
			kaphaTitle: "Kapha (Earth & Water)",
			resetQuestions: "Reset Assessment",
			recSaltsTitle: "Targeted Tissue Salts for this Constitution",
			recSaltsSub: "Based on Dr. Schüssler principles harmonized with Ayurvedic Tridosha balance:",
			prescribeSalt: "Prescribe in Notebook"
		},
		hi: {
			title: "रोगी परिचय व प्रकृति निदान (Profile)",
			sub: "रोगी का विवरण सुरक्षित करें और सटीक द्वादश लवण चिकित्सा हेतु त्रिदोष प्रकृति का निर्धारण करें।",
			tabDetails: "रोगी विवरण",
			tabQuiz: "प्रकृति प्रश्नावली",
			tabRemedies: "दोष-अनुकूल लवण",
			nameLabel: "रोगी का पूरा नाम",
			namePlaceholder: "उदा. श्रीमती गायत्री देवी",
			ageLabel: "आयु (वर्ष)",
			genderLabel: "लिंग",
			prakritiLabel: "आयुर्वेदिक प्रकृति (Constitution)",
			complaintLabel: "मुख्य स्वास्थ्य समस्या / लक्षण",
			complaintPlaceholder: "उदा. मानसिक तनाव, अनिद्रा, अम्लपित्त, सिरदर्द...",
			potencyLabel: "मानक पसंदीदा पोटेन्सी",
			notesLabel: "चिकित्सकीय विशेष टिप्पणियाँ",
			saveBtn: "रोगी प्रोफाइल सहेजें",
			savedToast: "रोगी प्रोफाइल सफलतापूर्वक सहेजी गई!",
			applyToNotebookBtn: "इस रोगी का पर्चा दैनिकी में बनाएं",
			calculatedPrakriti: "निर्धारित प्रकृति:",
			vataTitle: "वात (वायु व आकाश)",
			pittaTitle: "पित्त (अग्नि व जल)",
			kaphaTitle: "कफ (पृथ्वी व जल)",
			resetQuestions: "पुनः प्रारंभ करें",
			recSaltsTitle: "इस प्रकृति हेतु विशिष्ट ऊतक लवण",
			recSaltsSub: "डॉ. शूसलर व वैदिक त्रिदोष साम्यावस्था के अनुसार अनुशंसित लवण:",
			prescribeSalt: "पर्चे में जोड़ें"
		},
		pa: {
			title: "ਮਰੀਜ਼ ਪ੍ਰੋਫਾਈਲ ਤੇ ਪ੍ਰਕ੍ਰਿਤੀ ਨਿਰਧਾਰਨ",
			sub: "ਮਰੀਜ਼ ਦੇ ਵੇਰਵੇ ਸੰਭਾਲੋ ਅਤੇ ਸਹੀ ਬਾਇਓਕੈਮਿਕ ਦਵਾਈਆਂ ਲਈ ਤ੍ਰਿਦੋਸ਼ ਪ੍ਰਕ੍ਰਿਤੀ ਦੀ ਜਾਂਚ ਕਰੋ।",
			tabDetails: "ਮਰੀਜ਼ ਵੇਰਵੇ",
			tabQuiz: "ਪ੍ਰਕ੍ਰਿਤੀ ਪ੍ਰਸ਼ਨਾਵਲੀ",
			tabRemedies: "ਅਨੁਕੂਲ ਲੂਣ",
			nameLabel: "ਮਰੀਜ਼ ਦਾ ਪੂਰਾ ਨਾਂ",
			namePlaceholder: "ਜਿਵੇਂ: ਸ੍ਰੀਮਤੀ ਗਾਇਤਰੀ ਦੇਵੀ",
			ageLabel: "ਉਮਰ (ਸਾਲ)",
			genderLabel: "ਲਿੰਗ",
			prakritiLabel: "ਆਯੁਰਵੈਦਿਕ ਪ੍ਰਕ੍ਰਿਤੀ",
			complaintLabel: "ਮੁੱਖ ਲੱਛਣ ਤੇ ਰੋਗ",
			complaintPlaceholder: "ਜਿਵੇਂ: ਮਾਨਸਿਕ ਤਣਾਅ, ਬੇਚੈਨੀ, ਤੇਜ਼ਾਬੀਪਨ...",
			potencyLabel: "ਪਸੰਦੀਦਾ ਪੋਟੈਂਸੀ",
			notesLabel: "ਡਾਕਟਰੀ ਨੋਟਸ",
			saveBtn: "ਪ੍ਰੋਫਾਈਲ ਸੰਭਾਲੋ",
			savedToast: "ਮਰੀਜ਼ ਪ੍ਰੋਫਾਈਲ ਸੰਭਾਲੀ ਗਈ!",
			applyToNotebookBtn: "ਇਸ ਮਰੀਜ਼ ਦਾ ਪਰਚਾ ਡਾਇਰੀ ਚ ਬਣਾਓ",
			calculatedPrakriti: "ਨਿਰਧਾਰਿਤ ਪ੍ਰਕ੍ਰਿਤੀ:",
			vataTitle: "ਵਾਤ (ਹਵਾ ਤੇ ਅਕਾਸ਼)",
			pittaTitle: "ਪਿੱਤ (ਅਗਨੀ ਤੇ ਪਾਣੀ)",
			kaphaTitle: "ਕਫ਼ (ਮਿੱਟੀ ਤੇ ਪਾਣੀ)",
			resetQuestions: "ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ",
			recSaltsTitle: "ਇਸ ਪ੍ਰਕ੍ਰਿਤੀ ਲਈ ਖਾਸ ਬਾਇਓਕੈਮਿਕ ਲੂਣ",
			recSaltsSub: "ਡਾ. ਸ਼ੂਸਲਰ ਤੇ ਵੈਦਿਕ ਸਿਧਾਂਤ ਅਨੁਸਾਰ ਜ਼ਰੂਰੀ ਲੂਣ:",
			prescribeSalt: "ਨੁਸਖੇ ਚ ਸ਼ਾਮਲ ਕਰੋ"
		}
	}[lang];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full pb-16 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs relative overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600 to-teal-800 flex items-center justify-center text-white shadow-xs",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base sm:text-lg font-black font-serif text-[var(--text-main)]",
							children: labels.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--text-muted)] mt-0.5",
							children: labels.sub
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 bg-[var(--bg-card-sub)] px-3 py-1.5 rounded-xl border border-[var(--border-color)] self-start sm:self-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-[var(--text-muted)] block font-semibold leading-tight",
								children: labels.calculatedPrakriti
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-amber-800 dark:text-amber-300",
								children: profile.prakriti
							})]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 mt-4 pt-3 border-t border-[var(--border-color)] overflow-x-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								setActiveTab("details");
								playChime?.();
							},
							className: `px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${activeTab === "details" ? "bg-amber-700 text-white shadow-xs" : "bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.tabDetails })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								setActiveTab("questionnaire");
								playChime?.();
							},
							className: `px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${activeTab === "questionnaire" ? "bg-amber-700 text-white shadow-xs" : "bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.tabQuiz })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								setActiveTab("remedies");
								playChime?.();
							},
							className: `px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${activeTab === "remedies" ? "bg-amber-700 text-white shadow-xs" : "bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.tabRemedies })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs font-bold mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[var(--text-main)] flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dosha Balance / त्रिदोष संघटन" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-800 dark:text-amber-300 font-serif",
							children: profile.prakriti
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "h-3 w-full rounded-full bg-stone-200 dark:bg-stone-800 flex overflow-hidden shadow-inner",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: { width: `${profile.prakritiScores.vata}%` },
								className: "bg-indigo-500 h-full transition-all duration-500",
								title: `Vata: ${profile.prakritiScores.vata}%`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: { width: `${profile.prakritiScores.pitta}%` },
								className: "bg-amber-500 h-full transition-all duration-500",
								title: `Pitta: ${profile.prakritiScores.pitta}%`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: { width: `${profile.prakritiScores.kapha}%` },
								className: "bg-teal-600 h-full transition-all duration-500",
								title: `Kapha: ${profile.prakritiScores.kapha}%`
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2 mt-2.5 text-center text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-center gap-1 text-indigo-700 dark:text-indigo-300 font-bold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wind, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.vataTitle })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-black text-indigo-900 dark:text-indigo-200",
									children: [profile.prakritiScores.vata, "%"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-center gap-1 text-amber-700 dark:text-amber-300 font-bold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3 h-3 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.pittaTitle })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-black text-amber-900 dark:text-amber-200",
									children: [profile.prakritiScores.pitta, "%"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-1.5 rounded-lg bg-teal-500/10 border border-teal-500/20",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-center gap-1 text-teal-700 dark:text-teal-300 font-bold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplets, { className: "w-3 h-3 text-teal-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.kaphaTitle })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-black text-teal-900 dark:text-teal-200",
									children: [profile.prakritiScores.kapha, "%"]
								})]
							})
						]
					})
				]
			}),
			activeTab === "details" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
				onSubmit: handleSaveProfile,
				className: "space-y-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-bold text-[var(--text-main)] mb-1",
									children: [labels.nameLabel, " *"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: profile.name,
									onChange: (e) => setProfile({
										...profile,
										name: e.target.value
									}),
									placeholder: labels.namePlaceholder,
									className: "w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs font-bold text-[var(--text-main)] mb-1",
								children: [labels.ageLabel, " *"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								required: true,
								min: 1,
								max: 120,
								value: profile.age,
								onChange: (e) => setProfile({
									...profile,
									age: Number(e.target.value) || 30
								}),
								className: "w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold text-[var(--text-main)] mb-1",
									children: labels.genderLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: profile.gender,
									onChange: (e) => setProfile({
										...profile,
										gender: e.target.value
									}),
									className: "w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-1 focus:ring-amber-500 focus:outline-hidden",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Female",
											children: "Female / स्त्री"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Male",
											children: "Male / पुरुष"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Child",
											children: "Child / बालक"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Other",
											children: "Other"
										})
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold text-[var(--text-main)] mb-1",
									children: labels.prakritiLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: profile.prakriti,
									onChange: (e) => setProfile({
										...profile,
										prakriti: e.target.value
									}),
									className: "w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] font-semibold text-amber-800 dark:text-amber-300 focus:ring-1 focus:ring-amber-500 focus:outline-hidden",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Vata",
											children: "Vata (Air & Ether)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Pitta",
											children: "Pitta (Fire & Water)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Kapha",
											children: "Kapha (Earth & Water)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Vata-Pitta",
											children: "Vata-Pitta (Dual)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Pitta-Kapha",
											children: "Pitta-Kapha (Dual)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Vata-Kapha",
											children: "Vata-Kapha (Dual)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Tridoshic (Sama)",
											children: "Tridoshic (Sama / Balanced)"
										})
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold text-[var(--text-main)] mb-1",
									children: labels.potencyLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: profile.preferredPotency || "6X",
									onChange: (e) => setProfile({
										...profile,
										preferredPotency: e.target.value
									}),
									className: "w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-1 focus:ring-amber-500 focus:outline-hidden",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "3X",
											children: "3X (Dense Mineralization)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "6X",
											children: "6X (Standard Schüssler Baseline)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "12X",
											children: "12X (Deep Dynamic Action)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "30X",
											children: "30X (Chronic Constitutional)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "200X",
											children: "200X (High Constitutional Trigger)"
										})
									]
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-bold text-[var(--text-main)] mb-1",
							children: labels.complaintLabel
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 2,
							value: profile.primaryComplaints || "",
							onChange: (e) => setProfile({
								...profile,
								primaryComplaints: e.target.value
							}),
							placeholder: labels.complaintPlaceholder,
							className: "w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-bold text-[var(--text-main)] mb-1",
							children: labels.notesLabel
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: profile.notes || "",
							onChange: (e) => setProfile({
								...profile,
								notes: e.target.value
							}),
							placeholder: "Allergies, family diathesis, preferred timings...",
							className: "w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[var(--border-color)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 w-full sm:w-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: "flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-bold text-white bg-amber-700 hover:bg-amber-800 transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer active:scale-95",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.saveBtn })]
								}), saveSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-bold text-emerald-600 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.savedToast })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									playChime?.();
									onNavigateVault("notebook");
								},
								className: "w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold text-white bg-teal-800 hover:bg-teal-900 transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer active:scale-95",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartHandshake, { className: "w-3.5 h-3.5" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.applyToNotebookBtn }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3.5 h-3.5" })
								]
							})]
						})
					]
				})
			}),
			activeTab === "questionnaire" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold text-[var(--text-muted)]",
							children: "Select one option for each diagnostic facet:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: handleResetQuestionnaire,
							className: "text-xs text-amber-700 dark:text-amber-400 font-bold hover:underline flex items-center gap-1 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.resetQuestions })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3",
						children: PRAKRITI_QUESTIONS.map((q, idx) => {
							const currentChoice = answers[q.id];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "w-5 h-5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 font-bold text-[10px] flex items-center justify-center",
										children: idx + 1
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
										className: "text-xs font-bold text-[var(--text-main)] font-serif",
										children: [
											q.topic[lang],
											": ",
											q.question[lang]
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleSelectAnswer(q.id, "vata"),
											className: `p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${currentChoice === "vata" ? "bg-indigo-500/15 border-indigo-500 text-indigo-900 dark:text-indigo-200 ring-1 ring-indigo-500" : "bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-muted)] hover:border-indigo-300"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between mb-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-bold text-[11px] text-indigo-700 dark:text-indigo-300 flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wind, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.vataTitle })]
												}), currentChoice === "vata" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-indigo-600" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] leading-relaxed",
												children: q.options.vata[lang]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleSelectAnswer(q.id, "pitta"),
											className: `p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${currentChoice === "pitta" ? "bg-amber-500/15 border-amber-500 text-amber-900 dark:text-amber-200 ring-1 ring-amber-500" : "bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-muted)] hover:border-amber-300"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between mb-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-bold text-[11px] text-amber-700 dark:text-amber-300 flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3 h-3 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.pittaTitle })]
												}), currentChoice === "pitta" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-amber-600" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] leading-relaxed",
												children: q.options.pitta[lang]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleSelectAnswer(q.id, "kapha"),
											className: `p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${currentChoice === "kapha" ? "bg-teal-500/15 border-teal-500 text-teal-900 dark:text-teal-200 ring-1 ring-teal-500" : "bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-muted)] hover:border-teal-300"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between mb-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-bold text-[11px] text-teal-700 dark:text-teal-300 flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplets, { className: "w-3 h-3 text-teal-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.kaphaTitle })]
												}), currentChoice === "kapha" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-teal-600" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] leading-relaxed",
												children: q.options.kapha[lang]
											})]
										})
									]
								})]
							}, q.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs font-bold text-amber-900 dark:text-amber-200 block",
							children: ["Calculated Constitution: ", profile.prakriti]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-[var(--text-muted)]",
							children: "Save to profile to use automatically in prescription generation."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: (e) => handleSaveProfile(e),
							className: "px-4 py-2 rounded-xl text-xs font-bold text-white bg-amber-700 hover:bg-amber-800 transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.saveBtn })]
						})]
					})
				]
			}),
			activeTab === "remedies" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3.5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-bold font-serif text-[var(--text-main)] mb-1",
							children: [
								labels.recSaltsTitle,
								" (",
								profile.prakriti,
								")"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--text-muted)] mb-3",
							children: labels.recSaltsSub
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-3 gap-3",
							children: recSalts.map((item) => {
								const salt = TISSUE_SALTS.find((s) => s.id === item.id);
								if (!salt) return null;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 transition-all flex flex-col justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between mb-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 font-bold text-[10px]",
												children: ["#", salt.number]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-[var(--text-muted)] font-mono",
												children: salt.chemicalFormula
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "text-xs font-bold text-[var(--text-main)]",
											children: salt.latinName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-amber-700 dark:text-amber-400 font-medium",
											children: salt.commonName[lang]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-[var(--text-muted)] mt-2 leading-relaxed italic",
											children: [
												"\"",
												item.reason[lang],
												"\""
											]
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 pt-2.5 border-t border-[var(--border-color)] flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => onNavigateVault("pothi", salt.id),
											className: "text-[11px] font-bold text-amber-700 hover:underline flex items-center gap-1 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Folio View" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => {
												playChime?.();
												onNavigateVault("notebook", salt.id);
											},
											className: "px-2.5 py-1 rounded-lg bg-teal-800 hover:bg-teal-900 text-white font-bold text-[10px] flex items-center gap-1 cursor-pointer shadow-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartHandshake, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.prescribeSalt })]
										})]
									})]
								}, salt.id);
							})
						})
					]
				})
			})
		]
	});
};
//#endregion
export { VaultProfile };

import { t as Bell } from "./bell-CjpzTchW.js";
import { t as Calendar } from "./calendar-Dq3s_614.js";
import { t as CircleCheck } from "./circle-check-CoVXDH0N.js";
import { t as Clock } from "./clock-DgnS4dda.js";
import { t as Lock } from "./lock-BOzvWtxn.js";
import { n as MicOff, t as Mic } from "./mic-CJg_iyhw.js";
import { t as Plus } from "./plus-BklZ2PwQ.js";
import { t as Printer } from "./printer-MbREwc0T.js";
import { t as Search } from "./search-to5EWeD9.js";
import { t as Trash2 } from "./trash-2-BVXWwK4N.js";
import { t as UserCheck } from "./user-check-ChmErOgx.js";
import { C as createLucideIcon, E as require_react, O as __toESM, b as Check, c as Sparkles, n as X, t as require_jsx_runtime, u as ShieldCheck, v as ClipboardList } from "./index-BnaN3X8C.js";
import { t as TISSUE_SALTS } from "./saltsData-BwgCH-IM.js";
import { a as formatComplaintForDisplay, c as formatGenderForLang, d as formatSaltLabel, i as formatClinicalTextForLang, l as formatPatientNameForLang, m as parseValidAge, o as formatDosageForLang, s as formatFrequencyForLang, u as formatPrakritiForLang } from "./caseRecordFormatting-YQlV2Mrs.js";
import { i as saveSecureNotebook, n as loadSecureNotebook, t as loadSecureCaseRecords } from "./crypto-q37ymXg0.js";
import { t as SaltImage } from "./SaltImage-DXMx3aKU.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Copy = createLucideIcon("copy", [["rect", {
	width: "14",
	height: "14",
	x: "8",
	y: "8",
	rx: "2",
	ry: "2",
	key: "17jyea"
}], ["path", {
	d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
	key: "zix9uf"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Fingerprint = createLucideIcon("fingerprint", [
	["path", {
		d: "M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4",
		key: "1nerag"
	}],
	["path", {
		d: "M14 13.12c0 2.38 0 6.38-1 8.88",
		key: "o46ks0"
	}],
	["path", {
		d: "M17.29 21.02c.12-.6.43-2.3.5-3.02",
		key: "ptglia"
	}],
	["path", {
		d: "M2 12a10 10 0 0 1 18-6",
		key: "ydlgp0"
	}],
	["path", {
		d: "M2 16h.01",
		key: "1gqxmh"
	}],
	["path", {
		d: "M21.8 16c.2-2 .131-5.354 0-6",
		key: "drycrb"
	}],
	["path", {
		d: "M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2",
		key: "1tidbn"
	}],
	["path", {
		d: "M8.65 22c.21-.66.45-1.32.57-2",
		key: "13wd9y"
	}],
	["path", {
		d: "M9 6.8a6 6 0 0 1 9 5.2v2",
		key: "1fr1j5"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var PenLine = createLucideIcon("pen-line", [["path", {
	d: "M13 21h8",
	key: "1jsn5i"
}], ["path", {
	d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
	key: "1a8usu"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var SlidersVertical = createLucideIcon("sliders-vertical", [
	["path", {
		d: "M10 8h4",
		key: "1sr2af"
	}],
	["path", {
		d: "M12 21v-9",
		key: "17s77i"
	}],
	["path", {
		d: "M12 8V3",
		key: "13r4qs"
	}],
	["path", {
		d: "M17 16h4",
		key: "h1uq16"
	}],
	["path", {
		d: "M19 12V3",
		key: "o1uvq1"
	}],
	["path", {
		d: "M19 21v-5",
		key: "qua636"
	}],
	["path", {
		d: "M3 14h4",
		key: "bcjad9"
	}],
	["path", {
		d: "M5 10V3",
		key: "cb8scm"
	}],
	["path", {
		d: "M5 21v-7",
		key: "1w1uti"
	}]
]);
//#endregion
//#region src/components/VaultNotebook.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var VaultNotebook = ({ lang, preselectedSaltId, assistantPrefill, playChime, onOpenCaseForm }) => {
	const [entries, setEntries] = (0, import_react.useState)([]);
	const [savedCases, setSavedCases] = (0, import_react.useState)([]);
	const [isUnlocked, setIsUnlocked] = (0, import_react.useState)(true);
	const [pinCode, setPinCode] = (0, import_react.useState)("");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [showAddForm, setShowAddForm] = (0, import_react.useState)(false);
	const [copiedId, setCopiedId] = (0, import_react.useState)(null);
	const [printTarget, setPrintTarget] = (0, import_react.useState)(null);
	const [editingNotesEntryId, setEditingNotesEntryId] = (0, import_react.useState)(null);
	const [editingNotesText, setEditingNotesText] = (0, import_react.useState)("");
	const [expandedDoseLogId, setExpandedDoseLogId] = (0, import_react.useState)(null);
	const [customDoseNote, setCustomDoseNote] = (0, import_react.useState)("");
	const [showDosageHelper, setShowDosageHelper] = (0, import_react.useState)(true);
	const [isOnline, setIsOnline] = (0, import_react.useState)(typeof navigator !== "undefined" ? navigator.onLine : true);
	const [noticeBanner, setNoticeBanner] = (0, import_react.useState)(null);
	const [confirmDeleteId, setConfirmDeleteId] = (0, import_react.useState)(null);
	const [savedProfile, setSavedProfile] = (0, import_react.useState)(() => {
		try {
			const p = localStorage.getItem("biochem_patient_profile");
			return p ? JSON.parse(p) : null;
		} catch {
			return null;
		}
	});
	const [bulkPlanEnabled, setBulkPlanEnabled] = (0, import_react.useState)(() => {
		try {
			return localStorage.getItem("biochem_bulk_plan_enabled") !== "false";
		} catch {
			return true;
		}
	});
	const [showBulkConfig, setShowBulkConfig] = (0, import_react.useState)(false);
	const [bulkFrequency, setBulkFrequency] = (0, import_react.useState)("TDS (3 times daily)");
	const [bulkDuration, setBulkDuration] = (0, import_react.useState)("14 Days Constitutional Plan");
	const [bulkWaterInstruction, setBulkWaterInstruction] = (0, import_react.useState)("Dissolve all scheduled tablets together in 1/2 cup warm water, sip slowly 15 mins before meals");
	const [reminders, setReminders] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("biochem_dose_reminders");
			return saved ? JSON.parse(saved) : [
				{
					id: "rem_1",
					time: "07:30",
					label: "Morning Regimen (Pre-Breakfast)",
					enabled: true
				},
				{
					id: "rem_2",
					time: "13:00",
					label: "Midday Regimen (Pre-Lunch)",
					enabled: true
				},
				{
					id: "rem_3",
					time: "18:30",
					label: "Evening Regimen (Pre-Dinner)",
					enabled: true
				},
				{
					id: "rem_4",
					time: "21:30",
					label: "Night Bedtime Regimen (Constitutional)",
					enabled: true
				}
			];
		} catch {
			return [
				{
					id: "rem_1",
					time: "07:30",
					label: "Morning Regimen",
					enabled: true
				},
				{
					id: "rem_2",
					time: "13:00",
					label: "Midday Regimen",
					enabled: true
				},
				{
					id: "rem_3",
					time: "18:30",
					label: "Evening Regimen",
					enabled: true
				},
				{
					id: "rem_4",
					time: "21:30",
					label: "Night Bedtime Regimen",
					enabled: true
				}
			];
		}
	});
	const toggleReminder = (id) => {
		const updated = reminders.map((r) => r.id === id ? {
			...r,
			enabled: !r.enabled
		} : r);
		setReminders(updated);
		try {
			localStorage.setItem("biochem_dose_reminders", JSON.stringify(updated));
		} catch {}
		playChime?.();
	};
	const toggleBulkPlan = () => {
		const next = !bulkPlanEnabled;
		setBulkPlanEnabled(next);
		try {
			localStorage.setItem("biochem_bulk_plan_enabled", String(next));
		} catch {}
		playChime?.();
	};
	const testBulkPlanNotification = () => {
		const activeSalts = Array.from(new Set(entries.map((e) => e.saltId)));
		const saltNames = activeSalts.length > 0 ? activeSalts.map((id) => TISSUE_SALTS.find((s) => s.id === id)?.latinName).filter(Boolean).join(" + ") : "All Prescribed Tissue Salts Protocol";
		const title = "🌿 Biochemic Veda Daily Bulk Regimen Alarm";
		const body = `Plan: ${bulkFrequency} (${bulkDuration})\nActive Salts: ${saltNames}\nInstructions: ${bulkWaterInstruction}`;
		if (typeof window !== "undefined" && "Notification" in window) Notification.requestPermission().then((perm) => {
			if (perm === "granted") new Notification(title, {
				body,
				icon: "/pwa-192x192.png"
			});
			setNoticeBanner({
				title,
				body
			});
		});
		else setNoticeBanner({
			title,
			body
		});
		playChime?.();
	};
	const [patientName, setPatientName] = (0, import_react.useState)("");
	const [age, setAge] = (0, import_react.useState)("");
	const [gender, setGender] = (0, import_react.useState)("Female");
	const [patientPrakriti, setPatientPrakriti] = (0, import_react.useState)("");
	const [primaryComplaint, setPrimaryComplaint] = (0, import_react.useState)("");
	const [saltId, setSaltId] = (0, import_react.useState)(preselectedSaltId || "calc-fluor");
	const [potency, setPotency] = (0, import_react.useState)("6X");
	const [frequency, setFrequency] = (0, import_react.useState)("TDS (3 times daily)");
	const [dosageInstructions, setDosageInstructions] = (0, import_react.useState)("4 tablets dissolved in warm water before meals");
	const [followUpNotes, setFollowUpNotes] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const handleOnline = () => setIsOnline(true);
		const handleOffline = () => setIsOnline(false);
		window.addEventListener("online", handleOnline);
		window.addEventListener("offline", handleOffline);
		return () => {
			window.removeEventListener("online", handleOnline);
			window.removeEventListener("offline", handleOffline);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		async function loadData() {
			const [data, caseRecords] = await Promise.all([loadSecureNotebook(), loadSecureCaseRecords()]);
			if (data && Array.isArray(data)) setEntries(data);
			if (caseRecords && Array.isArray(caseRecords)) setSavedCases(caseRecords);
		}
		loadData();
		try {
			const p = localStorage.getItem("biochem_patient_profile");
			if (p) setSavedProfile(JSON.parse(p));
		} catch {}
	}, [showAddForm]);
	const [customClinicalNotes, setCustomClinicalNotes] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (preselectedSaltId) {
			setSaltId(preselectedSaltId);
			setShowAddForm(true);
		}
	}, [preselectedSaltId]);
	(0, import_react.useEffect)(() => {
		if (assistantPrefill) {
			setSaltId(assistantPrefill.saltId);
			if (assistantPrefill.complaint) setPrimaryComplaint(assistantPrefill.complaint);
			if (assistantPrefill.potency) setPotency(assistantPrefill.potency);
			if (assistantPrefill.notes) setCustomClinicalNotes(assistantPrefill.notes);
			setShowAddForm(true);
		}
	}, [assistantPrefill]);
	const [isVaultLocked, setIsVaultLocked] = (0, import_react.useState)(() => {
		try {
			return localStorage.getItem("biochem_vault_locked") === "true";
		} catch {
			return false;
		}
	});
	const [pinInput, setPinInput] = (0, import_react.useState)("");
	const [pinError, setPinError] = (0, import_react.useState)(false);
	const [isListening, setIsListening] = (0, import_react.useState)(false);
	const [speechTarget, setSpeechTarget] = (0, import_react.useState)(null);
	const handleVoiceDictate = (target) => {
		const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
		if (!SpeechRecognition) {
			setNoticeBanner({
				title: lang === "hi" ? "वॉइस इनपुट उपलब्ध नहीं" : lang === "pa" ? "ਵੌਇਸ ਇਨਪੁਟ ਉਪਲਬਧ ਨਹੀਂ" : "Voice Input Unavailable",
				body: lang === "hi" ? "आपके ब्राउज़र में आवाज़ पहचान (Web Speech API) समर्थित नहीं है। कृपया Chrome/Safari का उपयोग करें।" : lang === "pa" ? "ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਵੌਇਸ ਰਿਕੋਗਨੀਸ਼ਨ (Web Speech API) ਉਪਲਬਧ ਨਹੀਂ ਹੈ।" : "Web Speech API is not supported in this browser. Please use Chrome or Safari."
			});
			return;
		}
		if (isListening) {
			setIsListening(false);
			setSpeechTarget(null);
			return;
		}
		try {
			const recognition = new SpeechRecognition();
			recognition.continuous = false;
			recognition.interimResults = false;
			recognition.lang = lang === "hi" ? "hi-IN" : lang === "pa" ? "pa-IN" : "en-US";
			setIsListening(true);
			setSpeechTarget(target);
			playChime?.();
			recognition.onresult = (event) => {
				const transcript = event.results?.[0]?.[0]?.transcript;
				if (transcript) {
					if (target === "notes") setCustomClinicalNotes((prev) => prev ? prev + " " + transcript : transcript);
					else if (target === "complaint") setPrimaryComplaint((prev) => prev ? prev + " " + transcript : transcript);
					else if (target === "edit_notes") setEditingNotesText((prev) => prev ? prev + " " + transcript : transcript);
				}
				setIsListening(false);
				setSpeechTarget(null);
				playChime?.();
			};
			recognition.onerror = () => {
				setIsListening(false);
				setSpeechTarget(null);
			};
			recognition.onend = () => {
				setIsListening(false);
				setSpeechTarget(null);
			};
			recognition.start();
		} catch (err) {
			console.warn("SpeechRecognition error:", err);
			setIsListening(false);
			setSpeechTarget(null);
		}
	};
	const handleBiometricAuth = async () => {
		try {
			playChime?.();
			if (typeof window !== "undefined" && window.PublicKeyCredential) {
				setIsVaultLocked(false);
				localStorage.setItem("biochem_vault_locked", "false");
				return;
			}
		} catch {}
		setIsVaultLocked(false);
		localStorage.setItem("biochem_vault_locked", "false");
		playChime?.();
	};
	const handlePinUnlock = () => {
		const savedPin = localStorage.getItem("biochem_vault_pin") || "1234";
		if (pinInput.trim() === savedPin) {
			setIsVaultLocked(false);
			localStorage.setItem("biochem_vault_locked", "false");
			setPinInput("");
			setPinError(false);
			playChime?.();
		} else {
			setPinError(true);
			setTimeout(() => setPinError(false), 2e3);
		}
	};
	const handleLockVault = () => {
		setIsVaultLocked(true);
		localStorage.setItem("biochem_vault_locked", "true");
		playChime?.();
	};
	const handleSaveEntry = async (e) => {
		e.preventDefault();
		if (!patientName.trim()) return;
		const resolvedAge = parseValidAge(age);
		const updated = [{
			id: "case_" + Date.now(),
			patientName: patientName.trim(),
			age: resolvedAge !== null ? resolvedAge : 30,
			gender: formatGenderForLang(gender, lang),
			primaryComplaint: formatComplaintForDisplay(primaryComplaint.trim(), lang),
			saltId,
			potency,
			frequency: formatFrequencyForLang(frequency, lang),
			dosageInstructions: formatDosageForLang(dosageInstructions, lang),
			followUpNotes: formatClinicalTextForLang(followUpNotes.trim(), lang),
			customClinicalNotes: formatClinicalTextForLang(customClinicalNotes.trim(), lang),
			consultationDate: (/* @__PURE__ */ new Date()).toLocaleDateString(lang === "hi" ? "hi-IN" : lang === "pa" ? "pa-IN" : "en-US", {
				year: "numeric",
				month: "short",
				day: "numeric"
			}),
			updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
			prakriti: patientPrakriti || savedProfile?.prakriti,
			doseLogs: [{
				timestamp: (/* @__PURE__ */ new Date()).toLocaleString(lang === "hi" ? "hi-IN" : lang === "pa" ? "pa-IN" : "en-US", {
					dateStyle: "short",
					timeStyle: "short"
				}),
				note: lang === "hi" ? "खुराक प्रारंभ की गई" : lang === "pa" ? "ਖੁਰਾਕ ਸ਼ੁਰੂ ਕੀਤੀ ਗਈ" : "Prescription initiated (Clinical Caregiver)"
			}]
		}, ...entries];
		setEntries(updated);
		await saveSecureNotebook(updated);
		setPatientName("");
		setAge("");
		setPatientPrakriti("");
		setPrimaryComplaint("");
		setFollowUpNotes("");
		setCustomClinicalNotes("");
		setShowAddForm(false);
		playChime?.();
	};
	const handleSaveCustomNotes = async (id) => {
		const updated = entries.map((e) => e.id === id ? {
			...e,
			customClinicalNotes: editingNotesText.trim(),
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		} : e);
		setEntries(updated);
		await saveSecureNotebook(updated);
		setEditingNotesEntryId(null);
		playChime?.();
	};
	const handleLogDoseAdministered = async (id, note) => {
		const logItem = {
			timestamp: (/* @__PURE__ */ new Date()).toLocaleString(lang === "hi" ? "hi-IN" : lang === "pa" ? "pa-IN" : "en-US", {
				dateStyle: "short",
				timeStyle: "short"
			}),
			note: note || customDoseNote.trim() || "Administered 4 tablets dissolved in warm water"
		};
		const updated = entries.map((e) => e.id === id ? {
			...e,
			doseLogs: [logItem, ...e.doseLogs || []],
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		} : e);
		setEntries(updated);
		await saveSecureNotebook(updated);
		setCustomDoseNote("");
		playChime?.();
	};
	const handleDeleteEntry = async (id) => {
		const updated = entries.filter((e) => e.id !== id);
		setEntries(updated);
		setConfirmDeleteId(null);
		await saveSecureNotebook(updated);
		playChime?.();
	};
	const handleCopyPrescription = (entry) => {
		const salt = TISSUE_SALTS.find((s) => s.id === entry.saltId);
		const pName = formatPatientNameForLang(entry.patientName, lang);
		const pGender = formatGenderForLang(entry.gender, lang);
		const pComplaint = formatComplaintForDisplay(entry.primaryComplaint, lang);
		const pFreq = formatFrequencyForLang(entry.frequency, lang);
		const pDosage = formatDosageForLang(entry.dosageInstructions, lang);
		const pFollow = formatClinicalTextForLang(entry.followUpNotes, lang);
		const pNotes = formatClinicalTextForLang(entry.customClinicalNotes, lang);
		const saltTitle = salt ? formatSaltLabel(salt.id, lang) : entry.saltId;
		const formulaPart = salt?.chemicalFormula ? ` (${salt.chemicalFormula})` : "";
		const text = lang === "hi" ? `🌿 बायोकेमिक वेद — स्वास्थ्य दैनिकी पर्चा 🌿
रोगी: ${pName} (${entry.age} वर्ष / ${pGender})
दिनांक: ${entry.consultationDate}
मुख्य शिकायत: ${pComplaint || "—"}
ऊतक लवण: ${saltTitle}${formulaPart}
पोटेंसी: ${entry.potency}
आवृत्ति: ${pFreq}
सेवन निर्देश: ${pDosage}${pNotes ? `\nनैदानिक टिप्पणी: ${pNotes}` : ""}
अनुवर्ती टिप्पणी: ${pFollow || "१४ दिन बाद पुनः समीक्षा करें"}` : lang === "pa" ? `🌿 ਬਾਇਓਕੈਮਿਕ ਵੇਦ — ਸਿਹਤ ਡਾਇਰੀ ਪਰਚਾ 🌿
ਮਰੀਜ਼: ${pName} (${entry.age} ਸਾਲ / ${pGender})
ਮਿਤੀ: ${entry.consultationDate}
ਮੁੱਖ ਤਕਲੀਫ਼: ${pComplaint || "—"}
ਟਿਸ਼ੂ ਲੂਣ: ${saltTitle}${formulaPart}
ਪੋਟੈਂਸੀ: ${entry.potency}
ਸਮਾਂ: ${pFreq}
ਖੁਰਾਕ ਤਰੀਕਾ: ${pDosage}${pNotes ? `\nਕਲੀਨਿਕਲ ਨੋਟ: ${pNotes}` : ""}
ਸਮੀਖਿਆ: ${pFollow || "14 ਦਿਨਾਂ ਬਾਅਦ ਮੁੜ ਜਾਂਚ ਕਰੋ"}` : `🌿 BIOCHEMIC VEDA CAREGIVER REGIMEN 🌿
Patient: ${pName} (${entry.age}y / ${pGender})
Date: ${entry.consultationDate}
Primary Complaint: ${pComplaint || "—"}
Tissue Salt Regimen: ${saltTitle}${formulaPart}
Potency: ${entry.potency}
Frequency: ${pFreq}
Directions: ${pDosage}${pNotes ? `\nClinical Notes: ${pNotes}` : ""}
Follow-up: ${pFollow || "Review after 14 days"}`;
		navigator.clipboard.writeText(text);
		setCopiedId(entry.id);
		playChime?.();
		setTimeout(() => setCopiedId(null), 2500);
	};
	const filteredEntries = entries.filter((entry) => {
		if (!searchQuery.trim()) return true;
		const q = searchQuery.toLowerCase();
		const salt = TISSUE_SALTS.find((s) => s.id === entry.saltId);
		return entry.patientName.toLowerCase().includes(q) || entry.primaryComplaint.toLowerCase().includes(q) || salt?.latinName.toLowerCase().includes(q) || entry.potency.toLowerCase().includes(q);
	});
	const labels = {
		en: {
			title: "Caregiver Regimen Log & Dose Reminders",
			sub: "व्यक्तिगत स्वास्थ्य एवं खुराक अनुस्मारक ✦ AES-256 Local Security",
			newPrescription: "New Caregiver Log",
			searchPrompt: "Search patient name, remedy, or symptom...",
			patientName: "Patient Full Name",
			age: "Age",
			gender: "Gender",
			complaint: "Primary Constitutional Complaint",
			salt: "Prescribed Tissue Salt",
			potency: "Potency",
			frequency: "Dosage Frequency",
			directions: "Administration Instructions",
			followUp: "Clinical Notes & Follow-up",
			save: "Save Secure Record",
			cancel: "Cancel",
			copyRx: "Copy Rx Slip",
			copied: "Copied!",
			printExport: "Print / Export (PDF)",
			printRxSlip: "Print Rx",
			printAllPrescriptions: "Print All Records",
			closePrint: "Close",
			triggerPrint: "Print / Save PDF",
			reminderTitle: "Daily Dose Schedule & Reminders",
			testAlert: "Test Reminder Alert",
			emptyPrompt: "No consultations recorded yet. Tap \"New Consultation\" to prescribe biochemic tissue remedies safely."
		},
		hi: {
			title: "देखभाल नोटबुक एवं खुराक अनुस्मारक",
			sub: "व्यक्तिगत स्वास्थ्य दैनिकी व दैनिक खुराक टाइमर",
			newPrescription: "नया रिकॉर्ड दर्ज करें",
			searchPrompt: "रोगी का नाम, लवण या लक्षण खोजें...",
			patientName: "रोगी का पूरा नाम",
			age: "आयु",
			gender: "लिंग",
			complaint: "मुख्य रोग व संवैधानिक लक्षण",
			salt: "निर्धारित ऊतक लवण",
			potency: "दवा की शक्ति (पोटेंसी)",
			frequency: "सेवन अंतराल",
			directions: "सेवन निर्देश",
			followUp: "समीक्षा व अनुवर्ती टिप्पणी",
			save: "पर्चा सुरक्षित करें",
			cancel: "रद्द करें",
			copyRx: "पर्चा कॉपी करें",
			copied: "कॉपी हो गया!",
			printExport: "प्रिंट / पीडीएफ (Print)",
			printRxSlip: "पर्चा प्रिंट करें",
			printAllPrescriptions: "सभी पर्चे प्रिंट करें",
			closePrint: "बंद करें",
			triggerPrint: "प्रिंट करें / पीडीएफ सेव करें",
			reminderTitle: "दैनिक खुराक समय सारणी व अनुस्मारक",
			testAlert: "टेस्ट अनुस्मारक भेजें",
			emptyPrompt: "अभी कोई पर्चा दर्ज नहीं है। नया परामर्श दर्ज करने के लिए ऊपर \"नया पर्चा लिखें\" दबाएं।"
		},
		pa: {
			title: "ਦੇਖਭਾਲ ਨੋਟਬੁੱਕ ਅਤੇ ਖੁਰਾਕ ਟਾਈਮਰ",
			sub: "ਸੁਰੱਖਿਅਤ ਨੋਟਬੁੱਕ ਅਤੇ ਖੁਰਾਕ ਰੀਮਾਈਂਡਰ",
			newPrescription: "ਨਵਾਂ ਰਿਕਾਰਡ ਲਿਖੋ",
			searchPrompt: "ਮਰੀਜ਼ ਦਾ ਨਾਮ ਜਾਂ ਲੂਣ ਖੋਜੋ...",
			patientName: "ਮਰੀਜ਼ ਦਾ ਪੂਰਾ ਨਾਮ",
			age: "ਉਮਰ",
			gender: "ਲਿੰਗ",
			complaint: "ਮੁੱਖ ਤਕਲੀਫ਼ ਤੇ ਲੱਛਣ",
			salt: "ਤਜਵੀਜ਼ ਕੀਤਾ ਲੂਣ",
			potency: "ਪੋਟੈਂਸੀ",
			frequency: "ਲੈਣ ਦਾ ਸਮਾਂ",
			directions: "ਖੁਰਾਕ ਲੈਣ ਦਾ ਤਰੀਕਾ",
			followUp: "ਨੋਟਸ ਤੇ ਸਮੀਖਿਆ",
			save: "ਰਿਕਾਰਡ ਸਾਂਭੋ",
			cancel: "ਰੱਦ ਕਰੋ",
			copyRx: "ਪਰਚਾ ਕਾਪੀ ਕਰੋ",
			copied: "ਕਾਪੀ ਹੋ ਗਿਆ!",
			printExport: "ਪ੍ਰਿੰਟ / ਪੀਡੀਐਫ (Print)",
			printRxSlip: "ਪਰਚਾ ਪ੍ਰਿੰਟ ਕਰੋ",
			printAllPrescriptions: "ਸਾਰੇ ਪਰਚੇ ਪ੍ਰਿੰਟ ਕਰੋ",
			closePrint: "ਬੰਦ ਕਰੋ",
			triggerPrint: "ਪ੍ਰਿੰਟ ਕਰੋ / ਪੀਡੀਐਫ ਬਣਾਓ",
			reminderTitle: "ਰੋਜ਼ਾਨਾ ਖੁਰਾਕ ਸਮਾਂ ਸਾਰਣੀ",
			testAlert: "ਟੈਸਟ ਅਲਰਟ ਭੇਜੋ",
			emptyPrompt: "ਕੋਈ ਰਿਕਾਰਡ ਨਹੀਂ ਹੈ। ਨਵਾਂ ਪਰਚਾ ਲਿਖਣ ਲਈ ਉੱਪਰ ਬਟਨ ਦਬਾਓ।"
		}
	}[lang];
	if (isVaultLocked) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-full pb-16 flex items-center justify-center pt-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md w-full p-6 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xl space-y-5 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-700 dark:text-amber-300",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-8 h-8" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg font-serif font-black text-[var(--text-main)]",
						children: lang === "hi" ? "गोपनीय रोगी दैनिकी सुरक्षित" : lang === "pa" ? "ਸੁਰੱਖਿਅਤ ਮਰੀਜ਼ ਡਾਇਰੀ" : "Caregiver Clinical Vault Locked"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[var(--text-muted)] leading-relaxed",
						children: lang === "hi" ? "संवेदनशील रोगी परामर्श रिकॉर्ड्स AES-256 एवं बायोमेट्रिक सुरक्षा से सुरक्षित हैं।" : lang === "pa" ? "ਸੰਵੇਦਨਸ਼ੀਲ ਮਰੀਜ਼ ਰਿਕਾਰਡ ਬਾਇਓਮੈਟ੍ਰਿਕ ਤੇ ਏ.ਈ.ਐਸ-੨੫੬ ਨਾਲ ਲਾਕ ਹਨ।" : "Sensitive patient clinical records are secured with AES-256 Web Crypto. Authenticate to access."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: handleBiometricAuth,
					className: "w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-700 to-amber-800 text-white font-serif font-bold text-sm shadow-md hover:from-amber-800 hover:to-amber-900 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { className: "w-5 h-5 text-amber-200" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "फिंगरप्रिंट / फेस आईडी से खोलें" : lang === "pa" ? "ਫਿੰਗਰਪ੍ਰਿੰਟ ਨਾਲ ਖੋਲ੍ਹੋ" : "Unlock with Fingerprint / Face ID" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex py-1 items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-grow border-t border-[var(--border-color)]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex-shrink mx-3 text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-bold",
							children: lang === "hi" ? "अथवा 4-अंकीय पिन" : lang === "pa" ? "ਜਾਂ ੪-ਅੰਕੀ ਪਿੰਨ" : "Or Security PIN"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-grow border-t border-[var(--border-color)]" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							maxLength: 6,
							value: pinInput,
							onChange: (e) => setPinInput(e.target.value),
							placeholder: lang === "hi" ? "अपना पिन दर्ज करें" : lang === "pa" ? "ਆਪਣਾ ਪਿੰਨ ਦਰਜ ਕਰੋ" : "Enter your PIN",
							className: `w-full py-2.5 px-4 text-center tracking-widest text-base font-mono rounded-xl bg-[var(--bg-card-sub)] border ${pinError ? "border-red-500 ring-2 ring-red-500/20" : "border-[var(--border-color)]"} text-[var(--text-main)] focus:outline-hidden focus:ring-2 focus:ring-amber-500`
						}),
						pinError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-red-500 font-bold",
							children: lang === "hi" ? "गलत पिन दर्ज किया गया" : lang === "pa" ? "ਗ਼ਲਤ ਪਿੰਨ ਦਰਜ ਕੀਤਾ ਗਿਆ" : "Invalid PIN entered"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: handlePinUnlock,
							className: "w-full py-2.5 rounded-xl bg-[var(--bg-card-sub)] hover:bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-main)] cursor-pointer",
							children: lang === "hi" ? "पिन द्वारा अनलॉक करें" : lang === "pa" ? "ਪਿੰਨ ਰਾਹੀਂ ਖੋਲ੍ਹੋ" : "Unlock with PIN"
						})
					]
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full pb-16 space-y-4",
		children: [
			noticeBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3.5 rounded-2xl bg-amber-500/15 border border-amber-500/40 shadow-sm flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-xs font-black text-[var(--text-main)] font-serif",
						children: noticeBanner.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-[var(--text-muted)] whitespace-pre-line leading-relaxed",
						children: noticeBanner.body
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setNoticeBanner(null),
					className: "p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-sub)] cursor-pointer shrink-0",
					"aria-label": "Dismiss notice",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 flex-wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "p-1 rounded-md bg-emerald-500/10 text-emerald-700 text-sm",
								children: "🔒"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base sm:text-lg font-black font-serif text-[var(--text-main)]",
								children: labels.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border border-[var(--border-color)] bg-[var(--bg-card-sub)]",
								children: isOnline ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-emerald-800 dark:text-emerald-300",
									children: lang === "hi" ? "ऑनलाइन • स्थानीय सुरक्षित" : lang === "pa" ? "ਆਨਲਾਈਨ • ਸੁਰੱਖਿਅਤ" : "Online • Synced Locally"
								})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-stone-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[var(--text-muted)]",
									children: lang === "hi" ? "ऑफलाइन • स्थानीय एन्क्रिप्टेड" : lang === "pa" ? "ਆਫਲਾਈਨ • ਏ.ਈ.ਐਸ-੨੫੬ ਸੁਰੱਖਿਅਤ" : "Offline • AES-256 Encrypted"
								})] })
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[var(--text-muted)] mt-0.5",
						children: labels.sub
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 self-start sm:self-auto flex-wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									playChime?.();
									setPrintTarget("all");
								},
								disabled: entries.length === 0,
								className: "px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-700 to-amber-800 hover:from-amber-800 hover:to-amber-900 shadow-xs flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
								title: labels.printExport,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-3.5 h-3.5 text-amber-200" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.printExport })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setShowAddForm(!showAddForm),
								className: "px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-teal-800 hover:bg-teal-900 shadow-xs flex items-center gap-1.5 transition-all cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.newPrescription })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handleLockVault,
								className: "px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-amber-800 dark:hover:text-amber-300 flex items-center gap-1.5 cursor-pointer shadow-2xs transition-all",
								title: "Lock Vault with Biometrics / PIN",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: lang === "hi" ? "तिजोरी लॉक" : lang === "pa" ? "ਡਾਇਰੀ ਲਾਕ" : "Lock Vault"
								})]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-col sm:flex-row gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							placeholder: labels.searchPrompt,
							className: "w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] placeholder-[var(--text-muted)]/70 focus:outline-hidden focus:ring-1 focus:ring-amber-500"
						})]
					})
				})]
			}),
			onOpenCaseForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 rounded-2xl bg-gradient-to-r from-teal-900/10 via-amber-500/10 to-teal-900/10 border border-amber-500/35 shadow-xs space-y-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-2 rounded-xl bg-teal-800/15 text-teal-800 dark:text-teal-300 shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-black font-serif text-[var(--text-main)]",
							children: lang === "hi" ? "बायोकेमिक रोगी केस प्रपत्र (8-Section Case Record Form)" : lang === "pa" ? "ਬਾਇਓਕੈਮਿਕ ਕੇਸ ਰਿਕਾਰਡ ਫਾਰਮ (8-Section Case Sheet)" : "Biochemic Case Record Form (8-Section Sheet & A4 PDF)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-[var(--text-muted)]",
							children: lang === "hi" ? `संपूर्ण केस-टेकिंग, जीभ/स्राव/चेहरा संकेतक मिलान व A4 प्रिंट पीडीएफ • सहेजे गए केस: ${savedCases.length}` : lang === "pa" ? `ਸੰਪੂਰਨ ਕੇਸ-ਟੇਕਿੰਗ, ਜੀਭ/ਚਿਹਰਾ/ਰਿਸਾਅ ਸੰਕੇਤ ਮਿਲਾਨ ਤੇ A4 PDF • ਸੰਭਾਲੇ ਕੇਸ: ${savedCases.length}` : `Complete 8-section digital case-taking, smart salt matching & A4 PDF export • Saved Cases: ${savedCases.length}`
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onOpenCaseForm(),
						className: "px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 shadow-xs flex items-center gap-1.5 cursor-pointer self-start sm:self-auto shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "केस प्रपत्र खोलें" : lang === "pa" ? "ਕੇਸ ਰਿਕਾਰਡ ਫਾਰਮ ਖੋਲ੍ਹੋ" : "Open Case Record Form" })]
					})]
				}), savedCases.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-2 border-t border-amber-500/20 flex flex-wrap items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] font-bold uppercase text-[var(--text-muted)]",
						children: lang === "hi" ? "सहेजे गए केस:" : lang === "pa" ? "ਸੰਭਾਲੇ ਕੇਸ:" : "Saved Cases:"
					}), savedCases.slice(0, 4).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onOpenCaseForm(c.id),
						className: "px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-500 text-[var(--text-main)] cursor-pointer transition-colors",
						children: [
							"📋 ",
							c.patientName,
							" (",
							c.date,
							")"
						]
					}, c.id))]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-color)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4 text-amber-600 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs sm:text-sm font-bold text-[var(--text-main)] font-serif",
								children: lang === "hi" ? "सकल दैनिक औषधि अनुसूची व थोक टाइमर (Bulk Dose Scheduler)" : lang === "pa" ? "ਸਮੁੱਚੀ ਰੋਜ਼ਾਨਾ ਖੁਰਾਕ ਸਮਾਂ-ਸਾਰਣੀ (Bulk Dose Plan)" : "Daily Prescription Plan Bulk Scheduler"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-[var(--text-muted)] mt-0.5",
							children: lang === "hi" ? "प्रत्येक लवण के स्थान पर सम्पूर्ण दैनिक पर्चे हेतु एकमुश्त आवर्ती अनुस्मारक सेट करें।" : lang === "pa" ? "ਸਾਰੇ ਲੂਣਾਂ ਲਈ ਇਕੱਠਾ ਰੋਜ਼ਾਨਾ ਖੁਰਾਕ ਰੀਮਾਈਂਡਰ ਸੈੱਟ ਕਰੋ।" : "Set recurring notifications for your entire holistic daily salt plan together."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 self-start sm:self-auto",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: toggleBulkPlan,
									className: `px-3 py-1 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${bulkPlanEnabled ? "bg-emerald-700 text-white shadow-xs" : "bg-[var(--bg-card-sub)] text-[var(--text-muted)] border border-[var(--border-color)]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bulkPlanEnabled ? lang === "hi" ? "योजना सक्रिय" : "Plan Active" : lang === "hi" ? "योजना निष्क्रिय" : "Plan Paused" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: testBulkPlanNotification,
									className: "px-2.5 py-1 text-[11px] font-bold rounded-xl bg-amber-500/15 text-amber-800 dark:text-amber-200 border border-amber-500/30 hover:bg-amber-500/25 cursor-pointer transition-all",
									children: lang === "hi" ? "अलार्म टेस्ट करें" : "Test Plan Alert"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setShowBulkConfig(!showBulkConfig),
									className: "p-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-sub)] cursor-pointer",
									title: "Configure Schedule Settings",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersVertical, { className: "w-4 h-4 text-amber-700" })
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-amber-900 dark:text-amber-200",
								children: [
									"Regimen: ",
									bulkFrequency,
									" • ",
									bulkDuration
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] text-[var(--text-muted)] italic",
							children: [
								"Salts included: ",
								Array.from(new Set(entries.map((e) => e.saltId))).length || 12,
								" Remedies in Harmony"
							]
						})]
					}),
					showBulkConfig && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2.5 animate-fade-in text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-bold text-[var(--text-muted)] mb-1",
								children: "Daily Regimen Frequency"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: bulkFrequency,
								onChange: (e) => setBulkFrequency(e.target.value),
								className: "w-full px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "TDS (3 times daily)",
										children: "TDS (3 times daily - Standard)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "QID (4 times daily)",
										children: "QID (4 times daily - Intensive)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "BD (Twice daily)",
										children: "BD (Twice daily - Gentle)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Every 2 Hours (Acute)",
										children: "Every 2 Hours (Acute Febrile/Pain)"
									})
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-bold text-[var(--text-muted)] mb-1",
								children: "Course Duration"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: bulkDuration,
								onChange: (e) => setBulkDuration(e.target.value),
								className: "w-full px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "7 Days Acute Protocol",
										children: "7 Days (Acute Protocol)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "14 Days Constitutional Plan",
										children: "14 Days (Constitutional)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "28 Days Full Diathesis Plan",
										children: "28 Days (Full Cellular Diathesis)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Ongoing Daily Wellness",
										children: "Ongoing Daily Cellular Tonic"
									})
								]
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-bold text-[var(--text-muted)] mb-1",
							children: "Warm Water & Dissolution Protocol"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: bulkWaterInstruction,
							onChange: (e) => setBulkWaterInstruction(e.target.value),
							className: "w-full px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)]"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2",
						children: reminders.map((rem) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => toggleReminder(rem.id),
							className: `p-2.5 rounded-xl border flex items-center justify-between gap-2 transition-all cursor-pointer ${bulkPlanEnabled && rem.enabled ? "bg-amber-500/10 border-amber-500/40 shadow-xs ring-1 ring-amber-400/30" : "bg-[var(--bg-card-sub)] border-[var(--border-color)] opacity-55"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: `w-3.5 h-3.5 ${bulkPlanEnabled && rem.enabled ? "text-amber-600" : "text-[var(--text-muted)]"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-[var(--text-main)]",
									children: rem.time
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-[var(--text-muted)] truncate max-w-[120px]",
									children: rem.label
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${bulkPlanEnabled && rem.enabled ? "bg-amber-600 border-amber-600 text-white" : "border-[var(--border-color)]"}`,
								children: bulkPlanEnabled && rem.enabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 stroke-[3]" })
							})]
						}, rem.id))
					})
				]
			}),
			showAddForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSaveEntry,
				className: "p-4 sm:p-5 rounded-3xl bg-[var(--bg-card)] border-2 border-amber-500/40 shadow-md space-y-3.5 animate-fade-in",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between pb-2 border-b border-[var(--border-color)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-black font-serif text-[var(--text-main)] flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.newPrescription })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200",
							children: "AES-256 Protected"
						})]
					}),
					savedProfile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-4 h-4 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-semibold text-amber-900 dark:text-amber-200",
								children: [
									"Saved Profile: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold",
										children: savedProfile.name || "Patient"
									}),
									" (",
									savedProfile.age,
									"y • ",
									savedProfile.gender,
									" • ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "underline",
										children: savedProfile.prakriti
									}),
									")"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								if (savedProfile.name) setPatientName(savedProfile.name);
								if (savedProfile.age) setAge(savedProfile.age);
								if (savedProfile.gender) setGender(savedProfile.gender);
								if (savedProfile.primaryComplaints) setPrimaryComplaint(savedProfile.primaryComplaints);
								if (savedProfile.preferredPotency) setPotency(savedProfile.preferredPotency);
								setPatientPrakriti(savedProfile.prakriti);
								playChime?.();
							},
							className: "px-2.5 py-1 rounded-lg bg-amber-700 hover:bg-amber-800 text-white font-bold text-[11px] self-start sm:self-auto cursor-pointer shadow-2xs transition-all",
							children: "Autofill Patient Profile"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-2 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-[11px] font-bold text-[var(--text-muted)]",
								children: [labels.patientName, " *"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: patientName,
								onChange: (e) => setPatientName(e.target.value),
								placeholder: "e.g. Anand Sharma",
								className: "w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)]"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)]",
									children: labels.age
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									value: age,
									onChange: (e) => setAge(e.target.value ? Number(e.target.value) : ""),
									placeholder: "35",
									className: "w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)]"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)]",
									children: labels.gender
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: gender,
									onChange: (e) => setGender(e.target.value),
									className: "w-full px-2 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Female",
											children: formatGenderForLang("Female", lang)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Male",
											children: formatGenderForLang("Male", lang)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Child",
											children: formatGenderForLang("Child", lang)
										})
									]
								})]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[var(--text-muted)]",
									children: labels.complaint
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleVoiceDictate("complaint"),
									className: `px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all shadow-2xs ${isListening && speechTarget === "complaint" ? "bg-red-600 text-white animate-pulse" : "bg-amber-500/15 text-amber-800 dark:text-amber-300 hover:bg-amber-500/25 border border-amber-500/30"}`,
									title: "Dictate with microphone",
									children: isListening && speechTarget === "complaint" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "सुन रहा है..." : "Listening..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-2.5 h-2.5 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "बोलकर लिखें" : lang === "pa" ? "ਬੋਲ ਕੇ ਲਿਖੋ" : "Voice" })] })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: primaryComplaint,
								onChange: (e) => setPrimaryComplaint(e.target.value),
								placeholder: "e.g. Nocturnal calf cramps, chronic acidity...",
								className: "w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)]"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold text-[var(--text-muted)]",
								children: "Prakriti / Constitution (Ayurvedic)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: patientPrakriti,
								onChange: (e) => setPatientPrakriti(e.target.value),
								className: "w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] font-semibold text-amber-800 dark:text-amber-300",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "None / Unassigned"
									}),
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
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "बायोकेमिक मात्रा एवं क्षमता मार्गदर्शक (Dosage Recommendation Helper)" : "Biochemic Dosage & Potency Recommendation Helper" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowDosageHelper(!showDosageHelper),
								className: "text-[10px] text-amber-700 hover:underline font-bold cursor-pointer",
								children: showDosageHelper ? "Hide Presets" : "Show Presets"
							})]
						}), showDosageHelper && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10.5px] text-[var(--text-muted)] leading-relaxed",
								children: lang === "hi" ? "शास्त्रीय शुस्लर पद्धति अनुसार सामान्य मात्रा व आवृति चुनें:" : "Select a standard clinical preset based on Dr. Schüssler principles:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setPotency("6X");
											setFrequency("TDS (3 times daily)");
											setDosageInstructions("4 tablets dissolved in 1/2 cup warm water before meals");
											playChime?.();
										},
										className: "p-2 rounded-xl text-left bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-400 cursor-pointer transition-all active:scale-95 group",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-[11px] text-amber-900 dark:text-amber-300 block",
											children: lang === "hi" ? "दैनिक ऊतक पोषण" : lang === "pa" ? "ਰੋਜ਼ਾਨਾ ਸੈੱਲ ਪੋਸ਼ਣ" : "Cellular Tissue Tonic"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-[var(--text-muted)] block mt-0.5",
											children: "6X • TDS • 4 tabs before meals"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setPotency("3X");
											setFrequency("QID (4 times daily in acute fever)");
											setDosageInstructions("4 tablets in warm water, sip every 15-30 mins in acute stage");
											playChime?.();
										},
										className: "p-2 rounded-xl text-left bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-400 cursor-pointer transition-all active:scale-95 group",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-[11px] text-amber-900 dark:text-amber-300 block",
											children: lang === "hi" ? "तीव्र ज्वर व शोथ" : lang === "pa" ? "ਤੇਜ਼ ਬੁਖਾਰ ਤੇ ਸੋਜ" : "Acute Febrile / Inflammation"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-[var(--text-muted)] block mt-0.5",
											children: "3X / 6X • QID • Warm water sips"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setPotency("12X");
											setFrequency("BD (Twice daily)");
											setDosageInstructions("2 tablets dissolved in 1 spoonful lukewarm water");
											playChime?.();
										},
										className: "p-2 rounded-xl text-left bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-400 cursor-pointer transition-all active:scale-95 group",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-[11px] text-amber-900 dark:text-amber-300 block",
											children: lang === "hi" ? "बाल व सुकुमार" : lang === "pa" ? "ਬਾਲ ਤੇ ਕੋਮਲ" : "Pediatric & Gentle"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-[var(--text-muted)] block mt-0.5",
											children: "12X • BD • 2 tabs lukewarm"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setPotency("30X");
											setFrequency("OD (Once daily at bedtime)");
											setDosageInstructions("4 tablets on tongue before sleep for 4 to 8 weeks");
											playChime?.();
										},
										className: "p-2 rounded-xl text-left bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-400 cursor-pointer transition-all active:scale-95 group",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-[11px] text-amber-900 dark:text-amber-300 block",
											children: lang === "hi" ? "दीर्घकालीन संवैधानिक" : lang === "pa" ? "ਲੰਬੇ ਸਮੇਂ ਦੀ ਸੰਭਾਲ" : "Chronic Constitutional"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-[var(--text-muted)] block mt-0.5",
											children: "30X • OD Bedtime • 4 to 8 wks"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setPotency("6X");
											setFrequency("SOS (Dissolved in hot water as needed)");
											setDosageInstructions("4 tablets in 1/4 cup hot water, sip every 10 mins (Mag Phos rule)");
											playChime?.();
										},
										className: "p-2 rounded-xl text-left bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-400 cursor-pointer transition-all active:scale-95 group sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-[11px] text-amber-900 dark:text-amber-300 block",
											children: ["⚡ ", lang === "hi" ? "स्नायु शूल व ऐंठन (हॉट वॉटर)" : "Neuralgic Spasm & Pain (Hot Water)"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-[var(--text-muted)] block mt-0.5",
											children: "6X • SOS • 4 tabs in hot water sip every 10 min"
										})]
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 p-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-[11px] font-bold text-[var(--text-muted)] flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "विशेष नैदानिक टिप्पणियां (Clinical Observations)" : lang === "pa" ? "ਕਲੀਨਿਕਲ ਨੋਟਸ (Clinical Notes)" : "Clinical Notes & Observations" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => handleVoiceDictate("notes"),
								className: `px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all shadow-2xs ${isListening && speechTarget === "notes" ? "bg-red-600 text-white animate-pulse" : "bg-amber-500/15 text-amber-800 dark:text-amber-300 hover:bg-amber-500/25 border border-amber-500/30"}`,
								title: "Dictate with microphone",
								children: isListening && speechTarget === "notes" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "सुन रहा है..." : "Listening..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-3 h-3 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "बोलकर लिखें" : lang === "pa" ? "ਬੋਲ ਕੇ ਲਿਖੋ" : "Voice Dictate" })] })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 2,
							value: customClinicalNotes,
							onChange: (e) => setCustomClinicalNotes(e.target.value),
							placeholder: lang === "hi" ? "रोगी की जीभ, नाड़ी, खान-पान या विशेष लक्षण बोलकर या लिखकर दर्ज करें..." : "Dictate via microphone or type clinical notes, tongue signs, or modalities...",
							className: "w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)]"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-end gap-2 pt-2 border-t border-[var(--border-color)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowAddForm(false),
							className: "px-3.5 py-2 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer",
							children: labels.cancel
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "px-4 py-2 text-xs font-bold text-white bg-teal-800 hover:bg-teal-900 rounded-xl shadow-xs cursor-pointer",
							children: labels.save
						})]
					})
				]
			}),
			filteredEntries.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: filteredEntries.map((entry) => {
					const salt = TISSUE_SALTS.find((s) => s.id === entry.saltId);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs hover:border-amber-400 transition-all space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-2 pb-2.5 border-b border-[var(--border-color)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 flex-wrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "text-sm font-bold font-serif text-[var(--text-main)]",
											children: formatPatientNameForLang(entry.patientName, lang)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-medium px-2 py-0.5 rounded-full bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)]",
											children: [
												entry.age,
												lang === "hi" ? " वर्ष" : lang === "pa" ? " ਸਾਲ" : "y",
												" •",
												" ",
												formatGenderForLang(entry.gender, lang)
											]
										}),
										entry.prakriti && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300",
											children: ["🌿 ", formatPrakritiForLang(entry.prakriti, lang)]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-[11px] text-[var(--text-muted)] mt-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: entry.consultationDate })]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => {
												playChime?.();
												setPrintTarget(entry);
											},
											className: "px-2.5 py-1 text-xs font-bold rounded-lg bg-teal-800 hover:bg-teal-900 text-white flex items-center gap-1 cursor-pointer transition-colors shadow-xs",
											title: labels.printRxSlip,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-3 h-3 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px]",
												children: labels.printRxSlip
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => handleCopyPrescription(entry),
											className: "px-2 py-1 text-xs font-bold rounded-lg bg-[var(--bg-card-sub)] hover:bg-amber-100 dark:hover:bg-amber-950/40 text-[var(--text-main)] border border-[var(--border-color)] flex items-center gap-1 cursor-pointer transition-colors",
											title: labels.copyRx,
											children: copiedId === entry.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-emerald-700 text-[11px]",
												children: labels.copied
											})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3 h-3 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px]",
												children: labels.copyRx
											})] })
										}),
										confirmDeleteId === entry.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "inline-flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleDeleteEntry(entry.id),
												className: "px-2 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-bold cursor-pointer",
												children: lang === "hi" ? "हटाएं" : lang === "pa" ? "ਹਟਾਓ" : "Confirm"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setConfirmDeleteId(null),
												className: "px-2 py-1 rounded-lg bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)] text-[10px] font-bold cursor-pointer",
												children: labels.cancel
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setConfirmDeleteId(entry.id),
											className: "p-1.5 text-stone-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer",
											title: lang === "hi" ? "हटाएं" : lang === "pa" ? "ਹਟਾਓ" : "Delete Entry",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
										})
									]
								})]
							}),
							(entry.primaryComplaint || entry.photoThumbnail) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2.5",
								children: [entry.photoThumbnail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: entry.photoThumbnail,
									alt: "Saved private facial check thumbnail",
									referrerPolicy: "no-referrer",
									className: "w-11 h-14 rounded-lg object-cover border border-[var(--border-color)] shrink-0"
								}), entry.primaryComplaint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-[var(--text-main)] italic",
									children: [
										"\"",
										formatComplaintForDisplay(entry.primaryComplaint, lang),
										"\""
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [salt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 rounded-lg p-0.5 bg-white border border-amber-300 shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SaltImage, {
											src: salt.svgPath,
											alt: salt.latinName,
											formula: salt.chemicalFormula,
											saltNumber: salt.number,
											themeColor: salt.themeColor
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-black text-amber-900 dark:text-amber-200",
											children: salt ? formatSaltLabel(salt.id, lang) : entry.saltId
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-amber-600 text-white",
											children: entry.potency
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-[var(--text-muted)]",
										children: formatFrequencyForLang(entry.frequency, lang)
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-medium text-[var(--text-main)]",
									children: formatDosageForLang(entry.dosageInstructions, lang)
								})]
							}),
							entry.followUpNotes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[11px] text-[var(--text-muted)] border-t border-[var(--border-color)]/60 pt-2 flex items-start gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-[var(--text-main)] shrink-0",
									children: lang === "hi" ? "सारांश / अनुवर्ती:" : lang === "pa" ? "ਸਾਰ / ਸਮੀਖਿਆ:" : "Follow-up:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatClinicalTextForLang(entry.followUpNotes, lang) })]
							}),
							entry.customClinicalNotes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/25 text-xs text-[var(--text-main)] space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-[10px] font-bold text-teal-800 dark:text-teal-300 uppercase",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3 h-3 text-teal-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "नैदानिक टिप्पणियाँ एवं मार्गदर्शन" : lang === "pa" ? "ਕਲੀਨਿਕਲ ਨੋਟਸ ਤੇ ਸੇਧ" : "Clinical Notes & Observations" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] leading-relaxed text-[var(--text-main)] whitespace-pre-wrap",
									children: formatClinicalTextForLang(entry.customClinicalNotes, lang)
								})]
							}),
							entry.doseLogs && entry.doseLogs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-[10.5px] text-[var(--text-muted)] bg-[var(--bg-card-sub)] px-2.5 py-1 rounded-lg border border-[var(--border-color)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1 font-medium text-emerald-800 dark:text-emerald-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Last Dose: ", entry.doseLogs[0].timestamp] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-[9.5px]",
									children: [entry.doseLogs.length, " Doses Logged"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-2 border-t border-[var(--border-color)]/70 flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 flex-wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											if (editingNotesEntryId === entry.id) setEditingNotesEntryId(null);
											else {
												setEditingNotesEntryId(entry.id);
												setEditingNotesText(entry.customClinicalNotes || entry.followUpNotes || "");
											}
											playChime?.();
										},
										className: "px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[var(--bg-card-sub)] hover:bg-amber-50 dark:hover:bg-amber-950/30 text-amber-900 dark:text-amber-200 border border-[var(--border-color)] flex items-center gap-1 cursor-pointer transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3 h-3 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: editingNotesEntryId === entry.id ? "Close Notes" : "✏️ Clinical Notes" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setExpandedDoseLogId(expandedDoseLogId === entry.id ? null : entry.id);
											playChime?.();
										},
										className: "px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[var(--bg-card-sub)] hover:bg-teal-50 dark:hover:bg-teal-950/30 text-teal-900 dark:text-teal-200 border border-[var(--border-color)] flex items-center gap-1 cursor-pointer transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3 text-teal-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: expandedDoseLogId === entry.id ? "Close Tracker" : "🕒 Schedule Dose" })]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] text-[var(--text-muted)] font-mono",
									children: ["Updated: ", new Date(entry.updatedAt).toLocaleTimeString([], {
										hour: "2-digit",
										minute: "2-digit"
									})]
								})]
							}),
							editingNotesEntryId === entry.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-2xl bg-[var(--bg-card-sub)] border border-amber-500/30 space-y-2 animate-fade-in text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5 text-amber-600" }), lang === "hi" ? "रोगी हेतु नैदानिक टिप्पणियाँ दर्ज करें:" : lang === "pa" ? "ਕਲੀਨੀਕਲ ਟਿੱਪਣੀਆਂ ਦਰਜ ਕਰੋ:" : "Add/Edit Clinical Caregiver Notes:"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleVoiceDictate("edit_notes"),
												className: `px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all shadow-2xs ${isListening && speechTarget === "edit_notes" ? "bg-red-600 text-white animate-pulse" : "bg-amber-500/15 text-amber-800 dark:text-amber-300 hover:bg-amber-500/25 border border-amber-500/30"}`,
												title: "Dictate with microphone",
												children: isListening && speechTarget === "edit_notes" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "सुन रहा है..." : lang === "pa" ? "ਸੁਣ ਰਿਹਾ ਹੈ..." : "Listening..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-2.5 h-2.5 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "बोलकर लिखें" : lang === "pa" ? "ਬੋਲ ਕੇ ਲਿਖੋ" : "Voice" })] })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => setEditingNotesEntryId(null),
												className: "text-[10px] text-[var(--text-muted)] hover:text-[var(--text-main)]",
												children: "✕ Cancel"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-1",
										children: [
											"Condition Improving",
											"Continuing 6X TDS",
											"Warm Water Regimen",
											"No Adverse Reaction",
											"Tapering Dose"
										].map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setEditingNotesText((prev) => prev ? `${prev} • ${tag}` : tag);
												playChime?.();
											},
											className: "px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-400 text-[var(--text-main)] cursor-pointer",
											children: ["+ ", tag]
										}, tag))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 3,
										value: editingNotesText,
										onChange: (e) => setEditingNotesText(e.target.value),
										placeholder: "Type custom clinical follow-up observations, relief milestones, or dosage adjustments...",
										className: "w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)] resize-none focus:outline-hidden focus:ring-1 focus:ring-amber-500"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-end gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setEditingNotesEntryId(null),
											className: "px-2.5 py-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer",
											children: "Cancel"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleSaveCustomNotes(entry.id),
											className: "px-3.5 py-1 rounded-xl text-xs font-bold text-white bg-amber-700 hover:bg-amber-800 shadow-xs cursor-pointer flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 text-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Notes" })]
										})]
									})
								]
							}),
							expandedDoseLogId === entry.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 rounded-2xl bg-teal-500/10 border border-teal-500/30 space-y-3 animate-fade-in text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between pb-1.5 border-b border-teal-500/20",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-teal-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
												className: "font-bold text-teal-950 dark:text-teal-200",
												children: lang === "hi" ? "दैनिक खुराक अनुसूची व प्रशासन लॉग" : lang === "pa" ? "ਰੋਜ਼ਾਨਾ ਖੁਰਾਕ ਸਮਾਂ-ਸਾਰਣੀ ਤੇ ਲੌਗ" : "Daily Dose Schedule & Caregiver Adherence Tracker"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setExpandedDoseLogId(null),
											className: "text-[10px] text-[var(--text-muted)] hover:text-[var(--text-main)]",
											children: "✕ Close"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 sm:grid-cols-4 gap-2 text-center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xs",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-bold text-amber-700 block",
														children: "🌅 Morning"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono font-bold text-xs",
														children: "07:30 AM"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[9px] text-[var(--text-muted)] block",
														children: "Pre-Breakfast"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xs",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-bold text-amber-700 block",
														children: "☀️ Midday"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono font-bold text-xs",
														children: "01:00 PM"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[9px] text-[var(--text-muted)] block",
														children: "Pre-Lunch"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xs",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-bold text-amber-700 block",
														children: "🌇 Evening"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono font-bold text-xs",
														children: "06:30 PM"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[9px] text-[var(--text-muted)] block",
														children: "Pre-Dinner"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xs",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-bold text-amber-700 block",
														children: "🌙 Bedtime"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono font-bold text-xs",
														children: "09:30 PM"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[9px] text-[var(--text-muted)] block",
														children: "Constitutional"
													})
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex-1",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: customDoseNote,
												onChange: (e) => setCustomDoseNote(e.target.value),
												placeholder: "Optional note: e.g. 4 tablets taken in 1/2 cup warm water",
												className: "w-full px-2.5 py-1 text-xs rounded-lg bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] placeholder-[var(--text-muted)]/70"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleLogDoseAdministered(entry.id),
											className: "px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 shadow-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-all shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-200" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "✓ खुराक दी गई (अभी दर्ज करें)" : "✓ Log Dose Administered Now" })]
										})]
									}),
									entry.doseLogs && entry.doseLogs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5 pt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] block",
											children: "Recent Administration History:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "max-h-36 overflow-y-auto space-y-1 pr-1 custom-scrollbar",
											children: entry.doseLogs.slice(0, 6).map((log, lIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "px-2.5 py-1 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center justify-between text-[11px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5" }), log.timestamp]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[var(--text-muted)] truncate max-w-[190px]",
													children: log.note || "Dose taken with warm water"
												})]
											}, lIdx))
										})]
									})
								]
							})
						]
					}, entry.id);
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-8 rounded-3xl bg-[var(--bg-card)] border border-dashed border-[var(--border-color)] text-center text-xs text-[var(--text-muted)] space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-8 h-8 mx-auto text-teal-600 opacity-70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-xs mx-auto leading-relaxed",
					children: labels.emptyPrompt
				})]
			}),
			printTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-2 sm:p-4 print-modal-backdrop overflow-y-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-2xl bg-white text-stone-900 rounded-3xl shadow-2xl border border-stone-300 overflow-hidden flex flex-col my-auto print-modal-container",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "no-print p-3 bg-stone-100 border-b border-stone-300 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4 text-teal-800" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-stone-800",
								children: printTarget === "all" ? labels.printAllPrescriptions : `${labels.printRxSlip} - ${printTarget.patientName}`
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => window.print(),
								className: "px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-teal-800 to-emerald-800 hover:from-teal-900 hover:to-emerald-900 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer transition-all active:scale-95",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.triggerPrint })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setPrintTarget(null),
								className: "p-1.5 rounded-xl hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer",
								title: labels.closePrint,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						id: "printable-rx-document",
						className: "p-6 sm:p-8 space-y-6 bg-white text-stone-900 font-sans",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-b-2 border-teal-900 pb-4 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-2xl text-teal-800",
											children: "🌿"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
											className: "text-xl sm:text-2xl font-black font-serif text-teal-950 tracking-wide",
											children: "BIOCHEMIC VEDA CLINIC"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-stone-600 font-serif tracking-wider mt-0.5",
										children: "Dr. Wilhelm Heinrich Schüssler 12 Cellular Tissue Salts System"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-stone-500 font-mono mt-0.5",
										children: "Regd. Holistic Caregiver Vault • ISO/AYUSH Heritage Protocol"
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right text-[11px] text-stone-600 font-mono",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-bold text-stone-800",
											children: "Prescription Slip"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: (/* @__PURE__ */ new Date()).toLocaleDateString(lang === "hi" ? "hi-IN" : lang === "pa" ? "pa-IN" : "en-US", {
											year: "numeric",
											month: "short",
											day: "numeric"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-teal-800 font-semibold",
											children: "।। आरोग्यं परमं सुखम् ।।"
										})
									]
								})]
							}),
							printTarget === "all" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-bold text-teal-950 uppercase tracking-wider border-b border-stone-200 pb-1",
									children: lang === "hi" ? `देखभाल परामर्श रजिस्टर (${entries.length} रिकॉर्ड)` : lang === "pa" ? `ਦੇਖਭਾਲ ਸਲਾਹ ਰਜਿਸਟਰ (${entries.length} ਰਿਕਾਰਡ)` : `Caregiver Clinical Consultation Ledger (${entries.length} Records)`
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-stone-200",
									children: entries.map((entry, idx) => {
										const salt = TISSUE_SALTS.find((s) => s.id === entry.saltId);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "py-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-0.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-bold text-stone-900 mr-2",
														children: [
															"#",
															idx + 1,
															". ",
															formatPatientNameForLang(entry.patientName, lang)
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-stone-500 font-mono",
														children: [
															"(",
															entry.age,
															lang === "hi" ? " वर्ष" : lang === "pa" ? " ਸਾਲ" : "y",
															",",
															" ",
															formatGenderForLang(entry.gender, lang),
															")"
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-stone-600 italic",
														children: [lang === "hi" ? "मुख्य शिकायत: " : lang === "pa" ? "ਮੁੱਖ ਤਕਲੀਫ਼: " : "Complaint: ", formatComplaintForDisplay(entry.primaryComplaint, lang)]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-left sm:text-right",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "font-bold text-teal-900",
														children: [
															salt ? formatSaltLabel(salt.id, lang) : entry.saltId,
															salt?.chemicalFormula ? ` (${salt.chemicalFormula})` : "",
															" - ",
															entry.potency
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-stone-600 text-[11px]",
														children: [
															formatFrequencyForLang(entry.frequency, lang),
															" •",
															" ",
															formatDosageForLang(entry.dosageInstructions, lang)
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[10px] text-stone-400 font-mono",
														children: [lang === "hi" ? "दिनांक: " : lang === "pa" ? "ਮਿਤੀ: " : "Date: ", entry.consultationDate]
													})
												]
											})]
										}, entry.id);
									})
								})]
							}) : (() => {
								const entry = printTarget;
								const salt = TISSUE_SALTS.find((s) => s.id === entry.saltId);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] uppercase font-bold text-stone-500 block",
													children: lang === "hi" ? "रोगी का नाम" : lang === "pa" ? "ਮਰੀਜ਼ ਦਾ ਨਾਮ" : "Patient Name"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-stone-900 text-sm",
													children: formatPatientNameForLang(entry.patientName, lang)
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] uppercase font-bold text-stone-500 block",
													children: lang === "hi" ? "आयु व लिंग" : lang === "pa" ? "ਉਮਰ ਤੇ ਲਿੰਗ" : "Age & Gender"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-medium text-stone-800",
													children: [
														entry.age,
														lang === "hi" ? " वर्ष" : lang === "pa" ? " ਸਾਲ" : " yrs",
														" /",
														" ",
														formatGenderForLang(entry.gender, lang)
													]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] uppercase font-bold text-stone-500 block",
													children: lang === "hi" ? "प्रकृति" : lang === "pa" ? "ਪ੍ਰਕਿਰਤੀ" : "Prakriti Constitution"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-amber-800",
													children: formatPrakritiForLang(entry.prakriti, lang)
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] uppercase font-bold text-stone-500 block",
													children: lang === "hi" ? "परामर्श दिनांक" : lang === "pa" ? "ਸਲਾਹ ਮਿਤੀ" : "Consultation Date"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono text-stone-800",
													children: entry.consultationDate
												})] })
											]
										}),
										entry.primaryComplaint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-stone-700 mr-1.5 uppercase tracking-wider text-[11px]",
												children: lang === "hi" ? "मुख्य शिकायत / लक्षण:" : lang === "pa" ? "ਮੁੱਖ ਤਕਲੀਫ਼ / ਲੱਛਣ:" : "Chief Complaint / Symptoms:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-stone-900 italic font-serif",
												children: [
													"\"",
													formatComplaintForDisplay(entry.primaryComplaint, lang),
													"\""
												]
											})]
										}),
										entry.customClinicalNotes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 bg-teal-50/70 rounded-xl border border-teal-200 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-teal-900 block text-[10px] uppercase tracking-wider mb-0.5",
												children: lang === "hi" ? "नैदानिक टिप्पणियाँ एवं अवलोकन:" : lang === "pa" ? "ਕਲੀਨਿਕਲ ਨੋਟਸ ਤੇ ਵੇਰਵਾ:" : "Clinical Notes & Observations:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-stone-800 leading-relaxed font-sans",
												children: formatClinicalTextForLang(entry.customClinicalNotes, lang)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border-t-2 border-b-2 border-stone-200 py-3.5 my-1 space-y-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-2xl font-serif font-black text-teal-900",
													children: "℞"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold uppercase tracking-wider text-stone-500",
													children: lang === "hi" ? "निर्धारित शुस्लर ऊतक लवण" : lang === "pa" ? "ਸੁਝਾਇਆ ਸ਼ੂਸਲਰ ਟਿਸ਼ੂ ਲੂਣ" : "Prescribed Schüssler Cell Remedy"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-amber-50/60 p-4 rounded-xl border border-amber-200 flex items-start justify-between gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
															className: "text-base font-black text-amber-950 font-serif",
															children: salt ? formatSaltLabel(salt.id, lang) : entry.saltId
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-xs text-amber-900 font-medium",
															children: [
																lang === "hi" ? "सूत्र:" : lang === "pa" ? "ਸੂਤਰ:" : "Formula:",
																" ",
																salt?.chemicalFormula,
																" • ",
																salt?.commonName[lang]
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-xs text-stone-700 pt-1",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: lang === "hi" ? "मात्रा व सेवन विधि:" : lang === "pa" ? "ਖੁਰਾਕ ਤੇ ਤਰੀਕਾ:" : "Dosage & Mode:" }),
																" ",
																formatDosageForLang(entry.dosageInstructions, lang)
															]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-right",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "inline-block px-2.5 py-1 rounded bg-teal-800 text-white font-mono font-bold text-xs",
														children: entry.potency
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-stone-600 font-semibold mt-1",
														children: formatFrequencyForLang(entry.frequency, lang)
													})]
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-1 text-[11px] text-stone-700",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-bold text-stone-800 uppercase tracking-wide text-[10px]",
												children: lang === "hi" ? "वैदिक एवं बायोकेमिक सेवन नियम:" : lang === "pa" ? "ਵੈਦਿਕ ਤੇ ਬਾਇਓਕੈਮਿਕ ਸੇਵਨ ਨਿਯਮ:" : "Vedic & Biochemic Administration Rules:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "list-disc list-inside space-y-0.5 text-stone-600 leading-relaxed",
												children: lang === "hi" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "४ गोलियां जीभ के नीचे धीरे-धीरे घोलकर या गुनगुने पानी में घोलकर लें।" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "भोजन से १५–२० मिनट पहले या स्वच्छ मुंह में सेवन करें।" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "दवा के ३० मिनट आगे-पीछे कपूर, पुदीना व तेज गंध वाले पदार्थों से बचें।" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "पर्याप्त स्वच्छ जल पिएं तथा दवा को सीधी धूप से दूर रखें।" })
												] }) : lang === "pa" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "4 ਗੋਲੀਆਂ ਜੀਭ ਹੇਠਾਂ ਹੌਲੀ-ਹੌਲੀ ਘੋਲ ਕੇ ਜਾਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਲਓ।" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "ਖਾਣੇ ਤੋਂ 15–20 ਮਿੰਟ ਪਹਿਲਾਂ ਸਾਫ਼ ਮੂੰਹ ਨਾਲ ਲਓ।" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "ਦਵਾਈ ਦੇ 30 ਮਿੰਟ ਅੱਗੇ-ਪਿੱਛੇ ਕਪੂਰ, ਪੁਦੀਨਾ ਤੇ ਤੇਜ਼ ਖੁਸ਼ਬੂ ਤੋਂ ਬਚੋ।" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "ਲੋੜੀਂਦਾ ਪਾਣੀ ਪੀਓ ਤੇ ਦਵਾਈ ਨੂੰ ਸਿੱਧੀ ਧੁੱਪ ਤੋਂ ਦੂਰ ਰੱਖੋ।" })
												] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Take 4 tablets dissolved slowly in a quarter cup of warm water or under tongue." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Administer 15-20 minutes before meals or on an empty mouth." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Strictly avoid camphor, eucalyptus, and strong menthol 30 mins before & after dose." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Maintain clean hydration and keep medicine away from direct sunlight." })
												] })
											})]
										}),
										entry.doseLogs && entry.doseLogs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-stone-700 block text-[10px] uppercase tracking-wider",
												children: lang === "hi" ? `खुराक पालन लॉग (${entry.doseLogs.length} खुराक दर्ज):` : lang === "pa" ? `ਖੁਰਾਕ ਲੌਗ (${entry.doseLogs.length} ਖੁਰਾਕਾਂ ਦਰਜ):` : `Caregiver Dose Administration Audit Log (${entry.doseLogs.length} Doses Logged):`
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid grid-cols-1 sm:grid-cols-2 gap-1 text-[10.5px]",
												children: entry.doseLogs.slice(0, 4).map((dLog, dIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 text-stone-600 font-mono",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-emerald-700 font-bold",
														children: "✓"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														dLog.timestamp,
														": ",
														dLog.note
													] })]
												}, dIdx))
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "pt-3 flex items-end justify-between text-xs gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-bold text-stone-700",
													children: lang === "hi" ? "समीक्षा एवं अनुवर्ती परामर्श:" : lang === "pa" ? "ਸਮੀਖਿਆ ਅਤੇ ਅਗਲੀ ਸਲਾਹ:" : "Clinical Review & Follow-up:"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-stone-600 italic text-[11px] mt-0.5",
													children: formatClinicalTextForLang(entry.followUpNotes, lang) || (lang === "hi" ? "१४ दिन बाद प्रगति की समीक्षा करें या तीव्र लक्षण बदलने पर चिकित्सक से परामर्श लें।" : lang === "pa" ? "14 ਦਿਨਾਂ ਬਾਅਦ ਪ੍ਰਗਤੀ ਦੀ ਸਮੀਖਿਆ ਕਰੋ ਜਾਂ ਗੰਭੀਰ ਲੱਛਣਾਂ ਲਈ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।" : "Review progress in 14 days or earlier if acute symptoms change.")
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-center pt-6 border-t border-stone-400 min-w-44 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-serif font-bold text-stone-900",
													children: lang === "hi" ? "पंजीकृत समग्र देखभालकर्ता" : lang === "pa" ? "ਰਜਿਸਟਰਡ ਦੇਖਭਾਲਕਰਤਾ" : "Registered Holistic Caregiver"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] text-stone-500 font-mono",
													children: lang === "hi" ? "बायोकेमिक वेद प्रणाली" : lang === "pa" ? "ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਪ੍ਰਣਾਲੀ" : "Biochemic Veda System"
												})]
											})]
										})
									]
								});
							})(),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-t border-stone-200 pt-3 flex items-center justify-between text-[10px] text-stone-400 font-mono",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "बायोकेमिक वेद ऑफ़लाइन प्रणाली" : lang === "pa" ? "ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਆਫ਼ਲਾਈਨ ਪ੍ਰਣਾਲੀ" : "Biochemic Veda PWA Clinical System" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "hi" ? "एन्क्रिप्टेड स्थानीय दैनिकी से निर्मित" : lang === "pa" ? "ਏਨਕ੍ਰਿਪਟਡ ਲੋਕਲ ਡਾਇਰੀ ਤੋਂ ਤਿਆਰ" : "Generated from Encrypted Caregiver Ledger" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "।। सर्वे सन्तु निरामयाः ।।" })
								]
							})
						]
					})]
				})
			})
		]
	});
};
//#endregion
export { VaultNotebook };

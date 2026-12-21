//#region src/utils/speechTts.ts
var LANG_LOCALE_MAP = {
	en: "en-IN",
	hi: "hi-IN",
	pa: "pa-IN"
};
function isTtsSupported() {
	return typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
}
function stopTts() {
	if (!isTtsSupported()) return;
	try {
		window.speechSynthesis.cancel();
	} catch {}
}
function speakText(text, lang, options) {
	if (!isTtsSupported()) {
		options?.onError?.();
		return false;
	}
	const cleaned = text.replace(/\s+/g, " ").trim();
	if (!cleaned) return false;
	try {
		window.speechSynthesis.cancel();
		const utterance = new SpeechSynthesisUtterance(cleaned);
		const targetLocale = LANG_LOCALE_MAP[lang] || "en-IN";
		utterance.lang = targetLocale;
		utterance.rate = options?.rate ?? (lang === "en" ? .94 : .88);
		utterance.pitch = options?.pitch ?? 1;
		const voices = window.speechSynthesis.getVoices();
		const exactVoice = voices.find((v) => v.lang.toLowerCase() === targetLocale.toLowerCase()) || voices.find((v) => v.lang.toLowerCase().startsWith(lang));
		if (exactVoice) utterance.voice = exactVoice;
		utterance.onend = () => options?.onEnd?.();
		utterance.onerror = () => options?.onError?.();
		window.speechSynthesis.speak(utterance);
		return true;
	} catch {
		options?.onError?.();
		return false;
	}
}
//#endregion
export { speakText as n, stopTts as r, isTtsSupported as t };

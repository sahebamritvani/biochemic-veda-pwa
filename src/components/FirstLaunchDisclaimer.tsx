import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ShieldAlert, Check } from 'lucide-react';
import { Language } from '../types';

interface FirstLaunchDisclaimerProps {
  lang: Language;
}

export const FirstLaunchDisclaimer: React.FC<FirstLaunchDisclaimerProps> = ({ lang }) => {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    try {
      const accepted = localStorage.getItem('biochem_disclaimer_accepted_v2');
      if (!accepted) {
        setShowModal(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem('biochem_disclaimer_accepted_v2', 'true');
    } catch {
      // ignore
    }
    setShowModal(false);
  };

  if (!showModal || typeof document === 'undefined') return null;

  const content = {
    en: {
      title: 'Educational Wellness Acknowledgment',
      text: 'For educational and complementary wellness reference only. Not intended to diagnose, treat, cure, or replace professional medical advice. Always consult a qualified medical practitioner or homeopath.',
      btn: 'I Understand & Accept',
    },
    hi: {
      title: 'शैक्षणिक एवं स्वास्थ्य संदर्भ अस्वीकरण',
      text: 'यह ऐप केवल शैक्षणिक और पूरक स्वास्थ्य संदर्भ के लिए है। इसका उद्देश्य किसी रोग का निदान, उपचार या चिकित्सा सलाह का स्थान लेना नहीं है। कृपया सदैव योग्य चिकित्सक या होम्योपैथ से परामर्श लें।',
      btn: 'मैं समझता हूँ और स्वीकार करता हूँ',
    },
    pa: {
      title: 'ਵਿੱਦਿਅਕ ਅਤੇ ਸਿਹਤ ਰੈਫ਼ਰੈਂਸ ਸਵੀਕਾਰਤਾ',
      text: 'ਇਹ ਐਪ ਸਿਰਫ਼ ਵਿਦਿਅਕ ਅਤੇ ਪੂਰਕ ਸਿਹਤ ਜਾਣਕਾਰੀ ਲਈ ਹੈ। ਇਹ ਕਿਸੇ ਬਿਮਾਰੀ ਦੇ ਇਲਾਜ ਜਾਂ ਡਾਕਟਰੀ ਸਲਾਹ ਦਾ ਬਦਲ ਨਹੀਂ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਹਮੇਸ਼ਾ ਯੋਗ ਡਾਕਟਰ ਜਾਂ ਹੋਮਿਓਪੈਥ ਦੀ ਸਲਾਹ ਲਓ।',
      btn: 'ਮੈਂ ਸਵੀਕਾਰ ਕਰਦਾ ਹਾਂ',
    },
  }[lang];

  return createPortal(
    <div className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[var(--bg-card)] border-2 border-amber-500/40 max-w-md w-full rounded-3xl p-6 shadow-2xl space-y-4 animate-fade-in text-[var(--text-main)]">
        <div className="flex items-center gap-3 text-amber-700 dark:text-amber-400">
          <div className="p-2 rounded-2xl bg-amber-500/20 text-amber-600 shrink-0">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-black text-base leading-tight">
            {content.title}
          </h3>
        </div>

        <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-main)]">
          {content.text}
        </p>

        <div className="pt-2">
          <button
            type="button"
            onClick={handleAccept}
            className="w-full min-h-[44px] py-3 px-4 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all"
          >
            <Check className="w-4 h-4" />
            <span>{content.btn}</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

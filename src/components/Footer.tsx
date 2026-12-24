import React, { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ShieldAlert, X } from 'lucide-react';
import { Language } from '../types';
import type { AppInfoSection } from './VaultAppInfo';

interface FooterProps {
  lang: Language;
  onOpenInfo?: (section: AppInfoSection) => void;
  onVersionTap?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onOpenInfo, onVersionTap }) => {
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const versionTapTimesRef = useRef<number[]>([]);

  const handleVersionClick = () => {
    if (onVersionTap) {
      onVersionTap();
      return;
    }
    const now = Date.now();
    const recent = versionTapTimesRef.current.filter((t) => now - t <= 4000);
    recent.push(now);
    versionTapTimesRef.current = recent;
    if (recent.length >= 7) {
      versionTapTimesRef.current = [];
      window.dispatchEvent(new CustomEvent('biochem_open_admin'));
    }
  };

  const subtitle = {
    en: 'Health is Supreme Bliss ✦ Cellular Harmony by Natural Law',
    hi: 'आरोग्य ही परम सुख है ✦ प्राकृतिक नियमानुसार कोशिकीय संतुलन',
    pa: 'ਅਰੋਗਤਾ ਹੀ ਪਰਮ ਸੁੱਖ ਹੈ ✦ ਸਰੀਰਕ ਸੈੱਲਾਂ ਦੀ ਕੁਦਰਤੀ ਸਮਰੂਪਤਾ',
  }[lang];

  const infoLinks: Array<{ id: AppInfoSection; label: string }> = (
    {
      en: [
        { id: 'guide', label: 'User Guide' },
        { id: 'about', label: 'About Us' },
        { id: 'disclaimer', label: 'Disclaimer' },
        { id: 'privacy', label: 'Privacy Policy' },
      ],
      hi: [
        { id: 'guide', label: 'उपयोगकर्ता मार्गदर्शिका' },
        { id: 'about', label: 'हमारे बारे में' },
        { id: 'disclaimer', label: 'अस्वीकरण' },
        { id: 'privacy', label: 'गोपनीयता नीति' },
      ],
      pa: [
        { id: 'guide', label: 'ਵਰਤੋਂਕਾਰ ਮਾਰਗਦਰਸ਼ਿਕਾ' },
        { id: 'about', label: 'ਸਾਡੇ ਬਾਰੇ' },
        { id: 'disclaimer', label: 'ਬੇਦਾਅਵਾ' },
        { id: 'privacy', label: 'ਗੁਪਤਤਾ ਨੀਤੀ' },
      ],
    } as Record<Language, Array<{ id: AppInfoSection; label: string }>>
  )[lang];

  const disclaimerText = {
    en: 'For educational and complementary wellness reference only. Not intended to diagnose, treat, cure, or replace professional medical advice. Always consult a qualified medical practitioner or homeopath.',
    hi: 'यह ऐप केवल शैक्षणिक और पूरक स्वास्थ्य संदर्भ के लिए है। इसका उद्देश्य किसी रोग का निदान, उपचार या चिकित्सा सलाह का स्थान लेना नहीं है। कृपया सदैव योग्य चिकित्सक या होम्योपैथ से परामर्श लें।',
    pa: 'ਇਹ ਐਪ ਸਿਰਫ਼ ਵਿਦਿਅਕ ਅਤੇ ਪੂਰਕ ਸਿਹਤ ਜਾਣਕਾਰੀ ਲਈ ਹੈ। ਇਹ ਕਿਸੇ ਬਿਮਾਰੀ ਦੇ ਇਲਾਜ ਜਾਂ ਡਾਕਟਰੀ ਸਲਾਹ ਦਾ ਬਦਲ ਨਹੀਂ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਹਮੇਸ਼ਾ ਯੋਗ ਡਾਕਟਰ ਜਾਂ ਹੋਮਿਓਪੈਥ ਦੀ ਸਲਾਹ ਲਓ।',
  }[lang];

  const disclaimerModal =
    showDisclaimer && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowDisclaimer(false);
            }}
          >
            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] max-w-md w-full rounded-2xl p-5 shadow-2xl space-y-3 relative">
              <button
                onClick={() => setShowDisclaimer(false)}
                className="absolute top-3 right-3 p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-sub)] cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
                <ShieldAlert className="w-5 h-5 shrink-0" />
                <h3 className="font-serif font-black text-sm sm:text-base">
                  {lang === 'hi'
                    ? 'वैधानिक स्वास्थ्य अस्वीकरण'
                    : lang === 'pa'
                    ? 'ਕਾਨੂੰਨੀ ਸਿਹਤ ਬੇਦਾਅਵਾ'
                    : 'Statutory Health & Educational Disclaimer'}
                </h3>
              </div>
              <p className="text-xs text-[var(--text-main)] leading-relaxed">{disclaimerText}</p>
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setShowDisclaimer(false)}
                  className="px-4 py-1.5 text-xs font-bold rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 text-white cursor-pointer shadow-xs"
                >
                  {lang === 'hi' ? 'स्वीकार है' : lang === 'pa' ? 'ਸਵੀਕਾਰ ਹੈ' : 'Acknowledge & Close'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  const handleLinkClick = (section: AppInfoSection) => {
    if (onOpenInfo) {
      onOpenInfo(section);
    } else if (section === 'disclaimer') {
      setShowDisclaimer(true);
    }
  };

  return (
    <>
      <footer className="mt-8 py-4 px-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] text-center space-y-3 shadow-sm">
        <div className="max-w-xl mx-auto flex flex-col items-center justify-center gap-2">
          {/* 3x Saheb Bandagi Saheb */}
          <div className="flex items-center justify-center gap-3 text-amber-700 dark:text-amber-400 font-serif text-xs sm:text-sm font-black tracking-widest">
            <span>॥ साहेब बंदगी साहेब ॥</span>
            <span className="opacity-50">✦</span>
            <span>॥ साहेब बंदगी साहेब ॥</span>
            <span className="opacity-50">✦</span>
            <span>॥ साहेब बंदगी साहेब ॥</span>
          </div>

          <p className="text-[10px] text-[var(--text-muted)] leading-snug">{subtitle}</p>

          <nav
            aria-label="App Information"
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px]"
          >
            {infoLinks.map((item, idx) => (
              <React.Fragment key={item.id}>
                {idx > 0 && (
                  <span className="text-[var(--text-muted)]/50 select-none" aria-hidden="true">
                    ·
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className="text-amber-800 dark:text-amber-300 font-semibold hover:underline cursor-pointer py-0.5 px-1"
                >
                  {item.label}
                </button>
              </React.Fragment>
            ))}
          </nav>

          {/* Version v1.0.0 with 7-tap secret trigger */}
          <div className="pt-2 border-t border-[var(--border-color)] w-full flex items-center justify-between text-[11px] text-[var(--text-muted)] px-2">
            <span>{subtitle.split('✦')[0]}</span>
            <span
              onClick={handleVersionClick}
              className="font-mono font-bold text-amber-700 dark:text-amber-400 cursor-pointer select-none hover:underline"
              title="Version v1.0.0 (7 taps for Admin PIN 7777)"
            >
              v1.0.0
            </span>
          </div>
        </div>
      </footer>

      {disclaimerModal}
    </>
  );
};

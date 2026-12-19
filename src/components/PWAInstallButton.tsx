import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, Smartphone, X, Share } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Language } from '../types';

interface PWAInstallButtonProps {
  lang: Language;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ lang }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // Automatically suppress when running as an installed standalone PWA
  if (isInstalled) {
    return null;
  }

  const labels = {
    en: {
      installBtn: 'Install App',
      shortBtn: 'Install',
      iosBtn: 'Add App',
      iosTitle: 'Install on iPhone / iPad',
      iosStep1: 'Tap the Share button in the Safari toolbar below.',
      iosStep2: 'Scroll down and tap "Add to Home Screen".',
      iosStep3: 'Tap "Add" in the top right corner.',
      close: 'Close',
    },
    hi: {
      installBtn: 'ऐप इंस्टॉल करें',
      shortBtn: 'इंस्टॉल',
      iosBtn: 'ऐप जोड़ें',
      iosTitle: 'iPhone / iPad पर इंस्टॉल करें',
      iosStep1: 'Safari ब्राउज़र में नीचे "Share" बटन पर टैप करें।',
      iosStep2: 'नीचे स्क्रॉल करके "Add to Home Screen" चुनें।',
      iosStep3: 'ऊपर दाईं ओर "Add" पर टैप करें।',
      close: 'बंद करें',
    },
    pa: {
      installBtn: 'ਐਪ ਇੰਸਟਾਲ ਕਰੋ',
      shortBtn: 'ਇੰਸਟਾਲ',
      iosBtn: 'ਐਪ ਜੋੜੋ',
      iosTitle: 'iPhone / iPad ਤੇ ਇੰਸਟਾਲ ਕਰੋ',
      iosStep1: 'Safari ਵਿੱਚ ਹੇਠਾਂ "Share" ਬਟਨ ਤੇ ਟੈਪ ਕਰੋ।',
      iosStep2: 'ਹੇਠਾਂ "Add to Home Screen" ਚੁਣੋ।',
      iosStep3: 'ਉੱਪਰ ਸੱਜੇ ਪਾਸੇ "Add" ਤੇ ਟੈਪ ਕਰੋ।',
      close: 'ਬੰਦ ਕਰੋ',
    },
  }[lang];

  // Genuine Chromium / Android / Desktop native install prompt
  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 text-xs font-bold text-white bg-gradient-to-r from-teal-700 via-teal-800 to-emerald-800 hover:from-teal-800 hover:to-emerald-900 rounded-full shadow-md active:scale-95 transition-all cursor-pointer border border-amber-300/50 shrink-0"
        title={labels.installBtn}
        aria-label={labels.installBtn}
      >
        <Download className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-300 shrink-0" />
        <span className="hidden sm:inline">{labels.installBtn}</span>
        <span className="sm:hidden text-[10px] font-bold">{labels.shortBtn}</span>
      </button>
    );
  }

  // iOS Safari flow (beforeinstallprompt is not supported on WebKit)
  if (isIOS) {
    const iosModal =
      showIOSGuide && typeof document !== 'undefined'
        ? createPortal(
            <div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-xs p-4"
              onClick={(e) => {
                if (e.target === e.currentTarget) setShowIOSGuide(false);
              }}
            >
              <div className="w-full max-w-sm rounded-3xl bg-[var(--bg-card)] border-2 border-amber-500/40 shadow-2xl overflow-hidden">
                <div className="px-4 py-3.5 bg-gradient-to-r from-teal-900 to-teal-950 text-white flex items-center justify-between border-b border-amber-500/30">
                  <div className="flex items-center gap-2 min-w-0">
                    <Smartphone className="w-4 h-4 text-amber-300 shrink-0" />
                    <h3 className="text-sm font-bold font-serif truncate">{labels.iosTitle}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowIOSGuide(false)}
                    className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
                    aria-label={labels.close}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-4 space-y-2.5 text-xs text-[var(--text-main)]">
                  <div className="p-2.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-amber-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                      1
                    </span>
                    <p className="leading-relaxed flex items-center gap-1 flex-wrap">
                      <Share className="w-3.5 h-3.5 text-teal-600 inline shrink-0" />
                      <span>{labels.iosStep1}</span>
                    </p>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-amber-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                      2
                    </span>
                    <p className="leading-relaxed">{labels.iosStep2}</p>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-amber-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                      3
                    </span>
                    <p className="leading-relaxed">{labels.iosStep3}</p>
                  </div>
                </div>

                <div className="p-3 bg-[var(--bg-card-sub)] border-t border-[var(--border-color)]">
                  <button
                    type="button"
                    onClick={() => setShowIOSGuide(false)}
                    className="w-full py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-main)] cursor-pointer"
                  >
                    {labels.close}
                  </button>
                </div>
              </div>
            </div>,
            document.body
          )
        : null;

    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 text-xs font-bold text-white bg-gradient-to-r from-teal-700 to-emerald-800 rounded-full shadow-md active:scale-95 transition-all cursor-pointer border border-amber-300/50 shrink-0"
          aria-label={labels.iosBtn}
        >
          <Smartphone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-300 shrink-0" />
          <span className="text-[10px] sm:text-xs font-bold">{labels.iosBtn}</span>
        </button>
        {iosModal}
      </>
    );
  }

  // Never show a fake/non-functional install button when browser install prompt is unavailable
  return null;
};

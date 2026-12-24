import React from 'react';
import { Language } from '../types';

interface DosageBarChartProps {
  lang: Language;
}

export const DosageBarChart: React.FC<DosageBarChartProps> = ({ lang }) => {
  const labels = {
    en: {
      title: 'Recommended Age-Group Dosage Ranges (Tablets per Dose)',
      infants: 'Infants & Toddlers (0-5y)',
      children: 'Children (6-12y)',
      adults: 'Adults (13-60y)',
      seniors: 'Seniors (60y+)',
      tablets: 'Tablets / Dose',
    },
    hi: {
      title: 'आयु वर्ग के अनुसार अनुशंसित मात्रा (प्रति खुराक गोलियां)',
      infants: 'शिशु (०-५ वर्ष)',
      children: 'बालक (६-१२ वर्ष)',
      adults: 'वयस्क (१३-६० वर्ष)',
      seniors: 'वरिष्ठ नागरिक (६०+ वर्ष)',
      tablets: 'गोलियां / खुराक',
    },
    pa: {
      title: 'ਉਮਰ ਵਰਗ ਅਨੁਸਾਰ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਖੁਰਾਕ (ਗੋਲੀਆਂ)',
      infants: 'ਬੱਚੇ (੦-੫ ਸਾਲ)',
      children: 'ਬਾਲਕ (੬-੧੨ ਸਾਲ)',
      adults: 'ਬਾਲਗ (੧੩-੬੦ ਸਾਲ)',
      seniors: 'ਬਜ਼ੁਰਗ (੬੦+ ਸਾਲ)',
      tablets: 'ਗੋਲੀਆਂ / ਖੁਰਾਕ',
    },
  }[lang];

  const data = [
    { group: labels.infants, tablets: 2, max: 5, color: 'bg-teal-600', width: '40%' },
    { group: labels.children, tablets: 3, max: 5, color: 'bg-teal-700', width: '60%' },
    { group: labels.adults, tablets: 4, max: 5, color: 'bg-amber-600', width: '80%' },
    { group: labels.seniors, tablets: 3, max: 5, color: 'bg-amber-700', width: '60%' },
  ];

  return (
    <div className="p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5 font-serif">
          <span>📊</span>
          <span>{labels.title}</span>
        </h4>
        <span className="text-[10px] font-mono text-[var(--text-muted)]">
          {lang === 'hi'
            ? 'मानक ६एक्स शक्ति'
            : lang === 'pa'
            ? 'ਮਿਆਰੀ ੬ਐਕਸ ਸ਼ਕਤੀ'
            : 'Standard 6X Potency'}
        </span>
      </div>

      <div className="space-y-2.5">
        {data.map((item, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--text-main)]">{item.group}</span>
              <span className="font-mono font-bold text-amber-700 dark:text-amber-300">
                {item.tablets} {labels.tablets}
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-[var(--bg-card)] overflow-hidden border border-[var(--border-color)] p-0.5">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${item.color}`}
                style={{ width: item.width }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Crucial Pediatric & Infant Safety Advisory */}
      <div className="mt-2.5 p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[10.5px] text-[var(--text-muted)] space-y-1">
        <p className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1">
          <span>⚠️</span>
          <span>
            {lang === 'hi'
              ? 'शिशु एवं बाल सुरक्षा निर्देश:'
              : lang === 'pa'
              ? 'ਬਾਲ ਸੁਰੱਖਿਆ ਹਦਾਇਤਾਂ:'
              : 'Pediatric Safety Guidance:'}
          </span>
        </p>
        <p className="leading-relaxed">
          {lang === 'hi'
            ? '⚠️ शिशु सुरक्षा चेतावनी: घुटन के जोखिम के कारण शिशुओं/छोटे बच्चों (0–5 वर्ष) को कभी भी ठोस गोली सीधे न दें। गोली को एक चम्मच उबालकर ठंडे किए गए स्वच्छ पानी में पूर्णतः घोलकर चिकित्सक या होम्योपैथ की देखरेख में ही दें।'
            : lang === 'pa'
            ? '⚠️ ਬਾਲ ਸੁਰੱਖਿਆ ਚੇਤਾਵਨੀ: ਘੁਟਣ ਦੇ ਖਤਰੇ ਕਾਰਨ ਛੋਟੇ ਬੱਚਿਆਂ (0–5 ਸਾਲ) ਨੂੰ ਕਦੇ ਵੀ ਸੁੱਕੀ ਗੋਲੀ ਸਿੱਧੀ ਨਾ ਦਿਓ। ਗੋਲੀ ਨੂੰ ਇੱਕ ਚਮਚ ਉਬਾਲ ਕੇ ਠੰਢੇ ਕੀਤੇ ਸਾਫ਼ ਪਾਣੀ ਚ ਪੂਰੀ ਤਰ੍ਹਾਂ ਘੋਲ ਕੇ ਹੀ ਮਾਹਿਰ ਦੀ ਸਲਾਹ ਨਾਲ ਦਿਓ।'
            : '⚠️ Pediatric Safety Note: Never give solid tablets directly to infants/toddlers due to choking risk. Dissolve tablets completely in a teaspoon of boiled, cooled water and administer strictly under pediatric/practitioner supervision.'}
        </p>
      </div>
    </div>
  );
};

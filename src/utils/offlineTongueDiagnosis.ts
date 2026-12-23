import { Language, LocalizedString, LocalizedStringArray } from '../types';
import { TONGUE_SIGNS, TongueSignId } from '../data/tongueSignsData';
import { getMergedTongueSigns } from './adminOverrides';

export interface TongueOpticalMetrics {
  avgLuminance: number;
  redness: number;
  yellowness: number;
  greenBalance: number;
  whitenessRatio: number;
  textureVariance: number;
  lightingStatus: 'good' | 'dark' | 'bright';
}

export interface TongueDiagnosisSaltMatch {
  saltId: string;
  role: 'primary' | 'supportive';
  score: number;
  reason: LocalizedString;
}

export interface TongueDiagnosisReport {
  analyzedAt: string;
  metrics: TongueOpticalMetrics | null;
  confirmedSignIds: TongueSignId[];
  summary: LocalizedString;
  topSalts: TongueDiagnosisSaltMatch[];
  bioCombinations: string[];
  dietTips: LocalizedStringArray;
  hasEvidence: boolean;
}

export async function analyzeTongueImageOffline(dataUrl: string): Promise<{
  metrics: TongueOpticalMetrics;
  suggestedSignIds: TongueSignId[];
}> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const size = 220;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) {
        reject(new Error('Canvas unsupported'));
        return;
      }

      ctx.drawImage(img, 0, 0, size, size);
      // Sample central tongue ROI (x: 28%-72%, y: 28%-78%)
      const x0 = Math.floor(size * 0.28);
      const y0 = Math.floor(size * 0.28);
      const w = Math.floor(size * 0.44);
      const h = Math.floor(size * 0.5);
      const pixels = ctx.getImageData(x0, y0, w, h).data;

      let lumSum = 0;
      let redSum = 0;
      let yelSum = 0;
      let greenSum = 0;
      let whiteCount = 0;
      const count = w * h;
      const lums: number[] = [];

      for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        lumSum += lum;
        lums.push(lum);

        const redness = r - (g + b) / 2;
        const yellowness = (r + g) / 2 - b;
        const greenBal = g - (r + b) / 2;
        redSum += redness;
        yelSum += yellowness;
        greenSum += greenBal;

        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        const sat = maxC === 0 ? 0 : (maxC - minC) / maxC;
        if (lum >= 165 && sat <= 0.24) {
          whiteCount++;
        }
      }

      const avgLuminance = lumSum / count;
      const redness = redSum / count;
      const yellowness = yelSum / count;
      const greenBalance = greenSum / count;
      const whitenessRatio = whiteCount / count;

      let varSum = 0;
      for (let i = 0; i < lums.length; i++) {
        const d = lums[i] - avgLuminance;
        varSum += d * d;
      }
      const textureVariance = Math.sqrt(varSum / count);

      const lightingStatus: 'good' | 'dark' | 'bright' =
        avgLuminance < 65 ? 'dark' : avgLuminance > 228 ? 'bright' : 'good';

      // Strictly evidence-based optical suggestions (may legitimately be empty!)
      const suggested = new Set<TongueSignId>();
      if (lightingStatus === 'good') {
        if (whitenessRatio >= 0.22) suggested.add('white_milky_coating');
        if (yellowness >= 34 && greenBalance < -4) suggested.add('golden_yellow_creamy');
        if (yellowness >= 26 && greenBalance >= -4) suggested.add('yellow_green_bitter');
        if (redness >= 48 && whitenessRatio < 0.08) suggested.add('clean_bright_red_dry');
        if (avgLuminance >= 145 && redness < 22 && whitenessRatio < 0.22) {
          suggested.add('flabby_pale_clay');
        }
        if (textureVariance >= 36) suggested.add('cracked_fissured_indurated');
      }

      resolve({
        metrics: {
          avgLuminance: Math.round(avgLuminance),
          redness: Number(redness.toFixed(1)),
          yellowness: Number(yellowness.toFixed(1)),
          greenBalance: Number(greenBalance.toFixed(1)),
          whitenessRatio: Number(whitenessRatio.toFixed(3)),
          textureVariance: Number(textureVariance.toFixed(1)),
          lightingStatus,
        },
        suggestedSignIds: Array.from(suggested),
      });
    };
    img.onerror = () => reject(new Error('Failed to load tongue image'));
    img.src = dataUrl;
  });
}

export function buildTongueDiagnosisReport(
  confirmedSignIds: TongueSignId[],
  metrics: TongueOpticalMetrics | null
): TongueDiagnosisReport {
  const activeSigns = getMergedTongueSigns().filter((s) => confirmedSignIds.includes(s.id));

  if (activeSigns.length === 0) {
    return {
      analyzedAt: new Date().toISOString(),
      metrics,
      confirmedSignIds: [],
      hasEvidence: false,
      summary: {
        en: 'No tongue coating or texture sign is confirmed yet. Select what you clearly observe in natural daylight below before viewing tissue salt matches.',
        hi: 'अभी जीभ का कोई भी लेप या बनावट संकेत पुष्ट नहीं है। कृपया पहले प्राकृतिक रोशनी में जो स्पष्ट दिखे उसे नीचे चुनें, तभी प्रमाणिक लवण मिलान दिखेगा।',
        pa: 'ਹਾਲੇ ਜੀਭ ਦੀ ਕੋਈ ਪਰਤ ਜਾਂ ਨਿਸ਼ਾਨ ਪੁਸ਼ਟ ਨਹੀਂ ਹੋਇਆ। ਕਿਰਪਾ ਕਰਕੇ ਕੁਦਰਤੀ ਰੋਸ਼ਨੀ ਵਿੱਚ ਦਿਸਣ ਵਾਲੇ ਲੱਛਣ ਹੇਠਾਂ ਚੁਣੋ।',
      },
      topSalts: [],
      bioCombinations: [],
      dietTips: { en: [], hi: [], pa: [] },
    };
  }

  const saltScores: Record<string, { score: number; sign: (typeof TONGUE_SIGNS)[number] }> = {};
  const bcSet = new Set<string>();
  const tipsEn: string[] = [];
  const tipsHi: string[] = [];
  const tipsPa: string[] = [];

  for (const sign of activeSigns) {
    for (const [saltId, weight] of Object.entries(sign.saltWeights)) {
      if (!saltScores[saltId]) {
        saltScores[saltId] = { score: 0, sign };
      }
      saltScores[saltId].score += weight;
    }
    sign.bcCodes.forEach((c) => bcSet.add(c));
    tipsEn.push(sign.dietGuidance.en);
    tipsHi.push(sign.dietGuidance.hi);
    tipsPa.push(sign.dietGuidance.pa);
  }

  const topSalts: TongueDiagnosisSaltMatch[] = Object.entries(saltScores)
    .sort((a, b) => b[1].score - a[1].score)
    .slice(0, 4)
    .map(([saltId, data], idx) => ({
      saltId,
      role: idx < 2 ? 'primary' : 'supportive',
      score: data.score,
      reason: data.sign.clinicalBasis,
    }));

  const count = activeSigns.length;
  return {
    analyzedAt: new Date().toISOString(),
    metrics,
    confirmedSignIds,
    hasEvidence: true,
    summary: {
      en: `Based on ${count} confirmed tongue sign${count === 1 ? '' : 's'}, classical Dr. Schüssler Materia Medica points to the supportive tissue salts below.`,
      hi: `${count} पुष्ट जिह्वा संकेत${count === 1 ? '' : 'ों'} के आधार पर प्रामाणिक डॉ. शूस्लर पद्धति के अनुसार नीचे दिए सहायक लवण मेल खाते हैं।`,
      pa: `${count} ਪੁਸ਼ਟ ਜੀਭ ਸੰਕੇਤ${count === 1 ? '' : 'ਾਂ'} ਦੇ ਆਧਾਰ ਤੇ ਡਾ. ਸ਼ੂਸਲਰ ਵਿਧੀ ਅਨੁਸਾਰ ਹੇਠਾਂ ਦਿੱਤੇ ਸਹਾਇਕ ਲੂਣ ਮੇਲ ਖਾਂਦੇ ਹਨ।`,
    },
    topSalts,
    bioCombinations: Array.from(bcSet).slice(0, 3),
    dietTips: {
      en: Array.from(new Set(tipsEn)).slice(0, 3),
      hi: Array.from(new Set(tipsHi)).slice(0, 3),
      pa: Array.from(new Set(tipsPa)).slice(0, 3),
    },
  };
}

export function getTongueLightingLabel(
  status: 'good' | 'dark' | 'bright',
  lang: Language
): string {
  const map = {
    good: {
      en: 'Good daylight tone for review — still confirm visually below',
      hi: 'रोशनी उपयुक्त है — फिर भी नीचे अपने नेत्रों से पुष्टि करें',
      pa: 'ਰੋਸ਼ਨੀ ਠੀਕ ਹੈ — ਫਿਰ ਵੀ ਹੇਠਾਂ ਆਪਣੀ ਅੱਖੀਂ ਪੁਸ਼ਟੀ ਕਰੋ',
    },
    dark: {
      en: 'Photo looks dim — please select visible tongue coating manually below',
      hi: 'फोटो में रोशनी कम है — कृपया जीभ का रंग नीचे मैन्युअल रूप से चुनें',
      pa: 'ਫੋਟੋ ਵਿੱਚ ਰੋਸ਼ਨੀ ਘੱਟ ਹੈ — ਕਿਰਪਾ ਕਰਕੇ ਹੇਠਾਂ ਖੁਦ ਚੁਣੋ',
    },
    bright: {
      en: 'Photo is overexposed — verify true coating color manually below',
      hi: 'फोटो अधिक चमकदार है — सही रंग की पुष्टि नीचे मैन्युअल रूप से करें',
      pa: 'ਫੋਟੋ ਜ਼ਿਆਦਾ ਚਮਕਦਾਰ ਹੈ — ਸਹੀ ਰੰਗ ਹੇਠਾਂ ਖੁਦ ਚੁਣੋ',
    },
  };
  return map[status][lang];
}

import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Camera,
  CheckCircle2,
  Eye,
  ScanFace,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Language, VaultTab } from '../types';
import { isTtsSupported, speakText, stopTts } from '../utils/speechTts';

interface VaultStudyChapter05Props {
  lang: Language;
  onSelectChapter: (chapter: 'index' | 1 | 2 | 3 | 4 | 5 | 6) => void;
  onNavigateVault: (tab: VaultTab, saltId?: string) => void;
  playChime?: () => void;
}

type FaceZoneId = 'forehead' | 'under_eyes' | 'cheeks' | 'nose' | 'chin';
type TongueId = 'clean_red' | 'white_milky' | 'golden_yellow' | 'brownish_yellow' | 'greyish_dry' | 'frothy_edges';

interface FacialSaltSignItem {
  saltId: string;
  zones: FaceZoneId[];
  accentHex: string;
  badgeClass: string;
  saltName: Record<Language, string>;
  signSummary: Record<Language, string>;
  zoneTag: Record<Language, string>;
}

const FACIAL_SIGNS_12: FacialSaltSignItem[] = [
  {
    saltId: 'calc-fluor',
    zones: ['under_eyes', 'chin'],
    accentHex: '#B45309',
    badgeClass: 'bg-amber-500/15 border border-amber-500/35 text-amber-900 dark:text-amber-200',
    saltName: {
      en: 'Calcarea Fluorica (Calc. Fluor.)',
      hi: 'कैल्केरिया फ्लोरीका (कैल. फ्लोर.)',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਲੋਰੀਕਾ (ਕੈਲ. ਫਲੋਰ.)',
    },
    zoneTag: {
      en: 'Eyes & Lips',
      hi: 'आंखें व होंठ',
      pa: 'ਅੱਖਾਂ ਤੇ ਬੁੱਲ੍ਹ',
    },
    signSummary: {
      en: 'Fan-shaped wrinkles around eyes, brownish/reddish-black discoloration around eyes, and cracked dry lips.',
      hi: 'आंखों के आसपास पंखे जैसी झुर्रियां, आंखों के चारों ओर भूरा या लाल-कालापन तथा फटे हुए होंठ।',
      pa: 'ਅੱਖਾਂ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਪੱਖੇ ਵਰਗੀਆਂ ਝੁਰੜੀਆਂ, ਅੱਖਾਂ ਦੁਆਲੇ ਭੂਰਾ-ਕਾਲਾਪਣ ਅਤੇ ਫਟੇ ਹੋਏ ਬੁੱਲ੍ਹ।',
    },
  },
  {
    saltId: 'calc-phos',
    zones: ['forehead', 'cheeks', 'nose'],
    accentHex: '#059669',
    badgeClass: 'bg-emerald-500/15 border border-emerald-500/35 text-emerald-900 dark:text-emerald-200',
    saltName: {
      en: 'Calcarea Phosphorica (Calc. Phos.)',
      hi: 'कैल्केरिया फॉस्फोरिका (कैल. फॉस.)',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ (ਕੈਲ. ਫਾਸ.)',
    },
    zoneTag: {
      en: 'Ears, Nose Tip & Forehead',
      hi: 'कान, नाक की नोक व माथा',
      pa: 'ਕੰਨ, ਨੱਕ ਦੀ ਨੋਕ ਤੇ ਮੱਥਾ',
    },
    signSummary: {
      en: 'Waxy, pale/white translucent complexion—especially visible on the ears, tip of nose, and forehead.',
      hi: 'मोम जैसा पीला या हल्का सफेद पारदर्शी रंग—विशेषकर कानों, नाक की नोक और माथे पर स्पष्ट दिखता है।',
      pa: 'ਮੋਮ ਵਰਗਾ ਪੀਲਾ-ਸਫ਼ੇਦ ਪਾਰਦਰਸ਼ੀ ਰੰਗ—ਖ਼ਾਸ ਕਰਕੇ ਕੰਨਾਂ, ਨੱਕ ਦੀ ਨੋਕ ਅਤੇ ਮੱਥੇ ਉੱਤੇ ਦਿਖਾਈ ਦਿੰਦਾ ਹੈ।',
    },
  },
  {
    saltId: 'calc-sulph',
    zones: ['cheeks', 'chin'],
    accentHex: '#CA8A04',
    badgeClass: 'bg-yellow-500/18 border border-yellow-500/40 text-yellow-900 dark:text-yellow-200',
    saltName: {
      en: 'Calcarea Sulphurica (Calc. Sulph.)',
      hi: 'कैल्केरिया सल्फ्यूरिका (कैल. सल्फ.)',
      pa: 'ਕੈਲਕੇਰੀਆ ਸਲਫਿਊਰਿਕਾ (ਕੈਲ. ਸਲਫ.)',
    },
    zoneTag: {
      en: 'Cheeks & Jawline',
      hi: 'गाल व जबड़ा',
      pa: 'ਗੱਲ੍ਹਾਂ ਤੇ ਜਬਾੜਾ',
    },
    signSummary: {
      en: 'Purplish/alabaster facial paleness accompanied by persistent acne, pimples, or blemishes with yellow pus.',
      hi: 'हल्का बैंगनी या संगमरमरी पीलापन तथा चेहरे पर गाढ़े पीले मवाद वाले कील-मुंहासे व फुंसियां।',
      pa: 'ਹਲਕਾ ਬੈਂਗਣੀ-ਸਫ਼ੇਦ ਪੀਲਾਪਣ ਅਤੇ ਚਿਹਰੇ ਉੱਤੇ ਗਾੜ੍ਹੇ ਪੀਲੇ ਰੇਸ਼ੇ ਵਾਲੇ ਮੁਹਾਂਸੇ ਤੇ ਫਿੰਸੀਆਂ।',
    },
  },
  {
    saltId: 'ferr-phos',
    zones: ['forehead', 'under_eyes', 'cheeks'],
    accentHex: '#E11D48',
    badgeClass: 'bg-rose-500/15 border border-rose-500/35 text-rose-900 dark:text-rose-200',
    saltName: {
      en: 'Ferrum Phosphoricum (Ferr. Phos.)',
      hi: 'फेरम फॉस्फोरिकम (फेर. फॉस.)',
      pa: 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਾ (ਫੇਰ. ਫਾਸ.)',
    },
    zoneTag: {
      en: 'Ears, Cheeks & Under Eyes',
      hi: 'कान, गाल व आंखों के नीचे',
      pa: 'ਕੰਨ, ਗੱਲ੍ਹਾਂ ਤੇ ਅੱਖਾਂ ਹੇਠ',
    },
    signSummary: {
      en: 'Redness & heat on ears, cheeks, and forehead alongside dark bluish-black under-eye circles ("Ferrum shadow").',
      hi: 'कान, गाल व माथे पर अचानक लाली और गरमाहट तथा आंखों के नीचे नीले-काले घेरे (फेरम छाया)।',
      pa: 'ਕੰਨਾਂ, ਗੱਲ੍ਹਾਂ ਅਤੇ ਮੱਥੇ ਉੱਤੇ ਲਾਲੀ ਤੇ ਗਰਮਾਹਟ ਅਤੇ ਅੱਖਾਂ ਹੇਠ ਨੀਲੇ-ਕਾਲੇ ਘੇਰੇ (ਫੇਰਮ ਛਾਇਆ)।',
    },
  },
  {
    saltId: 'kali-mur',
    zones: ['under_eyes', 'cheeks'],
    accentHex: '#475569',
    badgeClass: 'bg-slate-500/15 border border-slate-500/35 text-slate-900 dark:text-slate-200',
    saltName: {
      en: 'Kali Muriaticum (Kali Mur.)',
      hi: 'काली म्यूरिएटिकम (काली म्यूर.)',
      pa: 'ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ (ਕਾਲੀ ਮਿਊਰ.)',
    },
    zoneTag: {
      en: 'Eyelids & Upper Cheeks',
      hi: 'पलकें व ऊपरी गाल',
      pa: 'ਪਲਕਾਂ ਤੇ ਉੱਪਰਲੀਆਂ ਗੱਲ੍ਹਾਂ',
    },
    signSummary: {
      en: 'Milky-white or bluish-white skin pallor across lower face with puffy, slightly swollen eyelids.',
      hi: 'चेहरे पर दूधिया-सफेद या नीलापन लिए सफेदी तथा आंखों की पलकों में हल्की सूजन व भारीपन।',
      pa: 'ਚਿਹਰੇ ਉੱਤੇ ਦੁੱਧੀਆ-ਸਫ਼ੇਦ ਜਾਂ ਹਲਕਾ ਨੀਲਾਪਣ ਅਤੇ ਅੱਖਾਂ ਦੀਆਂ ਪਲਕਾਂ ਵਿੱਚ ਸੋਜ।',
    },
  },
  {
    saltId: 'kali-phos',
    zones: ['under_eyes', 'chin'],
    accentHex: '#4F46E5',
    badgeClass: 'bg-indigo-500/15 border border-indigo-500/35 text-indigo-900 dark:text-indigo-200',
    saltName: {
      en: 'Kali Phosphoricum (Kali Phos.)',
      hi: 'काली फॉस्फोरिकम (काली फॉस.)',
      pa: 'ਕਾਲੀ ਫਾਸਫੋਰਿਕਮ (ਕਾਲੀ ਫਾਸ.)',
    },
    zoneTag: {
      en: 'Temples, Eyes & Chin',
      hi: 'कनपटी, आंखें व ठोड़ी',
      pa: 'ਪੁੜਪੁੜੀਆਂ, ਅੱਖਾਂ ਤੇ ਠੋਡੀ',
    },
    signSummary: {
      en: 'Ashy-grey complexion especially around chin and temples, sunken temples, and tired, dull, lifeless eyes.',
      hi: 'विशेषकर ठोड़ी व कनपटी पर राख जैसा धूसर-स्लेटी रंग, धंसी हुई कनपटी तथा थकी व बुझी हुई आंखें।',
      pa: 'ਖ਼ਾਸ ਕਰਕੇ ਠੋਡੀ ਤੇ ਪੁੜਪੁੜੀਆਂ ਦੁਆਲੇ ਸੁਆਹ ਵਰਗਾ ਸਲੇਟੀ ਰੰਗ, ਧਸੀਆਂ ਪੁੜਪੁੜੀਆਂ ਅਤੇ ਥੱਕੀਆਂ ਹੋਈਆਂ ਅੱਖਾਂ।',
    },
  },
  {
    saltId: 'kali-sulph',
    zones: ['cheeks', 'forehead'],
    accentHex: '#EA580C',
    badgeClass: 'bg-orange-500/15 border border-orange-500/35 text-orange-900 dark:text-orange-200',
    saltName: {
      en: 'Kali Sulphuricum (Kali Sulph.)',
      hi: 'काली सल्फ्यूरिकम (काली सल्फ.)',
      pa: 'ਕਾਲੀ ਸਲਫਿਊਰਿਕਮ (ਕਾਲੀ ਸਲਫ.)',
    },
    zoneTag: {
      en: 'Cheeks & Forehead Edges',
      hi: 'गाल व माथे के किनारे',
      pa: 'ਗੱਲ੍ਹਾਂ ਤੇ ਮੱਥੇ ਦੇ ਕਿਨਾਰੇ',
    },
    signSummary: {
      en: 'Brownish-yellow pigmentation patches, age spots, dark freckles, and yellowish scaling around hair margin.',
      hi: 'चेहरे पर भूरे-पीले रंग की झाइयां, उम्र के धब्बे, दाग तथा माथे की सीमा पर पीली पपड़ी।',
      pa: 'ਚਿਹਰੇ ਉੱਤੇ ਭੂਰੀਆਂ-ਪੀਲੀਆਂ ਛਾਈਆਂ, ਉਮਰ ਦੇ ਧੱਬੇ ਅਤੇ ਵਾਲਾਂ ਦੇ ਕਿਨਾਰੇ ਪੀਲੀ ਸਿੱਕਰੀ।',
    },
  },
  {
    saltId: 'mag-phos',
    zones: ['cheeks', 'chin'],
    accentHex: '#7C3AED',
    badgeClass: 'bg-violet-500/15 border border-violet-500/35 text-violet-900 dark:text-violet-200',
    saltName: {
      en: 'Magnesia Phosphorica (Mag. Phos.)',
      hi: 'मैग्नीशिया फॉस्फोरिकम (मैग. फॉस.)',
      pa: 'ਮੈਗਨੀਸ਼ੀਆ ਫਾਸਫੋਰਿਕਮ (ਮੈਗ. ਫਾਸ.)',
    },
    zoneTag: {
      en: 'Cheeks & Neck',
      hi: 'गाल व गर्दन',
      pa: 'ਗੱਲ੍ਹਾਂ ਤੇ ਗਰਦਨ',
    },
    signSummary: {
      en: 'Sudden, bright red coin-like flush or nervous blushing across cheeks and neck during emotional or nerve tension.',
      hi: 'स्नायु तनाव या घबराहट के समय गालों व गर्दन पर अचानक तेज लालिमा या तमतमाहट उभर आना।',
      pa: 'ਮਾਨਸਿਕ ਤਣਾਅ ਜਾਂ ਘਬਰਾਹਟ ਵੇਲੇ ਗੱਲ੍ਹਾਂ ਤੇ ਗਰਦਨ ਉੱਤੇ ਅਚਾਨਕ ਤੇਜ਼ ਲਾਲੀ ਉਭਰ ਆਉਣੀ।',
    },
  },
  {
    saltId: 'nat-mur',
    zones: ['under_eyes', 'nose', 'cheeks'],
    accentHex: '#0891B2',
    badgeClass: 'bg-cyan-500/15 border border-cyan-500/35 text-cyan-900 dark:text-cyan-200',
    saltName: {
      en: 'Natrum Muriaticum (Nat. Mur.)',
      hi: 'नेट्रम म्यूरिएटिकम (नेट. म्यूर.)',
      pa: 'ਨੇਟਰਮ ਮਿਊਰੀਏਟਿਕਮ (ਨੇਟ. ਮਿਊਰ.)',
    },
    zoneTag: {
      en: 'Eyelids, Nose & Pores',
      hi: 'पलकें, नाक व रोमछिद्र',
      pa: 'ਪਲਕਾਂ, ਨੱਕ ਤੇ ਮੁਸਾਮ',
    },
    signSummary: {
      en: 'Moist, oily or gelatinous shine on upper eyelids and nose bridge, OR extremely dry skin with enlarged open pores.',
      hi: 'ऊपरी पलकों व नाक पर गीली-तेलीय चमक, अथवा अत्यधिक रूखी त्वचा जिसमें बड़े-बड़े खुले रोमछिद्र दिखें।',
      pa: 'ਪਲਕਾਂ ਤੇ ਨੱਕ ਉੱਤੇ ਗਿੱਲੀ-ਤੇਲ ਵਰਗੀ ਚਮਕ, ਜਾਂ ਬਹੁਤ ਜ਼ਿਆਦਾ ਖੁਸ਼ਕ ਚਮੜੀ ਜਿਸ ਵਿੱਚ ਖੁੱਲ੍ਹੇ ਮੁਸਾਮ ਦਿਖਣ।',
    },
  },
  {
    saltId: 'nat-phos',
    zones: ['forehead', 'nose', 'chin'],
    accentHex: '#65A30D',
    badgeClass: 'bg-lime-500/18 border border-lime-500/40 text-lime-900 dark:text-lime-200',
    saltName: {
      en: 'Natrum Phosphoricum (Nat. Phos.)',
      hi: 'नेट्रम फॉस्फोरिकम (नेट. फॉस.)',
      pa: 'ਨੇਟਰਮ ਫਾਸਫੋਰਿਕਮ (ਨੇਟ. ਫਾਸ.)',
    },
    zoneTag: {
      en: 'Forehead, Nose & Chin',
      hi: 'माथा, नाक व ठोड़ी',
      pa: 'ਮੱਥਾ, ਨੱਕ ਤੇ ਠੋਡੀ',
    },
    signSummary: {
      en: 'Greasy oily forehead and nose (T-zone), fatty double chin, or dull redness on chin and cheeks caused by excess acidity.',
      hi: 'माथे व नाक पर चिपचिपा तैलीयपन, ठोड़ी के नीचे चर्बी (दोहरी ठोड़ी) या अम्लता के कारण गाल-ठोड़ी पर लालिमा।',
      pa: 'ਮੱਥੇ ਤੇ ਨੱਕ ਉੱਤੇ ਚਿਪਚਿਪਾ ਤੇਲ, ਦੋਹਰੀ ਠੋਡੀ ਜਾਂ ਤੇਜ਼ਾਬ ਵਧਣ ਕਾਰਨ ਠੋਡੀ ਤੇ ਗੱਲ੍ਹਾਂ ਉੱਤੇ ਲਾਲੀ।',
    },
  },
  {
    saltId: 'nat-sulph',
    zones: ['nose', 'cheeks', 'chin'],
    accentHex: '#0D9488',
    badgeClass: 'bg-teal-500/15 border border-teal-500/35 text-teal-900 dark:text-teal-200',
    saltName: {
      en: 'Natrum Sulphuricum (Nat. Sulph.)',
      hi: 'नेट्रम सल्फ्यूरिकम (नेट. सल्फ.)',
      pa: 'ਨੇਟਰਮ ਸਲਫਿਊਰਿਕਮ (ਨੇਟ. ਸਲਫ.)',
    },
    zoneTag: {
      en: 'Nose, Mouth & Temples',
      hi: 'नाक, मुख व कनपटी',
      pa: 'ਨੱਕ, ਮੂੰਹ ਤੇ ਪੁੜਪੁੜੀਆਂ',
    },
    signSummary: {
      en: 'Greenish-yellow sallow tint around nose, corners of mouth, and temples, often with a bluish-red swollen nose.',
      hi: 'नाक, मुंह के कोनों और कनपटी के आसपास हरापन लिए पीला रंग तथा नीली-लाल आभा वाली फूली हुई नाक।',
      pa: 'ਨੱਕ, ਮੂੰਹ ਦੇ ਕਿਨਾਰਿਆਂ ਤੇ ਪੁੜਪੁੜੀਆਂ ਦੁਆਲੇ ਹਰਾ-ਪੀਲਾ ਰੰਗ ਅਤੇ ਨੀਲੀ-ਲਾਲ ਭਾਹ ਵਾਲਾ ਨੱਕ।',
    },
  },
  {
    saltId: 'silicea',
    zones: ['forehead', 'under_eyes', 'nose'],
    accentHex: '#52525B',
    badgeClass: 'bg-zinc-500/15 border border-zinc-500/35 text-zinc-900 dark:text-zinc-200',
    saltName: {
      en: 'Silicea (Silicea)',
      hi: 'सिलिसिया (सिलिसिया)',
      pa: 'ਸਿਲਿਸ਼ੀਆ (ਸਿਲਿਸ਼ੀਆ)',
    },
    zoneTag: {
      en: 'Forehead, Nose Tip & Eyes',
      hi: 'माथा, नाक की नोक व आंखें',
      pa: 'ਮੱਥਾ, ਨੱਕ ਦੀ ਨੋਕ ਤੇ ਅੱਖਾਂ',
    },
    signSummary: {
      en: 'Glassy, tightly polished shiny skin across forehead and nose tip, premature deep lines, and deeply sunken eyes.',
      hi: 'माथे व नाक की नोक पर कांच जैसी तनी हुई चिकनी चमक, गहरी समयपूर्व झुर्रियां तथा भीतर धंसी हुई आंखें।',
      pa: 'ਮੱਥੇ ਤੇ ਨੱਕ ਦੀ ਨੋਕ ਉੱਤੇ ਸ਼ੀਸ਼ੇ ਵਰਗੀ ਕਸੀ ਹੋਈ ਚਮਕ, ਡੂੰਘੀਆਂ ਲਕੀਰਾਂ ਅਤੇ ਅੰਦਰ ਧਸੀਆਂ ਅੱਖਾਂ।',
    },
  },
];

interface TongueGuideItem {
  id: TongueId;
  saltId: string;
  baseHex: string;
  coatHex: string;
  coatOpacity: number;
  bubbles?: boolean;
  dryCracks?: boolean;
  label: Record<Language, string>;
  remedy: Record<Language, string>;
  clinicalMeaning: Record<Language, string>;
}

const TONGUE_GUIDE_ITEMS: TongueGuideItem[] = [
  {
    id: 'clean_red',
    saltId: 'calc-phos',
    baseHex: '#FB7185',
    coatHex: '#FDA4AF',
    coatOpacity: 0.25,
    label: {
      en: 'Clean / Moist Red',
      hi: 'स्वच्छ व नम गुलाबी-लाल',
      pa: 'ਸਾਫ਼ ਅਤੇ ਗਿੱਲੀ ਗੁਲਾਬੀ-ਲਾਲ',
    },
    remedy: {
      en: 'Healthy Mineral Balance',
      hi: 'स्वस्थ खनिज संतुलन',
      pa: 'ਤੰਦਰੁਸਤ ਖਣਿਜ ਸੰਤੁਲਨ',
    },
    clinicalMeaning: {
      en: 'Balanced hydration, clear cellular digestion, and harmonious 12 tissue salt reserves.',
      hi: 'संतुलित जल स्तर, उत्तम कोशिकीय पाचन तथा सभी १२ ऊतक लवणों का स्वस्थ संतुलन।',
      pa: 'ਸਰੀਰ ਵਿੱਚ ਪੂਰਾ ਪਾਣੀ, ਵਧੀਆ ਹਾਜ਼ਮਾ ਅਤੇ ਸਾਰੇ ੧੨ ਟਿਸ਼ੂ ਲੂਣਾਂ ਦਾ ਸਹੀ ਸੰਤੁਲਨ।',
    },
  },
  {
    id: 'white_milky',
    saltId: 'kali-mur',
    baseHex: '#F43F5E',
    coatHex: '#F8FAFC',
    coatOpacity: 0.92,
    label: {
      en: 'White / Milky Coating',
      hi: 'सफेद / दूधिया परत',
      pa: 'ਸਫ਼ੇਦ / ਦੁੱਧੀਆ ਪਰਤ',
    },
    remedy: {
      en: 'Kali Mur.',
      hi: 'काली म्यूर.',
      pa: 'ਕਾਲੀ ਮਿਊਰ.',
    },
    clinicalMeaning: {
      en: 'Second-stage mucus congestion, sluggish glands, swollen tonsils, or thick white catarrh.',
      hi: 'द्वितीय चरण का कफ-बलगम, टॉन्सिल की सूजन, बंद कान या गाढ़े सफेद स्राव का संकेत।',
      pa: 'ਦੂਜੇ ਪੜਾਅ ਦੀ ਬਲਗ਼ਮ, ਗਲੇ ਦੀਆਂ ਗਿਲਟੀਆਂ ਦੀ ਸੋਜ ਜਾਂ ਗਾੜ੍ਹੇ ਸਫ਼ੇਦ ਰੇਸ਼ੇ ਦਾ ਸੰਕੇਤ।',
    },
  },
  {
    id: 'golden_yellow',
    saltId: 'nat-phos',
    baseHex: '#F43F5E',
    coatHex: '#FACC15',
    coatOpacity: 0.88,
    label: {
      en: 'Golden Yellow / Creamy Coating',
      hi: 'सुनहरी पीली / मलाईदार परत',
      pa: 'ਸੁਨਹਿਰੀ ਪੀਲੀ / ਮਲਾਈਦਾਰ ਪਰਤ',
    },
    remedy: {
      en: 'Nat. Phos.',
      hi: 'नेट. फॉस.',
      pa: 'ਨੇਟ. ਫਾਸ.',
    },
    clinicalMeaning: {
      en: 'Excess lactic or stomach acidity, sour belching, heartburn, and sluggish bile digestion.',
      hi: 'पेट में अत्यधिक अम्लता (एसिडिटी), खट्टी डकारें, सीने में जलन व अपच का प्रमुख लक्षण।',
      pa: 'ਮਿਹਦੇ ਵਿੱਚ ਵਧੇਰੇ ਤੇਜ਼ਾਬ, ਖੱਟੇ ਡਕਾਰ, ਛਾਤੀ ਵਿੱਚ ਸੜਨ ਅਤੇ ਬਦਹਜ਼ਮੀ ਦਾ ਮੁੱਖ ਲੱਛਣ।',
    },
  },
  {
    id: 'brownish_yellow',
    saltId: 'nat-sulph',
    baseHex: '#E11D48',
    coatHex: '#A16207',
    coatOpacity: 0.85,
    label: {
      en: 'Brownish-Yellow / Slimy Coating',
      hi: 'भूरी-पीली / चिपचिपी परत',
      pa: 'ਭੂਰੀ-ਪੀਲੀ / ਚਿਪਚਿਪੀ ਪਰਤ',
    },
    remedy: {
      en: 'Kali Sulph. / Nat. Sulph.',
      hi: 'काली सल्फ. / नेट. सल्फ.',
      pa: 'ਕਾਲੀ ਸਲਫ. / ਨੇਟ. ਸਲਫ.',
    },
    clinicalMeaning: {
      en: 'Liver congestion, bitter taste in morning, toxic fluid accumulation, or damp-weather colds.',
      hi: 'यकृत (लिवर) में भारीपन, सुबह मुंह कड़वा लगना, विषाक्त जल जमाव या पीला कफ।',
      pa: 'ਜਿਗਰ ਦੀ ਸੁਸਤੀ, ਸਵੇਰੇ ਮੂੰਹ ਕੌੜਾ ਰਹਿਣਾ, ਗੰਦੇ ਪਾਣੀ ਦਾ ਜਮਾਵ ਜਾਂ ਪੀਲਾ ਰੇਸ਼ਾ।',
    },
  },
  {
    id: 'greyish_dry',
    saltId: 'kali-phos',
    baseHex: '#E11D48',
    coatHex: '#94A3B8',
    coatOpacity: 0.82,
    dryCracks: true,
    label: {
      en: 'Greyish-Brown / Dry Tongue',
      hi: 'धूसर-भूरी / सूखी जीभ',
      pa: 'ਸਲੇਟੀ-ਭੂਰੀ / ਖੁਸ਼ਕ ਜੀਭ',
    },
    remedy: {
      en: 'Kali Phos.',
      hi: 'काली फॉस.',
      pa: 'ਕਾਲੀ ਫਾਸ.',
    },
    clinicalMeaning: {
      en: 'Nervous exhaustion, mental overwork, sleeplessness, or low vitality stress.',
      hi: 'अत्यधिक मानसिक व स्नायु थकान, चिंता, अनिद्रा तथा ऊर्जा की कमी का स्पष्ट संकेत।',
      pa: 'ਦਿਮਾਗੀ ਤੇ ਨਸਾਂ ਦੀ ਥਕਾਵਟ, ਚਿੰਤਾ, ਨੀਂਦ ਦੀ ਕਮੀ ਅਤੇ ਸਰੀਰਕ ਤਾਕਤ ਘਟਣ ਦਾ ਸੰਕੇਤ।',
    },
  },
  {
    id: 'frothy_edges',
    saltId: 'nat-mur',
    baseHex: '#FB7185',
    coatHex: '#E0F2FE',
    coatOpacity: 0.72,
    bubbles: true,
    label: {
      en: 'Frothy Edges / Extreme Dryness',
      hi: 'किनारों पर झाग / अत्यधिक सूखापन',
      pa: 'ਕਿਨਾਰਿਆਂ ਤੇ ਝੱਗ / ਜ਼ਿਆਦਾ ਖੁਸ਼ਕੀ',
    },
    remedy: {
      en: 'Nat. Mur.',
      hi: 'नेट. म्यूर.',
      pa: 'ਨੇਟ. ਮਿਊਰ.',
    },
    clinicalMeaning: {
      en: 'Water imbalance inside cells showing frothy saliva bubbles along edges or parched tongue.',
      hi: 'कोशिकीय जल असंतुलन, जिससे जीभ के किनारों पर छोटे झागदार बुलबुले या गहरा सूखापन दिखता है।',
      pa: 'ਸੈੱਲਾਂ ਵਿੱਚ ਪਾਣੀ ਦਾ ਅਸੰਤੁਲਨ, ਜਿਸ ਨਾਲ ਜੀਭ ਦੇ ਕਿਨਾਰਿਆਂ ਤੇ ਝੱਗ ਦੇ ਬੁਲਬੁਲੇ ਜਾਂ ਖੁਸ਼ਕੀ ਦਿਸਦੀ ਹੈ।',
    },
  },
];

const TongueVectorSvg: React.FC<{ item: TongueGuideItem }> = ({ item }) => (
  <svg viewBox="0 0 110 128" className="w-20 h-24 shrink-0" aria-hidden="true">
    {/* Mouth Arch Backdrop */}
    <ellipse cx="55" cy="24" rx="34" ry="14" fill="#881337" opacity="0.22" />
    {/* Tongue Body */}
    <path
      d="M27 22 Q55 15, 83 22 L83 78 C83 105, 68 118, 55 118 C42 118, 27 105, 27 78 Z"
      fill={item.baseHex}
      stroke="#9F1239"
      strokeWidth="2.5"
    />
    {/* Center Groove */}
    <line x1="55" y1="24" x2="55" y2="94" stroke="#9F1239" strokeWidth="1.6" opacity="0.38" />
    {/* Coating Overlay */}
    <path
      d="M34 29 Q55 24, 76 29 L75 74 C75 94, 65 103, 55 103 C45 103, 35 94, 35 74 Z"
      fill={item.coatHex}
      opacity={item.coatOpacity}
    />
    {/* Dry Cracks for Kali Phos */}
    {item.dryCracks && (
      <g stroke="#475569" strokeWidth="1.5" strokeLinecap="round" opacity="0.65">
        <path d="M40 48 L50 53 L43 59" fill="none" />
        <path d="M68 62 L58 67 L66 74" fill="none" />
        <path d="M46 78 L54 83" fill="none" />
      </g>
    )}
    {/* Frothy Bubbles along Edges for Nat Mur */}
    {item.bubbles && (
      <g fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.2">
        <circle cx="31" cy="54" r="3.4" />
        <circle cx="30" cy="66" r="2.7" />
        <circle cx="32" cy="78" r="3.2" />
        <circle cx="79" cy="56" r="3.2" />
        <circle cx="80" cy="68" r="2.6" />
        <circle cx="78" cy="80" r="3.3" />
      </g>
    )}
  </svg>
);

export const VaultStudyChapter05: React.FC<VaultStudyChapter05Props> = ({
  lang,
  onSelectChapter,
  onNavigateVault,
  playChime,
}) => {
  const [selectedZone, setSelectedZone] = useState<FaceZoneId>('under_eyes');
  const [selectedTongueId, setSelectedTongueId] = useState<TongueId>('white_milky');
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      stopTts();
    };
  }, []);

  const copy = {
    en: {
      eyebrow: 'Biochemic Veda Study Curriculum · Lesson 05',
      title: 'Chapter 05: Science of Biochemic Face & Tongue Diagnosis',
      subtitle:
        'Learn Dr. Kurt Hickethier’s Antlitzanalyse facial reading and classic tongue coating diagnosis to spot mineral deficiencies early.',
      listenBtn: 'Listen Lesson',
      stopBtn: 'Stop Audio',
      liveScannerBtn: 'Try Live Face & Tongue AI Diagnosis',

      sec1Tag: '01 · Antlitzanalyse Science',
      sec1Title: 'Introduction to Facial & Tongue Diagnosis',
      sec1Body:
        'Pioneered by German researcher Dr. Kurt Hickethier through Antlitzanalyse (Facial Analysis), Biochemic diagnosis teaches that mineral deficiencies inside living cells show clear outer clues—as skin sheen, shadows, wrinkles, color tints, and tongue coatings—long before severe physical illness appears.',
      sec1Highlights: [
        'Early Cellular Clues: Face skin texture shifts before lab reports worsen.',
        'Natural Light Reading: Inspect skin sheen, color tint, and tongue coating without harsh glare.',
        'Direct Salt Matching: Every distinct shade points cleanly to one of the 12 Tissue Salts.',
      ],

      sec2Tag: '02 · Facial Signs',
      sec2Title: 'Interactive Face Zone Map & 12 Facial Signs',
      sec2Sub:
        'Tap any zone on the face diagram (forehead, under-eyes, cheeks, nose, or chin) to highlight matching mineral deficiency signs:',
      zones: [
        { id: 'forehead' as FaceZoneId, label: 'Forehead' },
        { id: 'under_eyes' as FaceZoneId, label: 'Under-Eyes' },
        { id: 'cheeks' as FaceZoneId, label: 'Cheeks' },
        { id: 'nose' as FaceZoneId, label: 'Nose & Lips' },
        { id: 'chin' as FaceZoneId, label: 'Chin & Temples' },
      ],
      selectedZoneHeader: 'Matching Signs in Selected Face Zone',
      all12FacialTitle: 'Complete 12 Tissue Salts Facial Reference',
      viewSaltBtn: 'Open in Materia Medica',

      sec3Tag: '03 · Tongue Coating',
      sec3Title: 'Interactive Tongue Color & Coating Chart',
      sec3Sub:
        'Select any tongue coating illustration below to view its clinical meaning and suggested Schüssler Tissue Salt:',
      remedyLabel: 'Suggested Tissue Salt',

      prevBtn: 'Previous: Chapter 04',
      nextBtn: 'Next: Chapter 06 — First Aid & Daily Wellness',
    },
    hi: {
      eyebrow: 'जैव-चिकित्सा वेद अध्ययन पाठ्यक्रम · पाठ ०५',
      title: 'अध्याय 05: बायोकेमिक चेहरा एवं जीभ निदान विज्ञान',
      subtitle:
        'डॉ. कुर्ट हिकेथियर के मुखाकृति विश्लेषण सिद्धांत और जीभ की परत द्वारा कोशिकीय खनिज कमी को प्रारंभिक अवस्था में ही पहचानने की कला।',
      listenBtn: 'पाठ सुनें',
      stopBtn: 'रोकें',
      liveScannerBtn: 'सजीव चेहरा एवं जीभ निदान प्रारंभ करें',

      sec1Tag: '०१ · मुखाकृति निदान सिद्धांत',
      sec1Title: 'चेहरा एवं जीभ निदान विज्ञान का परिचय',
      sec1Body:
        'जर्मन शोधकर्ता डॉ. कुर्ट हिकेथियर द्वारा विकसित मुखाकृति विश्लेषण पद्धति के अनुसार, जीवित कोशिकाओं के भीतर होने वाली खनिज लवण की कमी गंभीर बीमारी बनने से बहुत पहले ही चेहरे की चमक, रंग की झलक, झुर्रियों और जीभ की परत के रूप में स्पष्ट संकेत देने लगती है।',
      sec1Highlights: [
        'प्रारंभिक चेतावनी: गंभीर लक्षण आने से पहले ही चेहरे की बनावट व रंगत संकेत देती है।',
        'प्राकृतिक प्रकाश में जांच: बिना चमक-धमक के माथे, आंखों, गाल व जीभ की वास्तविक रंगत देखें।',
        'सटीक लवण मिलान: हर विशिष्ट आभा सीधे १२ में से किसी एक ऊतक लवण की कमी दर्शाती है।',
      ],

      sec2Tag: '०२ · चेहरे के लक्षण',
      sec2Title: 'संवादात्मक चेहरा क्षेत्र मानचित्र एवं १२ लवणों के संकेत',
      sec2Sub:
        'चेहरे के चित्र पर किसी भी भाग (माथा, आंखों के नीचे, गाल, नाक या ठोड़ी) को स्पर्श करके उससे जुड़े खनिज लवण लक्षण देखें:',
      zones: [
        { id: 'forehead' as FaceZoneId, label: 'माथा' },
        { id: 'under_eyes' as FaceZoneId, label: 'आंखों के नीचे' },
        { id: 'cheeks' as FaceZoneId, label: 'गाल' },
        { id: 'nose' as FaceZoneId, label: 'नाक व होंठ' },
        { id: 'chin' as FaceZoneId, label: 'ठोड़ी व कनपटी' },
      ],
      selectedZoneHeader: 'चयनित चेहरा भाग के प्रमुख लवण संकेत',
      all12FacialTitle: 'सभी १२ ऊतक लवणों के चेहरे के लक्षण',
      viewSaltBtn: 'पोथी में देखें',

      sec3Tag: '०३ · जीभ की परत एवं रंग',
      sec3Title: 'जीभ की परत व रंग पहचान तालिका',
      sec3Sub:
        'नीचे किसी भी जीभ के चित्र को चुनकर उसका चिकित्सकीय अर्थ और संबंधित शूस्लर ऊतक लवण जानें:',
      remedyLabel: 'संबंधित ऊतक लवण',

      prevBtn: 'पिछला: अध्याय 04',
      nextBtn: 'अगला: अध्याय 06 — प्राथमिक चिकित्सा व दिनचर्या',
    },
    pa: {
      eyebrow: 'ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਅਧਿਐਨ ਪਾਠਕ੍ਰਮ · ਪਾਠ ੦੫',
      title: 'ਅਧਿਆਇ 05: ਬਾਇਓਕੈਮਿਕ ਚਿਹਰਾ ਅਤੇ ਜੀਭ ਨਿਦਾਨ ਵਿਗਿਆਨ',
      subtitle:
        'ਡਾ. ਕੁਰਟ ਹਿਕੇਥੀਅਰ ਦੇ ਮੁਖਾਕ੍ਰਿਤੀ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਜੀਭ ਦੀ ਪਰਤ ਰਾਹੀਂ ਸੈੱਲਾਂ ਵਿੱਚ ਖਣਿਜ ਘਾਟ ਨੂੰ ਸ਼ੁਰੂ ਵਿੱਚ ਹੀ ਪਛਾਣਨ ਦੀ ਵਿਧੀ।',
      listenBtn: 'ਪਾਠ ਸੁਣੋ',
      stopBtn: 'ਰੋਕੋ',
      liveScannerBtn: 'ਲਾਈਵ ਚਿਹਰਾ ਅਤੇ ਜੀਭ ਨਿਦਾਨ ਸ਼ੁਰੂ ਕਰੋ',

      sec1Tag: '੦੧ · ਮੁਖਾਕ੍ਰਿਤੀ ਨਿਦਾਨ ਸਿਧਾਂਤ',
      sec1Title: 'ਚਿਹਰਾ ਅਤੇ ਜੀਭ ਨਿਦਾਨ ਵਿਗਿਆਨ ਦੀ ਜਾਣ-ਪਛਾਣ',
      sec1Body:
        'ਜਰਮਨ ਖੋਜਕਰਤਾ ਡਾ. ਕੁਰਟ ਹਿਕੇਥੀਅਰ ਦੇ ਮੁਖਾਕ੍ਰਿਤੀ ਵਿਸ਼ਲੇਸ਼ਣ ਅਨੁਸਾਰ, ਜੀਵਤ ਸੈੱਲਾਂ ਵਿੱਚ ਖਣਿਜ ਲੂਣਾਂ ਦੀ ਘਾਟ ਗੰਭੀਰ ਰੋਗ ਬਣਨ ਤੋਂ ਕਾਫ਼ੀ ਪਹਿਲਾਂ ਹੀ ਚਿਹਰੇ ਦੀ ਚਮਕ, ਰੰਗ ਦੀ ਝਲਕ, ਝੁਰੜੀਆਂ ਅਤੇ ਜੀਭ ਦੀ ਪਰਤ ਰਾਹੀਂ ਸਾਫ਼ ਸੰਕੇਤ ਦੇਣ ਲੱਗ ਪੈਂਦੀ ਹੈ।',
      sec1Highlights: [
        'ਸ਼ੁਰੂਆਤੀ ਸੰਕੇਤ: ਵੱਡੀ ਬੀਮਾਰੀ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਚਿਹਰੇ ਦੀ ਰੰਗਤ ਤੇ ਬਣਤਰ ਇਸ਼ਾਰਾ ਦਿੰਦੀ ਹੈ।',
        'ਕੁਦਰਤੀ ਰੋਸ਼ਨੀ ਵਿੱਚ ਜਾਂਚ: ਬਿਨਾਂ ਤੇਜ਼ ਚਮਕ ਦੇ ਮੱਥੇ, ਅੱਖਾਂ, ਗੱਲ੍ਹਾਂ ਤੇ ਜੀਭ ਦਾ ਅਸਲੀ ਰੰਗ ਦੇਖੋ।',
        'ਸਹੀ ਲੂਣ ਮਿਲਾਨ: ਹਰ ਖ਼ਾਸ ਨਿਸ਼ਾਨੀ ਸਿੱਧੇ ੧੨ ਵਿੱਚੋਂ ਕਿਸੇ ਇੱਕ ਟਿਸ਼ੂ ਲੂਣ ਦੀ ਘਾਟ ਦੱਸਦੀ ਹੈ।',
      ],

      sec2Tag: '੦੨ · ਚਿਹਰੇ ਦੇ ਲੱਛਣ',
      sec2Title: 'ਚਿਹਰਾ ਭਾਗ ਨਕਸ਼ਾ ਅਤੇ ੧੨ ਲੂਣਾਂ ਦੇ ਸੰਕੇਤ',
      sec2Sub:
        'ਚਿਹਰੇ ਦੇ ਚਿੱਤਰ ਉੱਤੇ ਕਿਸੇ ਵੀ ਹਿੱਸੇ (ਮੱਥਾ, ਅੱਖਾਂ ਹੇਠ, ਗੱਲ੍ਹਾਂ, ਨੱਕ ਜਾਂ ਠੋਡੀ) ਉੱਤੇ ਟੈਪ ਕਰਕੇ ਸੰਬੰਧਿਤ ਲੂਣ ਦੇ ਲੱਛਣ ਵੇਖੋ:',
      zones: [
        { id: 'forehead' as FaceZoneId, label: 'ਮੱਥਾ' },
        { id: 'under_eyes' as FaceZoneId, label: 'ਅੱਖਾਂ ਹੇਠ' },
        { id: 'cheeks' as FaceZoneId, label: 'ਗੱਲ੍ਹਾਂ' },
        { id: 'nose' as FaceZoneId, label: 'ਨੱਕ ਤੇ ਬੁੱਲ੍ਹ' },
        { id: 'chin' as FaceZoneId, label: 'ਠੋਡੀ ਤੇ ਪੁੜਪੁੜੀ' },
      ],
      selectedZoneHeader: 'ਚੁਣੇ ਗਏ ਚਿਹਰਾ ਹਿੱਸੇ ਦੇ ਮੁੱਖ ਸੰਕੇਤ',
      all12FacialTitle: 'ਸਾਰੇ ੧੨ ਟਿਸ਼ੂ ਲੂਣਾਂ ਦੇ ਚਿਹਰੇ ਦੇ ਲੱਛਣ',
      viewSaltBtn: 'ਪੋਥੀ ਵਿੱਚ ਵੇਖੋ',

      sec3Tag: '੦੩ · ਜੀਭ ਦੀ ਪਰਤ ਅਤੇ ਰੰਗ',
      sec3Title: 'ਜੀਭ ਦੀ ਪਰਤ ਅਤੇ ਰੰਗ ਪਛਾਣ ਸਾਰਣੀ',
      sec3Sub:
        'ਹੇਠਾਂ ਕਿਸੇ ਵੀ ਜੀਭ ਦੇ ਚਿੱਤਰ ਉੱਤੇ ਟੈਪ ਕਰਕੇ ਉਸ ਦਾ ਅਰਥ ਅਤੇ ਸੰਬੰਧਿਤ ਸ਼ੂਸਲਰ ਟਿਸ਼ੂ ਲੂਣ ਵੇਖੋ:',
      remedyLabel: 'ਸੰਬੰਧਿਤ ਟਿਸ਼ੂ ਲੂਣ',

      prevBtn: 'ਪਿਛਲਾ: ਅਧਿਆਇ 04',
      nextBtn: 'ਅਗਲਾ: ਅਧਿਆਇ 06 — ਮੁੱਢਲੀ ਸਹਾਇਤਾ ਤੇ ਰੋਜ਼ਾਨਾ ਸਿਹਤ',
    },
  }[lang];

  const zoneMatches = FACIAL_SIGNS_12.filter((s) => s.zones.includes(selectedZone));
  const activeTongue =
    TONGUE_GUIDE_ITEMS.find((t) => t.id === selectedTongueId) || TONGUE_GUIDE_ITEMS[0];

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopTts();
      setIsSpeaking(false);
      return;
    }
    const text = [
      copy.title,
      copy.sec1Title,
      copy.sec1Body,
      copy.sec2Title,
      ...FACIAL_SIGNS_12.map((s) => `${s.saltName[lang]}: ${s.signSummary[lang]}`),
      copy.sec3Title,
      ...TONGUE_GUIDE_ITEMS.map((t) => `${t.label[lang]} — ${t.remedy[lang]}`),
    ].join('. ');
    setIsSpeaking(true);
    const ok = speakText(text, lang, {
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
    if (!ok) setIsSpeaking(false);
  };

  return (
    <div className="w-full pb-16 space-y-5">
      {/* Chapter 05 Hero Header */}
      <header className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <img
              src="/images/biochemic-lotus-mortar-3d.png"
              alt={copy.title}
              className="w-14 h-14 rounded-2xl border border-amber-500/35 bg-transparent object-contain p-1 shrink-0"
            />
            <div className="min-w-0 space-y-1">
              <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                {copy.eyebrow}
              </p>
              <h1 className="text-lg sm:text-2xl font-black font-serif text-[var(--text-main)] leading-snug text-balance">
                {copy.title}
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed max-w-2xl">
                {copy.subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0 self-start sm:self-center">
            {isTtsSupported() && (
              <button
                type="button"
                onClick={handleToggleSpeech}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-xs font-bold text-[var(--text-main)] flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                {isSpeaking ? (
                  <VolumeX className="w-4 h-4 text-rose-600 shrink-0" />
                ) : (
                  <Volume2 className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                )}
                <span>{isSpeaking ? copy.stopBtn : copy.listenBtn}</span>
              </button>
            )}
          </div>
        </div>

        {/* Prominent Direct Action Button: Live Face & Tongue Diagnosis Scanner */}
        <div className="pt-3 border-t border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigateVault('facial')}
            className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-[var(--accent-primary)] text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2.5 cursor-pointer hover:opacity-95 transition-opacity shadow-sm"
          >
            <Camera className="w-4 h-4 shrink-0" />
            <span>{copy.liveScannerBtn}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </header>

      {/* Section 1: Introduction to Antlitzanalyse Facial & Tongue Diagnosis */}
      <section className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">{copy.sec1Tag}</p>
          <h2 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
            {copy.sec1Title}
          </h2>
          <p className="text-sm text-[var(--text-main)] leading-relaxed">{copy.sec1Body}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {copy.sec1Highlights.map((point, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-start gap-2.5 text-xs sm:text-sm"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span className="text-[var(--text-main)] leading-snug">{point}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Interactive Face Zone Map SVG + 12 Tissue Salts Facial Signs */}
      <section className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 space-y-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">{copy.sec2Tag}</p>
          <h2 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
            {copy.sec2Title}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
            {copy.sec2Sub}
          </p>
        </div>

        {/* Interactive Face Diagram + Selected Zone Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Custom Interactive Face SVG */}
          <div className="lg:col-span-5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] p-4 flex flex-col items-center gap-3">
            <svg
              viewBox="0 0 240 270"
              className="w-full max-w-[235px] h-auto select-none"
              role="img"
              aria-label={copy.sec2Title}
            >
              {/* Head Oval */}
              <path
                d="M52 108 C52 44, 188 44, 188 108 C188 182, 160 236, 120 236 C80 236, 52 182, 52 108 Z"
                fill="#FEF3C7"
                stroke="#B45309"
                strokeWidth="2.5"
              />
              {/* Ears */}
              <ellipse cx="47" cy="134" rx="8" ry="18" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
              <ellipse cx="193" cy="134" rx="8" ry="18" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />

              {/* Forehead Zone (Interactive) */}
              <rect
                x="68"
                y="62"
                width="104"
                height="34"
                rx="14"
                onClick={() => {
                  playChime?.();
                  setSelectedZone('forehead');
                }}
                fill={selectedZone === 'forehead' ? '#D97706' : '#FDE68A'}
                fillOpacity={selectedZone === 'forehead' ? 0.45 : 0.4}
                stroke={selectedZone === 'forehead' ? '#92400E' : '#D97706'}
                strokeWidth={selectedZone === 'forehead' ? 2.5 : 1.2}
                className="cursor-pointer"
              />

              {/* Eyebrows & Eyes */}
              <path d="M74 106 Q88 100, 102 106" fill="none" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M138 106 Q152 100, 166 106" fill="none" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
              <ellipse cx="88" cy="115" rx="11" ry="5" fill="#FFFFFF" stroke="#78350F" strokeWidth="1.8" />
              <circle cx="88" cy="115" r="3" fill="#451A03" />
              <ellipse cx="152" cy="115" rx="11" ry="5" fill="#FFFFFF" stroke="#78350F" strokeWidth="1.8" />
              <circle cx="152" cy="115" r="3" fill="#451A03" />

              {/* Under-Eyes Zone (Interactive) */}
              <g
                onClick={() => {
                  playChime?.();
                  setSelectedZone('under_eyes');
                }}
                className="cursor-pointer"
              >
                <ellipse
                  cx="88"
                  cy="128"
                  rx="16"
                  ry="8"
                  fill={selectedZone === 'under_eyes' ? '#4F46E5' : '#C7D2FE'}
                  fillOpacity={selectedZone === 'under_eyes' ? 0.5 : 0.45}
                  stroke={selectedZone === 'under_eyes' ? '#3730A3' : '#6366F1'}
                  strokeWidth={selectedZone === 'under_eyes' ? 2.4 : 1.2}
                />
                <ellipse
                  cx="152"
                  cy="128"
                  rx="16"
                  ry="8"
                  fill={selectedZone === 'under_eyes' ? '#4F46E5' : '#C7D2FE'}
                  fillOpacity={selectedZone === 'under_eyes' ? 0.5 : 0.45}
                  stroke={selectedZone === 'under_eyes' ? '#3730A3' : '#6366F1'}
                  strokeWidth={selectedZone === 'under_eyes' ? 2.4 : 1.2}
                />
              </g>

              {/* Cheeks Zone (Interactive) */}
              <g
                onClick={() => {
                  playChime?.();
                  setSelectedZone('cheeks');
                }}
                className="cursor-pointer"
              >
                <circle
                  cx="78"
                  cy="158"
                  r="17"
                  fill={selectedZone === 'cheeks' ? '#E11D48' : '#FECDD3'}
                  fillOpacity={selectedZone === 'cheeks' ? 0.45 : 0.55}
                  stroke={selectedZone === 'cheeks' ? '#9F1239' : '#FB7185'}
                  strokeWidth={selectedZone === 'cheeks' ? 2.4 : 1.2}
                />
                <circle
                  cx="162"
                  cy="158"
                  r="17"
                  fill={selectedZone === 'cheeks' ? '#E11D48' : '#FECDD3'}
                  fillOpacity={selectedZone === 'cheeks' ? 0.45 : 0.55}
                  stroke={selectedZone === 'cheeks' ? '#9F1239' : '#FB7185'}
                  strokeWidth={selectedZone === 'cheeks' ? 2.4 : 1.2}
                />
              </g>

              {/* Nose & Mouth Zone (Interactive) */}
              <g
                onClick={() => {
                  playChime?.();
                  setSelectedZone('nose');
                }}
                className="cursor-pointer"
              >
                <rect
                  x="105"
                  y="118"
                  width="30"
                  height="52"
                  rx="12"
                  fill={selectedZone === 'nose' ? '#0891B2' : '#CFFAFE'}
                  fillOpacity={selectedZone === 'nose' ? 0.45 : 0.5}
                  stroke={selectedZone === 'nose' ? '#155E75' : '#06B6D4'}
                  strokeWidth={selectedZone === 'nose' ? 2.4 : 1.2}
                />
                <path d="M120 122 V154 C120 158, 113 159, 111 155 M120 154 C120 158, 127 159, 129 155" fill="none" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
              </g>

              {/* Lips */}
              <path d="M98 182 Q120 192, 142 182 Q120 176, 98 182 Z" fill="#FB7185" stroke="#9F1239" strokeWidth="1.6" />

              {/* Chin & Jawline Zone (Interactive) */}
              <ellipse
                cx="120"
                cy="212"
                rx="32"
                ry="15"
                onClick={() => {
                  playChime?.();
                  setSelectedZone('chin');
                }}
                fill={selectedZone === 'chin' ? '#059669' : '#D1FAE5'}
                fillOpacity={selectedZone === 'chin' ? 0.48 : 0.55}
                stroke={selectedZone === 'chin' ? '#065F46' : '#10B981'}
                strokeWidth={selectedZone === 'chin' ? 2.4 : 1.2}
                className="cursor-pointer"
              />
            </svg>

            {/* Zone Selector Chips */}
            <div className="flex flex-wrap justify-center gap-1.5">
              {copy.zones.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => {
                    playChime?.();
                    setSelectedZone(z.id);
                  }}
                  aria-pressed={selectedZone === z.id}
                  className={`min-h-[34px] px-2.5 py-1 rounded-xl text-[11px] font-bold cursor-pointer transition-colors ${
                    selectedZone === z.id
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)] hover:border-amber-500'
                  }`}
                >
                  {z.label}
                </button>
              ))}
            </div>
          </div>

          {/* Matching Salts for Selected Zone */}
          <div className="lg:col-span-7 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-extrabold text-amber-800 dark:text-amber-300">
              <ScanFace className="w-4 h-4 shrink-0" />
              <span>
                {copy.selectedZoneHeader}:{' '}
                {copy.zones.find((z) => z.id === selectedZone)?.label}
              </span>
            </div>

            <div className="space-y-2.5">
              {zoneMatches.map((item) => (
                <div
                  key={item.saltId}
                  className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`px-2.5 py-0.5 rounded-lg text-xs font-extrabold ${item.badgeClass}`}>
                      {item.saltName[lang]}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigateVault('pothi', item.saltId)}
                      className="text-[11px] font-bold text-amber-800 dark:text-amber-300 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{copy.viewSaltBtn}</span>
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
                    {item.signSummary[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Complete 12 Tissue Salts Facial Reference Directory */}
        <div className="pt-4 border-t border-[var(--border-color)] space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
            <h3 className="text-sm sm:text-base font-extrabold font-serif text-[var(--text-main)]">
              {copy.all12FacialTitle}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {FACIAL_SIGNS_12.map((item) => (
              <div
                key={item.saltId}
                className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className={`px-2 py-0.5 rounded-lg text-[11px] font-extrabold ${item.badgeClass}`}>
                      {item.saltName[lang]}
                    </span>
                  </div>
                  <p className="text-[11px] font-bold text-[var(--text-muted)]">
                    {item.zoneTag[lang]}
                  </p>
                  <p className="text-xs text-[var(--text-main)] leading-relaxed">
                    {item.signSummary[lang]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateVault('pothi', item.saltId)}
                  className="self-start text-[11px] font-bold text-amber-800 dark:text-amber-300 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <BookOpen className="w-3 h-3" />
                  <span>{copy.viewSaltBtn}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Tongue Coating & Color Guide (Custom SVG Chart) */}
      <section className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">{copy.sec3Tag}</p>
          <h2 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
            {copy.sec3Title}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
            {copy.sec3Sub}
          </p>
        </div>

        {/* 6 Interactive Tongue Specimen Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {TONGUE_GUIDE_ITEMS.map((item) => {
            const isSelected = selectedTongueId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playChime?.();
                  setSelectedTongueId(item.id);
                }}
                aria-pressed={isSelected}
                className={`p-3 rounded-2xl border flex flex-col items-center text-center gap-2 cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-amber-500/12 border-amber-600 ring-2 ring-amber-500/25'
                    : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] hover:border-amber-500/70'
                }`}
              >
                <TongueVectorSvg item={item} />
                <p className="text-[11px] font-extrabold text-[var(--text-main)] leading-tight">
                  {item.label[lang]}
                </p>
                <span className="px-2 py-0.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-[10px] font-bold text-amber-800 dark:text-amber-300">
                  {item.remedy[lang]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Tongue Detail Strip */}
        <div className="rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <TongueVectorSvg item={activeTongue} />
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-800 dark:text-amber-300">
                <Eye className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {activeTongue.label[lang]} · {copy.remedyLabel}: {activeTongue.remedy[lang]}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
                {activeTongue.clinicalMeaning[lang]}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigateVault('pothi', activeTongue.saltId)}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-500 text-xs font-bold text-[var(--text-main)] flex items-center justify-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
            <span>{copy.viewSaltBtn}</span>
          </button>
        </div>
      </section>

      {/* Bottom Chapter Navigation: Previous Chapter 04 <-> Next Chapter 06 */}
      <footer className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={() => {
            onSelectChapter(4);
            playChime?.();
          }}
          className="flex-1 min-h-[48px] px-4 py-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-500 text-xs sm:text-sm font-bold text-[var(--text-main)] flex items-center justify-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
          <span>{copy.prevBtn}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onSelectChapter(6);
            playChime?.();
          }}
          className="flex-1 min-h-[48px] px-4 py-3 rounded-2xl bg-[var(--accent-primary)] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>{copy.nextBtn}</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </footer>
    </div>
  );
};

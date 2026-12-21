import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  Sparkles,
  Check,
  Plus,
  BookOpen,
  Calendar,
  Layers,
  Heart,
  X,
  Bell,
  Volume2,
  VolumeX,
  Play,
  Square,
  Clock,
  Download,
  Share2,
  Palette,
} from 'lucide-react';
import { Language } from '../types';
import { speakText, stopTts } from '../utils/speechTts';
import {
  RoseEmblem,
  LotusBandagiEmblem,
  drawRoseEmblemOnCanvas,
  drawLotusBandagiOnCanvas,
  stripPlainShareEmojis,
} from './SacredEmblems';

type ShareCardTheme = 'cream' | 'cosmic' | 'pearl';

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  const words = cleaned.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
      }
      if (ctx.measureText(word).width <= maxWidth) {
        current = word;
      } else {
        // Soft break extremely long tokens
        let chunk = '';
        for (const ch of Array.from(word)) {
          if (ctx.measureText(chunk + ch).width <= maxWidth) {
            chunk += ch;
          } else {
            if (chunk) lines.push(chunk);
            chunk = ch;
          }
        }
        current = chunk;
      }
    }
  }
  if (current) lines.push(current);
  return lines;
}

interface VaniItem {
  id: string;
  title: { en: string; hi: string; pa: string };
  vaniText: { en: string; hi: string; pa: string };
  bhavarth: { en: string; hi: string; pa: string };
  healthWisdom: { en: string; hi: string; pa: string };
  isCustom?: boolean;
}

const DAILY_AMRITVANI_30: VaniItem[] = [
  {
    id: 'vani_1',
    title: {
      en: '1. Ultimate Remedy (Sarab Rog Ka Aukhad Naam)',
      hi: '१. सरब रोग का औखद नाम (परम औषधि)',
      pa: '੧. ਸਰਬ ਰੋਗ ਕਾ ਅਉਖਦੁ ਨਾਮੁ (ਪਰਮ ਔਸ਼ਧੀ)',
    },
    vaniText: {
      en: 'Sarab rog ka aukhad naam, Satyanaam. Satyanaam ke sumiran se, mite sakal santaap.',
      hi: 'सरब रोग का औखद नाम, सत्यनाम। सत्यनाम के सुमिरन से, मिटे सकल संताप॥',
      pa: 'ਸਰਬ ਰੋਗ ਕਾ ਅਉਖਦੁ ਨਾਮੁ, ਸਤਯਨਾਮ। ਸਤਯਨਾਮ ਕੇ ਸੁਮਿਰਨ ਸੇ, ਮਿਟੇ ਸਕਲ ਸੰਤਾਪ॥',
    },
    bhavarth: {
      en: 'Satyanaam is the ultimate remedy (Aukhad) for all physical, mental, and spiritual ailments; mindful remembrance of Satyanaam brings deep inner peace and holistic well-being.',
      hi: 'सत्यनाम ही समस्त शारीरिक, मानसिक और आत्मिक रोगों की परम औषधि (औखद) है; सतगुरु के सत्यनाम के सुमिरन से मन को असीम शांति और आरोग्य मिलता है।',
      pa: 'ਸਤਯਨਾਮ ਹੀ ਸਾਰੇ ਸਰੀਰਕ, ਮਾਨਸਿਕ ਅਤੇ ਆਤਮਿਕ ਰੋਗਾਂ ਦੀ ਪਰਮ ਔਸ਼ਧੀ ਹੈ; ਸਤਿਗੁਰੂ ਦੇ ਸਤਯਨਾਮ ਦੇ ਸਿਮਰਨ ਨਾਲ ਮਨ ਨੂੰ ਅਸੀਮ ਸ਼ਾਂਤੀ ਅਤੇ ਅਰੋਗਤਾ ਮਿਲਦੀ ਹੈ।',
    },
    healthWisdom: {
      en: 'Mindful remembrance and inner tranquility lower cortisol, calm the nervous system, and restore cellular harmony.',
      hi: 'सत्यनाम के सुमिरन और मानसिक शांति से तनाव हॉर्मोन नियंत्रित होते हैं, स्नायु तंत्र शांत होता है और कोशिकीय ऊर्जा बढ़ती है।',
      pa: 'ਸਿਮਰਨ ਅਤੇ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਨਾਲ ਤਣਾਅ ਘਟਦਾ ਹੈ ਅਤੇ ਸਰੀਰ ਵਿੱਚ ਸੈੱਲਾਂ ਦੀ ਉਰਜਾ ਵਧਦੀ ਹੈ।',
    },
  },
  {
    id: 'vani_2',
    title: {
      en: '2. Moderation & Balance in Life',
      hi: '२. संतुलित आहार एवं संयम',
      pa: '੨. ਸੰਤੁਲਿਤ ਆਹਾਰ ਅਤੇ ਸੰਜਮ',
    },
    vaniText: {
      en: 'Ati ka bhala na bolna, ati ki bhali na choop. Ati ka bhala na barasna, ati ki bhali na dhoop.',
      hi: 'अति का भला न बोलना, अति की भली न चूप। अति का भला न बरसना, अति की भली न धूप॥',
      pa: 'ਅਤਿ ਕਾ ਭਲਾ ਨ ਬੋਲਣਾ, ਅਤਿ ਕੀ ਭਲੀ ਨ ਚੂਪ। ਅਤਿ ਕਾ ਭਲਾ ਨ ਬਰਸਨਾ, ਅਤਿ ਕੀ ਭਲੀ ਨ ਧੂਪ॥',
    },
    bhavarth: {
      en: 'Excess in speech, silence, rain, or sun is never beneficial; balance in diet, sleep, and lifestyle is the true key to constitutional harmony and good health.',
      hi: 'जीवन, आहार, निद्रा और विचार—हर क्षेत्र में संतुलन (Moderation) ही उत्तम स्वास्थ्य और वात-पित्त-कफ संतुलन की कुंजी है।',
      pa: 'ਜੀਵਨ, ਆਹਾਰ, ਨੀਂਦ ਅਤੇ ਵਿਚਾਰ—ਹਰ ਖੇਤਰ ਵਿੱਚ ਸੰਤੁਲਨ ਹੀ ਉੱਤਮ ਸਿਹਤ ਅਤੇ ਤ੍ਰਿਦੋਸ਼ ਸੰਤੁਲਨ ਦੀ ਕੁੰਜੀ ਹੈ।',
    },
    healthWisdom: {
      en: 'Moderation in food and lifestyle prevents metabolic imbalance and supports tridoshic (Vata-Pitta-Kapha) equilibrium.',
      hi: 'आहार और दिनचर्या में संयम रखने से पाचन तंत्र स्वस्थ रहता है और त्रिदोष संतुलित रहते हैं।',
      pa: 'ਆਹਾਰ ਅਤੇ ਜੀਵਨ ਸ਼ੈਲੀ ਵਿੱਚ ਸੰਜਮ ਰੱਖਣ ਨਾਲ ਪਾਚਨ ਪ੍ਰਣਾਲੀ ਤੰਦਰੁਸਤ ਰਹਿੰਦੀ ਹੈ।',
    },
  },
  {
    id: 'vani_3',
    title: {
      en: '3. Peaceful Speech & Heart Health',
      hi: '३. मधुर वाणी और मानसिक शांति',
      pa: '੩. ਮਿੱਠੀ ਬਾਣੀ ਅਤੇ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ',
    },
    vaniText: {
      en: 'Aisi vani boliye, man ka aapa khoy. Auran ko sheetal kare, aapahun sheetal hoy.',
      hi: 'ऐसी वाणी बोलिये, मन का आपा खोय। औरन को शीतल करे, आपहुं शीतल होय॥',
      pa: 'ਐਸੀ ਬਾਣੀ ਬੋਲੀਏ, ਮਨ ਕਾ ਆਪਾ ਖੋਇ। ਅਉਰਨ ਕੋ ਸ਼ੀਤਲ ਕਰੇ, ਆਪਹੁਂ ਸ਼ੀਤਲ ਹੋਇ॥',
    },
    bhavarth: {
      en: 'Speak words free of ego that soothe others and cool your own mind; calm, compassionate speech nurtures emotional balance and heart health.',
      hi: 'क्रोध और तनाव को त्यागकर शांत व मधुर व्यवहार अपनाने से स्नायु तंत्र (Nervous System) और हृदय स्वस्थ रहते हैं।',
      pa: 'ਹੰਕਾਰ ਅਤੇ ਕ੍ਰੋਧ ਤਿਆਗ ਕੇ ਸ਼ਾਂਤ ਤੇ ਮਿੱਠਾ ਵਿਵਹਾਰ ਅਪਣਾਉਣ ਨਾਲ ਦਿਮਾਗੀ ਪ੍ਰਣਾਲੀ ਅਤੇ ਦਿਲ ਸਿਹਤਮੰਦ ਰਹਿੰਦੇ ਹਨ।',
    },
    healthWisdom: {
      en: 'Calm and affectionate speech reduces blood pressure, lowers heart rate, and promotes emotional immunity.',
      hi: 'मधुर और शांत वाणी बोलने से रक्तचाप नियंत्रित रहता है और मानसिक रोग दूर होते हैं।',
      pa: 'ਮਧੁਰ ਅਤੇ ਸ਼ਾਂਤ ਬੋਲਣ ਨਾਲ ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ ਕਾਬੂ ਵਿੱਚ ਰਹਿੰਦਾ ਹੈ ਅਤੇ ਮਾਨਸਿਕ ਸਕੂਨ ਮਿਲਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_4',
    title: {
      en: '4. Inner Mental Purity',
      hi: '४. मन की निर्मलता',
      pa: '੪. ਮਨ ਦੀ ਨਿਰਮਲਤਾ',
    },
    vaniText: {
      en: 'Tan ko jogi sab kare, man ko birla koy. Sab siddhi sahai paaiye, je man jogi hoy.',
      hi: 'तन को जोगी सब करें, मन को बिरला कोय। सब सिद्धि सहजै पाइए, जे मन जोगी होय॥',
      pa: 'ਤਨ ਕੋ ਜੋਗੀ ਸਭ ਕਰੈਂ, ਮਨ ਕੋ ਬਿਰਲਾ ਕੋਇ। ਸਭ ਸਿੱਧੀ ਸਹਿਜੈ ਪਾਈਐ, ਜੇ ਮਨ ਜੋਗੀ ਹੋਇ॥',
    },
    bhavarth: {
      en: 'Many discipline the body, but few discipline the mind; true wellness and clarity arise effortlessly when the mind is serene and pure.',
      hi: 'केवल बाहरी उपचार ही नहीं, बल्कि मन की निर्मलता, चिंता-मुक्त विचार और सत्यनाम का ध्यान संपूर्ण आरोग्य प्रदान करता है।',
      pa: 'ਕੇਵਲ ਬਾਹਰੀ ਇਲਾਜ ਹੀ ਨਹੀਂ, ਸਗੋਂ ਮਨ ਦੀ ਨਿਰਮਲਤਾ, ਚਿੰਤਾ-ਮੁਕਤ ਵਿਚਾਰ ਅਤੇ ਸਤਯਨਾਮ ਦਾ ਧਿਆਨ ਸੰਪੂਰਨ ਅਰੋਗਤਾ ਦਿੰਦਾ ਹੈ।',
    },
    healthWisdom: {
      en: 'Mental peace and positive thinking stimulate immune resilience and harmonize biochemic cell salts.',
      hi: 'मन की निर्मलता और तनाव-मुक्त विचार शरीर की रोग प्रतिरोधक क्षमता को सर्वोच्च बनाते हैं।',
      pa: 'ਮਨ ਦੀ ਨਿਰਮਲਤਾ ਅਤੇ ਤਣਾਅ-ਮੁਕਤ ਵਿਚਾਰ ਰੋਗ ਪ੍ਰਤੀਰੋਧਕ ਸ਼ਕਤੀ ਨੂੰ ਵਧਾਉਂਦੇ ਹਨ।',
    },
  },
  {
    id: 'vani_5',
    title: {
      en: '5. Daily Discipline & Timely Care',
      hi: '५. समय और नियमित दिनचर्या',
      pa: '੫. ਸਮਾਂ ਅਤੇ ਨਿਯਮਿਤ ਦਿਨਚਰਿਆ',
    },
    vaniText: {
      en: 'Kaal kare so aaj kar, aaj kare so ab. Pal mein pralay hoegi, bahuri karega kab.',
      hi: 'काल करे सो आज कर, आज करे सो अब। पल में प्रलय होएगी, बहुरि करेगा कब॥',
      pa: 'ਕਾਲ ਕਰੇ ਸੋ ਆਜ ਕਰ, ਆਜ ਕਰੇ ਸੋ ਅਬ। ਪਲ ਮੇਂ ਪਰਲੈ ਹੋਏਗੀ, ਬਹੁਰੀ ਕਰੇਗਾ ਕਬ॥',
    },
    bhavarth: {
      en: 'Complete necessary wellness tasks and remedies promptly without procrastination; timely self-care, pure water, and disciplined habits are the foundation of a healthy body.',
      hi: 'समय पर औषधि, शुद्ध जल, सात्विक भोजन और नियमित दिनचर्या अपनाना ही स्वस्थ शरीर का आधार है।',
      pa: 'ਸਮੇਂ ਸਿਰ ਦਵਾਈ, ਸ਼ੁੱਧ ਪਾਣੀ, ਸਾਤਵਿਕ ਭੋਜਨ ਅਤੇ ਨਿਯਮਿਤ ਦਿਨਚਰਿਆ ਅਪਣਾਉਣਾ ਹੀ ਸਿਹਤਮੰਦ ਸਰੀਰ ਦਾ ਆਧਾਰ ਹੈ।',
    },
    healthWisdom: {
      en: 'Timely intake of food, water, and tissue salt remedies ensures optimal circadian biological rhythm.',
      hi: 'समय पर भोजन, शुद्ध जल और बायोकेमिक लवणों का सेवन शरीर की प्राकृतिक जैविक घड़ी को सुचारू रखता है।',
      pa: 'ਸਮੇਂ ਸਿਰ ਭੋਜਨ, ਸ਼ੁੱਧ ਪਾਣੀ ਅਤੇ ਲੂਣਾਂ ਦਾ ਸੇਵਨ ਸਰੀਰ ਦੀ ਜੈਵਿਕ ਘੜੀ ਨੂੰ ਦਰੁਸਤ ਰੱਖਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_6',
    title: {
      en: '6. Lamp of Inner Awakening',
      hi: '६. अंतर ज्ञान का दीपक',
      pa: '੬. ਅੰਦਰੂਨੀ ਗਿਆਨ ਦਾ ਦੀਵਾ',
    },
    vaniText: {
      en: 'Antar deepak baliye, bahar lakh jalay. Jaha jage jyot Satyanaam ki, taha bharam mit jay.',
      hi: 'अंतर दीपक बालिये, बाहर लाख जलाय। जहाँ जगे ज्योत सत्यनाम की, तहाँ भरम मिट जाय॥',
      pa: 'ਅੰਤਰ ਦੀਪਕ ਬਾਲੀਏ, ਬਾਹਰ ਲਾਖ ਜਲਾਇ। ਜਹਾਂ ਜਗੇ ਜੋਤ ਸਤਯਨਾਮ ਕੀ, ਤਹਾਂ ਭਰਮ ਮਿਟ ਜਾਇ॥',
    },
    bhavarth: {
      en: 'Ignite the lamp of wisdom within rather than only outward lamps; wherever the light of Satyanaam shines, fear and illusion vanish.',
      hi: 'भय और भ्रम को दूर कर अपने भीतर आत्मविश्वास और सत्यनाम की ज्योति जगाने से मानसिक शक्ति बढ़ती है।',
      pa: 'ਡਰ ਅਤੇ ਭਰਮ ਨੂੰ ਦੂਰ ਕਰਕੇ ਆਪਣੇ ਅੰਦਰ ਆਤਮ-ਵਿਸ਼ਵਾਸ ਅਤੇ ਸਤਯਨਾਮ ਦੀ ਜੋਤ ਜਗਾਉਣ ਨਾਲ ਮਾਨਸਿਕ ਸ਼ਕਤੀ ਵਧਦੀ ਹੈ।',
    },
    healthWisdom: {
      en: 'Eliminating mental fear and anxiety resolves psychosomatic fatigue and revitalizes nervous vitality.',
      hi: 'मानसिक भय और चिंता के मिटने से मनोदैहिक बीमारियां स्वतः समाप्त होने लगती हैं।',
      pa: 'ਮਾਨਸਿਕ ਡਰ ਅਤੇ ਚਿੰਤਾ ਦੇ ਖ਼ਤਮ ਹੋਣ ਨਾਲ ਸਰੀਰਕ ਸਕੂਨ ਮਿਲਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_7',
    title: {
      en: '7. True Guidance & Mentorship',
      hi: '७. सतगुरु मार्गदर्शन',
      pa: '੭. ਸਤਿਗੁਰੂ ਮਾਰਗਦਰਸ਼ਨ',
    },
    vaniText: {
      en: 'Guru Govind dou khade, kake laguu paay. Balihari guru aapne, jin Govind diyo batay.',
      hi: 'गुरु गोविन्द दोऊ खड़े, काके लागूं पाँय। बलिहारी गुरु आपने, जिन गोविन्द दियो बताय॥',
      pa: 'ਗੁਰੂ ਗੋਵਿੰਦ ਦੋਊ ਖੜੇ, ਕਾਕੇ ਲਾਗੂੰ ਪਾਂਇ। ਬਲਿਹਾਰੀ ਗੁਰੂ ਆਪਨੇ, ਜਿਨ ਗੋਵਿੰਦ ਦਿਓ ਬਤਾਇ॥',
    },
    bhavarth: {
      en: 'True knowledge and wise guidance from Satguru illuminate the path out of ignorance, confusion, and suffering.',
      hi: 'जीवन और स्वास्थ्य के मार्ग में सही ज्ञान और योग्य मार्गदर्शन ही मनुष्य को अज्ञान और रोग के अंधकार से बाहर निकालता है।',
      pa: 'ਜੀਵਨ ਅਤੇ ਸਿਹਤ ਦੇ ਮਾਰਗ ਵਿੱਚ ਸਹੀ ਗਿਆਨ ਅਤੇ ਯੋਗ ਮਾਰਗਦਰਸ਼ਨ ਹੀ ਮਨੁੱਖ ਨੂੰ ਅਗਿਆਨ ਅਤੇ ਰੋਗ ਦੇ ਹਨੇਰੇ ਵਿੱਚੋਂ ਬਾਹਰ ਕੱਢਦਾ ਹੈ।',
    },
    healthWisdom: {
      en: 'Proper mentorship and holistic education empower individuals to adopt sustainable wellness habits.',
      hi: 'सच्चा मार्गदर्शन और स्वास्थ्य शिक्षा व्यक्ति को दीर्घायु और निरोगी जीवन अपनाने की प्रेरणा देती है।',
      pa: 'ਸੱਚਾ ਮਾਰਗਦਰਸ਼ਨ ਅਤੇ ਸਿਹਤ ਸਿੱਖਿਆ ਵਿਅਕਤੀ ਨੂੰ ਨਿਰੋਗ ਜੀਵਨ ਵੱਲ ਲੈ ਜਾਂਦੀ ਹੈ।',
    },
  },
  {
    id: 'vani_8',
    title: {
      en: '8. Pure Diet, Pure Mind',
      hi: '८. सात्विक भोजन और मन',
      pa: '੮. ਸਾਤਵਿਕ ਭੋਜਨ ਅਤੇ ਮਨ',
    },
    vaniText: {
      en: 'Jesa khave ann, vesa hove man. Jesa pive pani, vesi hove vani.',
      hi: 'जैसा खावे अन्न, वैसा होवे मन। जैसा पीवे पानी, वैसी होवे वाणी॥',
      pa: 'ਜੈਸਾ ਖਾਵੇ ਅੰਨ, ਵੈਸਾ ਹੋਵੇ ਮਨ। ਜੈਸਾ ਪੀਵੇ ਪਾਣੀ, ਵੈਸੀ ਹੋਵੇ ਬਾਣੀ॥',
    },
    bhavarth: {
      en: 'As is the food we eat, so becomes the mind; pure, wholesome nutrition and clean water directly nourish mental clarity and digestion.',
      hi: 'शुद्ध, सात्विक और सुपाच्य आहार तथा स्वच्छ जल सीधे हमारे मानसिक स्वास्थ्य, विचारों और पाचन तंत्र को प्रभावित करते हैं।',
      pa: 'ਸ਼ੁੱਧ, ਸਾਤਵਿਕ ਅਤੇ ਹਲਕਾ ਭੋਜਨ ਤੇ ਸਾਫ਼ ਪਾਣੀ ਸਿੱਧਾ ਸਾਡੀ ਮਾਨਸਿਕ ਸਿਹਤ, ਵਿਚਾਰਾਂ ਅਤੇ ਪਾਚਨ ਪ੍ਰਣਾਲੀ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਕਰਦੇ ਹਨ।',
    },
    healthWisdom: {
      en: 'Wholesome nutrition maintains gut health and stabilizes neurotransmitters for calm mood.',
      hi: 'पौष्टिक आहार जठराग्नि को प्रदीप्त रखता है और मस्तिष्क को स्थिर ऊर्जा प्रदान करता है।',
      pa: 'ਪੌਸ਼ਟਿਕ ਆਹਾਰ ਪਾਚਨ ਸ਼ਕਤੀ ਨੂੰ ਮਜ਼ਬੂਤ ਰੱਖਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_9',
    title: {
      en: '9. Preventive Mindfulness in Good Health',
      hi: '९. स्वस्थ रहते हुए स्मरण व संयम',
      pa: '੯. ਤੰਦਰੁਸਤੀ ਵਿੱਚ ਸਿਮਰਨ ਅਤੇ ਸੰਜਮ',
    },
    vaniText: {
      en: 'Dukh me sumiran sab kare, sukh me kare na koy. Jo sukh me sumiran kare, to dukh kahe ko hoy.',
      hi: 'दुःख में सुमिरन सब करे, सुख में करे न कोय। जो सुख में सुमिरन करे, तो दुःख काहे को होय॥',
      pa: 'ਦੁੱਖ ਮੇਂ ਸੁਮਿਰਨ ਸਭ ਕਰੇ, ਸੁਖ ਮੇਂ ਕਰੇ ਨ ਕੋਇ। ਜੋ ਸੁਖ ਮੇਂ ਸੁਮਿਰਨ ਕਰੇ, ਤੋ ਦੁੱਖ ਕਾਹੇ ਕੋ ਹੋਇ॥',
    },
    bhavarth: {
      en: 'Practicing healthy habits and remembrance in good health prevents future suffering and constitutional imbalance.',
      hi: 'स्वस्थ और सुखी रहते हुए ही नियमित ध्यान, संयम और अच्छी आदतें अपनाने से रोगों से बचाव संभव है।',
      pa: 'ਸਿਹਤਮੰਦ ਅਤੇ ਸੁਖੀ ਰਹਿੰਦੇ ਹੋਏ ਹੀ ਨਿਯਮਿਤ ਧਿਆನ್, ਸੰਜਮ ਅਤੇ ਚੰਗੀਆਂ ਆਦਤਾਂ ਅਪਣਾਉਣ ਨਾਲ ਰੋਗਾਂ ਤੋਂ ਬਚਾਅ ਸੰਭਵ ਹੈ।',
    },
    healthWisdom: {
      en: 'Proactive wellness maintenance avoids chronic disease progression.',
      hi: 'नियमित योग, संयम और स्वास्थ्य दिनचर्या से पुरानी बीमारियों को रोका जा सकता है।',
      pa: 'ਰੋਜ਼ਾਨਾ ਸੰਜਮ ਅਤੇ ਕਸਰਤ ਨਾਲ ਬਿਮਾਰੀਆਂ ਤੋਂ ਬਚਾਅ ਰਹਿੰਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_10',
    title: {
      en: '10. Healing Power Within',
      hi: '१०. भीतर की जीवनी शक्ति',
      pa: '੧੦. ਅੰਦਰੂਨੀ ਜੀਵਨ ਸ਼ਕਤੀ',
    },
    vaniText: {
      en: 'Kasturi kundal basai, mrig dhundhe ban mahi. Aise ghat-ghat ram hai, duniya dekhe nahi.',
      hi: 'कस्तूरी कुण्डल बसै, मृग ढूँढै बन माहि। ऐसे घट-घट राम हैं, दुनिया देखै नाहि॥',
      pa: 'ਕਸਤੂਰੀ ਕੁੰਡਲ ਬਸੈ, ਮ੍ਰਿਗ ਢੂੰਢੈ ਬਨ ਮਾਹਿ। ਐਸੇ ਘਟ-ਘਟ ਰਾਮ ਹੈਂ, ਦੁਨੀਆ ਦੇਖੈ ਨਾਹਿ॥',
    },
    bhavarth: {
      en: 'Like the musk deer searching outside for the fragrance within itself, the vital healing force resides naturally inside our own body.',
      hi: 'जिस प्रकार कस्तूरी मृग के भीतर ही होती है, उसी प्रकार रोगों से लड़ने की जीवनी शक्ति हमारे शरीर के भीतर ही विद्यमान है।',
      pa: 'ਜਿਸ ਤਰ੍ਹਾਂ ਕਸਤੂਰੀ ਹਿਰਨ ਦੇ ਅੰਦਰ ਹੀ ਹੁੰਦੀ ਹੈ, ਉਸੇ ਤਰ੍ਹਾਂ ਰੋਗਾਂ ਨਾਲ ਲੜਨ ਦੀ ਜੀਵਨ ਸ਼ਕਤੀ ਸਾਡੇ ਸਰੀਰ ਦੇ ਅੰਦਰ ਹੀ ਮੌਜੂਦ ਹੈ।',
    },
    healthWisdom: {
      en: 'Biochemic tissue salts stimulate the living organism to heal itself from within.',
      hi: 'बायोकेमिक लवण शरीर की आंतरिक कोशिकाओं को स्वतः उपचार करने हेतु प्रेरित करते हैं।',
      pa: 'ਬਾਇਓਕੈਮਿਕ ਲੂਣ ਸਰੀਰ ਨੂੰ ਅੰਦਰੋਂ ਤੰਦਰੁਸਤ ਹੋਣ ਲਈ ਪ੍ਰੇਰਿਤ ਕਰਦੇ ਹਨ।',
    },
  },
  {
    id: 'vani_11',
    title: {
      en: '11. Patience in Healing',
      hi: '११. आरोग्य प्राप्ति में धैर्य',
      pa: '੧੧. ਅਰੋਗਤਾ ਪ੍ਰਾਪਤੀ ਵਿੱਚ ਧੀਰਜ',
    },
    vaniText: {
      en: 'Dhire-dhire re mana, dhire sab kuch hoy. Mali sinche sau ghada, rut aaye fal hoy.',
      hi: 'धीरे-धीरे रे मना, धीरे सब कुछ होय। माली सींचे सौ घड़ा, ऋतु आए फल होय॥',
      pa: 'ਧੀਰੇ-ਧੀਰੇ ਰੇ ਮਨਾ, ਧੀਰੇ ਸਭ ਕੁਛ ਹੋਇ। ਮਾਲੀ ਸੀਂਚੇ ਸੌ ਘੜਾ, ਰੁੱਤ ਆਏ ਫਲ ਹੋਇ॥',
    },
    bhavarth: {
      en: 'Patience, O mind, everything unfolds in its own season; gentle, consistent care allows the body to heal naturally over time.',
      hi: 'शारीरिक और मानसिक स्वास्थ्य लाभ में धैर्य आवश्यक है; नियमित देखभाल और समय के साथ शरीर स्वाभाविक रूप से स्वस्थ होता है।',
      pa: 'ਸਰੀਰਕ ਅਤੇ ਮਾਨਸਿਕ ਸਿਹਤ ਲਾਭ ਵਿੱਚ ਧੀਰਜ ਜ਼ਰੂਰੀ ਹੈ; ਨਿਯਮਿਤ ਦੇਖਭਾਲ ਅਤੇ ਸਮੇਂ ਨਾਲ ਸਰੀਰ ਕੁਦਰਤੀ ਤੌਰ \'ਤੇ ਸਿਹਤਮੰਦ ਹੁੰਦਾ ਹੈ।',
    },
    healthWisdom: {
      en: 'Cellular regeneration requires weeks of consistent mineral replenishment.',
      hi: 'कोशिकीय पुनरुत्थान और खनिज संतुलन के लिए निरंतरता आवश्यक है।',
      pa: 'ਸੈੱਲਾਂ ਦੀ ਮੁਰੰਮਤ ਅਤੇ ਪੋਸ਼ਣ ਲਈ ਨਿਰੰਤਰਤਾ ਜ਼ਰੂਰੀ ਹੈ।',
    },
  },
  {
    id: 'vani_12',
    title: {
      en: '12. Constructive Self-Correction',
      hi: '१२. आत्मकथा व आत्म-सुधार',
      pa: '੧੨. ਆਤਮ-ਸੁਧਾਰ ਅਤੇ ਨਿਰਮਲਤਾ',
    },
    vaniText: {
      en: 'Nindak niyare rakhiye, aangan kuti chhavay. Bin sabun pani bina, nirmal kare subhay.',
      hi: 'निंदक नियरे राखिये, आँगन कुटी छवाय। बिन पानी साबुन बिना, निर्मल करे सुभाय॥',
      pa: 'ਨਿੰਦਕ ਨਿਅਰੇ ਰਾਖੀਏ, ਆਂਗਨ ਕੁਟੀ ਛਵਾਇ। ਬਿਨ ਪਾਣੀ ਸਾਬਣ ਬਿਨਾ, ਨਿਰਮਲ ਕਰੇ ਸੁਭਾਇ॥',
    },
    bhavarth: {
      en: 'Welcoming honest reflection helps cleanse unhealthy habits and purifies one’s nature without soap or water.',
      hi: 'अपनी कमियों और अस्वस्थ आदतों को पहचानकर उन्हें सुधारना ही जीवन और स्वभाव को निर्मल बनाने का सबसे सरल उपाय है।',
      pa: 'ਆਪਣੀਆਂ ਕਮੀਆਂ ਅਤੇ ਗਲਤ ਆਦਤਾਂ ਨੂੰ ਪਛਾਣ ਕੇ ਸੁਧਾਰਨਾ ਹੀ ਜੀਵਨ ਅਤੇ ਸੁਭਾਅ ਨੂੰ ਨਿਰਮਲ ਬਣਾਉਣ ਦਾ ਸਭ ਤੋਂ ਸਰਲ ਉਪਾਅ ਹੈ।',
    },
    healthWisdom: {
      en: 'Correcting lifestyle errors prevents chronic illness recurrence.',
      hi: 'जीवनशैली की त्रुटियों को सुधारने से पुरानी बीमारियां दूर होती हैं।',
      pa: 'ਜੀਵਨ ਸ਼ੈਲੀ ਦੀਆਂ ਗਲਤੀਆਂ ਸੁਧਾਰਨ ਨਾਲ ਬਿਮਾਰੀਆਂ ਦੂਰ ਹੁੰਦੀਆਂ ਹਨ।',
    },
  },
  {
    id: 'vani_13',
    title: {
      en: '13. Contentment & Stress Relief',
      hi: '१३. संतोष और तनाव मुक्ति',
      pa: '੧੩. ਸੰਤੋਖ ਅਤੇ ਤਣਾਅ ਮੁਕਤੀ',
    },
    vaniText: {
      en: 'Godhan gazdhan bajidhan, aur ratandhan khan. Jab ave santosh dhan, sab dhan dhuri saman.',
      hi: 'गोधन गजधन बाजिधन, और रतनधन खान। जब आवे संतोष धन, सब धन धूरि समान॥',
      pa: 'ਗੋਧਨ ਗਜਧਨ ਬਾਜਿਧਨ, ਅਉਰ ਰਤਨਧਨ ਖਾਨ। ਜਬ ਆਵੇ ਸੰਤੋਖ ਧਨ, ਸਭ ਧਨ ਧੂਰਿ ਸਮਾਨ॥',
    },
    bhavarth: {
      en: 'When the wealth of contentment arrives, all worldly anxieties fade; gratitude and inner satisfaction calm stress and protect the heart.',
      hi: 'मानसिक संतोष और कृतज्ञता तनाव व रक्तचाप को शांत कर हृदय को स्वस्थ रखते हैं।',
      pa: 'ਮਾਨਸਿਕ ਸੰਤੋਖ ਅਤੇ ਸ਼ੁਕਰਾਨਾ ਤਣਾਅ ਅਤੇ ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ ਨੂੰ ਸ਼ਾਂਤ ਕਰਕੇ ਦਿਲ ਨੂੰ ਸਿਹਤਮੰਦ ਰੱਖਦੇ ਹਨ।',
    },
    healthWisdom: {
      en: 'Gratitude promotes parasympathetic nervous system dominance for deep healing.',
      hi: 'कृतज्ञता और संतोष से parasympathetic nervous system सक्रिय होता है जो शरीर को हील करता है।',
      pa: 'ਸ਼ੁਕਰਾਨੇ ਨਾਲ ਮਾਨਸਿਕ ਸਕੂਨ ਮਿਲਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_14',
    title: {
      en: '14. Compassion & Emotional Well-Being',
      hi: '१४. प्रेम और भावनात्मक स्वास्थ्य',
      pa: '੧੪. ਪ੍ਰੇਮ ਅਤੇ ਭਾਵਨਾਤਮਕ ਸਿਹਤ',
    },
    vaniText: {
      en: 'Pothi padi-padi jag mua, pandit bhaya na koy. Dhai akhar prem ka, padhe so pandit hoy.',
      hi: 'पोथी पढ़ि-पढ़ि जग मुआ, पंडित भया न कोय। ढाई आखर प्रेम का, पढ़े सो पंडित होय॥',
      pa: 'ਪੋਥੀ ਪੜ੍ਹਿ-ਪੜ੍ਹਿ ਜਗ ਮੁਆ, ਪੰਡਿਤ ਭਇਆ ਨ ਕੋਇ। ਢਾਈ ਆਖਰ ਪ੍ਰੇਮ ਕਾ, ਪੜ੍ਹੇ ਸੋ ਪੰਡਿਤ ਹੋਇ॥',
    },
    bhavarth: {
      en: 'True wisdom lies in love and compassion; empathy and kindness uplift emotional well-being and dispel mental gloom.',
      hi: 'प्रेम, सहानुभूति और सेवा भाव से मन में सकारात्मक ऊर्जा का संचार होता है, जो मानसिक अवसाद को दूर करता है।',
      pa: 'ਪ੍ਰੇਮ, ਹਮਦਰਦੀ ਅਤੇ ਸੇਵਾ ਭਾਵ ਨਾਲ ਮਨ ਵਿੱਚ ਸਕਾਰਾਤਮਕ ਊਰਜਾ ਦਾ ਸੰਚਾਰ ਹੁੰਦਾ ਹੈ, ਜੋ ਮਾਨਸਿਕ ਉਦਾਸੀ ਨੂੰ ਦੂਰ ਕਰਦਾ ਹੈ।',
    },
    healthWisdom: {
      en: 'Kindness releases endorphins and oxytocin, buffering cardiovascular stress.',
      hi: 'सहानुभूति और प्रेम से शरीर में सकारात्मक हॉर्मोन (Endorphins) स्रावित होते हैं।',
      pa: 'ਦਇਆ ਅਤੇ ਪ੍ਰੇਮ ਭਾਵਨਾ ਨਾਲ ਮਾਨਸਿਕ ਖੁਸ਼ੀ ਮਿਲਦੀ ਹੈ।',
    },
  },
  {
    id: 'vani_15',
    title: {
      en: '15. Self-Awareness Over Judgment',
      hi: '१५. आत्म-निरीक्षण और मन की शांति',
      pa: '੧੫. ਆਤਮ-ਨਿਰੀਖਣ ਅਤੇ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ',
    },
    vaniText: {
      en: 'Bura jo dekhan main chala, bura na miliya koy. Jo dil khoja apna, mujhse bura na koy.',
      hi: 'बुरा जो देखन मैं चला, बुरा न मिलिया कोय। जो दिल खोजा आपना, मुझसे बुरा न कोय॥',
      pa: 'ਬੁਰਾ ਜੋ ਦੇਖਣ ਮੈਂ ਚਲਾ, ਬੁਰਾ ਨ ਮਿਲਿਆ ਕੋਇ। ਜੋ ਦਿਲ ਖੋਜਾ ਆਪਨਾ, ਮੁਝਸੇ ਬੁਰਾ ਨ ਕੋਇ॥',
    },
    bhavarth: {
      en: 'Looking inward rather than judging others brings emotional clarity, self-improvement, and a peaceful mind.',
      hi: 'दूसरों में दोष देखने की बजाय अपने भीतर झाँकने और अपनी जीवनशैली सुधारने से मन शांत और तनावमुक्त रहता है।',
      pa: 'ਦੂਜਿਆਂ ਵਿੱਚ ਦੋਸ਼ ਦੇਖਣ ਦੀ ਬਜਾਏ ਆਪਣੇ ਅੰਦਰ ਝਾਤੀ ਮਾਰਨ ਅਤੇ ਆਪਣੀ ਜੀਵਨਸ਼ੈਲੀ ਸੁਧਾਰਨ ਨਾਲ ਮਨ ਸ਼ਾਂਤ ਰਹਿੰਦਾ ਹੈ।',
    },
    healthWisdom: {
      en: 'Avoiding critical judgment prevents chronic mental agitation and high blood pressure.',
      hi: 'दूसरों की आलोचना से बचने से मानसिक अशांति और उच्च रक्तचाप से बचाव होता है।',
      pa: 'ਦੂਜਿਆਂ ਵਿੱਚ ਨੁਕਸ ਕੱਢਣ ਦੀ ਬਜਾਏ ਆਪਣੇ ਆਪ ਨੂੰ ਸੁਧਾਰਨਾ ਮਾਨਸਿਕ ਸਕੂਨ ਦਿੰਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_16',
    title: {
      en: '16. Simple Living & Anxiety Freedom',
      hi: '१६. सादा जीवन और चिंता मुक्ति',
      pa: '੧੬. ਸਾਦਾ ਜੀਵਨ ਅਤੇ ਚਿੰਤਾ ਮੁਕਤੀ',
    },
    vaniText: {
      en: 'Sain itna diye, ja me kutum samay. Main bhi bhukha na rahu, sadhu na bhukha jay.',
      hi: 'साईं इतना दीजिये, जा में कुटुम समाय। मैं भी भूखा ना रहूँ, साधु न भूखा जाय॥',
      pa: 'ਸਾਈਂ ਇਤਨਾ ਦੀਜੀਏ, ਜਾ ਮੇਂ ਕੁਟੁੰਬ ਸਮਾਇ। ਮੈਂ ਭੀ ਭੂਖਾ ਨਾ ਰਹੂੰ, ਸਾਧੂ ਨ ਭੂਖਾ ਜਾਇ॥',
    },
    bhavarth: {
      en: 'Living simply with enough to nourish family and share with others frees the mind from greed and chronic anxiety.',
      hi: 'आवश्यकता के अनुसार सादगीपूर्ण और संतुलित जीवन जीना ही मानसिक चिंता से मुक्ति और सुखी स्वास्थ्य का मूल मंत्र है।',
      pa: 'ਲੋੜ ਅਨੁਸਾਰ ਸਾਦਗੀ ਭਰਿਆ ਅਤੇ ਸੰਤੁਲਿਤ ਜੀਵਨ ਜਿਊਣਾ ਹੀ ਮਾਨਸਿਕ ਚਿੰਤਾ ਤੋਂ ਮੁਕਤੀ ਅਤੇ ਸੁਖੀ ਸਿਹਤ ਦਾ ਮੂਲ ਮੰਤਰ ਹੈ।',
    },
    healthWisdom: {
      en: 'Simplicity reduces competitive stress and promotes restful sleep.',
      hi: 'आवश्यकताओं को सीमित रखने से मानसिक दौड़-भाग और अनिद्रा की समस्या समाप्त होती है।',
      pa: 'ਲੋੜਾਂ ਸੀਮਤ ਰੱਖਣ ਨਾਲ ਮਾਨਸਿਕ ਤਣਾਅ ਘਟਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_17',
    title: {
      en: '17. Humility & Service',
      hi: '१७. परोपकार और विनम्रता',
      pa: '੧੭. ਪਰਉਪਕਾਰ ਅਤੇ ਨਿਮਰਤਾ',
    },
    vaniText: {
      en: 'Bada hua to kya hua, jese ped khajur. Panthi ko chhaya nahi, fal lage ati dur.',
      hi: 'बड़ा हुआ तो क्या हुआ, जैसे पेड़ खजूर। पंथी को छाया नहीं, फल लागे अति दूर॥',
      pa: 'ਬੜਾ ਹੂਆ ਤੋ ਕਿਆ ਹੂਆ, ਜੈਸੇ ਪੇੜ ਖਜੂਰ। ਪੰਥੀ ਕੋ ਛਾਇਆ ਨਹੀਂ, ਫਲ ਲਾਗੇ ਅਤਿ ਦੂਰ॥',
    },
    bhavarth: {
      en: 'True greatness lies in gentle service and usefulness to others, which brings deep fulfillment and emotional peace.',
      hi: 'सच्चा स्वास्थ्य और जीवन की सार्थकता दूसरों की सेवा और परोपकार में निहित है।',
      pa: 'ਸੱਚੀ ਸਿਹਤ ਅਤੇ ਜੀਵਨ ਦੀ ਸਾਰਥਕਤਾ ਦੂਜਿਆਂ ਦੀ ਸੇਵਾ ਅਤੇ ਪਰਉਪਕਾਰ ਵਿੱਚ ਹੀ ਹੈ।',
    },
    healthWisdom: {
      en: 'Altruistic acts stimulate the brain’s reward circuits and boost longevity.',
      hi: 'परहित और सेवा के कार्यों से मस्तिष्क में आनंददायक हॉर्मोन सक्रिय होते हैं।',
      pa: 'ਭਲਾਈ ਦੇ ਕੰਮਾਂ ਨਾਲ ਮਨ ਨੂੰ ਖੁਸ਼ੀ ਅਤੇ ਸੰਤੋਖ ਮਿਲਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_18',
    title: {
      en: '18. Freedom from Excessive Worry',
      hi: '१८. चिंता से मुक्ति',
      pa: '੧੮. ਚਿੰਤਾ ਤੋਂ ਮੁਕਤੀ',
    },
    vaniText: {
      en: 'Chinta aisi dakini, kat kareja khay. Vaid bichara kya kare, kahan tak dava lagay.',
      hi: 'चिंता ऐसी डाकिनी, काट करेजा खाय। वैद बिचारा क्या करे, कहाँ तक दवा लगाय॥',
      pa: 'ਚਿੰਤਾ ਐਸੀ ਡਾਕਿਨੀ, ਕਾਟ ਕਰੇਜਾ ਖਾਇ। ਵੈਦ ਬਿਚਾਰਾ ਕਿਆ ਕਰੇ, ਕਹਾਂ ਤਕ ਦਵਾ ਲਗਾਇ॥',
    },
    bhavarth: {
      en: 'Chronic worry drains vital energy from within; alongside remedies, a cheerful, worry-free mind is essential for recovery.',
      hi: 'अत्यधिक चिंता शरीर को भीतर से कमजोर करती है; दवा के साथ-साथ चिंता-मुक्त और प्रसन्न मन रहना अत्यंत आवश्यक है।',
      pa: 'ਬਹੁਤ ਜ਼ਿਆਦਾ ਚਿੰਤਾ ਸਰੀਰ ਨੂੰ ਅੰਦਰੋਂ ਕਮਜ਼ੋਰ ਕਰਦੀ ਹੈ; ਦਵਾਈ ਦੇ ਨਾਲ-ਨਾਲ ਚਿੰਤਾ-ਮੁਕਤ ਅਤੇ ਪ੍ਰਸੰਨ ਮਨ ਰਹਿਣਾ ਬਹੁਤ ਜ਼ਰੂਰੀ ਹੈ।',
    },
    healthWisdom: {
      en: 'Eliminating chronic anxiety prevents adrenal exhaustion and digestive disorders.',
      hi: 'चिंता दूर करने से पाचन शक्ति और एड्रिनल ग्रंथियां स्वस्थ रहती हैं।',
      pa: 'ਚਿੰਤਾ ਛੱਡਣ ਨਾਲ ਸਰੀਰਕ ਊਰਜਾ ਬਰਕਰਾਰ ਰਹਿੰਦੀ ਹੈ।',
    },
  },
  {
    id: 'vani_19',
    title: {
      en: '19. The Power of Positive Company',
      hi: '१९. सत्संग और सकारात्मक संगति',
      pa: '੧੯. ਸਤਸੰਗ ਅਤੇ ਸਕਾਰਾਤਮਕ ਸੰਗਤ',
    },
    vaniText: {
      en: 'Kabira sangat sadhu ki, harai aur ki byadhi. Ochi sangat krur ki, aatho pahar upadhi.',
      hi: 'कबीरा संगत साधु की, हरै और की ब्याधि। ओछी संगत क्रूर की, आठों पहर उपाधि॥',
      pa: 'ਕਬੀਰਾ ਸੰਗਤ ਸਾਧੂ ਕੀ, ਹਰੈ ਅਉਰ ਕੀ ਬਿਆਧਿ। ਓਛੀ ਸੰਗਤ ਕ੍ਰੂਰ ਕੀ, ਆਠੋਂ ਪਹਿਰ ਉਪਾਧਿ॥',
    },
    bhavarth: {
      en: 'Uplifting, peaceful company heals mental distress, while toxic company creates constant restlessness.',
      hi: 'सकारात्मक, शांत और ज्ञानी लोगों की संगति मानसिक तनाव को कम करती है और अच्छे स्वास्थ्य को बढ़ावा देती है।',
      pa: 'ਸਕਾਰਾਤਮਕ, ਸ਼ਾਂਤ ਅਤੇ ਗਿਆਨੀ ਲੋਕਾਂ ਦੀ ਸੰਗਤ ਮਾਨਸਿਕ ਤਣਾਅ ਨੂੰ ਘਟਾਉਂਦੀ ਹੈ ਅਤੇ ਚੰਗੀ ਸਿਹਤ ਨੂੰ ਵਧਾਉਂਦੀ ਹੈ।',
    },
    healthWisdom: {
      en: 'Supportive social circles lower systemic inflammation markers and enhance psychological resilience.',
      hi: 'अच्छे लोगों की संगति से मानसिक रोग और तनाव स्वतः दूर होते हैं।',
      pa: 'ਚੰਗੇ ਵਿਚਾਰਾਂ ਵਾਲੇ ਲੋਕਾਂ ਦੀ ਸੰਗਤ ਮਾਨਸਿਕ ਤਾਕਤ ਦਿੰਦੀ ਹੈ।',
    },
  },
  {
    id: 'vani_20',
    title: {
      en: '20. Truthfulness & Emotional Stability',
      hi: '२०. सत्य आचरण और मानसिक स्थिरता',
      pa: '੨੦. ਸੱਚ ਦਾ ਆਚਰਣ ਅਤੇ ਮਾਨਸਿਕ ਸਥਿਰਤਾ',
    },
    vaniText: {
      en: 'Sanch barabar tap nahi, jhut barabar pap. Jake hirdai sach hai, take hirdai aap.',
      hi: 'साँच बराबर तप नहीं, झूठ बराबर पाप। जाके हिरदै साँच है, ताके हिरदै आप॥',
      pa: 'ਸਾਂਚ ਬਰਾਬਰ ਤਪ ਨਹੀਂ, ਝੂਠ ਬਰਾਬਰ ਪਾਪ। ਜਾਕੇ ਹਿਰਦੈ ਸਾਂਚ ਹੈ, ਤਾਕੇ ਹਿਰਦੈ ਆਪ॥',
    },
    bhavarth: {
      en: 'Living with honesty and truth keeps the heart fearless and calm, promoting restful sleep and emotional stability.',
      hi: 'सत्य और ईमानदारी से जीने वाले व्यक्ति का मन निर्भय और शांत रहता है, जिससे अच्छी नींद और मानसिक स्थिरता मिलती है।',
      pa: 'ਸੱਚ ਅਤੇ ਇਮਾਨਦਾਰੀ ਨਾਲ ਜਿਊਣ ਵਾਲੇ ਵਿਅਕਤੀ ਦਾ ਮਨ ਨਿਡਰ ਅਤੇ ਸ਼ਾਂਤ ਰਹਿੰਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਚੰਗੀ ਨੀਂਦ ਅਤੇ ਮਾਨਸਿਕ ਸਥਿਰਤਾ ਮਿਲਦੀ ਹੈ।',
    },
    healthWisdom: {
      en: 'Honesty prevents the physiological wear-and-tear of deception and guilt.',
      hi: 'ईमानदारी से जीने वाले व्यक्ति को हीन भावना या अपराधबोध का सामना नहीं करना पड़ता।',
      pa: 'ਸੱਚਾਈ ਨਾਲ ਜਿਊਣ ਵਾਲੇ ਨੂੰ ਮਾਨਸਿਕ ਤਣਾਅ ਨਹੀਂ ਹੁੰਦਾ।',
    },
  },
  {
    id: 'vani_21',
    title: {
      en: '21. Humility & Emotional Harmony',
      hi: '२१. अहंकार त्याग और विनम्रता',
      pa: '੨੧. ਨਿਮਰਤਾ ਅਤੇ ਭਾਵਨਾਤਮਕ ਸੰਤੁਲਨ',
    },
    vaniText: {
      en: 'Maya taji to kya bhaya, maan taja nahi jay. Man bade munivar gale, maan saban ko khay.',
      hi: 'माया तजी तो क्या भया, मान तजा नहिं जाय। मान बड़े मुनिवर गले, मान सबन को खाय॥',
      pa: 'ਮਾਇਆ ਤਜੀ ਤੋ ਕਿਆ ਭਇਆ, ਮਾਣ ਤਜਾ ਨਹਿਂ ਜਾਇ। ਮਾਣ ਬੜੇ ਮੁਨੀਵਰ ਗਲੇ, ਮਾਣ ਸਭਨ ਕੋ ਖਾਇ॥',
    },
    bhavarth: {
      en: 'Letting go of pride and anger in favor of humility preserves inner tranquility and emotional harmony.',
      hi: 'अहंकार और क्रोध को त्यागकर विनम्रता अपनाने से मानसिक शांति और भावनात्मक संतुलन बना रहता है।',
      pa: 'ਹੰਕਾਰ ਅਤੇ ਕ੍ਰੋਧ ਤਿਆਗ ਕੇ ਨਿਮਰਤਾ ਅਪਣਾਉਣ ਨਾਲ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਅਤੇ ਭਾਵਨਾਤਮਕ ਸੰਤੁਲਨ ਬਣਿਆ ਰਹਿੰਦਾ ਹੈ।',
    },
    healthWisdom: {
      en: 'Humility prevents chronic nervous tension caused by social ego defense.',
      hi: 'विनम्र स्वभाव रखने से मस्तिष्क में अनावश्यक क्रोध और ईर्ष्या के आवेग नहीं उठते।',
      pa: 'ਨਿਮਰਤਾ ਮਨ ਨੂੰ ਸ਼ਾਂਤ ਅਤੇ ਤਣਾਅ ਮੁਕਤ ਰੱਖਦੀ ਹੈ।',
    },
  },
  {
    id: 'vani_22',
    title: {
      en: '22. Preciousness of Human Life',
      hi: '२२. मानव शरीर की अमूल्यता',
      pa: '੨੨. ਮਨੁੱਖੀ ਜੀਵਨ ਦੀ ਅਨਮੋਲਤਾ',
    },
    vaniText: {
      en: 'Pani kera budbuda, as manus ki jaat. Dekhat hi chhip jayega, jyo tara parbhat.',
      hi: 'पानी केरा बुदबुदा, अस मानुस की जात। देखत ही छिप जाएगा, ज्यों तारा परभात॥',
      pa: 'ਪਾਣੀ ਕੇਰਾ ਬੁਦਬੁਦਾ, ਅਸ ਮਾਨੁਸ ਕੀ ਜਾਤ। ਦੇਖਤ ਹੀ ਛਿਪ ਜਾਏਗਾ, ਜਿਉਂ ਤਾਰਾ ਪਰਭਾਤ॥',
    },
    bhavarth: {
      en: 'Human life is precious and fleeting like a water bubble; honor your body with mindful care and Satyanaam remembrance.',
      hi: 'यह मानव शरीर अत्यंत अमूल्य है; इसे व्यर्थ की बुरी आदतों में नष्ट न कर इसकी उचित देखभाल और सत्यनाम सुमिरन में लगाना चाहिए।',
      pa: 'ਇਹ ਮਨੁੱਖੀ ਸਰੀਰ ਬਹੁਤ ਅਨਮੋਲ ਹੈ; ਇਸ ਨੂੰ ਵਿਅਰਥ ਦੀਆਂ ਬੁਰੀਆਂ ਆਦਤਾਂ ਵਿੱਚ ਨਸ਼ਟ ਨਾ ਕਰਕੇ ਇਸ ਦੀ ਉਚਿਤ ਦੇਖਭਾਲ ਅਤੇ ਸਤਯਨਾਮ ਸਿਮਰਨ ਵਿੱਚ ਲਗਾਉਣਾ ਚਾਹੀਦਾ ਹੈ।',
    },
    healthWisdom: {
      en: 'Treating the body as a sacred temple encourages clean, disease-preventive habits.',
      hi: 'शरीर को मंदिर मानकर इसकी देखभाल करने से दीर्घायु प्राप्त होती है।',
      pa: 'ਸਰੀਰ ਦੀ ਸੱਚੀ ਸੇਵਾ ਅਤੇ ਦੇਖਭਾਲ ਹੀ ਸਭ ਤੋਂ ਵੱਡਾ ਧਰਮ ਹੈ।',
    },
  },
  {
    id: 'vani_23',
    title: {
      en: '23. Selfless Care & Devotion',
      hi: '२३. निस्वार्थ सेवा और समर्पण',
      pa: '੨੩. ਨਿਸਵਾਰਥ ਸੇਵਾ ਅਤੇ ਸਮਰਪਣ',
    },
    vaniText: {
      en: 'Jab lag bhagati sakam hai, tab lag nishfal sev. Kahen Kabir vah kyu milai, nihkami nij dev.',
      hi: 'जब लग भगति सकाम है, तब लग निष्फल सेव। कहैं कबीर वह क्यों मिलै, निःकामी निज देव॥',
      pa: 'ਜਬ ਲਗ ਭਗਤੀ ਸਕਾਮ ਹੈ, ਤਬ ਲਗ ਨਿਸ਼ਫਲ ਸੇਵ। ਕਹੈਂ ਕਬੀਰ ਵਹ ਕਿਉਂ ਮਿਲੈ, ਨਿਹਕਾਮੀ ਨਿਜ ਦੇਵ॥',
    },
    bhavarth: {
      en: 'Selfless care and service without expectation bring deep spiritual fulfillment and peace of mind.',
      hi: 'निस्वार्थ भाव से की गई सेवा और देखभाल मन को गहरा आत्मिक संतोष प्रदान करती है।',
      pa: 'ਨਿਸਵਾਰਥ ਭਾਵ ਨਾਲ ਕੀਤੀ ਗਈ ਸੇਵਾ ਅਤੇ ਦੇਖਭਾਲ ਮਨ ਨੂੰ ਡੂੰਘਾ ਆਤਮਿਕ ਸੰਤੋਖ ਪ੍ਰਦਾਨ ਕਰਦੀ ਹੈ।',
    },
    healthWisdom: {
      en: 'Selfless giving activates neural pathways linked to joy and immune robustness.',
      hi: 'निस्वार्थ सेवा से मन में परोपकार की संतुष्टि और मानसिक प्रसन्नता बढ़ती है।',
      pa: 'ਨਿਸਵਾਰਥ ਭਾਵਨਾ ਨਾਲ ਕੀਤੀ ਸੇਵਾ ਮਨ ਨੂੰ ਖੁਸ਼ੀ ਦਿੰਦੀ ਹੈ।',
    },
  },
  {
    id: 'vani_24',
    title: {
      en: '24. Inner Mirror & Clarity',
      hi: '२४. हृदय भीतर आरसी (आत्म-दर्शन)',
      pa: '੨੪. ਹਿਰਦੇ ਦੀ ਸਾਫ਼ ਆਰਸੀ',
    },
    vaniText: {
      en: 'Hriday bhitar arasi, mukh dekha nahi jay. Mukh to tab hi dekhiye, jab man ki duvidha jay.',
      hi: 'हृदय भीतर आरसी, मुख देखा नहिं जाय। मुख तो तब ही देखिये, जब मन की दुविधा जाय॥',
      pa: 'ਹਿਰਦੇ ਭੀਤਰ ਆਰਸੀ, ਮੁਖ ਦੇਖਾ ਨਹਿਂ ਜਾਇ। ਮੁਖ ਤੋ ਤਬ ਹੀ ਦੇਖੀਏ, ਜਬ ਮਨ ਕੀ ਦੁਵਿਧਾ ਜਾਇ॥',
    },
    bhavarth: {
      en: 'The heart is like a mirror; when inner doubt clears, true self-awareness and wise health choices become clear.',
      hi: 'मन की दुविधा और भ्रम मिटने पर ही व्यक्ति को अपने स्वास्थ्य और जीवन के सही निर्णय स्पष्ट दिखाई देते हैं।',
      pa: 'ਮਨ ਦੀ ਦੁਵਿਧਾ ਅਤੇ ਭਰਮ ਮਿਟਣ \'ਤੇ ਹੀ ਵਿਅਕਤੀ ਨੂੰ ਆਪਣੀ ਸਿਹਤ ਅਤੇ ਜੀਵਨ ਦੇ ਸਹੀ ਫੈਸਲੇ ਸਪੱਸ਼ਟ ਦਿਖਾਈ ਦਿੰਦੇ ਹਨ।',
    },
    healthWisdom: {
      en: 'Resolving mental confusion empowers clear adherence to therapeutic wellness routines.',
      hi: 'मानसिक दुविधा के हटने से स्वास्थ्य नियमों का सही पालन सुनिश्चित होता है।',
      pa: 'ਮਾਨਸਿਕ ਉਲਝਣਾਂ ਦੂਰ ਹੋਣ ਨਾਲ ਜੀਵਨ ਸੌਖਾ ਹੁੰਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_25',
    title: {
      en: '25. Harmony with Natural Elements',
      hi: '२५. प्राकृतिक तत्वों के साथ सामंजस्य',
      pa: '੨੫. ਕੁਦਰਤੀ ਤੱਤਾਂ ਨਾਲ ਤਾਲਮੇਲ',
    },
    vaniText: {
      en: 'Mati kahe kumhar se, tu kya raunde moy. Ek din aisa ayega, main raundungi toy.',
      hi: 'माटी कहे कुम्हार से, तू क्या रौंदे मोय। एक दिन ऐसा आएगा, मैं रौंदूंगी तोय॥',
      pa: 'ਮਾਟੀ ਕਹੇ ਕੁਮ੍ਹਾਰ ਸੇ, ਤੂ ਕਿਆ ਰੌਂਦੇ ਮੋਇ। ਏਕ ਦਿਨ ਐਸਾ ਆਏਗਾ, ਮੈਂ ਰੌਂਦੂੰਗੀ ਤੋਇ॥',
    },
    bhavarth: {
      en: 'Our body is composed of the five natural elements; living in harmony with nature is the foundation of vitality.',
      hi: 'हमारा शरीर पंचतत्वों से बना है; प्रकृति के नियमों के अनुकूल चलना ही स्वस्थ रहने का सर्वोत्तम मार्ग है।',
      pa: 'ਸਾਡਾ ਸਰੀਰ ਪੰਜ ਤੱਤਾਂ ਦਾ ਬਣਿਆ ਹੈ; ਕੁਦਰਤ ਦੇ ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਚੱਲਣਾ ਹੀ ਸਿਹਤਮੰਦ ਰਹਿਣ ਦਾ ਸਭ ਤੋਂ ਉੱਤਮ ਮਾਰਗ ਹੈ।',
    },
    healthWisdom: {
      en: 'Natural remedies (like biochemic salts and pure water) work in synergy with the body’s elemental composition.',
      hi: 'प्राकृतिक लवण और शुद्ध जल शरीर के पांचों तत्वों के साथ सामंजस्य बिठाकर कार्य करते हैं।',
      pa: 'ਕੁਦਰਤੀ ਤੱਤਾਂ ਅਤੇ ਲੂਣਾਂ ਦਾ ਸੇਵਨ ਸਰੀਰ ਨੂੰ ਤੰਦਰੁਸਤ ਰੱਖਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_26',
    title: {
      en: '26. Universal Well-Being & Goodwill',
      hi: '२६. सबकी खैर और सद्भावना',
      pa: '੨੬. ਸਭ ਦੀ ਖ਼ੈਰ ਅਤੇ ਭਲਾਈ',
    },
    vaniText: {
      en: 'Kabira khada bazar me, mange sabki khair. Na kahu se dosti, na kahu se bair.',
      hi: 'कबीरा खड़ा बाजार में, मांगे सबकी खैर। ना काहू से दोस्ती, ना काहू से बैर॥',
      pa: 'ਕਬੀਰਾ ਖੜਾ ਬਾਜ਼ਾਰ ਮੇਂ, ਮਾਂਗੇ ਸਭ ਕੀ ਖੈਰ। ਨਾ ਕਾਹੂ ਸੇ ਦੋਸਤੀ, ਨਾ ਕਾਹੂ ਸੇ ਬੈਰ॥',
    },
    bhavarth: {
      en: 'Wishing well-being for all and holding enmity toward none keeps the heart open, calm, and free of stress.',
      hi: 'सबके कल्याण की कामना करना और किसी से बैर न रखना हृदय को विशाल और तनावमुक्त रखता है।',
      pa: 'ਸਭ ਦੇ ਭਲੇ ਦੀ ਕਾਮਨਾ ਕਰਨਾ ਅਤੇ ਕਿਸੇ ਨਾਲ ਵੈਰ ਨਾ ਰੱਖਣਾ ਦਿਲ ਨੂੰ ਵਿਸ਼ਾਲ ਅਤੇ ਤਣਾਅ-ਮੁਕਤ ਰੱਖਦਾ ਹੈ।',
    },
    healthWisdom: {
      en: 'A grudge-free heart maintains healthy cardiovascular function and low blood pressure.',
      hi: 'द्वेष-मुक्त मन रक्त संचार को सुचारू रखता है और हृदय रोग की संभावना घटाता है।',
      pa: 'ਦੁਸ਼ਮਣੀ ਅਤੇ ਰੰਜਿਸ਼ ਤੋਂ ਮੁਕਤ ਮਨ ਸਿਹਤ ਲਈ ਵਰਦਾਨ ਹੈ।',
    },
  },
  {
    id: 'vani_27',
    title: {
      en: '27. Kindness & Forgiveness',
      hi: '२७. दया, क्षमा और शांति',
      pa: '੨੭. ਦਇਆ, ਖਿਮਾ ਅਤੇ ਸ਼ਾਂਤੀ',
    },
    vaniText: {
      en: 'Jaha daya tahan dharm hai, jaha lobh tahan pap. Jaha krodh tahan kal hai, jaha ksama tahan aap.',
      hi: 'जहां दया तहां धर्म है, जहां लोभ तहां पाप। जहां क्रोध तहां काल है, जहां क्षमा तहां आप॥',
      pa: 'ਜਹਾਂ ਦਇਆ ਤਹਾਂ ਧਰਮ ਹੈ, ਜਹਾਂ ਲੋਭ ਤਹਾਂ ਪਾਪ। ਜਹਾਂ ਕ੍ਰੋਧ ਤਹਾਂ ਕਾਲ ਹੈ, ਜਹਾਂ ਖਿਮਾ ਤਹਾਂ ਆਪ॥',
    },
    bhavarth: {
      en: 'Anger depletes vital energy, whereas forgiveness and compassion bring coolness, healing, and inner peace.',
      hi: 'क्रोध से शरीर की ऊर्जा नष्ट होती है, जबकि क्षमा और दया से मन में शीतलता और शांति का वास होता है।',
      pa: 'ਕ੍ਰੋਧ ਨਾਲ ਸਰੀਰ ਦੀ ਊਰਜਾ ਨਸ਼ਟ ਹੁੰਦੀ ਹੈ, ਜਦਕਿ ਖਿਮਾ ਅਤੇ ਦਇਆ ਨਾਲ ਮਨ ਵਿੱਚ ਸ਼ੀਤਲਤਾ ਅਤੇ ਸ਼ਾਂਤੀ ਦਾ ਵਾਸ ਹੁੰਦਾ ਹੈ।',
    },
    healthWisdom: {
      en: 'Releasing anger reduces adrenaline surges and protects the nervous system.',
      hi: 'क्रोध पर नियंत्रण रखने से मानसिक संतुलन और स्नायु तंत्र की ऊर्जा सुरक्षित रहती है।',
      pa: 'ਕ੍ਰੋਧ ਉੱਤੇ ਕਾਬੂ ਰੱਖਣ ਨਾਲ ਸਰੀਰਕ ਊਰਜਾ ਬਚਦੀ ਹੈ।',
    },
  },
  {
    id: 'vani_28',
    title: {
      en: '28. Essence of Holistic Wisdom',
      hi: '२८. सार-ग्रहण और विवेक',
      pa: '੨੮. ਸਾਰ-ਗ੍ਰਹਿਣ ਅਤੇ ਵਿਵੇਕ',
    },
    vaniText: {
      en: 'Sadhu aisa chaiye, jesa sup subhay. Sar-sar ko gahi rahai, thotha dei uday.',
      hi: 'साधु ऐसा चाहिए, जैसा सूप सुभाय। सार-सार को गहि रहै, थोथा देई उड़ाय॥',
      pa: 'ਸਾਧੂ ਐਸਾ ਚਾਹੀਏ, ਜੈਸਾ ਸੂਪ ਸੁਭਾਇ। ਸਾਰ-ਸਾਰ ਕੋ ਗਹਿ ਰਹੈ, ਥੋਥਾ ਦੇਈ ਉਡਾਇ॥',
    },
    bhavarth: {
      en: 'Absorb what is nourishing and wholesome for body and mind, and let go of unnecessary worries.',
      hi: 'जीवन में केवल उपयोगी और स्वास्थ्यवर्धक बातों को ग्रहण करें और व्यर्थ की चिंताओं को त्याग दें।',
      pa: 'ਜੀਵਨ ਵਿੱਚ ਕੇਵਲ ਉਪਯੋਗੀ ਅਤੇ ਸਿਹਤਵਰਧਕ ਗੱਲਾਂ ਨੂੰ ਗ੍ਰਹਿਣ ਕਰੋ ਅਤੇ ਵਿਅਰਥ ਦੀਆਂ ਚਿੰਤਾਵਾਂ ਨੂੰ ਤਿਆਗ ਦਿਓ।',
    },
    healthWisdom: {
      en: 'Focusing on constructive health habits drives long-term vitality.',
      hi: 'सकारात्मक स्वास्थ्य आदतों पर ध्यान केंद्रित करने से दीर्घकालिक आरोग्य मिलता है।',
      pa: 'ਚੰਗੀਆਂ ਸਿਹਤ ਆਦਤਾਂ ਹੀ ਲੰਬੀ ਉਮਰ ਦੀ ਕੁੰਜੀ ਹਨ।',
    },
  },
  {
    id: 'vani_29',
    title: {
      en: '29. Gentle Discipline & Refinement',
      hi: '२९. अनुशासन और व्यक्तित्व परिमार्जन',
      pa: '੨੯. ਅਨੁਸ਼ਾਸਨ ਅਤੇ ਸਖ਼ਸ਼ੀਅਤ ਨਿਖਾਰ',
    },
    vaniText: {
      en: 'Guru kumhar sish kumbh hai, gadhi-gadhi kadhai khot. Antar hath sahar dai, bahar bahai chot.',
      hi: 'गुरु कुम्हार सिष कुंभ है, गढ़ि-गढ़ि काढ़ै खोट। अन्तर हाथ सहार दै, बाहर बाहै चोट॥',
      pa: 'ਗੁਰੂ ਕੁਮ੍ਹਾਰ ਸਿਖ ਕੁੰਭ ਹੈ, ਘੜਿ-ਘੜਿ ਕਾਢੈ ਖੋਟ। ਅੰਤਰ ਹਾਥ ਸਹਾਰ ਦੈ, ਬਾਹਰ ਬਾਹੈ ਚੋਟ॥',
    },
    bhavarth: {
      en: 'Discipline paired with compassionate inner support gently shapes strong habits and resilient well-being.',
      hi: 'अनुशासन और सही देखभाल से जीवन की कमियाँ दूर होती हैं और व्यक्तित्व निखरता है।',
      pa: 'ਅਨੁਸ਼ਾਸਨ ਅਤੇ ਸਹੀ ਦੇਖਭਾਲ ਨਾਲ ਜੀਵਨ ਦੀਆਂ ਕਮੀਆਂ ਦੂਰ ਹੁੰਦੀਆਂ ਹਨ ਅਤੇ ਸ਼ਖ਼ਸੀਅਤ ਨਿਖਰਦੀ ਹੈ।',
    },
    healthWisdom: {
      en: 'Consistent health routines build biological resilience against seasonal ailments.',
      hi: 'नियमित दिनचर्या का पालन करने से मौसम जनित बीमारियों से सुरक्षा मिलती है।',
      pa: 'ਰੋਜ਼ਾਨਾ ਅਨੁਸ਼ਾਸਨ ਨਾਲ ਸਰੀਰਕ ਰੋਗਾਂ ਤੋਂ ਬਚਾਅ ਹੁੰਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_30',
    title: {
      en: '30. Steadfast Faith & Lasting Peace',
      hi: '३०. सत्यनाम का आधार और परम शांति',
      pa: '੩੦. ਸਤਯਨਾਮ ਦਾ ਆਸਰਾ ਅਤੇ ਪਰਮ ਸ਼ਾਂਤੀ',
    },
    vaniText: {
      en: 'Satyanaam hirdai dharai, mitai bharam sandeh. Saheb bandagi karat hi, nirmal hovai deh.',
      hi: 'सत्यनाम हिरदै धरै, मिटै भरम संदेह। साहेब बंदगी करत ही, निर्मल होवै देह॥',
      pa: 'ਸਤਯਨਾਮ ਹਿਰਦੈ ਧਰੈ, ਮਿਟੈ ਭਰਮ ਸੰਦੇਹ। ਸਾਹੇਬ ਬੰਦਗੀ ਕਰਤ ਹੀ, ਨਿਰਮਲ ਹੋਵੈ ਦੇਹ॥',
    },
    bhavarth: {
      en: 'Holding Satyanaam in the heart dispels doubt and fear, purifying both mind and body with lasting peace.',
      hi: 'हृदय में सत्यनाम का सुमिरन और सात्विक जीवनशैली रखने से संदेह मिटता है तथा तन-मन निर्मल और स्वस्थ रहते हैं।',
      pa: 'ਹਿਰਦੇ ਵਿੱਚ ਸਤਯਨਾਮ ਦਾ ਸਿਮਰਨ ਅਤੇ ਸਾਤਵਿਕ ਜੀਵਨਸ਼ੈਲੀ ਰੱਖਣ ਨਾਲ ਸੰਦੇਹ ਮਿਟਦਾ ਹੈ ਅਤੇ ਤਨ-ਮਨ ਨਿਰਮਲ ਤੇ ਸਿਹਤਮੰਦ ਰਹਿੰਦੇ ਹਨ।',
    },
    healthWisdom: {
      en: 'Deep faith and meditative tranquility harmonize all biochemic processes within the human system.',
      hi: 'गहरे विश्वास और आंतरिक ध्यान से शरीर की समस्त जैविक प्रक्रियाएं संतुलित होती हैं।',
      pa: 'ਅਟੁੱਟ ਵਿਸ਼ਵਾਸ ਅਤੇ ਸਿਮਰਨ ਨਾਲ ਸਰੀਰਕ ਅਤੇ ਮਾਨਸਿਕ ਅਰੋਗਤਾ ਪ੍ਰਾਪਤ ਹੁੰਦੀ ਹੈ।',
    },
  },
];

interface VaultAmritvaniProps {
  lang: Language;
  playChime?: () => void;
}

export const VaultAmritvani: React.FC<VaultAmritvaniProps> = ({ lang, playChime }) => {
  const [vanis, setVanis] = useState<VaniItem[]>(() => {
    try {
      const saved = localStorage.getItem('biochem_custom_vanis_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return [...DAILY_AMRITVANI_30, ...parsed];
        }
      }
    } catch {
      // ignore
    }
    return DAILY_AMRITVANI_30;
  });

  const [activeVaniIndex, setActiveVaniIndex] = useState<number>(0);
  const [showAllLibrary, setShowAllLibrary] = useState<boolean>(false);
  const [speakingVaniId, setSpeakingVaniId] = useState<string | null>(null);

  const handleToggleSpeakVani = (item: VaniItem) => {
    if (speakingVaniId === item.id) {
      stopTts();
      setSpeakingVaniId(null);
      return;
    }
    const text = `${item.vaniText[lang]} ${item.bhavarth[lang]} ${item.healthWisdom[lang]}`;
    setSpeakingVaniId(item.id);
    const ok = speakText(text, lang, {
      rate: lang === 'en' ? 0.88 : 0.82,
      onEnd: () => setSpeakingVaniId(null),
      onError: () => setSpeakingVaniId(null),
    });
    if (!ok) setSpeakingVaniId(null);
  };

  // Daily 6:00 AM Notification Reminder state
  const [reminderEnabled, setReminderEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('biochem_amritvani_reminder') === 'true';
    } catch {
      return false;
    }
  });
  const [reminderTime, setReminderTime] = useState<string>(() => {
    try {
      return localStorage.getItem('biochem_amritvani_reminder_time') || '06:00';
    } catch {
      return '06:00';
    }
  });

  // Pure 528 Hz Satyanaam Resonance Audio Synthesizer state
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [audioVolume, setAudioVolume] = useState<number>(0.25);
  const isAudioPlayingRef = useRef<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorNodeRef = useRef<OscillatorNode | null>(null);
  const harmonicOscRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const chimeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const speechIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Add Custom Vani Modal state
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customText, setCustomText] = useState('');
  const [customBhavarth, setCustomBhavarth] = useState('');

  // Toast & in-app notification preview state (never uses window.alert)
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [previewNotification, setPreviewNotification] = useState<{
    title: string;
    body: string;
  } | null>(null);

  // Share Card Generator state
  const [shareCardVani, setShareCardVani] = useState<{ item: VaniItem; dayNum: number } | null>(null);
  const [cardTheme, setCardTheme] = useState<ShareCardTheme>('cream');
  const [cardDataUrl, setCardDataUrl] = useState<string | null>(null);
  const [isGeneratingCard, setIsGeneratingCard] = useState<boolean>(false);
  const shareCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Calculate Daily 12:00 AM Midnight Auto-Rotation across 30-day collection
  useEffect(() => {
    const computeDailyIndex = () => {
      const now = new Date();
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      const dayCount = Math.floor(startOfDay / 86400000);
      return Math.abs(dayCount) % vanis.length;
    };

    setActiveVaniIndex(computeDailyIndex());

    const now = new Date();
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const msUntilMidnight = tomorrow.getTime() - now.getTime() + 100;

    const timer = setTimeout(() => {
      setActiveVaniIndex(computeDailyIndex());
    }, msUntilMidnight);

    return () => clearTimeout(timer);
  }, [vanis.length]);

  // Cleanup Web Audio & speech loops cleanly on unmount
  useEffect(() => {
    return () => {
      isAudioPlayingRef.current = false;
      if (chimeIntervalRef.current) {
        clearInterval(chimeIntervalRef.current);
        chimeIntervalRef.current = null;
      }
      if (speechIntervalRef.current) {
        clearInterval(speechIntervalRef.current);
        speechIntervalRef.current = null;
      }
      try {
        oscillatorNodeRef.current?.stop();
        harmonicOscRef.current?.stop();
        audioCtxRef.current?.close();
        audioCtxRef.current = null;
      } catch {
        // ignore
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  // Handle Daily Notification Reminder Scheduler & Notification Permission (once per day guard)
  useEffect(() => {
    if (!reminderEnabled) return;

    const checkReminderTime = () => {
      const now = new Date();
      const dateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const currentHHMM = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const firedKey = `${dateKey} ${currentHHMM}`;

      if (currentHHMM === reminderTime) {
        try {
          if (localStorage.getItem('biochemic_amritvani_last_fired') === firedKey) {
            return;
          }
          localStorage.setItem('biochemic_amritvani_last_fired', firedKey);
        } catch {
          // ignore
        }
        triggerNotificationPreview(true);
      }
    };

    const interval = setInterval(checkReminderTime, 25000);
    return () => clearInterval(interval);
  }, [reminderEnabled, reminderTime, activeVaniIndex, lang]);

  const handleReminderTimeChange = (newTime: string) => {
    if (!newTime) return;
    setReminderTime(newTime);
    try {
      localStorage.setItem('biochemic_amritvani_reminder_time', newTime);
    } catch {
      // ignore
    }
  };

  const toggleReminder = async () => {
    const next = !reminderEnabled;
    setReminderEnabled(next);
    try {
      localStorage.setItem('biochem_amritvani_reminder', String(next));
    } catch {
      // ignore
    }

    if (next && typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const perm = await Notification.requestPermission();
        if (perm === 'granted') {
          showToast(
            lang === 'hi'
              ? `🔔 दैनिक ${reminderTime} अमृतवाणी रिमाइंडर सक्रिय हो गया है!`
              : lang === 'pa'
              ? `🔔 ਰੋਜ਼ਾਨਾ ${reminderTime} ਰੀਮਾਈਂਡਰ ਚਾਲੂ ਹੋ ਗਿਆ ਹੈ!`
              : `🔔 Daily ${reminderTime} Amritvani reminder enabled!`
          );
        } else {
          showToast(
            lang === 'hi'
              ? 'ऐप के भीतर दैनिक स्मरण सक्रिय है (ब्राउज़र सूचना अनुमति बंद है)।'
              : lang === 'pa'
              ? 'ਐਪ ਅੰਦਰ ਰੀਮਾਈਂਡਰ ਚਾਲੂ ਹੈ।'
              : 'In-app reminder active (browser notifications blocked).'
          );
        }
      } catch {
        // ignore permission prompt errors
      }
    }
    playChime?.();
  };

  const triggerNotificationPreview = async (isScheduled = false) => {
    const activeItem = vanis[activeVaniIndex] || vanis[0];
    const title =
      lang === 'pa'
        ? '॥ ਸਤਯਨਾਮ ॥ ਅੱਜ ਦੀ ਅੰਮ੍ਰਿਤਵਾਣੀ — Biochemic Veda'
        : '॥ सत्यनाम ॥ आज की अमृतवाणी — Biochemic Veda';
    const closing =
      lang === 'pa'
        ? '।। ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ ।।'
        : lang === 'en'
        ? '|| Saheb Bandagi Saheb ||'
        : '।। साहेब बंदगी साहेब ।।';
    const body = `${activeItem.vaniText[lang]}\n\n${closing}`;

    // Always play a gentle 528 Hz preview chime on test
    if (!isScheduled) {
      playSoft528Chime();
    }

    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      try {
        const reg = await navigator.serviceWorker.ready;
        if (reg && reg.showNotification && typeof Notification !== 'undefined' && Notification.permission === 'granted') {
          await reg.showNotification(title, {
            body,
            icon: '/pwa-192x192.png',
            badge: '/pwa-192x192.png',
          });
          setPreviewNotification({ title, body });
          if (!isScheduled) {
            showToast(
              lang === 'hi'
                ? '🔔 टेस्ट नोटिफिकेशन भेज दिया गया है!'
                : lang === 'pa'
                ? '🔔 ਟੈਸਟ ਨੋਟੀਫਿਕੇਸ਼ਨ ਭੇਜ ਦਿੱਤਾ ਗਿਆ ਹੈ!'
                : '🔔 Test notification sent!'
            );
          }
          return;
        }
      } catch {
        // fallback below
      }
    }

    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, { body, icon: '/pwa-192x192.png' });
      } catch {
        // ignore
      }
    }

    // Clean in-app preview banner (works offline & inside iframes without window.alert)
    setPreviewNotification({ title, body });
  };

  // Single soft 528 Hz Solfeggio bell chime pulse
  const playSoft528Chime = (targetCtx?: AudioContext) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = targetCtx || new AudioCtx();
      const now = ctx.currentTime;

      const bell = ctx.createOscillator();
      const bellGain = ctx.createGain();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(528, now);

      bellGain.gain.setValueAtTime(0.0001, now);
      bellGain.gain.exponentialRampToValueAtTime(Math.min(0.18, audioVolume * 0.65), now + 0.04);
      bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

      bell.connect(bellGain);
      bellGain.connect(ctx.destination);
      bell.start(now);
      bell.stop(now + 3.3);

      if (!targetCtx) {
        setTimeout(() => {
          ctx.close().catch(() => {});
        }, 3500);
      }
    } catch {
      // AudioContext restricted before gesture
    }
  };

  // Pure 528 Hz Chime + C# Harmonic Tanpura Drone + Soft "Satyanaam" Whisper (Strictly ONLY Satyanaam)
  const toggleSatyanaamAudio = () => {
    if (isAudioPlayingRef.current) {
      stopSatyanaamAudio();
    } else {
      startSatyanaamAudio();
    }
  };

  const startSatyanaamAudio = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(Math.max(0.04, audioVolume * 0.45), ctx.currentTime + 1.6);

      // Warm lowpass filter so the harmonic drone feels meditative and soft
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(920, ctx.currentTime);

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      // Layer 1: Pure 528 Hz Solfeggio sine wave
      const osc528 = ctx.createOscillator();
      osc528.type = 'sine';
      osc528.frequency.setValueAtTime(528, ctx.currentTime);
      const g528 = ctx.createGain();
      g528.gain.setValueAtTime(0.32, ctx.currentTime);
      osc528.connect(g528);
      g528.connect(filter);

      // Layer 2: Soft C# harmonic tanpura drone (277.18 Hz triangle wave)
      const drone = ctx.createOscillator();
      drone.type = 'triangle';
      drone.frequency.setValueAtTime(277.18, ctx.currentTime);
      const gDrone = ctx.createGain();
      gDrone.gain.setValueAtTime(0.28, ctx.currentTime);
      drone.connect(gDrone);
      gDrone.connect(filter);

      osc528.start();
      drone.start();

      oscillatorNodeRef.current = osc528;
      harmonicOscRef.current = drone;
      gainNodeRef.current = masterGain;

      isAudioPlayingRef.current = true;
      setIsAudioPlaying(true);

      // Initial soft 528 Hz bell chime + gentle periodic bell every 18s
      playSoft528Chime(ctx);
      chimeIntervalRef.current = setInterval(() => {
        if (isAudioPlayingRef.current && audioCtxRef.current) {
          playSoft528Chime(audioCtxRef.current);
        }
      }, 18000);

      // Slow gentle meditative whisper of ONLY "सत्यनाम" via Web Speech API (rate 0.72, pitch 0.9, vol 0.25)
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const speakSatyanaam = () => {
          if (!isAudioPlayingRef.current) return;
          try {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(
              lang === 'pa' ? 'ਸਤਯਨਾਮ... ਸਤਯਨਾਮ...' : 'सत्यनाम... सत्यनाम...'
            );
            utterance.lang = lang === 'pa' ? 'pa-IN' : 'hi-IN';
            utterance.rate = 0.72;
            utterance.pitch = 0.9;
            utterance.volume = Math.min(0.35, Math.max(0.15, audioVolume));
            window.speechSynthesis.speak(utterance);
          } catch {
            // ignore
          }
        };

        speakSatyanaam();
        speechIntervalRef.current = setInterval(speakSatyanaam, 12000);
      }
    } catch {
      // AudioContext blocked before user interaction
    }
  };

  const stopSatyanaamAudio = () => {
    isAudioPlayingRef.current = false;
    try {
      if (chimeIntervalRef.current) {
        clearInterval(chimeIntervalRef.current);
        chimeIntervalRef.current = null;
      }
      if (speechIntervalRef.current) {
        clearInterval(speechIntervalRef.current);
        speechIntervalRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      const ctx = audioCtxRef.current;
      const master = gainNodeRef.current;
      const o1 = oscillatorNodeRef.current;
      const o2 = harmonicOscRef.current;
      if (master && ctx) {
        master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
        setTimeout(() => {
          try {
            o1?.stop();
            o2?.stop();
            ctx.close();
          } catch {
            // ignore
          }
          if (audioCtxRef.current === ctx) audioCtxRef.current = null;
        }, 650);
      } else {
        o1?.stop();
        o2?.stop();
        ctx?.close();
        audioCtxRef.current = null;
      }
    } catch {
      // ignore
    }

    setIsAudioPlaying(false);
  };

  const handleVolumeChange = (newVol: number) => {
    setAudioVolume(newVol);
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(
        Math.max(0.03, newVol * 0.45),
        audioCtxRef.current.currentTime
      );
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const todayDateString = new Date().toLocaleDateString(
    lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US',
    { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
  );

  const handleAddCustomVani = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim() || !customText.trim()) return;

    const newItem: VaniItem = {
      id: `custom_${Date.now()}`,
      title: { en: customTitle, hi: customTitle, pa: customTitle },
      vaniText: { en: customText, hi: customText, pa: customText },
      bhavarth: {
        en: customBhavarth || 'Sacred wisdom for inner health and wellness.',
        hi: customBhavarth || 'आंतरिक स्वास्थ्य और आरोग्य के लिए पावन संदेश।',
        pa: customBhavarth || 'ਅੰਦਰੂਨੀ ਸਿਹਤ ਅਤੇ ਤੰਦਰੁਸਤੀ ਲਈ ਪਵਿੱਤਰ ਬਚਨ।',
      },
      healthWisdom: {
        en: 'Mindful spiritual reflection fosters physical vitality and calmness.',
        hi: 'आध्यात्मिक चिंतन से मानसिक शांति और शारीरिक ऊर्जा बढ़ती है।',
        pa: 'ਆਤਮਿਕ ਚਿੰਤਨ ਨਾਲ ਮਾਨਸਿਕ ਸਕੂਨ ਅਤੇ ਸਰੀਰਕ ਤੰਦਰੁਸਤੀ ਵਧਦੀ ਹੈ।',
      },
      isCustom: true,
    };

    const updated = [...vanis, newItem];
    setVanis(updated);
    try {
      const customOnly = updated.filter((v) => v.isCustom);
      localStorage.setItem('biochem_custom_vanis_v2', JSON.stringify(customOnly));
    } catch {
      // ignore
    }

    setCustomTitle('');
    setCustomText('');
    setCustomBhavarth('');
    setShowAddModal(false);
    showToast(
      lang === 'hi' ? '✅ नई वाणी सफलतापूर्वक जोड़ दी गई!' : lang === 'pa' ? '✅ ਨਵੀਂ ਬਾਣੀ ਜੋੜ ਦਿੱਤੀ ਗਈ!' : '✅ Custom Vani added successfully!'
    );
    playChime?.();
  };

  const activeVani = vanis[activeVaniIndex] || vanis[0];

  // Render crisp 1080×1350 Satguru Kabir Amritvani Share Card with Rose & Lotus-Bandagi emblems
  // and mathematically balanced vertical centering between header and footer.
  useEffect(() => {
    if (!shareCardVani) {
      setCardDataUrl(null);
      return;
    }

    let cancelled = false;

    const generateCard = async () => {
      setIsGeneratingCard(true);
      try {
        if (typeof document !== 'undefined' && 'fonts' in document) {
          await Promise.race([
            document.fonts.ready,
            new Promise((resolve) => setTimeout(resolve, 650)),
          ]);
        }
      } catch {
        // continue with fallback fonts
      }
      if (cancelled) return;

      const canvas = shareCanvasRef.current || document.createElement('canvas');
      shareCanvasRef.current = canvas;
      const W = 1080;
      const H = 1350;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setIsGeneratingCard(false);
        return;
      }

      const palette =
        cardTheme === 'cosmic'
          ? {
              bgInner: '#12334a',
              bgMid: '#0b2038',
              bgOuter: '#061120',
              outerBorder: '#d9a441',
              innerBorder: 'rgba(252, 211, 77, 0.45)',
              ornament: '#fbbf24',
              headerText: '#fcd34d',
              subText: 'rgba(226, 232, 240, 0.78)',
              titlePillBg: 'rgba(251, 191, 36, 0.14)',
              titlePillBorder: 'rgba(251, 191, 36, 0.4)',
              titleText: '#fde68a',
              coupletText: '#f8fafc',
              cardBg: 'rgba(13, 33, 56, 0.86)',
              cardBorder: 'rgba(251, 191, 36, 0.36)',
              cardAccent: '#f59e0b',
              bhavarthLabel: '#fcd34d',
              healthLabel: '#5eead4',
              bodyText: '#e2e8f0',
              cardDivider: 'rgba(251, 191, 36, 0.22)',
              footerText: '#fcd34d',
              brandText: 'rgba(203, 213, 225, 0.72)',
              shadowColor: 'rgba(0, 0, 0, 0.35)',
            }
          : cardTheme === 'pearl'
          ? {
              bgInner: '#ffffff',
              bgMid: '#f6faf8',
              bgOuter: '#ebf3ef',
              outerBorder: '#0f766e',
              innerBorder: 'rgba(180, 132, 46, 0.55)',
              ornament: '#b4842e',
              headerText: '#0f5f58',
              subText: '#475569',
              titlePillBg: 'rgba(15, 118, 110, 0.08)',
              titlePillBorder: 'rgba(15, 118, 110, 0.28)',
              titleText: '#0f5f58',
              coupletText: '#0f172a',
              cardBg: 'rgba(255, 255, 255, 0.94)',
              cardBorder: 'rgba(15, 118, 110, 0.25)',
              cardAccent: '#0f766e',
              bhavarthLabel: '#92400e',
              healthLabel: '#0f766e',
              bodyText: '#1e293b',
              cardDivider: 'rgba(15, 118, 110, 0.16)',
              footerText: '#0f5f58',
              brandText: '#64748b',
              shadowColor: 'rgba(15, 76, 69, 0.08)',
            }
          : {
              bgInner: '#fffdf7',
              bgMid: '#fbf2df',
              bgOuter: '#f2e0ba',
              outerBorder: '#b47b24',
              innerBorder: 'rgba(180, 123, 36, 0.48)',
              ornament: '#b45309',
              headerText: '#8c5508',
              subText: '#5c4b32',
              titlePillBg: 'rgba(180, 123, 36, 0.11)',
              titlePillBorder: 'rgba(180, 123, 36, 0.36)',
              titleText: '#7c4a07',
              coupletText: '#1c242b',
              cardBg: 'rgba(255, 252, 245, 0.94)',
              cardBorder: 'rgba(180, 123, 36, 0.38)',
              cardAccent: '#b47b24',
              bhavarthLabel: '#8c5508',
              healthLabel: '#0f6a5e',
              bodyText: '#2c3338',
              cardDivider: 'rgba(180, 123, 36, 0.22)',
              footerText: '#8c5508',
              brandText: '#6b5b43',
              shadowColor: 'rgba(120, 74, 12, 0.09)',
            };

      const fontStack =
        lang === 'pa'
          ? "'Noto Serif Gurmukhi', 'Noto Serif Devanagari', Georgia, serif"
          : lang === 'hi'
          ? "'Noto Serif Devanagari', 'Noto Serif Gurmukhi', Georgia, serif"
          : "'Cinzel', Georgia, serif";
      const bodyFontStack =
        lang === 'pa'
          ? "'Noto Serif Gurmukhi', 'Noto Serif Devanagari', Georgia, sans-serif"
          : lang === 'hi'
          ? "'Noto Serif Devanagari', Georgia, sans-serif"
          : "Georgia, 'Times New Roman', serif";

      // 1. Background gradient
      const bgGrad = ctx.createRadialGradient(W / 2, H * 0.42, 80, W / 2, H / 2, H * 0.72);
      bgGrad.addColorStop(0, palette.bgInner);
      bgGrad.addColorStop(0.58, palette.bgMid);
      bgGrad.addColorStop(1, palette.bgOuter);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Subtle radiant mandala watermark behind center
      ctx.save();
      ctx.translate(W / 2, H * 0.49);
      ctx.strokeStyle = palette.innerBorder;
      ctx.globalAlpha = cardTheme === 'cosmic' ? 0.1 : 0.12;
      ctx.lineWidth = 1.5;
      for (const radius of [220, 290, 360]) {
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Ornamental double borders + corner diamonds
      ctx.strokeStyle = palette.outerBorder;
      ctx.lineWidth = 4;
      drawRoundedRectPath(ctx, 44, 44, W - 88, H - 88, 34);
      ctx.stroke();

      ctx.strokeStyle = palette.innerBorder;
      ctx.lineWidth = 2;
      drawRoundedRectPath(ctx, 60, 60, W - 120, H - 120, 24);
      ctx.stroke();

      const corners: [number, number][] = [
        [60, 60],
        [W - 60, 60],
        [60, H - 60],
        [W - 60, H - 60],
      ];
      ctx.fillStyle = palette.ornament;
      for (const [cx, cy] of corners) {
        ctx.beginPath();
        ctx.moveTo(cx, cy - 8);
        ctx.lineTo(cx + 8, cy);
        ctx.lineTo(cx, cy + 8);
        ctx.lineTo(cx - 8, cy);
        ctx.closePath();
        ctx.fill();
      }

      // 3. Fixed Top Header (Satyanaam flanked by crisp Rose emblems)
      const headerCenterY = 136;
      const headerText =
        lang === 'pa' ? '।। ਸਤਯਨਾਮ ।।' : lang === 'en' ? '|| Satyanaam ||' : '।। सत्यनाम ।।';
      const headerSub =
        lang === 'pa'
          ? 'ਸਤਗੁਰੂ ਕਬੀਰ ਅੰਮ੍ਰਿਤਵਾਣੀ · ਸਿਹਤ ਬੋਧ'
          : lang === 'en'
          ? 'Satguru Kabir Amritvani · Health Wisdom'
          : 'सतगुरु कबीर अमृतवाणी · स्वास्थ्य बोध';

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 44px ${fontStack}`;
      ctx.fillStyle = palette.headerText;
      ctx.fillText(headerText, W / 2, headerCenterY);

      const headerWidth = ctx.measureText(headerText).width;
      const roseSize = 52;
      const roseOffset = headerWidth / 2 + 46;
      drawRoseEmblemOnCanvas(ctx, W / 2 - roseOffset, headerCenterY - 2, roseSize);
      drawRoseEmblemOnCanvas(ctx, W / 2 + roseOffset, headerCenterY - 2, roseSize);

      ctx.font = `600 22px ${bodyFontStack}`;
      ctx.fillStyle = palette.subText;
      ctx.fillText(headerSub, W / 2, headerCenterY + 52);

      // Header hairline divider
      const headerBottomY = 224;
      ctx.strokeStyle = palette.innerBorder;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(150, headerBottomY);
      ctx.lineTo(W - 150, headerBottomY);
      ctx.stroke();

      // 4. Fixed Bottom Footer (Saheb Bandagi flanked by crisp Lotus-Bandagi emblems)
      const footerTopY = 1136;
      ctx.strokeStyle = palette.innerBorder;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(150, footerTopY);
      ctx.lineTo(W - 150, footerTopY);
      ctx.stroke();

      const footerCenterY = 1202;
      const footerText =
        lang === 'pa'
          ? '।। ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ ।।'
          : lang === 'en'
          ? '|| Saheb Bandagi Saheb ||'
          : '।। साहेब बंदगी साहेब ।।';
      const brandCaption =
        lang === 'pa'
          ? 'Biochemic Veda · ਜੈਵਿਕ ਚਿਕਿਤਸਾ ਵੇਦ'
          : lang === 'en'
          ? 'Biochemic Veda · Holistic Tissue Salt Wisdom'
          : 'Biochemic Veda · जैव-चिकित्सा वेद';

      ctx.font = `700 38px ${fontStack}`;
      ctx.fillStyle = palette.footerText;
      ctx.fillText(footerText, W / 2, footerCenterY);

      const footerWidth = ctx.measureText(footerText).width;
      const lotusSize = 54;
      const lotusOffset = footerWidth / 2 + 48;
      drawLotusBandagiOnCanvas(ctx, W / 2 - lotusOffset, footerCenterY - 2, lotusSize);
      drawLotusBandagiOnCanvas(ctx, W / 2 + lotusOffset, footerCenterY - 2, lotusSize);

      ctx.font = `500 19px ${bodyFontStack}`;
      ctx.fillStyle = palette.brandText;
      ctx.fillText(brandCaption, W / 2, footerCenterY + 50);

      // 5. Measure middle content block & vertically center evenly between headerBottomY and footerTopY
      const availableTop = headerBottomY + 26;
      const availableBottom = footerTopY - 26;
      const availableHeight = availableBottom - availableTop;

      const { item, dayNum } = shareCardVani;
      const cleanCouplet = `“${stripPlainShareEmojis(item.vaniText[lang])}”`;
      const cleanBhavarth = stripPlainShareEmojis(item.bhavarth[lang]);
      const cleanHealth = item.healthWisdom ? stripPlainShareEmojis(item.healthWisdom[lang]) : '';
      const pillLabel =
        lang === 'pa'
          ? `ਅੰਮ੍ਰਿਤਵਾਣੀ · ਦਿਨ ${dayNum}`
          : lang === 'en'
          ? `AMRITVANI · DAY ${dayNum}`
          : `अमृतवाणी · दिन ${dayNum}`;
      const bhavarthHeading =
        lang === 'pa' ? 'ਭਾਵ-ਅਰਥ' : lang === 'en' ? 'INNER MEANING (BHAVARTH)' : 'भावार्थ';
      const healthHeading =
        lang === 'pa' ? 'ਸਿਹਤ ਬੋਧ' : lang === 'en' ? 'HEALTH INSIGHT' : 'स्वास्थ्य बोध';

      const cardX = 108;
      const cardW = W - cardX * 2;
      const cardPadX = 48;
      const cardTextMaxW = cardW - cardPadX * 2;
      const coupletMaxW = W - 180;

      const computeMetrics = (scale: number) => {
        const coupletFontSize = Math.round((lang === 'en' ? 42 : 46) * scale);
        const coupletLineH = Math.round(coupletFontSize * 1.5);
        ctx.font = `700 ${coupletFontSize}px ${bodyFontStack}`;
        const coupletLines = wrapCanvasText(ctx, cleanCouplet, coupletMaxW);

        const bodyFontSize = Math.round(27 * scale);
        const bodyLineH = Math.round(bodyFontSize * 1.52);
        const headingFontSize = Math.round(22 * scale);

        ctx.font = `500 ${bodyFontSize}px ${bodyFontStack}`;
        const bhavarthLines = wrapCanvasText(ctx, cleanBhavarth, cardTextMaxW);
        const healthLines = cleanHealth ? wrapCanvasText(ctx, cleanHealth, cardTextMaxW) : [];

        const pillH = Math.round(44 * scale);
        const gapPillToCouplet = Math.round(40 * scale);
        const coupletBlockH = coupletLines.length * coupletLineH;
        const gapCoupletToDivider = Math.round(40 * scale);
        const dividerH = 18;
        const gapDividerToCard = Math.round(40 * scale);

        const cardPadY = Math.round(40 * scale);
        const headingLineH = Math.round(headingFontSize * 1.45);
        const sectionGap = Math.round(28 * scale);

        let cardInnerH = headingLineH + Math.round(12 * scale) + bhavarthLines.length * bodyLineH;
        if (healthLines.length > 0) {
          cardInnerH +=
            sectionGap * 2 +
            headingLineH +
            Math.round(12 * scale) +
            healthLines.length * bodyLineH;
        }
        const cardH = cardPadY * 2 + cardInnerH;

        const totalH =
          pillH +
          gapPillToCouplet +
          coupletBlockH +
          gapCoupletToDivider +
          dividerH +
          gapDividerToCard +
          cardH;

        return {
          coupletFontSize,
          coupletLineH,
          coupletLines,
          bodyFontSize,
          bodyLineH,
          headingFontSize,
          headingLineH,
          bhavarthLines,
          healthLines,
          pillH,
          gapPillToCouplet,
          coupletBlockH,
          gapCoupletToDivider,
          dividerH,
          gapDividerToCard,
          cardPadY,
          sectionGap,
          cardH,
          totalH,
        };
      };

      let m = computeMetrics(1);
      if (m.totalH > availableHeight) {
        const fitScale = Math.max(0.76, (availableHeight - 16) / m.totalH);
        m = computeMetrics(fitScale);
      }

      // Mathematically balanced vertical start position
      let cursorY = availableTop + Math.max(0, (availableHeight - m.totalH) / 2);

      // Draw day/title pill
      ctx.font = `700 20px ${bodyFontStack}`;
      const pillW = Math.min(cardW - 80, ctx.measureText(pillLabel).width + 58);
      ctx.fillStyle = palette.titlePillBg;
      ctx.strokeStyle = palette.titlePillBorder;
      ctx.lineWidth = 1.5;
      drawRoundedRectPath(ctx, W / 2 - pillW / 2, cursorY, pillW, m.pillH, m.pillH / 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = palette.titleText;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pillLabel, W / 2, cursorY + m.pillH / 2 + 1);
      cursorY += m.pillH + m.gapPillToCouplet;

      // Draw Couplet
      ctx.font = `700 ${m.coupletFontSize}px ${bodyFontStack}`;
      ctx.fillStyle = palette.coupletText;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < m.coupletLines.length; i++) {
        ctx.fillText(
          m.coupletLines[i],
          W / 2,
          cursorY + i * m.coupletLineH + m.coupletLineH / 2
        );
      }
      cursorY += m.coupletBlockH + m.gapCoupletToDivider;

      // Draw ornamental diamond divider between couplet and Bhavarth card
      const divCenterY = cursorY + m.dividerH / 2;
      ctx.strokeStyle = palette.ornament;
      ctx.globalAlpha = 0.65;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(W / 2 - 140, divCenterY);
      ctx.lineTo(W / 2 - 22, divCenterY);
      ctx.moveTo(W / 2 + 22, divCenterY);
      ctx.lineTo(W / 2 + 140, divCenterY);
      ctx.stroke();
      ctx.fillStyle = palette.ornament;
      ctx.beginPath();
      ctx.moveTo(W / 2, divCenterY - 7);
      ctx.lineTo(W / 2 + 7, divCenterY);
      ctx.lineTo(W / 2, divCenterY + 7);
      ctx.lineTo(W / 2 - 7, divCenterY);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
      cursorY += m.dividerH + m.gapDividerToCard;

      // Draw Bhavarth & Health Insight Card
      ctx.save();
      ctx.shadowColor = palette.shadowColor;
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 8;
      ctx.fillStyle = palette.cardBg;
      drawRoundedRectPath(ctx, cardX, cursorY, cardW, m.cardH, 26);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = palette.cardBorder;
      ctx.lineWidth = 2;
      drawRoundedRectPath(ctx, cardX, cursorY, cardW, m.cardH, 26);
      ctx.stroke();

      // Subtle vertical gold/emerald accent strip on left inner edge
      ctx.fillStyle = palette.cardAccent;
      drawRoundedRectPath(ctx, cardX + 20, cursorY + m.cardPadY, 5, m.cardH - m.cardPadY * 2, 3);
      ctx.fill();

      // Draw Bhavarth text (zero lightbulb emoji!)
      const innerTextX = cardX + cardPadX + 6;
      const innerTextMaxW = cardW - cardPadX * 2 - 6;
      let innerY = cursorY + m.cardPadY;

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${m.headingFontSize}px ${bodyFontStack}`;
      ctx.fillStyle = palette.bhavarthLabel;
      ctx.fillText(bhavarthHeading, innerTextX, innerY + m.headingLineH / 2);
      innerY += m.headingLineH + Math.round(m.cardPadY * 0.3);

      ctx.font = `500 ${m.bodyFontSize}px ${bodyFontStack}`;
      ctx.fillStyle = palette.bodyText;
      for (const line of m.bhavarthLines) {
        ctx.fillText(line, innerTextX, innerY + m.bodyLineH / 2, innerTextMaxW);
        innerY += m.bodyLineH;
      }

      // Draw Health Insight section (zero lightbulb emoji!)
      if (m.healthLines.length > 0) {
        innerY += m.sectionGap;
        ctx.strokeStyle = palette.cardDivider;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(innerTextX, innerY);
        ctx.lineTo(cardX + cardW - cardPadX, innerY);
        ctx.stroke();
        innerY += m.sectionGap;

        ctx.font = `700 ${m.headingFontSize}px ${bodyFontStack}`;
        ctx.fillStyle = palette.healthLabel;
        ctx.fillText(healthHeading, innerTextX, innerY + m.headingLineH / 2);
        innerY += m.headingLineH + Math.round(m.cardPadY * 0.3);

        ctx.font = `500 ${m.bodyFontSize}px ${bodyFontStack}`;
        ctx.fillStyle = palette.bodyText;
        for (const line of m.healthLines) {
          ctx.fillText(line, innerTextX, innerY + m.bodyLineH / 2, innerTextMaxW);
          innerY += m.bodyLineH;
        }
      }

      if (!cancelled) {
        try {
          setCardDataUrl(canvas.toDataURL('image/png'));
        } catch {
          setCardDataUrl(null);
        }
        setIsGeneratingCard(false);
      }
    };

    generateCard();
    return () => {
      cancelled = true;
    };
  }, [shareCardVani, cardTheme, lang]);

  const handleDownloadShareCard = () => {
    if (!cardDataUrl || !shareCardVani) return;
    const link = document.createElement('a');
    link.href = cardDataUrl;
    link.download = `Satguru-Kabir-Amritvani-Day-${shareCardVani.dayNum}-${lang}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(
      lang === 'hi'
        ? 'अमृतवाणी शेयर कार्ड डाउनलोड हो गया!'
        : lang === 'pa'
        ? 'ਅੰਮ੍ਰਿਤਵਾਣੀ ਸ਼ੇਅਰ ਕਾਰਡ ਡਾਊਨਲੋਡ ਹੋ ਗਿਆ!'
        : 'Amritvani share card downloaded!'
    );
    playChime?.();
  };

  const handleShareGeneratedCard = async () => {
    if (!cardDataUrl || !shareCardVani) return;
    const { item, dayNum } = shareCardVani;
    const header =
      lang === 'pa' ? '।। ਸਤਯਨਾਮ ।।' : lang === 'en' ? '|| Satyanaam ||' : '।। सत्यनाम ।।';
    const footer =
      lang === 'pa'
        ? '।। ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ ।।'
        : lang === 'en'
        ? '|| Saheb Bandagi Saheb ||'
        : '।। साहेब बंदगी साहेब ।।';
    const shareText = `${header}\n\n“${stripPlainShareEmojis(item.vaniText[lang])}”\n\n${stripPlainShareEmojis(
      item.bhavarth[lang]
    )}\n\n${footer}`;

    try {
      const response = await fetch(cardDataUrl);
      const blob = await response.blob();
      const file = new File([blob], `Amritvani-Day-${dayNum}-${lang}.png`, {
        type: 'image/png',
      });
      const nav = navigator as Navigator & {
        canShare?: (data: ShareData) => boolean;
      };
      if (nav.share && (!nav.canShare || nav.canShare({ files: [file] }))) {
        await nav.share({
          files: [file],
          title: item.title[lang],
          text: shareText,
        });
        return;
      }
    } catch {
      // fall through to download + clipboard copy
    }

    handleDownloadShareCard();
    try {
      await navigator.clipboard?.writeText(shareText);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const labels = {
    en: {
      todayHeader: "Today's Sacred Vani (30-Day Auto-Rotated)",
      browseAll: 'Browse All 30 Vanis',
      backToToday: "Back to Today's Vani",
      addCustom: 'Add My Vani',
      healthWisdomTitle: 'Holistic Health Wisdom & Science',
      modalTitle: 'Add Custom Amritvani or Sakhi',
      modalSub: 'Automatically framed with Satyanaam and Saheb Bandagi',
      titleLabel: 'Title / Index',
      vaniLabel: 'Vani / Dohra Text',
      bhavarthLabel: 'Bhavarth / Meaning',
      saveBtn: 'Save & Include in Rotation',
      cancel: 'Cancel',
      reminderLabel: '🔔 Daily 6:00 AM Amritvani Reminder',
      reminderDesc: 'Get a daily sacred reminder with Today’s Amritvani verse at 6:00 AM',
      testReminder: 'Test 6:00 AM Alert',
      audioToggle: '🪷 528 Hz Satyanaam Resonance',
      playAudio: 'Play 528 Hz Dhwani',
      stopAudio: 'Pause Dhwani',
      shareCardBtn: 'Share Card',
      shareModalTitle: 'Amritvani Share Card',
      downloadBtn: 'Download PNG',
      shareNowBtn: 'Share Card',
      themeCream: 'Cream & Gold',
      themeCosmic: 'Cosmic Blue',
      themePearl: 'Pearl White',
    },
    hi: {
      todayHeader: 'आज की अमृतवाणी (30-दिवसीय चक्र)',
      browseAll: 'सभी ३० वाणियाँ देखें',
      backToToday: 'आज की मुख्य वाणी पर लौटें',
      addCustom: '+ अपनी वाणी जोड़ें',
      healthWisdomTitle: 'स्वास्थ्य बोध एवं वैज्ञानिक दृष्टिकोण',
      modalTitle: 'अपनी पावन वाणी या साखी जोड़ें',
      modalSub: 'सत्यनाम और साहेब बंदगी फ्रेमिंग के साथ',
      titleLabel: 'वाणी शीर्षक / नाम',
      vaniLabel: 'वाणी / दोहा पाठ',
      bhavarthLabel: 'भावार्थ / स्वास्थ्य बोध',
      saveBtn: 'सहेजें व रोटेशन में शामिल करें',
      cancel: 'रद्द करें',
      reminderLabel: '🔔 सुबह 6:00 AM अमृतवाणी रिमाइंडर',
      reminderDesc: 'प्रत्येक सुबह ठीक 6:00 बजे आज की अमृतवाणी का पावन स्मरण प्राप्त करें',
      testReminder: '🔔 टेस्ट रिमाइंडर',
      audioToggle: '🪷 528 Hz सत्यनाम ध्वनि',
      playAudio: 'ध्वनि शुरू करें',
      stopAudio: 'ध्वनि रोकें',
      shareCardBtn: 'शेयर कार्ड',
      shareModalTitle: 'अमृतवाणी शेयर कार्ड',
      downloadBtn: 'PNG डाउनलोड करें',
      shareNowBtn: 'कार्ड शेयर करें',
      themeCream: 'क्रीम व स्वर्ण',
      themeCosmic: 'कॉस्मिक नीला',
      themePearl: 'मोती श्वेत',
    },
    pa: {
      todayHeader: 'ਅੱਜ ਦੀ ਅੰਮ੍ਰਿਤਵਾਣੀ (30-ਦਿਨਾਂ ਦਾ ਚੱਕਰ)',
      browseAll: 'ਸਾਰੀਆਂ 30 ਵਾਣੀਆਂ ਦੇਖੋ',
      backToToday: 'ਅੱਜ ਦੀ ਮੁੱਖ ਬਾਣੀ ਤੇ ਜਾਓ',
      addCustom: '+ ਆਪਣੀ ਬਾਣੀ ਜੋੜੋ',
      healthWisdomTitle: 'ਸਿਹਤ ਬੋਧ ਅਤੇ ਵਿਗਿਆਨਕ ਦ੍ਰਿਸ਼ਟੀਕੋਣ',
      modalTitle: 'ਆਪਣੀ ਅੰਮ੍ਰਿਤਵਾਣੀ ਜਾਂ ਸਾਖੀ ਜੋੜੋ',
      modalSub: 'ਸਤਯਨਾਮ ਅਤੇ ਸਾਹੇਬ ਬੰਦਗੀ ਫ੍ਰੇਮਿੰਗ ਨਾਲ',
      titleLabel: 'ਬਾਣੀ ਦਾ ਸਿਰਲੇਖ',
      vaniLabel: 'ਬਾਣੀ / ਦੋਹਾ',
      bhavarthLabel: 'ਭਾਵ ਅਤੇ ਸਿਹਤ ਬੋਧ',
      saveBtn: 'ਸੁਰੱਖਿਅਤ ਕਰੋ',
      cancel: 'ਰੱਦ ਕਰੋ',
      reminderLabel: '🔔 ਸਵੇਰੇ 6:00 AM ਅੰਮ੍ਰਿਤਵਾਣੀ ਰੀਮਾਈਂਡਰ',
      reminderDesc: 'ਹਰ ਰੋਜ਼ ਸਵੇਰੇ 6:00 ਵਜੇ ਅੰਮ੍ਰਿਤਵਾਣੀ ਦੀ ਸੂਚਨਾ ਪ੍ਰਾਪਤ ਕਰੋ',
      testReminder: '🔔 ਟੈਸਟ ਰੀਮਾਈਂਡਰ',
      audioToggle: '🪷 528 Hz ਸਤਯਨਾਮ ਧੁਨੀ',
      playAudio: 'ਧੁਨੀ ਚਲਾਓ',
      stopAudio: 'ਰੋਕੋ',
      shareCardBtn: 'ਸ਼ੇਅਰ ਕਾਰਡ',
      shareModalTitle: 'ਅੰਮ੍ਰਿਤਵਾਣੀ ਸ਼ੇਅਰ ਕਾਰਡ',
      downloadBtn: 'PNG ਡਾਊਨਲੋਡ ਕਰੋ',
      shareNowBtn: 'ਕਾਰਡ ਸ਼ੇਅਰ ਕਰੋ',
      themeCream: 'ਕ੍ਰੀਮ ਤੇ ਸੁਨਹਿਰੀ',
      themeCosmic: 'ਕੌਸਮਿਕ ਨੀਲਾ',
      themePearl: 'ਮੋਤੀ ਚਿੱਟਾ',
    },
  }[lang];

  return (
    <div className="space-y-6 pb-12 animate-fade-in">

      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[110] px-4 py-2 rounded-2xl bg-teal-900 text-white text-xs font-bold shadow-2xl border border-amber-300 animate-bounce">
          {toastMessage}
        </div>
      )}

      {previewNotification && (
        <div className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-amber-500/40 shadow-md flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <h4 className="text-xs sm:text-sm font-bold font-serif text-amber-800 dark:text-amber-300">
              {previewNotification.title}
            </h4>
            <p className="text-xs text-[var(--text-main)] whitespace-pre-line leading-relaxed">
              {previewNotification.body}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPreviewNotification(null)}
            className="min-w-[36px] min-h-[36px] p-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer shrink-0 flex items-center justify-center"
            aria-label="Dismiss preview"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Top Reminder & 528Hz Audio Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Daily 6:00 AM Reminder Card with Custom Time Picker */}
        <div className="p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-md space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-700 dark:text-amber-300 shrink-0">
                <Bell className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-bold font-serif truncate">
                  {labels.reminderLabel}
                </h4>
                <p className="text-[11px] text-[var(--text-muted)] truncate">
                  {labels.reminderDesc}
                </p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={reminderEnabled}
              onChange={toggleReminder}
              aria-label={labels.reminderLabel}
              className="w-5 h-5 accent-amber-600 rounded cursor-pointer shrink-0"
            />
          </div>

          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-color)]">
            <input
              type="time"
              value={reminderTime}
              onChange={(e) => handleReminderTimeChange(e.target.value)}
              aria-label="Reminder time"
              className="min-h-[38px] px-2.5 py-1 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-mono text-[var(--text-main)] cursor-pointer"
            />
            <button
              type="button"
              onClick={() => triggerNotificationPreview(false)}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-[11px] font-bold cursor-pointer whitespace-nowrap"
              title="Test Notification"
            >
              {labels.testReminder}
            </button>
          </div>
        </div>

        {/* 528 Hz Satyanaam Resonance Audio Card */}
        <div className="p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-md space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-2xl bg-teal-800/20 text-teal-700 dark:text-teal-300 shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-bold font-serif truncate">
                  {labels.audioToggle}
                </h4>
                <p className="text-[11px] text-[var(--text-muted)] truncate">
                  {isAudioPlaying
                    ? '528 Hz Chime · Satyanaam Dhwani'
                    : 'Pure 528 Hz · C# Drone'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleSatyanaamAudio}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shrink-0 ${
                isAudioPlaying
                  ? 'bg-teal-800 text-white shadow-md'
                  : 'bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] hover:border-teal-500'
              }`}
            >
              {isAudioPlaying ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>{labels.stopAudio}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{labels.playAudio}</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-3 pt-2 border-t border-[var(--border-color)]">
            <span className="text-[11px] text-[var(--text-muted)] shrink-0">
              {Math.round(audioVolume * 100)}%
            </span>
            <input
              type="range"
              min="0.05"
              max="0.6"
              step="0.02"
              value={audioVolume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              className="flex-1 accent-teal-700 cursor-pointer"
              aria-label="Satyanaam Audio Volume"
            />
          </div>
        </div>
      </div>

      {/* Top Banner & Date Bar */}
      <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-card)] border-2 border-amber-500/30 shadow-xl space-y-3 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10 text-amber-600 pointer-events-none">
          <BookOpen className="w-28 h-28" />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 text-xs font-bold border border-amber-500/30">
            <Calendar className="w-3.5 h-3.5" />
            <span>{todayDateString}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAllLibrary(!showAllLibrary)}
              className="px-3.5 py-1.5 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-300" />
              <span>{showAllLibrary ? labels.backToToday : labels.browseAll}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-amber-600" />
              <span>{labels.addCustom}</span>
            </button>
          </div>
        </div>

        <div className="text-center py-1">
          <h2 className="text-sm sm:text-lg font-serif font-black tracking-wide metallic-gold-text inline-flex items-center justify-center gap-2 flex-wrap">
            <RoseEmblem className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
            <span>
              {lang === 'pa'
                ? '।। ਸਤਯਨਾਮ · ਸਤਗੁਰੂ ਕਬੀਰ ਅੰਮ੍ਰਿਤਵਾਣੀ (30-ਦਿਨਾਂ ਦਾ ਚੱਕਰ) ।।'
                : lang === 'en'
                ? '|| Satyanaam · Satguru Kabir Amritvani (30-Day Cycle) ||'
                : '।। सत्यनाम · सतगुरु कबीर अमृतवाणी (30-Day Cycle) ।।'}
            </span>
            <RoseEmblem className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            {showAllLibrary
              ? lang === 'hi'
                ? 'सम्पूर्ण ३०-दिवसीय अमृतवाणी ग्रंथालय'
                : lang === 'pa'
                ? 'ਸਮੁੱਚੀ ੩੦-ਦਿਨਾਂ ਦੀ ਅੰਮ੍ਰਿਤਵਾਣੀ ਲਾਇਬ੍ਰੇਰੀ'
                : 'Complete 30-Day Sacred Amritvani Treasury'
              : labels.todayHeader}
          </p>
        </div>
      </div>

      {/* Vani Display Cards */}
      <div className="space-y-4">
        {(showAllLibrary ? vanis : [activeVani]).map((item, idx) => (
          <div
            key={item.id}
            className="p-5 sm:p-7 rounded-3xl bg-[var(--bg-card)] border-2 border-amber-500/35 shadow-xl space-y-4 relative"
          >
            {/* Card Top Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
              <span className="text-xs font-bold font-serif text-amber-800 dark:text-amber-300">
                {item.title[lang]}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400">
                {showAllLibrary
                  ? lang === 'hi'
                    ? `वाणी #${idx + 1}`
                    : lang === 'pa'
                    ? `ਬਾਣੀ #${idx + 1}`
                    : `Vani Day #${idx + 1}`
                  : lang === 'hi'
                  ? `✨ आज की अमृतवाणी (दिन ${activeVaniIndex + 1} / 30)`
                  : lang === 'pa'
                  ? `✨ ਅੱਜ ਦੀ ਅੰਮ੍ਰਿਤਵਾਣੀ (ਦਿਨ ${activeVaniIndex + 1} / 30)`
                  : `✨ Today's Vani (Day #${activeVaniIndex + 1} of 30)`}
              </span>
            </div>

            {/* Sacred Vani Text with Exact Required Framing & Vector Emblems */}
            <div className="text-center py-4 px-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2.5">
              <div className="text-xs font-serif text-amber-700 dark:text-amber-400 font-bold tracking-wider inline-flex items-center justify-center gap-2">
                <RoseEmblem className="w-4 h-4 shrink-0" />
                <span>{lang === 'pa' ? '।। ਸਤਯਨਾਮ ।।' : lang === 'en' ? '|| Satyanaam ||' : '।। सत्यनाम ।।'}</span>
                <RoseEmblem className="w-4 h-4 shrink-0" />
              </div>
              <p className="text-base sm:text-xl font-serif font-bold text-[var(--text-main)] leading-relaxed px-2">
                “{item.vaniText[lang]}”
              </p>
              <div className="text-xs font-serif text-amber-700 dark:text-amber-400 font-bold tracking-wider pt-1 inline-flex items-center justify-center gap-2">
                <LotusBandagiEmblem className="w-5 h-5 shrink-0" />
                <span>{lang === 'pa' ? '।। ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ ।।' : lang === 'en' ? '|| Saheb Bandagi Saheb ||' : '।। साहेब बंदगी साहेब ।।'}</span>
                <LotusBandagiEmblem className="w-5 h-5 shrink-0" />
              </div>
            </div>

            {/* Bhavarth & Health Wisdom */}
            <div className="space-y-3 text-xs sm:text-sm leading-relaxed text-[var(--text-main)]">
              <div>
                <h4 className="font-bold font-serif text-amber-800 dark:text-amber-300 text-xs uppercase tracking-wider mb-1">
                  {lang === 'hi' ? '📖 भावार्थ (Meaning):' : lang === 'pa' ? '📖 ਭਾਵ-ਅਰਥ:' : '📖 Inner Meaning:'}
                </h4>
                <p className="text-[var(--text-main)] pl-2 border-l-2 border-amber-500/40">
                  {item.bhavarth[lang]}
                </p>
              </div>

              {item.healthWisdom && (
                <div className="p-3 rounded-2xl bg-teal-900/10 dark:bg-teal-950/30 border border-teal-600/30 space-y-1">
                  <h4 className="font-bold text-teal-800 dark:text-teal-300 text-xs flex items-center gap-1.5">
                    <span>🧬</span>
                    <span>{labels.healthWisdomTitle}:</span>
                  </h4>
                  <p className="text-xs text-[var(--text-main)] leading-relaxed">
                    {item.healthWisdom[lang]}
                  </p>
                </div>
              )}
            </div>

            {/* Listen & Share Card Action Row */}
            <div className="pt-3 border-t border-[var(--border-color)] flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() =>
                  setShareCardVani({
                    item,
                    dayNum: showAllLibrary ? idx + 1 : activeVaniIndex + 1,
                  })
                }
                className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 hover:bg-amber-500/25 text-amber-800 dark:text-amber-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>{labels.shareCardBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => handleToggleSpeakVani(item)}
                className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  speakingVaniId === item.id
                    ? 'bg-rose-500/15 border-rose-500/35 text-rose-700 dark:text-rose-300'
                    : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] hover:border-amber-500 text-[var(--text-main)]'
                }`}
              >
                {speakingVaniId === item.id ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4 text-amber-600" />
                )}
                <span>
                  {speakingVaniId === item.id
                    ? lang === 'hi' ? 'रोकें' : lang === 'pa' ? 'ਰੋਕੋ' : 'Stop'
                    : lang === 'hi' ? 'सुनें' : lang === 'pa' ? 'ਸੁਣੋ' : 'Listen'}
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Custom Vani Modal */}
      {showAddModal &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowAddModal(false);
            }}
          >
            <div className="bg-[var(--bg-card)] border-2 border-amber-500/40 max-w-lg w-full rounded-3xl p-6 shadow-2xl space-y-4 animate-fade-in text-[var(--text-main)] max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
                <h3 className="font-serif font-black text-base sm:text-lg flex items-center gap-2 text-amber-700 dark:text-amber-300">
                  <RoseEmblem className="w-5 h-5 shrink-0" />
                  <span>{labels.modalTitle}</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-[var(--text-muted)]">{labels.modalSub}</p>

              <form onSubmit={handleAddCustomVani} className="space-y-3.5">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[var(--text-main)]">
                    {labels.titleLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'जैसे: अनमोल वचन या कबीर साखी'
                        : lang === 'pa'
                        ? 'ਜਿਵੇਂ: ਅਨਮੋਲ ਬਚਨ ਜਾਂ ਕਬੀਰ ਸਾਖੀ'
                        : 'e.g. Anmol Vachan or Kabir Sakhi'
                    }
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs sm:text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[var(--text-main)]">
                    {labels.vaniLabel}
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'यहाँ दोहा या वाणी लिखें...'
                        : lang === 'pa'
                        ? 'ਇੱਥੇ ਦੋਹਾ ਜਾਂ ਬਾਣੀ ਲਿਖੋ...'
                        : 'Enter doha or sacred verse here...'
                    }
                    className="w-full p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs sm:text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[var(--text-main)]">
                    {labels.bhavarthLabel}
                  </label>
                  <textarea
                    rows={3}
                    value={customBhavarth}
                    onChange={(e) => setCustomBhavarth(e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'भावार्थ एवं स्वास्थ्य बोध...'
                        : lang === 'pa'
                        ? 'ਭਾਵ-ਅਰਥ ਅਤੇ ਸਿਹਤ ਬੋਧ...'
                        : 'Inner meaning & holistic wisdom...'
                    }
                    className="w-full p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs sm:text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-bold cursor-pointer"
                  >
                    {labels.cancel}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 text-white text-xs font-bold shadow-md cursor-pointer"
                  >
                    {labels.saveBtn}
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}
      {/* Amritvani Share Card Preview & Export Modal */}
      {shareCardVani &&
        createPortal(
          <div
            className="fixed inset-0 z-[125] bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShareCardVani(null);
            }}
          >
            <div className="bg-[var(--bg-card)] border-2 border-amber-500/40 max-w-md w-full rounded-3xl p-4 sm:p-5 shadow-2xl space-y-3.5 text-[var(--text-main)] max-h-[94vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2.5">
                <h3 className="font-serif font-black text-sm sm:text-base flex items-center gap-2 text-amber-700 dark:text-amber-300">
                  <RoseEmblem className="w-5 h-5 shrink-0" />
                  <span>{labels.shareModalTitle}</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setShareCardVani(null)}
                  className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                  aria-label="Close share card preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Theme Selector */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <Palette className="w-4 h-4 text-amber-600 shrink-0 mr-0.5" />
                {(
                  [
                    { id: 'cream', label: labels.themeCream },
                    { id: 'cosmic', label: labels.themeCosmic },
                    { id: 'pearl', label: labels.themePearl },
                  ] as { id: ShareCardTheme; label: string }[]
                ).map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setCardTheme(theme.id)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-colors cursor-pointer ${
                      cardTheme === theme.id
                        ? 'bg-teal-800 border-teal-700 text-white shadow-xs'
                        : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-main)] hover:border-amber-500'
                    }`}
                  >
                    {theme.label}
                  </button>
                ))}
              </div>

              {/* Rendered 4:5 Share Card Preview */}
              <div className="w-full rounded-2xl overflow-hidden border border-amber-500/30 bg-[var(--bg-card-sub)] shadow-lg aspect-[4/5] flex items-center justify-center">
                {cardDataUrl && !isGeneratingCard ? (
                  <img
                    src={cardDataUrl}
                    alt={labels.shareModalTitle}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span className="text-xs text-[var(--text-muted)] font-serif">
                    {lang === 'hi'
                      ? 'कार्ड तैयार हो रहा है...'
                      : lang === 'pa'
                      ? 'ਕਾਰਡ ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ...'
                      : 'Preparing share card...'}
                  </span>
                )}
              </div>

              {/* Download & Share Actions */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleDownloadShareCard}
                  disabled={!cardDataUrl}
                  className="min-h-[44px] px-3 py-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Download className="w-4 h-4 text-amber-600" />
                  <span>{labels.downloadBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleShareGeneratedCard}
                  disabled={!cardDataUrl}
                  className="min-h-[44px] px-3 py-2.5 rounded-xl bg-gradient-to-r from-teal-700 to-teal-800 hover:from-teal-800 hover:to-teal-900 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md cursor-pointer disabled:opacity-50"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{labels.shareNowBtn}</span>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

import React from 'react';
import {
  BookOpenCheck,
  Info,
  Lock,
  ShieldAlert,
} from 'lucide-react';
import { Language } from '../types';

export type AppInfoSection = 'guide' | 'about' | 'disclaimer' | 'privacy';

interface VaultAppInfoProps {
  lang: Language;
  activeSection: AppInfoSection;
  onSelectSection: (section: AppInfoSection) => void;
  playChime?: () => void;
}

export const VaultAppInfo: React.FC<VaultAppInfoProps> = ({
  lang,
  activeSection,
  onSelectSection,
  playChime,
}) => {
  const copy = {
    en: {
      pageTitle: 'Information, User Guide & Policies',
      pageSub: 'Biochemic Veda · Educational Reference & Transparency Hub',
      tabs: {
        guide: 'User Guide',
        about: 'About Us',
        disclaimer: 'Disclaimer',
        privacy: 'Privacy Policy',
      },
      guide: {
        title: 'User Guide',
        intro:
          'Follow this simple step-by-step guide to explore all educational, diagnostic, and daily wellness tools inside Biochemic Veda:',
        steps: [
          {
            heading: '1. Home Screen (12 Tissue Salts, Daily Vichar & Amritvani)',
            detail:
              'Read today’s Vedic Amrit Vichar and Daily Amritvani right at the top—both update automatically at 12:00 AM midnight, and you can browse earlier or upcoming dates using the left and right date arrows. Below, browse all 12 Dr. Schüssler Tissue Salts in Pothi Book, Catalog List, or Side-by-Side Compare view.',
          },
          {
            heading: '2. Bio-Combinations (BC 1–28) & Repertory Finder',
            detail:
              'Open the Menu or top bars to search Bio-Combinations BC 1–28 by condition or filter physical and mental symptoms inside the Symptom Repertory.',
          },
          {
            heading: '3. Face, Tongue, Skin & Lab Visual Studio',
            detail:
              'Use offline checklist guides or on-device camera observation for Facial Antlitzanalyse, Tongue coatings, Skin & Body rashes, and Lab Report educational literacy.',
          },
          {
            heading: '4. Biochemic Veda Academy (Chapters 01–06 & 50-Question Quiz)',
            detail:
              'Learn systematically from Chapter 01 to Chapter 06, mark chapters completed to save local progress, and earn your Biochemic Veda Learner Badge by scoring 70% or higher in the 50-question Knowledge Quiz.',
          },
          {
            heading: '5. Movable Veda Assistant & Clinical Journal',
            detail:
              'Drag the floating Veda Assistant button anywhere on screen (including all the way to the bottom edge) and tap to ask symptoms or check age-specific dosing rules. Save personal notes and dosage timers in your encrypted local Rx Book.',
          },
        ],
      },
      about: {
        title: 'About Us',
        paragraphs: [
          'Biochemic Veda is an educational, offline-first digital companion dedicated to Dr. Wilhelm Heinrich Schüssler’s 12 Biochemic Tissue Salts (1873), Bio-Combinations (BC 1–28), and holistic Vedic lifestyle wisdom.',
          'Our aim is to make structured mineral-cell knowledge easy to read and accessible in pure Hindi, Punjabi, and English for students, families, and wellness practitioners—even without internet connectivity.',
          'Guided by timeless principles of gentle natural care, clarity, and humility, Biochemic Veda brings together classical tissue salt materia medica, visual facial/tongue study charts, and daily Amritvani reflection in one peaceful space.',
        ],
      },
      disclaimer: {
        title: 'Disclaimer',
        points: [
          'Educational Purpose Only: All tissue salt descriptions, repertory matches, face/tongue/skin visual cues, lab value summaries, and study modules in Biochemic Veda are provided strictly for educational and complementary wellness reference.',
          'Not Medical Diagnosis or Treatment: This app does not diagnose, treat, cure, or prescribe for any disease and is not a substitute for consultation with a qualified doctor, pediatrician, or registered practitioner.',
          'Emergency Medical Red Flags: Seek immediate hospital or emergency medical care for deep wounds, severe burns, fractures, venomous bites, chest pain, breathing distress, seizures, unconsciousness, persistent high fever, or rapidly spreading infection.',
          'Medication & Pediatric Safety: Never stop or alter doctor-prescribed medicines on your own. Always dissolve Biochemic tablets fully in clean boiled-cooled lukewarm water for infants and young children, and review all implants/pacemakers before using Silicea.',
        ],
      },
      privacy: {
        title: 'Privacy Policy',
        points: [
          'On-Device Local Storage: Your language, theme, completed study chapters, quiz scores, family Prakriti profiles, dosage timers, and personal Rx Book notes remain strictly inside your own browser/device local storage.',
          'No External Photo Storage: Photos captured or uploaded in the Face, Tongue, Skin, or Lab Studios stay in your active on-device session memory and are never saved on external servers.',
          'Optional Online AI Processing: Whenever you remain on the Offline Veda Engine or offline analyzers, zero personal data leaves your device. Only if you explicitly trigger an optional Online AI feature is that single prompt or image sent temporarily for analysis without server retention.',
          'Full User Control: You can clear browser storage or delete saved local journal entries, custom vanis, and family profiles directly from your device at any time.',
        ],
      },
    },
    hi: {
      pageTitle: 'उपयोगकर्ता मार्गदर्शिका एवं नीतियाँ',
      pageSub: 'बायोकेमिक वेद · शैक्षणिक मार्गदर्शन एवं पारदर्शिता केंद्र',
      tabs: {
        guide: 'उपयोगकर्ता मार्गदर्शिका',
        about: 'हमारे बारे में',
        disclaimer: 'अस्वीकरण',
        privacy: 'गोपनीयता नीति',
      },
      guide: {
        title: 'उपयोगकर्ता मार्गदर्शिका',
        intro:
          'बायोकेमिक वेद ऐप के सभी शैक्षणिक, निदान और दैनिक स्वास्थ्य अनुभागों का सरल उपयोग करने के लिए इन चरणों का पालन करें:',
        steps: [
          {
            heading: '१. मुख्य पृष्ठ (१२ ऊतक लवण, दैनिक अमृत विचार एवं दैनिक अमृतवाणी)',
            detail:
              'मुख्य पृष्ठ के शीर्ष पर आज का वैदिक अमृत विचार और दैनिक अमृतवाणी पढ़ें—दोनों प्रतिदिन रात्रि १२:०० बजे स्वतः बदलते हैं तथा आप तिथि तीर (< / >) दबाकर पिछले या अगले दिनों का पाठ भी पढ़ सकते हैं। नीचे सभी १२ टिशू सॉल्ट्स को पोथी, सूची या तुलनात्मक रूप में देखें।',
          },
          {
            heading: '२. बायो-कॉम्बिनेशन (BC 1–28) और लक्षण संकेतक',
            detail:
              'रोग के नाम से २८ संयुक्त योग (BC 1–28) खोजें अथवा लक्षण संकेतक द्वारा शारीरिक व मानसिक लक्षणों से संबद्ध ऊतक लवण पहचानें।',
          },
          {
            heading: '३. चेहरा, जीभ, त्वचा व प्रयोगशाला परीक्षण कक्ष',
            detail:
              'चेहरे के संकेत, जीभ की परत, त्वचा की समस्या और प्रयोगशाला रिपोर्ट के शैक्षणिक विश्लेषण हेतु पूर्णतः सुरक्षित ऑफ़लाइन जांच-सूची एवं उपकरणीय कैमरा सुविधा का उपयोग करें।',
          },
          {
            heading: '४. बायोकेमिक वेद अध्ययन केंद्र (अध्याय ०१–०६ व ५० प्रश्नों की परीक्षा)',
            detail:
              'अध्याय ०१ से ०६ तक क्रमबद्ध अध्ययन करें, पूर्ण अध्याय चिह्नित कर प्रगति सहेजें और ५० प्रश्नों की ज्ञान परीक्षा में ७०% या अधिक अंक लाकर शिक्षार्थी सम्मान पदक प्राप्त करें।',
          },
          {
            heading: '५. गतिशील वेद सहायक और व्यक्तिगत दैनिकी',
            detail:
              'तैरते हुए वेद सहायक बटन को उंगली से पकड़कर स्क्रीन पर कहीं भी (नीचे किनारे तक) ले जाएं और आयु के अनुसार खुराक व लक्षण जानकारी पाएं। अपनी पर्चियां व खुराक अलार्म स्थानीय दैनिकी में सुरक्षित रखें।',
          },
        ],
      },
      about: {
        title: 'हमारे बारे में',
        paragraphs: [
          'बायोकेमिक वेद एक पूर्णतः ऑफ़लाइन-सक्षम शैक्षणिक स्वास्थ्य साथी है, जो डॉ. विल्हेम हेनरिक शूस्लर द्वारा १८७३ में स्थापित १२ बायोकेमिक ऊतक लवण पद्धति, २८ बायो-कॉम्बिनेशन (BC 1–28) तथा भारतीय वैदिक आरोग्य जीवनशैली के ज्ञान को समर्पित है।',
          'हमारा उद्देश्य विद्यार्थियों, परिवारों और स्वास्थ्य साधकों के लिए कोशीय खनिज विज्ञान की प्रमाणिक जानकारी को शुद्ध हिंदी, पंजाबी और अंग्रेजी भाषा में सरल, सुगम और बिना इंटरनेट के भी उपलब्ध कराना है।',
          'सौम्य प्राकृतिक देखभाल, स्पष्टता और विनम्र सेवा के सिद्धांतों से प्रेरित यह मंच ग्रंथ अध्ययन, मुखाकृति-जीभ अवलोकन तथा दैनिक अमृतवाणी चिंतन को एक शांत स्थान पर एकत्र करता है।',
        ],
      },
      disclaimer: {
        title: 'अस्वीकरण',
        points: [
          'केवल शैक्षणिक संदर्भ: बायोकेमिक वेद में उपलब्ध सभी ऊतक लवण विवरण, संकेतक मिलान, चेहरा/जीभ/त्वचा संकेत, प्रयोगशाला सारांश और अध्ययन अध्याय केवल शैक्षणिक एवं पूरक स्वास्थ्य जागरूकता हेतु हैं।',
          'चिकित्सीय निदान या उपचार नहीं: यह ऐप किसी भी रोग का निदान, उपचार या चिकित्सा नुस्खा प्रदान नहीं करता है और न ही किसी योग्य चिकित्सक, बाल रोग विशेषज्ञ या पंजीकृत वैद्य के परामर्श का स्थान लेता है।',
          'आपातकालीन चिकित्सा चेतावनी: गहरे घाव, गंभीर जलना, हड्डी टूटना, विषैले जंतु का डंक, सीने में दर्द, सांस लेने में कठिनाई, दौरे, बेहोशी, लगातार तेज बुखार या तेजी से फैलते संक्रमण में बिना विलंब तुरंत अस्पताल जाएं।',
          'औषधि एवं शिशु सुरक्षा: चिकित्सक द्वारा निर्धारित किसी भी नियमित दवा को स्वयं बंद न करें। शिशुओं को गोलियां सदैव उबालकर ठंडे किए गुनगुने पानी में पूरी तरह घोलकर ही दें, तथा कृत्रिम प्रत्यारोपण या पेसमेकर होने पर सिलीशिया से पूर्व डॉक्टर से परामर्श लें।',
        ],
      },
      privacy: {
        title: 'गोपनीयता नीति',
        points: [
          'पूर्णतः स्थानीय उपकरण संग्रहण: आपकी भाषा, पठन थीम, पूर्ण किए गए अध्याय, परीक्षा अंक, पारिवारिक प्रकृति विवरण, खुराक समयसूचक और निजी दैनिकी टिप्पणियां केवल आपके अपने उपकरण व ब्राउज़र की स्थानीय मेमोरी में सुरक्षित रहती हैं।',
          'फोटो या रिपोर्ट का बाहरी संग्रहण नहीं: चेहरा, जीभ, त्वचा अथवा प्रयोगशाला कक्ष में ली गई या अपलोड की गई कोई भी फोटो केवल आपके सक्रिय सत्र तक उपकरण में रहती है और किसी बाहरी सर्वर पर कभी सहेजी नहीं जाती।',
          'वैकल्पिक ऑनलाइन विश्लेषण: जब तक आप ऑफ़लाइन वेद इंजन या ऑफ़लाइन विश्लेषण का उपयोग करते हैं, कोई भी डेटा उपकरण से बाहर नहीं जाता। केवल तब जब आप स्वयं वैकल्पिक ऑनलाइन विश्लेषण चुनते हैं, वही प्रश्न या चित्र तात्कालिक उत्तर हेतु अस्थायी रूप से प्रेषित होता है।',
          'पूर्ण उपयोगकर्ता नियंत्रण: आप किसी भी समय अपने उपकरण की ब्राउज़र मेमोरी या दैनिकी में सहेजी गई प्रविष्टियां व प्रोफाइल स्वयं हटा सकते हैं।',
        ],
      },
    },
    pa: {
      pageTitle: 'ਵਰਤੋਂਕਾਰ ਗਾਈਡ ਅਤੇ ਨੀਤੀਆਂ',
      pageSub: 'ਬਾਇਓਕੈਮਿਕ ਵੇਦ · ਵਿਦਿਅਕ ਜਾਣਕਾਰੀ ਅਤੇ ਪਾਰਦਰਸ਼ਤਾ ਕੇਂਦਰ',
      tabs: {
        guide: 'ਵਰਤੋਂਕਾਰ ਗਾਈਡ',
        about: 'ਸਾਡੇ ਬਾਰੇ',
        disclaimer: 'ਬੇਦਾਅਵਾ',
        privacy: 'ਗੋਪਨੀਯਤਾ ਨੀਤੀ',
      },
      guide: {
        title: 'ਵਰਤੋਂਕਾਰ ਗਾਈਡ',
        intro:
          'ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਐਪ ਦੇ ਸਾਰੇ ਵਿਦਿਅਕ, ਨਿਦਾਨ ਅਤੇ ਰੋਜ਼ਾਨਾ ਸਿਹਤ ਭਾਗਾਂ ਦੀ ਸੁਚੱਜੀ ਵਰਤੋਂ ਕਰਨ ਲਈ ਇਹ ਕਦਮ ਵੇਖੋ:',
        steps: [
          {
            heading: '੧. ਮੁੱਖ ਪੰਨਾ (੧੨ ਟਿਸ਼ੂ ਲੂਣ, ਰੋਜ਼ਾਨਾ ਅੰਮ੍ਰਿਤ ਵਿਚਾਰ ਅਤੇ ਅੰਮ੍ਰਿਤਵਾਣੀ)',
            detail:
              'ਮੁੱਖ ਪੰਨੇ ਦੇ ਸਿਖਰ ਤੇ ਅੱਜ ਦਾ ਵੈਦਿਕ ਅੰਮ੍ਰਿਤ ਵਿਚਾਰ ਅਤੇ ਰੋਜ਼ਾਨਾ ਅੰਮ੍ਰਿਤਵਾਣੀ ਪੜ੍ਹੋ—ਦੋਵੇਂ ਹਰ ਰੋਜ਼ ਰਾਤ ੧੨:੦੦ ਵਜੇ ਆਪਣੇ-ਆਪ ਬਦਲਦੇ ਹਨ ਅਤੇ ਤੁਸੀਂ ਤਾਰੀਖ ਤੀਰ (< / >) ਨਾਲ ਪਿਛਲੇ ਜਾਂ ਅਗਲੇ ਦਿਨਾਂ ਦੀ ਬਾਣੀ ਤੇ ਵਿਚਾਰ ਵੀ ਪੜ੍ਹ ਸਕਦੇ ਹੋ। ਹੇਠਾਂ ਸਾਰੇ ੧੨ ਲੂਣਾਂ ਨੂੰ ਪੋਥੀ, ਸੂਚੀ ਜਾਂ ਤੁਲਨਾ ਰੂਪ ਵਿੱਚ ਵੇਖੋ।',
          },
          {
            heading: '੨. ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ (BC 1–28) ਅਤੇ ਲੱਛਣ ਖੋਜਕ',
            detail:
              'ਬਿਮਾਰੀ ਦੇ ਨਾਮ ਨਾਲ ੨੮ ਮਿਸ਼ਰਣ (BC 1–28) ਲੱਭੋ ਜਾਂ ਲੱਛਣ ਸੰਕੇਤਕ ਰਾਹੀਂ ਸਰੀਰਕ ਤੇ ਮਾਨਸਿਕ ਲੱਛਣਾਂ ਅਨੁਸਾਰ ਸਹਾਇਕ ਲੂਣ ਪਛਾਣੋ।',
          },
          {
            heading: '੩. ਚਿਹਰਾ, ਜੀਭ, ਚਮੜੀ ਅਤੇ ਲੈਬ ਜਾਂਚ ਕक्ष',
            detail:
              'ਚਿਹਰੇ ਦੇ ਸੰਕੇਤਾਂ, ਜੀਭ ਦੀ ਪਰਤ, ਚਮੜੀ ਦੀਆਂ ਸਮੱਸਿਆਵਾਂ ਅਤੇ ਲੈਬ ਰਿਪੋਰਟ ਦੀ ਵਿਦਿਅਕ ਸਮਝ ਲਈ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸੁਰੱਖਿਅਤ ਆਫ਼ਲਾਈਨ ਸੂਚੀ ਅਤੇ ਕੈਮਰਾ ਸਹੂਲਤ ਦੀ ਵਰਤੋਂ ਕਰੋ।',
          },
          {
            heading: '੪. ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਅਧਿਐਨ ਕੇਂਦਰ (ਅਧਿਆਇ ੦੧–੦੬ ਅਤੇ ੫੦ ਸਵਾਲਾਂ ਦੀ ਪ੍ਰੀਖਿਆ)',
            detail:
              'ਅਧਿਆਇ ੦੧ ਤੋਂ ੦੬ ਤੱਕ ਕ੍ਰਮਵਾਰ ਪੜ੍ਹੋ, ਪੂਰੇ ਹੋਏ ਅਧਿਆਇ ਚਿੰਨ੍ਹਿਤ ਕਰੋ ਅਤੇ ੫੦ ਸਵਾਲਾਂ ਦੀ ਗਿਆਨ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ੭੦% ਜਾਂ ਵੱਧ ਅੰਕ ਲੈ ਕੇ ਸਿੱਖਿਆਰਥੀ ਸਨਮਾਨ ਚਿੰਨ੍ਹ ਪ੍ਰਾਪਤ ਕਰੋ।',
          },
          {
            heading: '੫. ਚਲਦਾ-ਫਿਰਦਾ ਵੇਦ ਸਹਾਇਕ ਅਤੇ ਨਿੱਜੀ ਡਾਇਰੀ',
            detail:
              'ਤੈਰਦੇ ਵੇਦ ਸਹਾਇਕ ਬਟਨ ਨੂੰ ਉਂਗਲ ਨਾਲ ਫੜ ਕੇ ਸਕ੍ਰੀਨ ਉੱਤੇ ਕਿਤੇ ਵੀ (ਹੇਠਲੇ ਕਿਨਾਰੇ ਤੱਕ) ਲੈ ਜਾਓ ਅਤੇ ਉਮਰ ਅਨੁਸਾਰ ਖੁਰਾਕ ਜਾਣਕਾਰੀ ਲਓ। ਆਪਣੇ ਨੋਟਸ ਤੇ ਖੁਰਾਕ ਰੀਮਾਈਂਡਰ ਨਿੱਜੀ ਡਾਇਰੀ ਵਿੱਚ ਸੰਭਾਲੋ।',
          },
        ],
      },
      about: {
        title: 'ਸਾਡੇ ਬਾਰੇ',
        paragraphs: [
          'ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਇੱਕ ਆਫ਼ਲਾਈਨ-ਸਮਰੱਥ ਵਿਦਿਅਕ ਸਿਹਤ ਸਾਥੀ ਹੈ, ਜੋ ਡਾ. ਵਿਲਹੈਮ ਹੇਨਰਿਕ ਸ਼ੂਸਲਰ ਦੀ ੧੮੭੩ ਦੀ ੧੨ ਬਾਇਓਕੈਮਿਕ ਟਿਸ਼ੂ ਲੂਣ ਪ੍ਰਣਾਲੀ, ੨੮ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ (BC 1–28) ਅਤੇ ਵੈਦਿਕ ਸਿਹਤ ਜੀਵਨ-ਸ਼ੈਲੀ ਨੂੰ ਸਮਰਪਿਤ ਹੈ।',
          'ਸਾਡਾ ਉਦੇਸ਼ ਵਿਦਿਆਰਥੀਆਂ, ਪਰਿਵਾਰਾਂ ਅਤੇ ਸਿਹਤ ਸਿੱਖਿਆਰਥੀਆਂ ਲਈ ਖਣਿਜ-ਸੈੱਲ ਵਿਗਿਆਨ ਦਾ ਪ੍ਰਮਾਣਿਕ ਗਿਆਨ ਸ਼ੁੱਧ ਹਿੰਦੀ, ਪੰਜਾਬੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਇੰਟਰਨੈੱਟ ਤੋਂ ਬਿਨਾਂ ਵੀ ਸਹਿਜਤਾ ਨਾਲ ਉਪਲਬਧ ਕਰਵਾਉਣਾ ਹੈ।',
          'ਨਿਮਰ ਸੇਵਾ, ਸਪਸ਼ਟਤਾ ਅਤੇ ਕੁਦਰਤੀ ਸਿਹਤ ਨਿਯਮਾਂ ਤੋਂ ਪ੍ਰੇਰਿਤ ਇਹ ਐਪ ਪੋਥੀ ਅਧਿਐਨ, ਚਿਹਰਾ-ਜੀਭ ਨਿਦਾਨ ਚਾਰਟ ਅਤੇ ਰੋਜ਼ਾਨਾ ਅੰਮ੍ਰਿਤਵਾਣੀ ਚਿੰਤਨ ਨੂੰ ਇੱਕ ਸ਼ਾਂਤ ਥਾਂ ਤੇ ਜੋੜਦਾ ਹੈ।',
        ],
      },
      disclaimer: {
        title: 'ਬੇਦਾਅਵਾ',
        points: [
          'ਸਿਰਫ਼ ਵਿਦਿਅਕ ਜਾਣਕਾਰੀ: ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਵਿੱਚ ਦਿੱਤੇ ਗਏ ਸਾਰੇ ਟਿਸ਼ੂ ਲੂਣ ਵੇਰਵੇ, ਲੱਛਣ ਮਿਲਾਣ, ਚਿਹਰਾ/ਜੀਭ/ਚਮੜੀ ਸੰਕੇਤ, ਲੈਬ ਸਾਰ ਅਤੇ ਅਧਿਆਇ ਕੇਵਲ ਵਿਦਿਅਕ ਤੇ ਪੂਰਕ ਸਿਹਤ ਜਾਣਕਾਰੀ ਲਈ ਹਨ।',
          'ਡਾਕਟਰੀ ਇਲਾਜ ਦਾ ਬਦਲ ਨਹੀਂ: ਇਹ ਐਪ ਕਿਸੇ ਬਿਮਾਰੀ ਦੀ ਜਾਂਚ, ਇਲਾਜ ਜਾਂ ਨੁਸਖ਼ਾ ਨਹੀਂ ਦਿੰਦੀ ਅਤੇ ਨਾ ਹੀ ਕਿਸੇ ਯੋਗ ਡਾਕਟਰ, ਬਾਲ ਰੋਗ ਮਾਹਿਰ ਜਾਂ ਪ੍ਰਮਾਣਿਤ ਵੈਦ ਦੀ ਸਲਾਹ ਦਾ ਬਦਲ ਹੈ।',
          'ਐਮਰਜੈਂਸੀ ਡਾਕਟਰੀ ਚੇਤਾਵਨੀ: ਡੂੰਘੇ ਜ਼ਖ਼ਮ, ਗੰਭੀਰ ਸੜਨਾ, ਹੱਡੀ ਟੁੱਟਣਾ, ਜ਼ਹਿਰੀਲਾ ਡੰਗ, ਛਾਤੀ ਦਾ ਦਰਦ, ਸਾਹ ਦੀ ਤਕਲੀਫ਼, ਦੌਰੇ, ਬੇਹੋਸ਼ੀ, ਲਗਾਤਾਰ ਤੇਜ਼ ਬੁਖਾਰ ਜਾਂ ਤੇਜ਼ੀ ਨਾਲ ਫੈਲਦੀ ਲਾਗ ਵਿੱਚ ਬਿਨਾਂ ਦੇਰੀ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।',
          'ਦਵਾਈ ਤੇ ਬੱਚਿਆਂ ਦੀ ਸੁਰੱਖਿਆ: ਡਾਕਟਰ ਵੱਲੋਂ ਦਿੱਤੀ ਗਈ ਨਿਯਮਤ ਦਵਾਈ ਆਪਣੇ ਆਪ ਬੰਦ ਨਾ ਕਰੋ। ਛੋਟੇ ਬੱਚਿਆਂ ਨੂੰ ਗੋਲੀਆਂ ਹਮੇਸ਼ਾ ਉਬਾਲ ਕੇ ਠੰਢੇ ਕੀਤੇ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਹੀ ਦਿਓ ਅਤੇ ਨਕਲੀ ਅੰਗ/ਪੇਸਮੇਕਰ ਹੋਣ ਤੇ ਸਿਲੀਸ਼ੀਆ ਤੋਂ ਪਹਿਲਾਂ ਡਾਕਟਰੀ ਸਲਾਹ ਲਓ।',
        ],
      },
      privacy: {
        title: 'ਗੋਪਨੀਯਤਾ ਨੀਤੀ',
        points: [
          'ਸਥਾਨਕ ਡਿਵਾਈਸ ਸਟੋਰੇਜ: ਤੁਹਾਡੀ ਭਾਸ਼ਾ, ਪੜ੍ਹਨ ਦੀ ਥੀਮ, ਪੂਰੇ ਹੋਏ ਅਧਿਆਇ, ਪ੍ਰੀਖਿਆ ਅੰਕ, ਪਰਿਵਾਰਕ ਪ੍ਰਕ੍ਰਿਤੀ ਪ੍ਰੋਫਾਈਲ, ਖੁਰਾਕ ਟਾਈਮਰ ਅਤੇ ਨਿੱਜੀ ਡਾਇਰੀ ਨੋਟਸ ਸਿਰਫ਼ ਤੁਹਾਡੇ ਆਪਣੇ ਫ਼ੋਨ/ਬ੍ਰਾਊਜ਼ਰ ਦੀ ਸਥਾਨਕ ਮੈਮੋਰੀ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ।',
          'ਫੋਟੋ ਜਾਂ ਰਿਪੋਰਟ ਦਾ ਕੋਈ ਬਾਹਰੀ ਸਰਵਰ ਸੰਗ੍ਰਹਿ ਨਹੀਂ: ਚਿਹਰਾ, ਜੀਭ, ਚਮੜੀ ਜਾਂ ਲੈਬ ਸਟੂਡੀਓ ਵਿੱਚ ਲਈਆਂ ਜਾਂ ਅਪਲੋਡ ਕੀਤੀਆਂ ਤਸਵੀਰਾਂ ਸਿਰਫ਼ ਤੁਹਾਡੇ ਮੌਜੂਦਾ ਸੈਸ਼ਨ ਵਿੱਚ ਡਿਵਾਈਸ ਤੇ ਰਹਿੰਦੀਆਂ ਹਨ ਅਤੇ ਕਿਸੇ ਬਾਹਰੀ ਸਰਵਰ ਤੇ ਕਦੇ ਸੁਰੱਖਿਅਤ ਨਹੀਂ ਹੁੰਦੀਆਂ।',
          'ਵਿਕਲਪਿਕ ਆਨਲਾਈਨ ਸਹੂਲਤ: ਜਦੋਂ ਤੁਸੀਂ ਆਫ਼ਲਾਈਨ ਵੇਦ ਇੰਜਣ ਵਰਤਦੇ ਹੋ ਤਾਂ ਕੋਈ ਵੀ ਡੇਟਾ ਤੁਹਾਡੇ ਡਿਵਾਈਸ ਤੋਂ ਬਾਹਰ ਨਹੀਂ ਜਾਂਦਾ। ਕੇਵਲ ਤੁਹਾਡੇ ਵੱਲੋਂ ਖੁਦ ਆਨਲਾਈਨ AI ਬਟਨ ਦਬਾਉਣ ਤੇ ਹੀ ਉਹ ਸਵਾਲ ਜਾਂ ਤਸਵੀਰ ਤੁਰੰਤ ਜਵਾਬ ਲਈ ਅਸਥਾਈ ਤੌਰ ਤੇ ਭੇਜੀ ਜਾਂਦੀ ਹੈ।',
          'ਪੂਰਾ ਵਰਤੋਂਕਾਰ ਨਿਯੰਤਰਣ: ਤੁਸੀਂ ਕਿਸੇ ਵੀ ਸਮੇਂ ਆਪਣੇ ਬ੍ਰਾਊਜ਼ਰ ਜਾਂ ਡਾਇਰੀ ਵਿੱਚ ਸੁਰੱਖਿਅਤ ਕੀਤੇ ਨੋਟਸ ਅਤੇ ਪ੍ਰੋਫਾਈਲ ਖੁਦ ਮਿਟਾ ਸਕਦੇ ਹੋ।',
        ],
      },
    },
  }[lang];

  const tabItems: Array<{
    id: AppInfoSection;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'guide', label: copy.tabs.guide, Icon: BookOpenCheck },
    { id: 'about', label: copy.tabs.about, Icon: Info },
    { id: 'disclaimer', label: copy.tabs.disclaimer, Icon: ShieldAlert },
    { id: 'privacy', label: copy.tabs.privacy, Icon: Lock },
  ];

  return (
    <div className="w-full pb-16 space-y-5">
      {/* Header Banner */}
      <header className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 sm:p-6 flex items-center gap-4">
        <img
          src="/images/biochemic-lotus-mortar-3d.png"
          alt="Biochemic Veda"
          className="w-14 h-14 rounded-2xl border border-amber-500/40 bg-[var(--bg-card-sub)] object-contain p-1 shrink-0"
        />
        <div className="space-y-1">
          <h1 className="text-lg sm:text-2xl font-black font-serif text-[var(--text-main)] leading-snug">
            {copy.pageTitle}
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            {copy.pageSub}
          </p>
        </div>
      </header>

      {/* 4-Tab Section Switcher */}
      <nav
        aria-label={copy.pageTitle}
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]"
      >
        {tabItems.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              onSelectSection(id);
              playChime?.();
            }}
            aria-pressed={activeSection === id}
            className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              activeSection === id
                ? 'bg-[var(--accent-primary)] text-white shadow-sm'
                : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] hover:border-amber-500 border border-transparent'
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </nav>

      {/* Section 1: User Guide */}
      {activeSection === 'guide' && (
        <section className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 sm:p-7 space-y-5">
          <div className="space-y-1.5">
            <h2 className="text-lg sm:text-xl font-black font-serif text-[var(--text-main)] flex items-center gap-2">
              <BookOpenCheck className="w-5 h-5 text-amber-600 shrink-0" />
              <span>{copy.guide.title}</span>
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              {copy.guide.intro}
            </p>
          </div>

          <div className="space-y-3">
            {copy.guide.steps.map((step) => (
              <div
                key={step.heading}
                className="p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-1"
              >
                <h3 className="text-sm sm:text-base font-black text-[var(--text-main)]">
                  {step.heading}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Section 2: About Us */}
      {activeSection === 'about' && (
        <section className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 sm:p-7 space-y-4">
          <h2 className="text-lg sm:text-xl font-black font-serif text-[var(--text-main)] flex items-center gap-2">
            <Info className="w-5 h-5 text-amber-600 shrink-0" />
            <span>{copy.about.title}</span>
          </h2>
          <div className="space-y-3.5 text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
            {copy.about.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </section>
      )}

      {/* Section 3: Disclaimer */}
      {activeSection === 'disclaimer' && (
        <section className="rounded-3xl bg-[var(--bg-card)] border border-amber-500/45 p-5 sm:p-7 space-y-4">
          <h2 className="text-lg sm:text-xl font-black font-serif text-[var(--text-main)] flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
            <span>{copy.disclaimer.title}</span>
          </h2>
          <div className="space-y-3">
            {copy.disclaimer.points.map((pt, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs sm:text-sm text-[var(--text-main)] leading-relaxed"
              >
                {pt}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Section 4: Privacy Policy */}
      {activeSection === 'privacy' && (
        <section className="rounded-3xl bg-[var(--bg-card)] border border-emerald-600/40 p-5 sm:p-7 space-y-4">
          <h2 className="text-lg sm:text-xl font-black font-serif text-[var(--text-main)] flex items-center gap-2">
            <Lock className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{copy.privacy.title}</span>
          </h2>
          <div className="space-y-3">
            {copy.privacy.points.map((pt, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs sm:text-sm text-[var(--text-main)] leading-relaxed"
              >
                {pt}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

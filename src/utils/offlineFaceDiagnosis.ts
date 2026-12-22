import {
  FaceDiagnosisBCMatch,
  FaceDiagnosisReport,
  FaceDiagnosisSaltMatch,
  FaceLightingQuality,
  FaceSignChipId,
  FaceZoneDiagnosisRow,
  FacialZoneKey,
  FacialZoneMetrics,
  LocalizedString,
} from '../types';
import { formatSaltLabel } from './caseRecordFormatting';

export interface FaceSignChipDefinition {
  id: FaceSignChipId;
  zone: FacialZoneKey;
  label: LocalizedString;
  saltWeights: Record<string, number>;
  bcCodes?: string[];
  note: LocalizedString;
  signId?: string;
}

export const FACE_SIGN_CHIPS: FaceSignChipDefinition[] = [
  {
    id: 'forehead_lines',
    zone: 'forehead',
    signId: 'fs_calc_fluor_forehead',
    label: {
      en: 'Fine/criss-cross forehead lines',
      hi: 'माथे पर बारीक या चौकोर लकीरें',
      pa: 'ਮੱਥੇ ਤੇ ਬਾਰੀਕ ਜਾਂ ਚੌਰਸ ਲਕੀਰਾਂ',
    },
    saltWeights: { 'calc-fluor': 3, silicea: 1 },
    bcCodes: ['BC-20'],
    note: {
      en: 'Criss-cross furrows point to reduced elastin tone in connective fibers.',
      hi: 'माथे की चौकोर रेखाएं त्वचा में लोचदार तंतुओं (इलास्टिन) की कमी दर्शाती हैं।',
      pa: 'ਮੱਥੇ ਦੀਆਂ ਚੌਰਸ ਲਕੀਰਾਂ ਚਮੜੀ ਚ ਲਚਕਦਾਰ ਰੇਸ਼ਿਆਂ ਦੀ ਘਾਟ ਦਰਸਾਉਂਦੀਆਂ ਹਨ।',
    },
  },
  {
    id: 'glassy_forehead',
    zone: 'forehead',
    signId: 'fs_silicea_forehead',
    label: {
      en: 'Glassy or waxy-shiny forehead',
      hi: 'कांच या मोम जैसा चमकता माथा',
      pa: 'ਕੱਚ ਜਾਂ ਮੋਮ ਵਾਂਗ ਚਮਕਦਾ ਮੱਥਾ',
    },
    saltWeights: { silicea: 3, 'nat-mur': 1 },
    note: {
      en: 'Non-oily porcelain shine on forehead classically reflects Silicea depletion.',
      hi: 'बिना तेलीयता के कांच जैसी चमक साइलीशिया लवण की कमी का मुख्य संकेत है।',
      pa: 'ਬਿਨਾਂ ਤੇਲ ਦੇ ਕੱਚ ਵਰਗੀ ਚਮਕ ਸਿਲੀਸ਼ੀਆ ਦੀ ਘਾਟ ਦਾ ਮੁੱਖ ਸੰਕੇਤ ਹੈ।',
    },
  },
  {
    id: 'eye_redness',
    zone: 'eyes',
    signId: 'fs_ferr_phos_eyes',
    label: {
      en: 'Redness, heat or strained eyes',
      hi: 'आंखों में लालिमा, जलन या थकान',
      pa: 'ਅੱਖਾਂ ਚ ਲਾਲੀ, ਜਲਨ ਜਾਂ ਥਕਾਵਟ',
    },
    saltWeights: { 'ferr-phos': 3, 'kali-phos': 1 },
    bcCodes: ['BC-11'],
    note: {
      en: 'Red capillary flush around lids/eyes corresponds to acute oxygenation need.',
      hi: 'आंखों व पलकों के आसपास लालिमा ऊतकों में ऑक्सीजन की आवश्यकता दर्शाती है।',
      pa: 'ਅੱਖਾਂ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਲਾਲੀ ਸੈੱਲਾਂ ਚ ਆਕਸੀਜਨ ਦੀ ਲੋੜ ਦਰਸਾਉਂਦੀ ਹੈ।',
    },
  },
  {
    id: 'eye_shadows',
    zone: 'eyes',
    signId: 'fs_kali_phos_eyes',
    label: {
      en: 'Dark shadows under eyes',
      hi: 'आंखों के नीचे गहरे काले/नीले घेरे',
      pa: 'ਅੱਖਾਂ ਦੇ ਹੇਠਾਂ ਗੂੜ੍ਹੇ ਕਾਲੇ/ਨੀਲੇ ਘੇਰੇ',
    },
    saltWeights: { 'ferr-phos': 2.5, 'kali-phos': 2.5 },
    bcCodes: ['BC-16', 'BC-24'],
    note: {
      en: 'Bluish-dark half-moons indicate vascular fatigue, stress, or low iron-phosphate.',
      hi: 'नीले-काले घेरे मानसिक थकान, तनाव व फेरम/काली फॉस की कमी से जुड़े हैं।',
      pa: 'ਨੀਲੇ-ਕਾਲੇ ਘੇਰੇ ਮਾਨਸਿਕ ਥਕਾਵਟ ਤੇ ਫੈਰਮ/ਕਾਲੀ ਫਾਸ ਦੀ ਘਾਟ ਨਾਲ ਜੁੜੇ ਹਨ।',
    },
  },
  {
    id: 'eye_puffiness',
    zone: 'eyes',
    signId: 'fs_nat_mur_lips',
    label: {
      en: 'Puffy or watery eyelids',
      hi: 'पलकों में सूजन या पानी भराव',
      pa: 'ਪਲਕਾਂ ਚ ਸੋਜ ਜਾਂ ਪਾਣੀ ਦਾ ਭਰਾਅ',
    },
    saltWeights: { 'nat-mur': 2.5, 'nat-sulph': 1.5, 'kali-mur': 1 },
    note: {
      en: 'Fluid retention beneath eyes relates to cellular water regulation.',
      hi: 'आंखों के नीचे सूजन कोशिकाओं में तरल संतुलन के असंतुलन का संकेत है।',
      pa: 'ਅੱਖਾਂ ਹੇਠਾਂ ਸੋਜ ਸਰੀਰ ਚ ਪਾਣੀ ਦੇ ਅਸੰਤੁਲਨ ਦਾ ਸੰਕੇਤ ਹੈ।',
    },
  },
  {
    id: 'cheek_flush',
    zone: 'cheeks',
    signId: 'fs_mag_phos_cheeks',
    label: {
      en: 'Red flushed warm cheeks',
      hi: 'गालों पर लालिमा या तमतमाहट',
      pa: 'ਗੱਲ੍ਹਾਂ ਤੇ ਲਾਲੀ ਜਾਂ ਗਰਮਾਹਟ',
    },
    saltWeights: { 'ferr-phos': 2, 'mag-phos': 2.5 },
    bcCodes: ['BC-11'],
    note: {
      en: 'Reddish warm blush over cheeks classically hints at Mag Phos or Ferr Phos need.',
      hi: 'गालों पर गुलाबी-लाल तमतमाहट मैग फॉस या फेरम फॉस की आवश्यकता बताती है।',
      pa: 'ਗੱਲ੍ਹਾਂ ਤੇ ਲਾਲ ਗਰਮਾਹਟ ਮੈਗ ਫਾਸ ਜਾਂ ਫੈਰਮ ਫਾਸ ਦੀ ਲੋੜ ਦੱਸਦੀ ਹੈ।',
    },
  },
  {
    id: 'cheek_pallor',
    zone: 'cheeks',
    signId: 'fs_calc_phos_cheeks',
    label: {
      en: 'Pale, waxy or dull cheeks',
      hi: 'पीले-सफेद, निस्तेज या कमजोर गाल',
      pa: 'ਫਿੱਕੇ, ਮੋਮੀ ਜਾਂ ਕਮਜ਼ੋਰ ਗੱਲ੍ਹਾਂ',
    },
    saltWeights: { 'calc-phos': 3, 'ferr-phos': 1.5 },
    bcCodes: ['BC-1', 'BC-27'],
    note: {
      en: 'Waxy, bloodless pallor reflects nutritional and cellular rebuilding demand.',
      hi: 'मोम जैसी फीकी रंगत कैल्केरिया फॉस की पोषण संबंधी कमी दर्शाती है।',
      pa: 'ਮੋਮ ਵਰਗੀ ਫਿੱਕੀ ਰੰਗਤ ਕੈਲਕੇਰੀਆ ਫਾਸ ਦੀ ਘਾਟ ਦਰਸਾਉਂਦੀ ਹੈ।',
    },
  },
  {
    id: 'oily_tzone',
    zone: 'nose',
    signId: 'fs_nat_phos_nose',
    label: {
      en: 'Oily shine / large pores on nose',
      hi: 'नाक व टी-जोन पर चिकनाई या बड़े रोमछिद्र',
      pa: 'ਨੱਕ ਤੇ ਟੀ-ਜ਼ੋਨ ਤੇ ਚਿਕਨਾਈ/ਖੁੱਲ੍ਹੇ ਰੋਮਛਿਦਰ',
    },
    saltWeights: { 'nat-phos': 3, 'nat-mur': 1 },
    bcCodes: ['BC-25'],
    note: {
      en: 'Fatty/oily sheen on nose wings classically aligns with acid imbalance (Nat Phos).',
      hi: 'नाक के पंखों पर तैलीय चमक अम्ल असंतुलन व नैट्रम फॉस की कमी दर्शाती है।',
      pa: 'ਨੱਕ ਤੇ ਤੇਲੀ ਚਮਕ ਐਸਿਡਿਟੀ ਤੇ ਨੈਟ੍ਰਮ ਫਾਸ ਦੀ ਘਾਟ ਦਾ ਸੰਕੇਤ ਹੈ।',
    },
  },
  {
    id: 'dry_cracked_lips',
    zone: 'lips_mouth',
    signId: 'fs_nat_mur_lips',
    label: {
      en: 'Dry, chapped or peeling lips',
      hi: 'सूखे, फटे या पपड़ीदार होंठ',
      pa: 'ਸੁੱਕੇ, ਫਟੇ ਜਾਂ ਛਿੱਲੇ ਹੋਏ ਬੁੱਲ੍ਹ',
    },
    saltWeights: { 'nat-mur': 3 },
    note: {
      en: 'Chronic dryness or horizontal splits in lips reflect Natrum Muriaticum need.',
      hi: 'होंठों का बार-बार सूखना व फटना शरीर में जल संतुलन (नैट्रम म्यूर) की कमी है।',
      pa: 'ਬੁੱਲ੍ਹਾਂ ਦਾ ਸੁੱਕਣਾ ਤੇ ਫਟਣਾ ਸਰੀਰ ਚ ਪਾਣੀ ਦੇ ਸੰਤੁਲਨ (ਨੈਟ੍ਰਮ ਮਿਊਰ) ਦੀ ਘਾਟ ਹੈ।',
    },
  },
  {
    id: 'mouth_corners',
    zone: 'lips_mouth',
    signId: 'fs_calc_fluor_lips',
    label: {
      en: 'Cracks at mouth corners',
      hi: 'मुख के किनारों पर कटाव या फटना',
      pa: 'ਮੂੰਹ ਦੇ ਕੋਨਿਆਂ ਤੇ ਤਰੇੜਾਂ',
    },
    saltWeights: { 'calc-fluor': 2.5, 'nat-mur': 1 },
    note: {
      en: 'Fissures at the angles of the mouth indicate reduced epithelial elasticity.',
      hi: 'होंठों के कोनों पर दरारें त्वचा के लचीलेपन की कमी (कैल्केरिया फ्लोर) बताती हैं।',
      pa: 'ਮੂੰਹ ਦੇ ਕੋਨਿਆਂ ਚ ਤਰੇੜਾਂ ਚਮੜੀ ਦੀ ਲਚਕ (ਕੈਲਕੇਰੀਆ ਫਲੋਰ) ਦੀ ਘਾਟ ਹਨ।',
    },
  },
  {
    id: 'yellow_tint',
    zone: 'complexion_skin',
    signId: 'fs_nat_sulph_complexion',
    label: {
      en: 'Yellowish or sallow undertone',
      hi: 'त्वचा में हल्का पीलापन या मटमैला रंग',
      pa: 'ਚਮੜੀ ਚ ਹਲਕਾ ਪੀਲਾਪਨ ਜਾਂ ਮੈਲਾ ਰੰਗ',
    },
    saltWeights: { 'nat-sulph': 2.5, 'kali-sulph': 2.5 },
    bcCodes: ['BC-20'],
    note: {
      en: 'Yellowish-brown hue associates with bile sluggishness or skin oxygenation.',
      hi: 'पीलापन लिवर-पित्त संतुलन (नैट्रम सल्फ) व त्वचा ऑक्सीजन (काली सल्फ) से जुड़ा है।',
      pa: 'ਪੀਲਾਪਨ ਲਿਵਰ-ਪਿੱਤ (ਨੈਟ੍ਰਮ ਸਲਫ) ਤੇ ਚਮੜੀ ਦੀ ਆਕਸੀਜਨ (ਕਾਲੀ ਸਲਫ) ਨਾਲ ਜੁੜਿਆ ਹੈ।',
    },
  },
  {
    id: 'acne_blemishes',
    zone: 'complexion_skin',
    signId: 'fs_calc_sulph_complexion',
    label: {
      en: 'Pimples, marks or slow-healing spots',
      hi: 'मुंहासे, दाग-धब्बे या देर से भरने वाले दाने',
      pa: 'ਮੁਹਾਸੇ, ਦਾਗ-ਧੱਬੇ ਜਾਂ ਦੇਰ ਨਾਲ ਠੀਕ ਹੋਣ ਵਾਲੇ ਦਾਣੇ',
    },
    saltWeights: { 'calc-sulph': 3, silicea: 1.5, 'nat-phos': 1 },
    bcCodes: ['BC-20'],
    note: {
      en: 'Persistent blemishes or pus-prone acne align with Calc Sulph purification.',
      hi: 'बार-बार होने वाले मुंहासे व दाग कैल्केरिया सल्फ की शुद्धि आवश्यकता दर्शाते हैं।',
      pa: 'ਵਾਰ-ਵਾਰ ਹੋਣ ਵਾਲੇ ਮੁਹਾਸੇ ਤੇ ਦਾਗ ਕੈਲਕੇਰੀਆ ਸਲਫ ਦੀ ਲੋੜ ਦਰਸਾਉਂਦੇ ਹਨ।',
    },
  },
  {
    id: 'dull_sallow',
    zone: 'complexion_skin',
    signId: 'fs_kali_mur_eyes',
    label: {
      en: 'Milky, hazy or uneven skin tone',
      hi: 'दूधिया-धुंधला या असमान त्वचा रंग',
      pa: 'ਦੁੱਧੀਆ-ਧੁੰਦਲਾ ਜਾਂ ਅਸਮਾਨ ਰੰਗ',
    },
    saltWeights: { 'kali-mur': 2.5, 'kali-sulph': 1.5 },
    bcCodes: ['BC-20'],
    note: {
      en: 'Milky-white veil over complexion relates to sluggish lymphatic clearance.',
      hi: 'त्वचा पर हल्का दूधिया/असमान रंग लसीका व काली म्यूर असंतुलन का संकेत है।',
      pa: 'ਚਮੜੀ ਤੇ ਹਲਕਾ ਦੁੱਧੀਆ/ਅਸਮਾਨ ਰੰਗ ਕਾਲੀ ਮਿਊਰ ਅਸੰਤੁਲਨ ਦਾ ਸੰਕੇਤ ਹੈ।',
    },
  },
];

const ZONE_LABELS: Record<FacialZoneKey, LocalizedString> = {
  forehead: {
    en: 'Forehead & Brow',
    hi: 'माथा व भृकुटि',
    pa: 'ਮੱਥਾ ਤੇ ਭਰਵੱਟੇ',
  },
  eyes: {
    en: 'Eyes & Under-Eye',
    hi: 'नेत्र व आंखों के नीचे',
    pa: 'ਅੱਖਾਂ ਤੇ ਹੇਠਲਾ ਹਿੱਸਾ',
  },
  cheeks: {
    en: 'Cheeks',
    hi: 'गाल व कपोल',
    pa: 'ਗੱਲ੍ਹਾਂ',
  },
  nose: {
    en: 'Nose & T-Zone',
    hi: 'नाक व टी-जोन',
    pa: 'ਨੱਕ ਤੇ ਟੀ-ਜ਼ੋਨ',
  },
  lips_mouth: {
    en: 'Lips & Mouth Corners',
    hi: 'होंठ व मुख के किनारे',
    pa: 'ਬੁੱਲ੍ਹ ਤੇ ਮੂੰਹ ਦੇ ਕੋਨੇ',
  },
  complexion_skin: {
    en: 'Overall Complexion',
    hi: 'समग्र मुख-कांति व त्वचा',
    pa: 'ਕੁੱਲ ਚਿਹਰੇ ਦਾ ਰੰਗ',
  },
};

const SALT_REASON_MAP: Record<string, LocalizedString> = {
  'calc-fluor': {
    en: 'Supports subdermal elasticity, firm skin tone, and healing of corner lip cracks.',
    hi: 'त्वचा की लोच, कसाव व मुख के कोनों की दरारों में सुधार हेतु सहायक।',
    pa: 'ਚਮੜੀ ਦੀ ਲਚਕ, ਕਸਾਵਟ ਤੇ ਮੂੰਹ ਦੇ ਕੋਨਿਆਂ ਦੀਆਂ ਤਰੇੜਾਂ ਲਈ ਸਹਾਇਕ।',
  },
  'calc-phos': {
    en: 'Cellular builder for pale, waxy complexion, fatigue, and nutritional recovery.',
    hi: 'फीकी, मोमी रंगत व शारीरिक-कोशिकीय पोषण पुनर्निर्माण हेतु मुख्य लवण।',
    pa: 'ਫਿੱਕੀ, ਮੋਮੀ ਰੰਗਤ ਤੇ ਸਰੀਰਕ ਪੋਸ਼ਣ ਮੁੜ-ਨਿਰਮਾਣ ਲਈ ਮੁੱਖ ਲੂਣ।',
  },
  'calc-sulph': {
    en: 'Classic blood & skin purifier for slow-healing spots, acne, and blemishes.',
    hi: 'मुंहासों, दाग-धब्बों व देर से ठीक होने वाले दानों की शुद्धि हेतु उपयोगी।',
    pa: 'ਮੁਹਾਸਿਆਂ, ਦਾਗਾਂ ਤੇ ਦੇਰ ਨਾਲ ਠੀਕ ਹੋਣ ਵਾਲੇ ਦਾਣਿਆਂ ਦੀ ਸਫ਼ਾਈ ਲਈ ਉਪਯੋਗੀ।',
  },
  'ferr-phos': {
    en: 'Primary oxygenator for eye redness, vascular heat, and dark fatigue rings.',
    hi: 'आंखों की लालिमा, गर्मी व थकान से बने गहरे घेरों में ऑक्सीजन संतुलन हेतु।',
    pa: 'ਅੱਖਾਂ ਦੀ ਲਾਲੀ, ਗਰਮੀ ਤੇ ਥਕਾਵਟ ਵਾਲੇ ਘੇਰਿਆਂ ਚ ਆਕਸੀਜਨ ਸੰਤੁਲਨ ਲਈ।',
  },
  'kali-mur': {
    en: 'Supports lymphatic clarity for milky, dull, or congested skin tone.',
    hi: 'दूधिया-धुंधली रंगत व जमे हुए विषैले तत्वों की सफाई हेतु सहायक।',
    pa: 'ਦੁੱਧੀਆ-ਧੁੰਦਲੀ ਰੰਗਤ ਤੇ ਸਰੀਰਕ ਸਫ਼ਾਈ ਲਈ ਸਹਾਇਕ।',
  },
  'kali-phos': {
    en: 'Nerve nutrient linked to strained eyes, dark shadows, and mental exhaustion.',
    hi: 'मानसिक थकान, तनाव व आंखों के नीचे बने गहरे घेरों में स्नायु पोषण हेतु।',
    pa: 'ਮਾਨਸਿਕ ਥਕਾਵਟ, ਤਣਾਅ ਤੇ ਅੱਖਾਂ ਹੇਠਲੇ ਘੇਰਿਆਂ ਲਈ ਨਾੜੀ ਪੋਸ਼ਣ।',
  },
  'kali-sulph': {
    en: 'Skin oxygen carrier for yellowish tone, dullness, and uneven scaling.',
    hi: 'हल्के पीलेपन, बेजान त्वचा व असमान रंगत में ऑक्सीजन प्रवाह हेतु।',
    pa: 'ਹਲਕੇ ਪੀਲੇਪਨ, ਬੇਜਾਨ ਚਮੜੀ ਤੇ ਅਸਮਾਨ ਰੰਗਤ ਲਈ ਆਕਸੀਜਨ ਵਾਹਕ।',
  },
  'mag-phos': {
    en: 'Calms flushed warm cheeks and tension-related facial tightness.',
    hi: 'तमतमाते लाल गालों व तनावजन्य खिंचाव को शांत करने हेतु।',
    pa: 'ਲਾਲ ਗਰਮ ਗੱਲ੍ਹਾਂ ਤੇ ਤਣਾਅ ਵਾਲੇ ਖਿੱਚ ਨੂੰ ਸ਼ਾਂਤ ਕਰਨ ਲਈ।',
  },
  'nat-mur': {
    en: 'Regulates tissue hydration for dry chapped lips and puffy watery eyelids.',
    hi: 'सूखे-फटे होंठों व आंखों की सूजन में कोशिकीय जल संतुलन हेतु।',
    pa: 'ਸੁੱਕੇ-ਫਟੇ ਬੁੱਲ੍ਹਾਂ ਤੇ ਅੱਖਾਂ ਦੀ ਸੋਜ ਚ ਪਾਣੀ ਦੇ ਸੰਤੁਲਨ ਲਈ।',
  },
  'nat-phos': {
    en: 'Acid neutralizer aligned with oily T-zone shine, enlarged pores, and acne.',
    hi: 'नाक व टी-जोन की तैलीय चमक तथा अम्लीय असंतुलन हेतु प्रमुख लवण।',
    pa: 'ਨੱਕ ਤੇ ਟੀ-ਜ਼ੋਨ ਦੀ ਤੇਲੀ ਚਮਕ ਅਤੇ ਐਸਿਡਿਟੀ ਸੰਤੁਲਨ ਲਈ ਮੁੱਖ ਲੂਣ।',
  },
  'nat-sulph': {
    en: 'Liver & fluid eliminator for sallow yellowish undertone and facial puffiness.',
    hi: 'पीले-मटमैले रंग व शरीर में अतिरिक्त तरल जमाव के संतुलन हेतु।',
    pa: 'ਪੀਲੇ-ਮੈਲੇ ਰੰਗ ਤੇ ਵਾਧੂ ਪਾਣੀ ਦੇ ਨਿਕਾਸ ਲਈ ਸਹਾਇਕ।',
  },
  silicea: {
    en: 'Connective-tissue fortifier for glassy forehead shine and deep-rooted blemishes.',
    hi: 'कांच जैसे चमकते माथे व गहरे त्वचा ऊतकों की मजबूती हेतु मुख्य लवण।',
    pa: 'ਕੱਚ ਵਾਂਗ ਚਮਕਦੇ ਮੱਥੇ ਤੇ ਚਮੜੀ ਦੀ ਮਜ਼ਬੂਤੀ ਲਈ ਮੁੱਖ ਲੂਣ।',
  },
};

const BC_REASON_MAP: Record<string, LocalizedString> = {
  'BC-1': {
    en: 'Traditional anaemia & pale-weakness supportive bio-combination.',
    hi: 'फीकी रंगत, थकान व रक्त-पोषण हेतु सहायक बायो-कॉम्बिनेशन।',
    pa: 'ਫਿੱਕੀ ਰੰਗਤ, ਥਕਾਵਟ ਤੇ ਖੂਨ ਪੋਸ਼ਣ ਲਈ ਸਹਾਇਕ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ।',
  },
  'BC-11': {
    en: 'Helpful reference when warm flushed face accompanies acute heat or fever.',
    hi: 'चेहरे की गर्मी, लालिमा या शुरुआती बुखार के संदर्भ में उपयोगी।',
    pa: 'ਚਿਹਰੇ ਦੀ ਗਰਮੀ, ਲਾਲੀ ਜਾਂ ਸ਼ੁਰੂਆਤੀ ਬੁਖਾਰ ਦੇ ਸੰਦਰਭ ਚ ਉਪਯੋਗੀ।',
  },
  'BC-16': {
    en: 'Supports nervous exhaustion, sleep strain, and dark fatigued eye shadows.',
    hi: 'मानसिक थकान, अनिद्रा व आंखों के नीचे घेरों में सहायक।',
    pa: 'ਮਾਨਸਿਕ ਥਕਾਵਟ, ਉਨੀਂਦਰਾ ਤੇ ਅੱਖਾਂ ਹੇਠਲੇ ਘੇਰਿਆਂ ਚ ਸਹਾਇਕ।',
  },
  'BC-20': {
    en: 'Classic skin wellness formula for blemishes, unevenness, lines, and acne.',
    hi: 'मुंहासे, दाग, झुर्रियों व त्वचा के स्वास्थ्य हेतु प्रसिद्ध बायो-कॉम्बिनेशन।',
    pa: 'ਮੁਹਾਸੇ, ਦਾਗ, ਝੁਰੜੀਆਂ ਤੇ ਚਮੜੀ ਦੀ ਸਿਹਤ ਲਈ ਪ੍ਰਸਿੱਧ ਕੰਬੀਨੇਸ਼ਨ।',
  },
  'BC-24': {
    en: 'Nerve & brain vitality tonic supporting restful facial freshness.',
    hi: 'मस्तिष्क व स्नायु ऊर्जा के लिए सहायक टॉनिक।',
    pa: 'ਦਿਮਾਗ ਤੇ ਨਾੜੀਆਂ ਦੀ ਤਾਕਤ ਲਈ ਸਹਾਇਕ ਟਾਨਿਕ।',
  },
  'BC-25': {
    en: 'Aligns with acidity & digestive load linked to oily T-zone shine.',
    hi: 'एसिडिटी व पाचन भार से जुड़ी तैलीय त्वचा के लिए उपयुक्त।',
    pa: 'ਐਸਿਡਿਟੀ ਤੇ ਪਾਚਨ ਨਾਲ ਜੁੜੀ ਤੇਲੀ ਚਮੜੀ ਲਈ ਢੁਕਵਾਂ।',
  },
  'BC-27': {
    en: 'Supports general vitality and convalescent recovery for tired complexion.',
    hi: 'सामान्य कमजोरी व थकी हुई रंगत की ताजगी हेतु सहायक।',
    pa: 'ਆਮ ਕਮਜ਼ੋਰੀ ਤੇ ਥੱਕੀ ਹੋਈ ਰੰਗਤ ਦੀ ਤਾਜ਼ਗੀ ਲਈ ਸਹਾਇਕ।',
  },
};

function measureBox(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  box: { x: number; y: number; w: number; h: number }
) {
  const x0 = Math.max(0, Math.floor(box.x * width));
  const y0 = Math.max(0, Math.floor(box.y * height));
  const x1 = Math.min(width - 1, Math.floor((box.x + box.w) * width));
  const y1 = Math.min(height - 1, Math.floor((box.y + box.h) * height));

  let rSum = 0;
  let gSum = 0;
  let bSum = 0;
  let lumSum = 0;
  let gradSum = 0;
  let gradCount = 0;
  let highPixels = 0;
  let count = 0;

  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const sat = Math.max(r, g, b) - Math.min(r, g, b);

      rSum += r;
      gSum += g;
      bSum += b;
      lumSum += lum;

      if (lum > 188 && sat < 65) {
        highPixels++;
      }

      if (x < x1 && y < y1) {
        const rightIdx = (y * width + (x + 1)) * 4;
        const downIdx = ((y + 1) * width + x) * 4;
        const rLum =
          0.299 * data[rightIdx] +
          0.587 * data[rightIdx + 1] +
          0.114 * data[rightIdx + 2];
        const dLum =
          0.299 * data[downIdx] +
          0.587 * data[downIdx + 1] +
          0.114 * data[downIdx + 2];
        gradSum += Math.abs(lum - rLum) + Math.abs(lum - dLum);
        gradCount++;
      }

      count++;
    }
  }

  const safeCount = Math.max(1, count);
  const avgR = rSum / safeCount;
  const avgG = gSum / safeCount;
  const avgB = bSum / safeCount;
  const avgLum = lumSum / safeCount;

  return {
    avgR,
    avgG,
    avgB,
    avgLum,
    redness: avgR - (avgG + avgB) / 2,
    yellowness: (avgR + avgG) / 2 - avgB,
    shineRatio: highPixels / safeCount,
    textureVariance: gradSum / Math.max(1, gradCount),
  };
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not decode image file.'));
    img.src = src;
  });
}

export async function createNormalizedFaceDataUrl(
  fileOrDataUrl: File | string,
  maxWidth = 640
): Promise<string> {
  const rawUrl =
    typeof fileOrDataUrl === 'string'
      ? fileOrDataUrl
      : await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error('Failed to read image.'));
          reader.readAsDataURL(fileOrDataUrl);
        });

  const img = await loadImageElement(rawUrl);
  const ratio = img.width > maxWidth ? maxWidth / img.width : 1;
  const w = Math.max(1, Math.round(img.width * ratio));
  const h = Math.max(1, Math.round(img.height * ratio));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return rawUrl;
  ctx.drawImage(img, 0, 0, w, h);
  return canvas.toDataURL('image/jpeg', 0.86);
}

export async function createCompressedThumbnail(
  dataUrl: string,
  maxWidth = 140
): Promise<string> {
  const img = await loadImageElement(dataUrl);
  const ratio = img.width > maxWidth ? maxWidth / img.width : 1;
  const w = Math.max(1, Math.round(img.width * ratio));
  const h = Math.max(1, Math.round(img.height * ratio));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  ctx.drawImage(img, 0, 0, w, h);
  return canvas.toDataURL('image/jpeg', 0.65);
}

export async function analyzeFaceImageOffline(dataUrl: string): Promise<{
  metrics: FacialZoneMetrics[];
  lighting: FaceLightingQuality;
  suggestedChips: FaceSignChipId[];
}> {
  const img = await loadImageElement(dataUrl);

  // Center-crop / cover into a portrait 320x400 analysis grid aligned with oval face guide
  const targetW = 320;
  const targetH = 400;
  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    throw new Error('Canvas context unavailable on this browser.');
  }

  const srcAspect = img.width / Math.max(1, img.height);
  const dstAspect = targetW / targetH;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;

  if (srcAspect > dstAspect) {
    sw = img.height * dstAspect;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / dstAspect;
    sy = (img.height - sh) / 2;
  }

  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);
  const { data } = ctx.getImageData(0, 0, targetW, targetH);

  // Measure background edges for backlit detection
  const topLeft = measureBox(data, targetW, targetH, { x: 0.02, y: 0.02, w: 0.16, h: 0.16 });
  const topRight = measureBox(data, targetW, targetH, { x: 0.82, y: 0.02, w: 0.16, h: 0.16 });
  const bgLum = (topLeft.avgLum + topRight.avgLum) / 2;

  const foreheadRaw = measureBox(data, targetW, targetH, { x: 0.25, y: 0.14, w: 0.50, h: 0.17 });
  const leftEyeRaw = measureBox(data, targetW, targetH, { x: 0.22, y: 0.36, w: 0.22, h: 0.12 });
  const rightEyeRaw = measureBox(data, targetW, targetH, { x: 0.56, y: 0.36, w: 0.22, h: 0.12 });
  const leftCheekRaw = measureBox(data, targetW, targetH, { x: 0.19, y: 0.50, w: 0.21, h: 0.16 });
  const rightCheekRaw = measureBox(data, targetW, targetH, { x: 0.60, y: 0.50, w: 0.21, h: 0.16 });
  const noseRaw = measureBox(data, targetW, targetH, { x: 0.40, y: 0.38, w: 0.20, h: 0.24 });
  const lipsRaw = measureBox(data, targetW, targetH, { x: 0.35, y: 0.67, w: 0.30, h: 0.12 });
  const chinRaw = measureBox(data, targetW, targetH, { x: 0.34, y: 0.79, w: 0.32, h: 0.11 });

  const eyesLum = (leftEyeRaw.avgLum + rightEyeRaw.avgLum) / 2;
  const eyesRed = (leftEyeRaw.redness + rightEyeRaw.redness) / 2;
  const eyesYellow = (leftEyeRaw.yellowness + rightEyeRaw.yellowness) / 2;
  const eyesShine = (leftEyeRaw.shineRatio + rightEyeRaw.shineRatio) / 2;
  const eyesTex = (leftEyeRaw.textureVariance + rightEyeRaw.textureVariance) / 2;

  const cheeksLum = (leftCheekRaw.avgLum + rightCheekRaw.avgLum) / 2;
  const cheeksRed = (leftCheekRaw.redness + rightCheekRaw.redness) / 2;
  const cheeksYellow = (leftCheekRaw.yellowness + rightCheekRaw.yellowness) / 2;
  const cheeksShine = (leftCheekRaw.shineRatio + rightCheekRaw.shineRatio) / 2;
  const cheeksTex = (leftCheekRaw.textureVariance + rightCheekRaw.textureVariance) / 2;

  const faceMeanLum = (foreheadRaw.avgLum + cheeksLum + noseRaw.avgLum + chinRaw.avgLum) / 4;
  const faceMeanRed = (foreheadRaw.redness + cheeksRed + chinRaw.redness) / 3;
  const faceMeanYellow = (foreheadRaw.yellowness + cheeksYellow + chinRaw.yellowness) / 3;

  // Lighting quality assessment
  let lighting: FaceLightingQuality;
  if (faceMeanLum < 68) {
    lighting = {
      status: 'dark',
      avgLuminance: Math.round(faceMeanLum),
      message: {
        en: 'Photo lighting is dim. Results use relative contrast — natural daylight gives better clarity.',
        hi: 'फोटो में रोशनी कम है। बेहतर पहचान के लिए दिन की प्राकृतिक रोशनी में स्पष्ट फोटो लें।',
        pa: 'ਫੋਟੋ ਚ ਰੋਸ਼ਨੀ ਘੱਟ ਹੈ। ਵਧੀਆ ਨਤੀਜਿਆਂ ਲਈ ਦਿਨ ਦੀ ਕੁਦਰਤੀ ਰੋਸ਼ਨੀ ਚ ਸਾਫ਼ ਫੋਟੋ ਲਓ।',
      },
    };
  } else if (faceMeanLum > 224) {
    lighting = {
      status: 'bright',
      avgLuminance: Math.round(faceMeanLum),
      message: {
        en: 'Photo is slightly overexposed. Please confirm visual signs below for accuracy.',
        hi: 'फोटो में रोशनी थोड़ी तेज है। सटीकता के लिए नीचे दिख रहे लक्षणों की पुष्टि करें।',
        pa: 'ਫੋਟੋ ਚ ਰੋਸ਼ਨੀ ਥੋੜ੍ਹੀ ਤੇਜ਼ ਹੈ। ਸਟੀਕਤਾ ਲਈ ਹੇਠਾਂ ਲੱਛਣਾਂ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।',
      },
    };
  } else if (bgLum - faceMeanLum > 42) {
    lighting = {
      status: 'backlit',
      avgLuminance: Math.round(faceMeanLum),
      message: {
        en: 'Strong background light detected. Stand facing a window for truer skin undertones.',
        hi: 'पीछे से तेज रोशनी आ रही है। चेहरे की सही रंगत हेतु रोशनी की ओर मुख करके फोटो लें।',
        pa: 'ਪਿੱਛੋਂ ਤੇਜ਼ ਰੋਸ਼ਨੀ ਆ ਰਹੀ ਹੈ। ਸਹੀ ਰੰਗਤ ਲਈ ਰੋਸ਼ਨੀ ਵੱਲ ਮੂੰਹ ਕਰਕੇ ਫੋਟੋ ਲਓ।',
      },
    };
  } else {
    lighting = {
      status: 'good',
      avgLuminance: Math.round(faceMeanLum),
      message: {
        en: 'Balanced daylight detected — optical zone scan completed cleanly.',
        hi: 'संतुलित रोशनी मिली — सभी ६ मुखमंडलों का ऑप्टिकल स्कैन पूर्ण हुआ।',
        pa: 'ਸੰਤੁਲਿਤ ਰੋਸ਼ਨੀ ਮਿਲੀ — ਸਾਰੇ 6 ਚਿਹਰਾ ਖੇਤਰਾਂ ਦਾ ਸਕੈਨ ਪੂਰਾ ਹੋਇਆ।',
      },
    };
  }

  const eyeShadowContrast = Math.max(0, cheeksLum - eyesLum);

  const metrics: FacialZoneMetrics[] = [
    {
      zone: 'forehead',
      avgLuminance: Math.round(foreheadRaw.avgLum),
      rednessIndex: Number((foreheadRaw.redness - faceMeanRed).toFixed(1)),
      yellowIndex: Number((foreheadRaw.yellowness - faceMeanYellow).toFixed(1)),
      shineRatio: Number(foreheadRaw.shineRatio.toFixed(3)),
      textureVariance: Number(foreheadRaw.textureVariance.toFixed(1)),
      shadowContrast: 0,
    },
    {
      zone: 'eyes',
      avgLuminance: Math.round(eyesLum),
      rednessIndex: Number((eyesRed - faceMeanRed).toFixed(1)),
      yellowIndex: Number((eyesYellow - faceMeanYellow).toFixed(1)),
      shineRatio: Number(eyesShine.toFixed(3)),
      textureVariance: Number(eyesTex.toFixed(1)),
      shadowContrast: Number(eyeShadowContrast.toFixed(1)),
    },
    {
      zone: 'cheeks',
      avgLuminance: Math.round(cheeksLum),
      rednessIndex: Number((cheeksRed - faceMeanRed).toFixed(1)),
      yellowIndex: Number((cheeksYellow - faceMeanYellow).toFixed(1)),
      shineRatio: Number(cheeksShine.toFixed(3)),
      textureVariance: Number(cheeksTex.toFixed(1)),
      shadowContrast: 0,
    },
    {
      zone: 'nose',
      avgLuminance: Math.round(noseRaw.avgLum),
      rednessIndex: Number((noseRaw.redness - faceMeanRed).toFixed(1)),
      yellowIndex: Number((noseRaw.yellowness - faceMeanYellow).toFixed(1)),
      shineRatio: Number(noseRaw.shineRatio.toFixed(3)),
      textureVariance: Number(noseRaw.textureVariance.toFixed(1)),
      shadowContrast: 0,
    },
    {
      zone: 'lips_mouth',
      avgLuminance: Math.round(lipsRaw.avgLum),
      rednessIndex: Number((lipsRaw.redness - faceMeanRed).toFixed(1)),
      yellowIndex: Number((lipsRaw.yellowness - faceMeanYellow).toFixed(1)),
      shineRatio: Number(lipsRaw.shineRatio.toFixed(3)),
      textureVariance: Number(lipsRaw.textureVariance.toFixed(1)),
      shadowContrast: Number(Math.max(0, cheeksLum - lipsRaw.avgLum).toFixed(1)),
    },
    {
      zone: 'complexion_skin',
      avgLuminance: Math.round(faceMeanLum),
      rednessIndex: Number(faceMeanRed.toFixed(1)),
      yellowIndex: Number(faceMeanYellow.toFixed(1)),
      shineRatio: Number(((foreheadRaw.shineRatio + noseRaw.shineRatio) / 2).toFixed(3)),
      textureVariance: Number(((cheeksTex + foreheadRaw.textureVariance) / 2).toFixed(1)),
      shadowContrast: Number(eyeShadowContrast.toFixed(1)),
    },
  ];

  // Derive honest candidate sign suggestions from relative optical metrics
  const suggested = new Set<FaceSignChipId>();

  if (foreheadRaw.shineRatio >= 0.14) {
    suggested.add('glassy_forehead');
  }
  if (foreheadRaw.textureVariance >= 11.5) {
    suggested.add('forehead_lines');
  }
  if (eyeShadowContrast >= 14) {
    suggested.add('eye_shadows');
  }
  if (eyesRed - faceMeanRed >= 5.5) {
    suggested.add('eye_redness');
  }
  if (cheeksRed - faceMeanRed >= 4.5) {
    suggested.add('cheek_flush');
  } else if (cheeksRed < 18 && faceMeanLum > 120) {
    suggested.add('cheek_pallor');
  }
  if (noseRaw.shineRatio >= 0.12 || noseRaw.avgLum - cheeksLum >= 16) {
    suggested.add('oily_tzone');
  }
  if (lipsRaw.textureVariance >= 14.5 || lipsRaw.redness - faceMeanRed < 10) {
    suggested.add('dry_cracked_lips');
  }
  if (faceMeanYellow >= 32 && cheeksRed < 28) {
    suggested.add('yellow_tint');
  }
  if (cheeksTex >= 13.5) {
    suggested.add('acne_blemishes');
  }

  // Keep suggested signs strictly evidence-based (empty array is valid under flat lighting)
  return {
    metrics,
    lighting,
    suggestedChips: Array.from(suggested),
  };
}

export function buildFaceDiagnosisReport(
  metrics: FacialZoneMetrics[],
  lighting: FaceLightingQuality,
  activeChipIds: FaceSignChipId[],
  engine: 'offline' | 'ai' = 'offline'
): FaceDiagnosisReport {
  const saltScores: Record<string, { score: number; zones: Set<FacialZoneKey> }> = {};
  const bcScores: Record<string, number> = {};

  const activeChips = FACE_SIGN_CHIPS.filter((c) => activeChipIds.includes(c.id));

  for (const chip of activeChips) {
    for (const [saltId, weight] of Object.entries(chip.saltWeights)) {
      if (!saltScores[saltId]) {
        saltScores[saltId] = { score: 0, zones: new Set() };
      }
      saltScores[saltId].score += weight;
      saltScores[saltId].zones.add(chip.zone);
    }
    if (chip.bcCodes) {
      for (const code of chip.bcCodes) {
        bcScores[code] = (bcScores[code] || 0) + 1;
      }
    }
  }

  // Strictly evidence-based: never fabricate default salts when 0 signs are confirmed
  if (activeChips.length === 0) {
    const zoneKeysEmpty: FacialZoneKey[] = [
      'forehead',
      'eyes',
      'cheeks',
      'nose',
      'lips_mouth',
      'complexion_skin',
    ];
    return {
      engine,
      analyzedAt: new Date().toISOString(),
      lighting,
      summary: {
        en: 'No prominent facial deficiency sign is confirmed yet. Please review your face in natural daylight and tap any clearly visible signs below to generate an evidence-based tissue salt match.',
        hi: 'अभी कोई प्रमुख मुखाकृति कमी संकेत पुष्ट नहीं हुआ है। कृपया प्राकृतिक रोशनी में दर्पण देखकर जो संकेत स्पष्ट दिखें, उन्हें नीचे चुनें—बिना पुष्ट संकेत के कोई भी दवा अनुमानित रूप से नहीं दिखाई जाएगी।',
        pa: 'ਹਾਲੇ ਕੋਈ ਪ੍ਰਮੁੱਖ ਚਿਹਰਾ ਘਾਟ ਸੰਕੇਤ ਪੁਸ਼ਟ ਨਹੀਂ ਹੋਇਆ। ਕਿਰਪਾ ਕਰਕੇ ਕੁਦਰਤੀ ਰੋਸ਼ਨੀ ਵਿੱਚ ਜੋ ਸੰਕੇਤ ਸਾਫ਼ ਦਿਸਣ, ਉਨ੍ਹਾਂ ਨੂੰ ਹੇਠਾਂ ਚੁਣੋ—ਬਿਨਾਂ ਸਬੂਤ ਦੇ ਕੋਈ ਦਵਾਈ ਨਹੀਂ ਦਿਖਾਈ ਜਾਵੇਗੀ।',
      },
      detectedChipIds: [],
      topSalts: [],
      bioCombinations: [],
      zoneRows: zoneKeysEmpty.map((zone) => {
        const m = metrics.find((x) => x.zone === zone);
        const lumText = m ? `${m.avgLuminance}` : '—';
        const shinePct = m ? `${Math.round(m.shineRatio * 100)}%` : '—';
        return {
          zone,
          label: ZONE_LABELS[zone],
          metricSummary: m
            ? {
                en: `Brightness ${lumText} · Shine ${shinePct}${zone === 'eyes' ? ` · Shadow Δ${m.shadowContrast}` : ''}`,
                hi: `चमक ${lumText} · शाइन ${shinePct}${zone === 'eyes' ? ` · छाया अंतर ${m.shadowContrast}` : ''}`,
                pa: `ਰੋਸ਼ਨੀ ${lumText} · ਚਮਕ ${shinePct}${zone === 'eyes' ? ` · ਛਾਂ ਅੰਤਰ ${m.shadowContrast}` : ''}`,
              }
            : { en: 'Visual verification zone', hi: 'प्रत्यक्ष पुष्टि क्षेत्र', pa: 'ਸਿੱਧੀ ਪੁਸ਼ਟੀ ਖੇਤਰ' },
          observedCue: {
            en: 'Not confirmed — select visible signs below if present',
            hi: 'पुष्टि नहीं — यदि संकेत दिखे तो नीचे से चुनें',
            pa: 'ਪੁਸ਼ਟੀ ਨਹੀਂ — ਜੇ ਸੰਕੇਤ ਦਿਸੇ ਤਾਂ ਹੇਠਾਂ ਚੁਣੋ',
          },
          matchedSaltId: '',
          confidence: 'mild',
          tissueNote: {
            en: 'Lighting and camera sensors cannot confirm subtle skin signs automatically.',
            hi: 'रोशनी व कैमरा सेंसर सूक्ष्म त्वचा संकेतों की स्वतः पुष्टि नहीं कर सकते।',
            pa: 'ਰੋਸ਼ਨੀ ਤੇ ਕੈਮਰਾ ਸੂਖਮ ਨਿਸ਼ਾਨਾਂ ਦੀ ਖੁਦ ਪੁਸ਼ਟੀ ਨਹੀਂ ਕਰ ਸਕਦੇ।',
          },
        };
      }),
      potencyGuidance: {
        en: 'Select at least 1 confirmed facial sign above to view Dr. Schüssler potency guidance.',
        hi: 'क्षमता व सेवन संदर्भ देखने हेतु कृपया ऊपर कम से कम १ स्पष्ट मुखाकृति संकेत चुनें।',
        pa: 'ਖੁਰਾਕ ਜਾਣਕਾਰੀ ਲਈ ਘੱਟੋ-ਘੱਟ 1 ਸਪੱਸ਼ਟ ਚਿਹਰਾ ਸੰਕੇਤ ਚੁਣੋ।',
      },
      dietLifestyleTips: {
        en: ['Retake your portrait in soft natural daylight facing a window without filters.'],
        hi: ['बिना फिल्टर के खिड़की के पास दिन की प्राकृतिक रोशनी में स्पष्ट फोटो लें।'],
        pa: ['ਬਿਨਾਂ ਫਿਲਟਰ ਦੇ ਕੁਦਰਤੀ ਰੋਸ਼ਨੀ ਵਿੱਚ ਸਾਫ਼ ਫੋਟੋ ਲਓ।'],
      },
      pediatricSafety: {
        en: 'Pediatric Safety: Never give dry tablets directly to infants or toddlers (0–5 yrs). Always dissolve completely in clean lukewarm water under practitioner guidance.',
        hi: 'शिशु सुरक्षा चेतावनी: छोटे बच्चों (0–5 वर्ष) को कभी भी सूखी गोली सीधे न दें। हमेशा उबालकर ठंडे किए स्वच्छ पानी में घोलकर चिकित्सक की देखरेख में ही दें।',
        pa: 'ਬਾਲ ਸੁਰੱਖਿਆ: ਛੋਟੇ ਬੱਚਿਆਂ (0–5 ਸਾਲ) ਨੂੰ ਸੁੱਕੀ ਗੋਲੀ ਸਿੱਧੀ ਨਾ ਦਿਓ। ਹਮੇਸ਼ਾ ਸਾਫ਼ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਹੀ ਦਿਓ।',
      },
      medicalDisclaimer: {
        en: 'Educational wellness reference only — optical pixel checks cannot medically diagnose disease. Consult a qualified doctor for persistent or severe symptoms.',
        hi: 'केवल शैक्षणिक स्वास्थ्य संदर्भ — फोटो विश्लेषण चिकित्सा निदान नहीं है। गंभीर या लगातार लक्षणों हेतु योग्य चिकित्सक से परामर्श लें।',
        pa: 'ਸਿਰਫ਼ ਵਿਦਿਅਕ ਸਿਹਤ ਜਾਣਕਾਰੀ — ਫੋਟੋ ਜਾਂਚ ਡਾਕਟਰੀ ਨਿਦਾਨ ਨਹੀਂ ਹੈ। ਗੰਭੀਰ ਲੱਛਣਾਂ ਲਈ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।',
      },
      zoneMetrics: metrics,
    };
  }

  const rankedSalts = Object.entries(saltScores)
    .sort((a, b) => b[1].score - a[1].score)
    .slice(0, 4);

  const topSalts: FaceDiagnosisSaltMatch[] = rankedSalts.map(([saltId, data], idx) => ({
    saltId,
    role: idx < 2 ? 'primary' : 'supportive',
    score: Number(data.score.toFixed(1)),
    matchedZones: Array.from(data.zones),
    reason:
      SALT_REASON_MAP[saltId] || {
        en: 'Matched from your confirmed classical facial signs.',
        hi: 'आपके द्वारा पुष्ट किए गए मुखाकृति संकेतों के आधार पर मेल।',
        pa: 'ਤੁਹਾਡੇ ਵੱਲੋਂ ਪੁਸ਼ਟ ਕੀਤੇ ਚਿਹਰੇ ਦੇ ਸੰਕੇਤਾਂ ਦੇ ਅਧਾਰ ਤੇ ਮੇਲ।',
      },
  }));

  const rankedBCs = Object.entries(bcScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2);

  const bioCombinations: FaceDiagnosisBCMatch[] = rankedBCs.map(([code]) => ({
    code,
    reason:
      BC_REASON_MAP[code] || {
        en: 'Supportive classical Bio-Combination aligned with selected signs.',
        hi: 'चयनित लक्षणों के अनुरूप सहायक बायो-कॉम्बिनेशन।',
        pa: 'ਚੁਣੇ ਗਏ ਲੱਛਣਾਂ ਦੇ ਅਨੁਕੂਲ ਸਹਾਇਕ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ।',
      },
  }));

  if (bioCombinations.length === 0 && topSalts.some((s) => ['calc-sulph', 'kali-sulph', 'silicea', 'calc-fluor'].includes(s.saltId))) {
    bioCombinations.push({ code: 'BC-20', reason: BC_REASON_MAP['BC-20'] });
  }

  const zoneKeys: FacialZoneKey[] = [
    'forehead',
    'eyes',
    'cheeks',
    'nose',
    'lips_mouth',
    'complexion_skin',
  ];

  const defaultZoneSalt: Record<FacialZoneKey, string> = {
    forehead: 'silicea',
    eyes: 'ferr-phos',
    cheeks: 'calc-phos',
    nose: 'nat-phos',
    lips_mouth: 'nat-mur',
    complexion_skin: 'kali-sulph',
  };

  const zoneRows: FaceZoneDiagnosisRow[] = zoneKeys.map((zone) => {
    const m = metrics.find((x) => x.zone === zone);
    const matchedChips = activeChips.filter((c) => c.zone === zone);
    const primaryChip = matchedChips[0];
    const matchedSaltId = primaryChip
      ? Object.entries(primaryChip.saltWeights).sort((a, b) => b[1] - a[1])[0][0]
      : defaultZoneSalt[zone];

    const lumText = m ? `${m.avgLuminance}` : '—';
    const shinePct = m ? `${Math.round(m.shineRatio * 100)}%` : '—';

    return {
      zone,
      label: ZONE_LABELS[zone],
      metricSummary: m
        ? {
            en: `Brightness ${lumText} · Shine ${shinePct}${zone === 'eyes' ? ` · Shadow Δ${m.shadowContrast}` : ''}`,
            hi: `चमक ${lumText} · शाइन ${shinePct}${zone === 'eyes' ? ` · छाया अंतर ${m.shadowContrast}` : ''}`,
            pa: `ਰੋਸ਼ਨੀ ${lumText} · ਚਮਕ ${shinePct}${zone === 'eyes' ? ` · ਛਾਂ ਅੰਤਰ ${m.shadowContrast}` : ''}`,
          }
        : {
            en: 'Visual verification zone',
            hi: 'प्रत्यक्ष पुष्टि क्षेत्र',
            pa: 'ਸਿੱਧੀ ਪੁਸ਼ਟੀ ਖੇਤਰ',
          },
      observedCue: primaryChip
        ? primaryChip.label
        : {
            en: 'Balanced tone — no prominent deficiency sign selected',
            hi: 'संतुलित स्थिति — कोई प्रमुख कमी का संकेत चयनित नहीं',
            pa: 'ਸੰਤੁਲਿਤ ਹਾਲਤ — ਕੋਈ ਪ੍ਰਮੁੱਖ ਘਾਟ ਦਾ ਸੰਕੇਤ ਚੁਣਿਆ ਨਹੀਂ',
          },
      matchedSaltId,
      matchedSignId: primaryChip?.signId,
      confidence:
        matchedChips.length >= 2
          ? 'strong'
          : matchedChips.length === 1
          ? 'moderate'
          : 'mild',
      tissueNote: primaryChip
        ? primaryChip.note
        : {
            en: 'Maintain hydration, restful sleep, and natural sunlight balance.',
            hi: 'पर्याप्त जल, संतुलित आहार व अच्छी नींद बनाए रखें।',
            pa: 'ਲੋੜੀਂਦਾ ਪਾਣੀ, ਸੰਤੁਲਿਤ ਖੁਰਾਕ ਅਤੇ ਚੰਗੀ ਨੀਂਦ ਬਣਾਈ ਰੱਖੋ।',
          },
    };
  });

  const primarySaltIds = topSalts.filter((s) => s.role === 'primary').map((s) => s.saltId);
  const primaryNamesEn = primarySaltIds.map((id) => formatSaltLabel(id, 'en')).join(' & ');
  const primaryNamesHi = primarySaltIds.map((id) => formatSaltLabel(id, 'hi')).join(' एवं ');
  const primaryNamesPa = primarySaltIds.map((id) => formatSaltLabel(id, 'pa')).join(' ਅਤੇ ');

  return {
    engine,
    analyzedAt: new Date().toISOString(),
    lighting,
    summary: {
      en: `Based on ${activeChips.length} active facial indicator(s), your profile highlights ${primaryNamesEn || 'constitutional balance'} for further study in Pothi Patra.`,
      hi: `${activeChips.length} सक्रिय मुखाकृति संकेतों के आधार पर आपका विवरण मुख्य रूप से ${primaryNamesHi || 'संतुलन'} की ओर संकेत करता है।`,
      pa: `${activeChips.length} ਸਰਗਰਮ ਚਿਹਰਾ ਸੰਕੇਤਾਂ ਦੇ ਅਧਾਰ ਤੇ ਤੁਹਾਡਾ ਵੇਰਵਾ ਮੁੱਖ ਤੌਰ ਤੇ ${primaryNamesPa || 'ਸੰਤੁਲਨ'} ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ।`,
    },
    detectedChipIds: activeChipIds,
    topSalts,
    bioCombinations,
    zoneRows,
    potencyGuidance: {
      en: 'Classical reference: 6X is most commonly used for gentle daily tissue-salt balance (e.g., 4 tablets dissolved slowly in the mouth or warm water, 2–3 times daily). Confirm exact potency and schedule with a qualified homeopath.',
      hi: 'पारंपरिक संदर्भ: सामान्य दैनिक लवण संतुलन हेतु 6X क्षमता प्रचलित है (जैसे 4 गोलियां गुनगुने पानी में या मुंह में घोलकर दिन में 2–3 बार)। सटीक मात्रा हेतु योग्य होम्योपैथ से परामर्श लें।',
      pa: 'ਰਵਾਇਤੀ ਜਾਣਕਾਰੀ: ਰੋਜ਼ਾਨਾ ਸੰਤੁਲਨ ਲਈ 6X ਸ਼ਕਤੀ ਆਮ ਵਰਤੀ ਜਾਂਦੀ ਹੈ (ਜਿਵੇਂ 4 ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਚ ਜਾਂ ਮੂੰਹ ਚ ਘੋਲ ਕੇ ਦਿਨ ਚ 2–3 ਵਾਰ)। ਸਹੀ ਖੁਰਾਕ ਲਈ ਯੋਗ ਹੋਮਿਓਪੈਥ ਦੀ ਸਲਾਹ ਲਓ।',
    },
    dietLifestyleTips: {
      en: [
        'Drink warm water steadily through the day to support cellular mineral transport.',
        'Include seasonal leafy greens, soaked almonds/seeds, and fresh fruits.',
        'Reduce excessive late-night screen glare, fried foods, and strong caffeine.',
      ],
      hi: [
        'कोशिकाओं में खनिज संतुलन हेतु दिन भर पर्याप्त गुनगुना पानी पिएं।',
        'आहार में मौसमी हरी सब्जियां, अंकुरित अन्न, भीगे बादाम व ताजे फल शामिल करें।',
        'देर रात स्क्रीन उपयोग, अत्यधिक तला-भुना व तेज चाय-कॉफी कम करें।',
      ],
      pa: [
        'ਸੈੱਲਾਂ ਚ ਖਣਿਜ ਸੰਤੁਲਨ ਲਈ ਦਿਨ ਭਰ ਲੋੜੀਂਦਾ ਕੋਸਾ ਪਾਣੀ ਪੀਓ।',
        'ਖੁਰਾਕ ਚ ਮੌਸਮੀ ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ, ਭਿੱਜੇ ਬਦਾਮ ਅਤੇ ਤਾਜ਼ੇ ਫਲ ਸ਼ਾਮਲ ਕਰੋ।',
        'ਦੇਰ ਰਾਤ ਸਕ੍ਰੀਨ, ਜ਼ਿਆਦਾ ਤਲਿਆ ਖਾਣਾ ਅਤੇ ਤੇਜ਼ ਚਾਹ-ਕੌਫੀ ਘਟਾਓ।',
      ],
    },
    pediatricSafety: {
      en: 'Pediatric Safety: Never give dry tablets directly to infants or toddlers (0–5 yrs) due to choking risk. Dissolve completely in boiled, cooled water under practitioner supervision.',
      hi: 'शिशु सुरक्षा चेतावनी: छोटे बच्चों (0–5 वर्ष) को कभी भी सूखी गोली सीधे न दें। हमेशा उबालकर ठंडे किए गए स्वच्छ पानी में पूर्णतः घोलकर चिकित्सक की देखरेख में ही दें।',
      pa: 'ਬੱਚਿਆਂ ਦੀ ਸੁਰੱਖਿਆ: ਛੋਟੇ ਬੱਚਿਆਂ (0–5 ਸਾਲ) ਨੂੰ ਸੁੱਕੀ ਗੋਲੀ ਸਿੱਧੀ ਨਾ ਦਿਓ। ਹਮੇਸ਼ਾ ਉਬਾਲ ਕੇ ਠੰਢੇ ਕੀਤੇ ਪਾਣੀ ਚ ਪੂਰੀ ਤਰ੍ਹਾਂ ਘੋਲ ਕੇ ਹੀ ਮਾਹਿਰ ਦੀ ਸਲਾਹ ਨਾਲ ਦਿਓ।',
    },
    medicalDisclaimer: {
      en: 'Educational wellness reference only — optical pixel checks cannot medically diagnose disease. Consult a qualified physician or homeopath for persistent, severe, or skin-infection symptoms.',
      hi: 'यह केवल शैक्षणिक स्वास्थ्य संदर्भ है — फोटो विश्लेषण चिकित्सा निदान नहीं है। गंभीर या लगातार बने रहने वाले लक्षणों हेतु योग्य चिकित्सक से परामर्श अवश्य लें।',
      pa: 'ਇਹ ਸਿਰਫ਼ ਵਿਦਿਅਕ ਸਿਹਤ ਜਾਣਕਾਰੀ ਹੈ — ਫੋਟੋ ਵਿਸ਼ਲੇਸ਼ਣ ਡਾਕਟਰੀ ਨਿਦਾਨ ਨਹੀਂ ਹੈ। ਗੰਭੀਰ ਲੱਛਣਾਂ ਲਈ ਹਮੇਸ਼ਾ ਯੋਗ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।',
    },
    zoneMetrics: metrics,
  };
}

export interface NormalizedFaceBounds {
  x: number;      // 0..1 relative to image width
  y: number;      // 0..1 relative to image height
  width: number;  // 0..1 relative to image width
  height: number; // 0..1 relative to image height
}

export async function detectFaceBoundsOffline(
  dataUrl: string
): Promise<NormalizedFaceBounds | null> {
  const img = await loadImageElement(dataUrl);

  // 1. Experimental browser FaceDetector API (e.g. Chrome / Android native WebView)
  if (typeof window !== 'undefined' && 'FaceDetector' in window) {
    try {
      // @ts-expect-error experimental API
      const detector = new window.FaceDetector({ fastMode: true, maxDetectedFaces: 1 });
      const faces = await detector.detect(img);
      if (faces && faces.length > 0) {
        const box = faces[0].boundingBox;
        const normW = Math.max(0.2, Math.min(1, box.width / img.width));
        const normH = Math.max(0.25, Math.min(1, box.height / img.height));
        const normX = Math.max(0, Math.min(1 - normW, box.x / img.width));
        const normY = Math.max(0, Math.min(1 - normH, box.y / img.height));
        return { x: normX, y: normY, width: normW, height: normH };
      }
    } catch {
      // Fall through to canvas detector
    }
  }

  // 2. High-speed canvas-based skin-tone & contrast centroid detector (100% offline, zero dependencies)
  try {
    const canvas = document.createElement('canvas');
    const sampleSize = 120;
    canvas.width = sampleSize;
    canvas.height = sampleSize;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;

    ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
    const imgData = ctx.getImageData(0, 0, sampleSize, sampleSize).data;

    let skinCount = 0;
    let sumX = 0;
    let sumY = 0;
    let minX = sampleSize;
    let maxX = 0;
    let minY = sampleSize;
    let maxY = 0;

    for (let y = 0; y < sampleSize; y++) {
      for (let x = 0; x < sampleSize; x++) {
        const idx = (y * sampleSize + x) * 4;
        const r = imgData[idx];
        const g = imgData[idx + 1];
        const b = imgData[idx + 2];

        // Skin chromaticity check across diverse Fitzpatrick skin phototypes (I-VI)
        const isSkin =
          r > 45 &&
          g > 25 &&
          b > 15 &&
          r > g &&
          r - b >= 10 &&
          Math.abs(r - g) >= 6 &&
          r < 252;

        if (isSkin) {
          skinCount++;
          sumX += x;
          sumY += y;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    const totalPixels = sampleSize * sampleSize;
    if (skinCount > totalPixels * 0.025 && maxX > minX && maxY > minY) {
      const centerX = sumX / skinCount / sampleSize;
      const centerY = sumY / skinCount / sampleSize;
      const spanW = (maxX - minX) / sampleSize;
      const spanH = (maxY - minY) / sampleSize;

      // Generously frame the face including forehead and chin
      const faceW = Math.max(0.36, Math.min(0.85, spanW * 1.08));
      const faceH = Math.max(0.42, Math.min(0.92, spanH * 1.15));
      const faceX = Math.max(0, Math.min(1 - faceW, centerX - faceW / 2));
      const faceY = Math.max(0, Math.min(1 - faceH, centerY - faceH * 0.44));

      return { x: faceX, y: faceY, width: faceW, height: faceH };
    }
  } catch {
    // Return null if canvas operations fail
  }

  return null;
}


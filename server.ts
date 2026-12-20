import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use('/api/biochemic-assistant', express.json({ limit: '64kb' }));
app.use('/api/facial-diagnosis', express.json({ limit: '4mb' }));
app.use('/api/lab-report-analyze', express.json({ limit: '6mb' }));

function createGeminiClient(apiKey: string) {
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const VALID_SALT_IDS = new Set([
  'calc-fluor',
  'calc-phos',
  'calc-sulph',
  'ferr-phos',
  'kali-mur',
  'kali-phos',
  'kali-sulph',
  'mag-phos',
  'nat-mur',
  'nat-phos',
  'nat-sulph',
  'silicea',
]);

const VALID_BC_CODES = new Set(
  Array.from({ length: 28 }, (_, i) => `BC-${i + 1}`)
);

const BIOCHEMIC_CATALOG_CONTEXT = `
12 Dr. Schussler Biochemic Tissue Salts (use EXACT saltId):
- calc-fluor (No. 1 Calcarea Fluorica): Tissue elasticity, varicose veins, hard/indurated glands, cracks, loose teeth, bony spurs, piles, prolapse.
- calc-phos (No. 2 Calcarea Phosphorica): Cell builder, bone growth, teething, fractures, anemia, nutritional weakness, convalescence, growing pains.
- calc-sulph (No. 3 Calcarea Sulphurica): Blood purifier, suppuration with yellow thick pus (after vent is open), boils, acne, abscesses, slow-healing ulcers.
- ferr-phos (No. 4 Ferrum Phosphoricum): First stage of all acute inflammation & fever, redness, heat, throbbing pain, fresh bleeding, early cold/earache/sore throat.
- kali-mur (No. 5 Kali Muriaticum): Second stage of inflammation, thick white/grayish fibrinous exudates, white-coated tongue, swollen glands, tonsils, ear congestion.
- kali-phos (No. 6 Kali Phosphoricum): Nerve & brain nutrient, anxiety, stress, brain-fog, insomnia, nerve weakness, exhaustion, nervous headache, irritability.
- kali-sulph (No. 7 Kali Sulphuricum): Third stage of inflammation, yellow/greenish slimy discharge, oxygen carrier, scaling skin/dandruff, evening aggravation, worse in warm room.
- mag-phos (No. 8 Magnesium Phosphoricum): Anti-spasmodic nerve relaxant, sharp shooting/cramping/neuralgic pain, menstrual cramps, colic, sciatica; better warmth & firm pressure.
- nat-mur (No. 9 Natrum Muriaticum): Water regulator, watery clear discharges, dryness or excessive tears/saliva, bursting hammering headache worse 10am-3pm/sun, dry lips, salt craving.
- nat-phos (No. 10 Natrum Phosphoricum): Acid neutralizer, hyperacidity, sour belching/vomiting, yellow creamy tongue coating, indigestion from rich food, worms, uric acid/gout.
- nat-sulph (No. 11 Natrum Sulphuricum): Liver/bile & excess water eliminator, biliousness, bitter taste, greenish-brown tongue, asthma/headache worse damp/rainy weather, old head injury effects.
- silicea (No. 12 Silicea): Deep connective tissue cleanser & expeller of pus/splinters, chronic coldness, weak nails/hair, sweaty offensive feet, ripens boils/abscesses.

28 Bio-Combinations (use EXACT code BC-1 through BC-28):
- BC-1: Anaemia (pale, weak, low hemoglobin support)
- BC-2: Asthma (spasmodic breathing, wheezing, chest tightness)
- BC-3: Colic (abdominal cramps, flatulent griping pain)
- BC-4: Constipation (dry hard stools, sluggish bowels)
- BC-5: Coryza (common cold, sneezing, watery or thick nasal discharge)
- BC-6: Cough, Cold & Catarrh (chest congestion, cough, bronchitis support)
- BC-7: Diabetes (supportive constitutional vitality alongside physician care)
- BC-8: Diarrhoea (loose watery/bilious stools, dehydration support)
- BC-9: Dysentery (mucus/griping stools, intestinal inflammation)
- BC-10: Enlarged Tonsils (swollen sore throat, tonsillitis)
- BC-11: Fever (acute febrile state, chills, body ache)
- BC-12: Headache (nervous, congestive, or bilious headache)
- BC-13: Leucorrhoea (white/yellowish vaginal discharge, weakness)
- BC-14: Measles (supportive eruption/catarrhal symptoms)
- BC-15: Menstruation Troubles (painful, irregular, or scanty/profuse menses)
- BC-16: Nervous Exhaustion (stress, insomnia, mental fatigue, debility)
- BC-17: Piles (hemorrhoids, bleeding or blind painful piles)
- BC-18: Pyorrhoea (bleeding/spongy gums, loose teeth, toothache)
- BC-19: Rheumatism (joint pain, stiffness, arthritis, muscular aches)
- BC-20: Skin Diseases (eczema, acne, eruptions, itching, boils)
- BC-21: Teething Troubles (infant gum irritation, drooling, crankiness)
- BC-22: Scrofula (enlarged lymph glands, chronic glandular swellings)
- BC-23: Toothache (neuralgic or congestive dental pain)
- BC-24: Nerve & Brain Tonic (general stamina, memory, convalescence)
- BC-25: Acidity, Flatulence & Indigestion (gas, heartburn, bloating, sour reflux)
- BC-26: Easy Parturition (maternal tissue elasticity & vitality support)
- BC-27: Lack of Vitality (general debility, fatigue, low stamina)
- BC-28: General Tonic (all 12 tissue salts balanced daily tonic)
`;

interface IncomingMessage {
  sender: 'user' | 'assistant';
  text: string;
}

app.post('/api/biochemic-assistant', async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        error: 'GEMINI_API_NOT_CONFIGURED',
        message: 'Gemini API key is not configured on the server.',
      });
      return;
    }

    const body = req.body as {
      lang?: unknown;
      messages?: unknown;
      prakriti?: unknown;
      forceRecommend?: unknown;
    };

    const lang = body.lang === 'hi' || body.lang === 'pa' || body.lang === 'en' ? body.lang : 'hi';
    const forceRecommend = body.forceRecommend === true;
    const prakriti =
      typeof body.prakriti === 'string' ? body.prakriti.trim().slice(0, 80) : '';

    if (!Array.isArray(body.messages) || body.messages.length === 0) {
      res.status(400).json({
        error: 'INVALID_REQUEST',
        message: 'At least one message is required.',
      });
      return;
    }

    const sanitizedMessages: IncomingMessage[] = body.messages
      .slice(-14)
      .filter(
        (m): m is IncomingMessage =>
          typeof m === 'object' &&
          m !== null &&
          ((m as IncomingMessage).sender === 'user' || (m as IncomingMessage).sender === 'assistant') &&
          typeof (m as IncomingMessage).text === 'string' &&
          (m as IncomingMessage).text.trim().length > 0
      )
      .map((m) => ({
        sender: m.sender,
        text: m.text.trim().slice(0, 600),
      }));

    if (sanitizedMessages.length === 0) {
      res.status(400).json({
        error: 'INVALID_REQUEST',
        message: 'Conversation text cannot be empty.',
      });
      return;
    }

    const userTurnCount = sanitizedMessages.filter((m) => m.sender === 'user').length;
    const targetLanguageLabel =
      lang === 'hi'
        ? 'Hindi (clear Devanagari script)'
        : lang === 'pa'
        ? 'Punjabi (clear Gurmukhi script)'
        : 'English';

    const conversationText = sanitizedMessages
      .map((m) => `${m.sender === 'user' ? 'Patient/User' : 'Assistant'}: ${m.text}`)
      .join('\n');

    const ai = createGeminiClient(apiKey);

    const systemInstruction = `You are the "Biochemic Veda Assistant", an educational clinical guide specialized in Dr. W.H. Schüssler's 12 Biochemic Tissue Salts and 28 Bio-Combinations (BC-1 to BC-28).
Write ALL user-facing text strictly in ${targetLanguageLabel}.
Never invent remedies outside the 12 Tissue Salts and BC-1 to BC-28 listed below.
${BIOCHEMIC_CATALOG_CONTEXT}

Intake Rules:
1. If userTurnCount === 1 AND forceRecommend is false AND the complaint still lacks key clinical modalities (onset/duration, worse/better with warmth/cold/damp/pressure, or discharge/tongue signs), return stage: "clarify" with a warm 1-2 sentence reply and 1 to 3 concise clarifyingQuestions, each with 3 to 4 short clickable options.
2. If userTurnCount >= 2 OR forceRecommend is true OR the user already described clear modalities/onset/discharge details, return stage: "recommend" with:
   - primarySalts (1 to 2 valid saltIds with clear reasoning)
   - supportiveSalts (0 to 2 valid saltIds)
   - bioCombinations (0 to 2 valid BC-1..BC-28 codes when relevant)
   - potencyGuidance (general Schüssler educational potency guidance such as 6X for daily chronic support or 3X/6X frequent acute intervals, advising physician guidance for exact dosing)
   - pediatricSafety (explicit reminder to dissolve tablets in lukewarm water before giving to young children 0-5 years, never whole dry tablets)
   - lifestyleTip (brief gentle hydration/diet/rest tip)
   - medicalConsultNote (clear wellness/educational disclaimer and red-flag warning to consult a qualified physician for severe, persistent, high-fever, chest-pain, breathing, or emergency symptoms)
${prakriti ? `Patient Saved Ayurvedic Prakriti context: ${prakriti}. Factor this gently if helpful.` : ''}`;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: systemInstruction,
      input: `userTurnCount: ${userTurnCount}\nforceRecommend: ${forceRecommend}\n\nConversation:\n${conversationText}`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            stage: {
              type: 'string',
              description: 'Either "clarify" to ask follow-up questions or "recommend" when ready to suggest remedies.',
            },
            reply: {
              type: 'string',
              description: 'Concise empathetic response in the requested language.',
            },
            clarifyingQuestions: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  question: { type: 'string' },
                  options: {
                    type: 'array',
                    items: { type: 'string' },
                  },
                },
                required: ['id', 'question', 'options'],
              },
            },
            primarySalts: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  saltId: { type: 'string' },
                  reason: { type: 'string' },
                },
                required: ['saltId', 'reason'],
              },
            },
            supportiveSalts: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  saltId: { type: 'string' },
                  reason: { type: 'string' },
                },
                required: ['saltId', 'reason'],
              },
            },
            bioCombinations: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  code: { type: 'string' },
                  reason: { type: 'string' },
                },
                required: ['code', 'reason'],
              },
            },
            potencyGuidance: { type: 'string' },
            pediatricSafety: { type: 'string' },
            lifestyleTip: { type: 'string' },
            medicalConsultNote: { type: 'string' },
          },
          required: ['stage', 'reply'],
        },
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      res.status(502).json({
        error: 'EMPTY_MODEL_RESPONSE',
        message: 'Assistant returned an empty response.',
      });
      return;
    }

    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    const stage = parsed.stage === 'clarify' && !forceRecommend ? 'clarify' : 'recommend';
    const reply = typeof parsed.reply === 'string' ? parsed.reply : '';

    const clarifyingQuestions = Array.isArray(parsed.clarifyingQuestions)
      ? parsed.clarifyingQuestions
          .filter(
            (q): q is { id: string; question: string; options: string[] } =>
              typeof q === 'object' &&
              q !== null &&
              typeof (q as { question?: unknown }).question === 'string' &&
              Array.isArray((q as { options?: unknown }).options)
          )
          .slice(0, 3)
          .map((q, idx) => ({
            id: typeof q.id === 'string' && q.id ? q.id : `q_${idx + 1}`,
            question: q.question.slice(0, 220),
            options: q.options
              .filter((o): o is string => typeof o === 'string' && o.trim().length > 0)
              .slice(0, 4)
              .map((o) => o.trim().slice(0, 100)),
          }))
          .filter((q) => q.options.length > 0)
      : undefined;

    const filterSalts = (arr: unknown, role: 'primary' | 'supportive') =>
      Array.isArray(arr)
        ? arr
            .filter(
              (s): s is { saltId: string; reason: string } =>
                typeof s === 'object' &&
                s !== null &&
                typeof (s as { saltId?: unknown }).saltId === 'string' &&
                VALID_SALT_IDS.has((s as { saltId: string }).saltId)
            )
            .slice(0, 2)
            .map((s) => ({
              saltId: s.saltId,
              role,
              reason: typeof s.reason === 'string' ? s.reason.slice(0, 300) : '',
            }))
        : undefined;

    const bioCombinations = Array.isArray(parsed.bioCombinations)
      ? parsed.bioCombinations
          .filter(
            (b): b is { code: string; reason: string } =>
              typeof b === 'object' &&
              b !== null &&
              typeof (b as { code?: unknown }).code === 'string' &&
              VALID_BC_CODES.has((b as { code: string }).code.toUpperCase())
          )
          .slice(0, 2)
          .map((b) => ({
            code: b.code.toUpperCase(),
            reason: typeof b.reason === 'string' ? b.reason.slice(0, 300) : '',
          }))
      : undefined;

    res.json({
      stage:
        stage === 'clarify' && clarifyingQuestions && clarifyingQuestions.length > 0
          ? 'clarify'
          : 'recommend',
      reply,
      clarifyingQuestions,
      primarySalts: filterSalts(parsed.primarySalts, 'primary'),
      supportiveSalts: filterSalts(parsed.supportiveSalts, 'supportive'),
      bioCombinations,
      potencyGuidance:
        typeof parsed.potencyGuidance === 'string' ? parsed.potencyGuidance.slice(0, 500) : undefined,
      pediatricSafety:
        typeof parsed.pediatricSafety === 'string' ? parsed.pediatricSafety.slice(0, 400) : undefined,
      lifestyleTip:
        typeof parsed.lifestyleTip === 'string' ? parsed.lifestyleTip.slice(0, 400) : undefined,
      medicalConsultNote:
        typeof parsed.medicalConsultNote === 'string'
          ? parsed.medicalConsultNote.slice(0, 500)
          : undefined,
    });
  } catch (err: unknown) {
    const errObj = err as { status?: number; message?: string };
    const status = typeof errObj?.status === 'number' && errObj.status >= 400 ? errObj.status : 500;
    const rawMsg = typeof errObj?.message === 'string' ? errObj.message : 'Upstream assistant error';

    if (status === 429 || rawMsg.includes('RESOURCE_EXHAUSTED')) {
      res.status(429).json({
        error: 'QUOTA_EXCEEDED',
        message: 'AI quota reached. You can continue immediately using the Offline Veda Engine.',
      });
      return;
    }

    if (status === 403 || status === 400 || rawMsg.includes('API_KEY_INVALID') || rawMsg.includes('PERMISSION_DENIED')) {
      res.status(status).json({
        error: 'API_KEY_ERROR',
        message: 'Gemini API key error or permission issue. Check Settings > Secrets or use Offline Veda Engine.',
      });
      return;
    }

    res.status(502).json({
      error: 'AI_REQUEST_FAILED',
      message: 'Could not reach AI assistant right now. You can use the Offline Veda Engine.',
    });
  }
});

app.post('/api/facial-diagnosis', async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        error: 'GEMINI_API_NOT_CONFIGURED',
        message: 'Optional AI scan is not configured on this server. Your offline report remains ready.',
      });
      return;
    }

    const body = req.body as {
      imageDataUrl?: unknown;
      lang?: unknown;
      confirmedSigns?: unknown;
    };

    const lang: 'en' | 'hi' | 'pa' =
      body.lang === 'hi' || body.lang === 'pa' || body.lang === 'en' ? body.lang : 'hi';

    if (typeof body.imageDataUrl !== 'string') {
      res.status(400).json({ error: 'INVALID_IMAGE', message: 'A face image data URL is required.' });
      return;
    }

    const match = body.imageDataUrl.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
    if (!match) {
      res.status(400).json({
        error: 'INVALID_IMAGE_FORMAT',
        message: 'Only JPEG, PNG, or WebP portrait images are supported.',
      });
      return;
    }

    const mimeType = match[1];
    const base64Data = match[2];
    if (base64Data.length > 3_500_000) {
      res.status(413).json({
        error: 'IMAGE_TOO_LARGE',
        message: 'Image is too large for AI analysis. Please try a smaller portrait.',
      });
      return;
    }

    const confirmedSigns = Array.isArray(body.confirmedSigns)
      ? body.confirmedSigns
          .filter((s): s is string => typeof s === 'string')
          .slice(0, 12)
          .join(', ')
      : '';

    const targetLanguageLabel =
      lang === 'hi'
        ? 'Hindi (clear Devanagari script)'
        : lang === 'pa'
        ? 'Punjabi (clear Gurmukhi script)'
        : 'English';

    const ai = createGeminiClient(apiKey);

    const systemInstruction = `You are a classical Dr. W.H. Schüssler & Kurt Hickethier Biochemic Facial Diagnosis (Facies / Antlitzanalyse) educational observer.
Observe subtle cosmetic visual cues ONLY (shine vs matte forehead, redness/flush, under-eye shadow contrast, lip dryness/cracks, oily T-zone, pallor/yellowish undertone, blemish spots).
Do NOT diagnose medical disease, cancer, infections, or give prescriptions. Frame all findings strictly as complementary educational wellness references.
Write ALL descriptive strings strictly in ${targetLanguageLabel}.
Only return valid saltIds from the 12 Tissue Salts and valid Bio-Combination codes BC-1..BC-28.
${BIOCHEMIC_CATALOG_CONTEXT}`;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: systemInstruction,
      store: false,
      input: [
        {
          type: 'image',
          mime_type: mimeType,
          data: base64Data,
        },
        {
          type: 'text',
          text: `Perform a respectful, educational biochemic facial observation of this portrait. User-confirmed cues: ${confirmedSigns || 'none'}. Return summary, 2-4 topSalts (with role primary/supportive and concise reason), 1-2 bioCombinations, zoneRows for key visible zones (forehead, eyes, cheeks, nose, lips_mouth, complexion_skin), potencyGuidance, and 3 gentle dietLifestyleTips.`,
        },
      ],
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            summary: { type: 'string' },
            topSalts: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  saltId: { type: 'string' },
                  role: { type: 'string' },
                  reason: { type: 'string' },
                },
                required: ['saltId', 'role', 'reason'],
              },
            },
            bioCombinations: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  code: { type: 'string' },
                  reason: { type: 'string' },
                },
                required: ['code', 'reason'],
              },
            },
            potencyGuidance: { type: 'string' },
            dietLifestyleTips: {
              type: 'array',
              items: { type: 'string' },
            },
          },
          required: ['summary', 'topSalts'],
        },
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      res.status(502).json({
        error: 'EMPTY_MODEL_RESPONSE',
        message: 'AI facial analysis returned an empty response. Please use the offline report below.',
      });
      return;
    }

    const parsed = JSON.parse(rawText) as {
      summary?: string;
      topSalts?: Array<{ saltId?: string; role?: string; reason?: string }>;
      bioCombinations?: Array<{ code?: string; reason?: string }>;
      potencyGuidance?: string;
      dietLifestyleTips?: string[];
    };

    const localize = (text: string) => ({ en: text, hi: text, pa: text });

    const topSalts = Array.isArray(parsed.topSalts)
      ? parsed.topSalts
          .filter(
            (s): s is { saltId: string; role?: string; reason?: string } =>
              typeof s?.saltId === 'string' && VALID_SALT_IDS.has(s.saltId)
          )
          .slice(0, 4)
          .map((s, idx) => ({
            saltId: s.saltId,
            role: s.role === 'primary' || idx < 2 ? 'primary' : 'supportive',
            score: Math.max(1, 5 - idx),
            matchedZones: ['complexion_skin'],
            reason: localize(typeof s.reason === 'string' ? s.reason.slice(0, 280) : ''),
          }))
      : [];

    const bioCombinations = Array.isArray(parsed.bioCombinations)
      ? parsed.bioCombinations
          .filter(
            (b): b is { code: string; reason?: string } =>
              typeof b?.code === 'string' && VALID_BC_CODES.has(b.code.toUpperCase())
          )
          .slice(0, 2)
          .map((b) => ({
            code: b.code.toUpperCase(),
            reason: localize(typeof b.reason === 'string' ? b.reason.slice(0, 260) : ''),
          }))
      : [];

    const tips = Array.isArray(parsed.dietLifestyleTips)
      ? parsed.dietLifestyleTips
          .filter((tip): tip is string => typeof tip === 'string' && tip.trim().length > 0)
          .slice(0, 3)
      : [];

    res.json({
      report: {
        summary: localize(typeof parsed.summary === 'string' ? parsed.summary.slice(0, 420) : ''),
        topSalts,
        bioCombinations,
        ...(typeof parsed.potencyGuidance === 'string'
          ? { potencyGuidance: localize(parsed.potencyGuidance.slice(0, 420)) }
          : {}),
        ...(tips.length > 0
          ? { dietLifestyleTips: { en: tips, hi: tips, pa: tips } }
          : {}),
      },
    });
  } catch (err: unknown) {
    const errObj = err as { status?: number; message?: string };
    const status = typeof errObj?.status === 'number' && errObj.status >= 400 ? errObj.status : 500;
    const rawMsg = typeof errObj?.message === 'string' ? errObj.message : '';

    if (status === 429 || rawMsg.includes('RESOURCE_EXHAUSTED')) {
      res.status(429).json({
        error: 'QUOTA_EXCEEDED',
        message: 'AI quota reached. Your offline facial report remains ready below.',
      });
      return;
    }

    if (status === 403 || status === 400 || rawMsg.includes('API_KEY_INVALID') || rawMsg.includes('PERMISSION_DENIED')) {
      res.status(status).json({
        error: 'API_KEY_ERROR',
        message: 'Gemini API key error. Check Settings > Secrets or continue with the offline facial report.',
      });
      return;
    }

    res.status(502).json({
      error: 'AI_REQUEST_FAILED',
      message: 'Could not reach online AI scan right now. Your offline facial report remains ready below.',
    });
  }
});

app.post('/api/lab-report-analyze', async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        error: 'GEMINI_API_NOT_CONFIGURED',
        message: 'Optional online AI scan is not configured. Paste values and use Analyze Offline.',
      });
      return;
    }

    const body = req.body as {
      lang?: unknown;
      reportText?: unknown;
      fileDataUrl?: unknown;
    };

    const lang: 'en' | 'hi' | 'pa' =
      body.lang === 'hi' || body.lang === 'pa' || body.lang === 'en' ? body.lang : 'hi';
    const reportText = typeof body.reportText === 'string' ? body.reportText.trim().slice(0, 6000) : '';

    let filePart:
      | { type: 'image' | 'document'; mime_type: string; data: string }
      | null = null;

    if (typeof body.fileDataUrl === 'string' && body.fileDataUrl.length > 0) {
      const m = body.fileDataUrl.match(
        /^data:((?:image\/(?:jpeg|png|webp))|application\/pdf);base64,([A-Za-z0-9+/=]+)$/
      );
      if (!m) {
        res.status(400).json({
          error: 'INVALID_FILE',
          message: 'Only JPG, PNG, WebP images or PDF lab reports are supported.',
        });
        return;
      }
      if (m[2].length > 5_600_000) {
        res.status(413).json({
          error: 'FILE_TOO_LARGE',
          message: 'Report file is too large. Please upload a smaller image or PDF under 4 MB.',
        });
        return;
      }
      filePart = {
        type: m[1] === 'application/pdf' ? 'document' : 'image',
        mime_type: m[1],
        data: m[2],
      };
    }

    if (!reportText && !filePart) {
      res.status(400).json({
        error: 'EMPTY_REQUEST',
        message: 'Provide lab report text or upload a report photo/PDF.',
      });
      return;
    }

    const targetLanguageLabel =
      lang === 'hi'
        ? 'Hindi (clear Devanagari script)'
        : lang === 'pa'
        ? 'Punjabi (clear Gurmukhi script)'
        : 'English';

    const ai = createGeminiClient(apiKey);

    const systemInstruction = `You are an educational medical-literacy & Dr. W.H. Schüssler Biochemic wellness assistant.
Read the uploaded lab report/prescription image/PDF or text and extract ONLY real visible biomarkers (do NOT guess or fabricate numbers).
Explain each marker in simple, jargon-free ${targetLanguageLabel}.
Set redFlagDetected = true if any critical/dangerous value appears (e.g., Hb < 8.5, Platelets < 100000, Glucose < 60 or > 250, Creatinine > 2.0, WBC > 16000, severe infection).
Always advise following the qualified physician's prescribed medicines—never tell the user to stop/change doctor treatment.
Only suggest valid saltIds from the 12 Tissue Salts and valid BC-1..BC-28 codes as supportive educational companions.
${BIOCHEMIC_CATALOG_CONTEXT}`;

    const inputParts: Array<Record<string, unknown>> = [];
    if (filePart) {
      inputParts.push(filePart);
    }
    inputParts.push({
      type: 'text',
      text: `Analyze this lab report/prescription. Additional text notes: ${reportText || 'none'}. Return summary, findings (markerName, detectedValue, unit, referenceRange, status low/normal/high/unknown, explanation, lifestyleTip), supportiveSalts (saltId, reason), bioCombinations (BC codes), redFlagDetected, and disclaimer.`,
    });

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: systemInstruction,
      store: false,
      input: inputParts as unknown as string,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            summary: { type: 'string' },
            redFlagDetected: { type: 'boolean' },
            findings: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  markerName: { type: 'string' },
                  detectedValue: { type: 'string' },
                  unit: { type: 'string' },
                  referenceRange: { type: 'string' },
                  status: { type: 'string' },
                  explanation: { type: 'string' },
                  lifestyleTip: { type: 'string' },
                },
                required: ['markerName', 'detectedValue', 'status', 'explanation'],
              },
            },
            supportiveSalts: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  saltId: { type: 'string' },
                  reason: { type: 'string' },
                },
                required: ['saltId', 'reason'],
              },
            },
            bioCombinations: {
              type: 'array',
              items: { type: 'string' },
            },
            disclaimer: { type: 'string' },
          },
          required: ['summary', 'findings'],
        },
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      res.status(502).json({
        error: 'EMPTY_MODEL_RESPONSE',
        message: 'AI returned an empty analysis. Please paste values and use Analyze Offline.',
      });
      return;
    }

    const parsed = JSON.parse(rawText) as {
      summary?: string;
      redFlagDetected?: boolean;
      findings?: Array<{
        markerName?: string;
        detectedValue?: string;
        unit?: string;
        referenceRange?: string;
        status?: string;
        explanation?: string;
        lifestyleTip?: string;
      }>;
      supportiveSalts?: Array<{ saltId?: string; reason?: string }>;
      bioCombinations?: string[];
      disclaimer?: string;
    };

    const loc = (s: string) => ({ en: s, hi: s, pa: s });

    const findings = Array.isArray(parsed.findings)
      ? parsed.findings.slice(0, 18).map((f, idx) => ({
          id: `ai_marker_${idx}`,
          markerName: loc(typeof f.markerName === 'string' ? f.markerName.slice(0, 80) : 'Marker'),
          detectedValue: typeof f.detectedValue === 'string' ? f.detectedValue.slice(0, 40) : '—',
          unit: typeof f.unit === 'string' ? f.unit.slice(0, 24) : '',
          referenceRange: typeof f.referenceRange === 'string' ? f.referenceRange.slice(0, 48) : '—',
          status:
            f.status === 'low' || f.status === 'high' || f.status === 'normal'
              ? f.status
              : 'unknown',
          explanation: loc(typeof f.explanation === 'string' ? f.explanation.slice(0, 320) : ''),
          supportiveSaltIds: [],
          bioCombinations: [],
          lifestyleTip: loc(typeof f.lifestyleTip === 'string' ? f.lifestyleTip.slice(0, 220) : ''),
        }))
      : [];

    const supportiveSalts = Array.isArray(parsed.supportiveSalts)
      ? parsed.supportiveSalts
          .filter(
            (s): s is { saltId: string; reason?: string } =>
              typeof s?.saltId === 'string' && VALID_SALT_IDS.has(s.saltId)
          )
          .slice(0, 5)
          .map((s) => ({
            saltId: s.saltId,
            reason: loc(typeof s.reason === 'string' ? s.reason.slice(0, 260) : ''),
          }))
      : [];

    const bioCombinations = Array.isArray(parsed.bioCombinations)
      ? parsed.bioCombinations
          .filter((c): c is string => typeof c === 'string' && VALID_BC_CODES.has(c.toUpperCase()))
          .map((c) => c.toUpperCase())
          .slice(0, 4)
      : [];

    res.json({
      result: {
        engine: 'ai',
        analyzedAt: new Date().toISOString(),
        findings,
        supportiveSalts,
        bioCombinations,
        redFlagDetected: parsed.redFlagDetected === true,
        summary: loc(typeof parsed.summary === 'string' ? parsed.summary.slice(0, 420) : ''),
        disclaimer: loc(
          typeof parsed.disclaimer === 'string'
            ? parsed.disclaimer.slice(0, 320)
            : 'Educational reference only. Discuss all lab reports with a qualified doctor and never stop prescribed treatment.'
        ),
      },
    });
  } catch (err: unknown) {
    const errObj = err as { status?: number; message?: string };
    const status = typeof errObj?.status === 'number' && errObj.status >= 400 ? errObj.status : 500;
    const rawMsg = typeof errObj?.message === 'string' ? errObj.message : '';

    if (status === 429 || rawMsg.includes('RESOURCE_EXHAUSTED')) {
      res.status(429).json({
        error: 'QUOTA_EXCEEDED',
        message: 'AI quota reached. Paste values above and use Analyze Offline.',
      });
      return;
    }

    res.status(502).json({
      error: 'AI_REQUEST_FAILED',
      message: 'Online AI lab scan is unavailable right now. Paste values above and use Analyze Offline.',
    });
  }
});

app.use('/api/*', (_req, res) => {
  res.status(404).json({ error: 'NOT_FOUND', message: 'API route not found' });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const g = globalThis as { __dirname?: string };
    if (g.__dirname && !path.isAbsolute(g.__dirname)) {
      delete g.__dirname;
    }
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Biochemic Veda server running on port ${PORT}`);
  });
}

startServer();

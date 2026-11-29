import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getConfiguredGeminiKey(): string | null {
  const raw = process.env.GEMINI_API_KEY?.trim();
  if (!raw || raw === 'MY_GEMINI_API_KEY' || raw.length < 10) {
    return null;
  }
  return raw;
}

const EMERGENCY_REGEX =
  /chest\s*pain|heart\s*attack|can'?t\s*breathe|cannot\s*breathe|difficulty\s*breathing|trouble\s*breathing|shortness\s*of\s*breath|unconscious|fainted|stroke|face\s*droop|slurred\s*speech|heavy\s*bleeding|seizure|snake\s*bite|poison|ఛాతి\s*నొప్పి|గుండె\s*నొప్పి|శ్వాస|ఊపిరి|స్పృహ|పక్షవాతం|सीने\s*में\s*दर्द|छाती\s*में\s*दर्द|सांस|साँस|बेहोश|लकवा|पक्षाघात/i;

const LANGUAGE_NAMES: Record<string, string> = {
  en: 'simple, warm Indian English',
  te: 'simple, everyday spoken Telugu (తెలుగు)',
  hi: 'simple, everyday spoken Hindi (हिन्दी)',
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      geminiConfigured: Boolean(getConfiguredGeminiKey()),
    });
  });

  app.post('/api/assistant', async (req, res) => {
    const apiKey = getConfiguredGeminiKey();
    if (!apiKey) {
      return res.json({ configured: false });
    }

    const { message, language = 'en', history = [] } = req.body ?? {};
    if (typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Never delay emergency care: short-circuit emergency symptoms immediately.
    if (EMERGENCY_REGEX.test(message)) {
      const emergencyReplies: Record<string, string> = {
        en: 'This sounds urgent. Seek immediate emergency medical care right now. In India, call 112 immediately or go to the nearest emergency hospital.',
        te: 'ఇది అత్యవసర పరిస్థితిలా ఉంది. వెంటనే అత్యవసర వైద్య సహాయం తీసుకోండి. భారతదేశంలో వెంటనే 112 కు కాల్ చేయండి.',
        hi: 'यह गंभीर आपातकालीन स्थिति लग रही है। तुरंत आपातकालीन चिकित्सा मदद लें। भारत में अभी 112 पर कॉल करें।',
      };
      return res.json({
        configured: true,
        source: 'gemini',
        isEmergency: true,
        intent: 'emergency',
        reply: emergencyReplies[language] || emergencyReplies.en,
        quickReplies: [],
      });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const recentContext = Array.isArray(history)
        ? history
            .slice(-4)
            .map((h: { sender?: string; text?: string }) =>
              `${h.sender === 'user' ? 'User' : 'SehatSathi'}: ${String(h.text ?? '').slice(0, 240)}`
            )
            .join('\n')
        : '';

      const langDesc = LANGUAGE_NAMES[language] || LANGUAGE_NAMES.en;

      const systemInstruction = `You are SehatSathi, a warm, simple healthcare companion for rural residents, elderly users, and people with limited digital literacy in India.
Respond strictly in ${langDesc}.
CRITICAL SAFETY RULES:
1. Never claim to diagnose a disease or prescribe medicines/dosages.
2. Keep language very simple, kind, and short (2-4 brief sentences max) so it sounds natural when read aloud.
3. Ask AT MOST ONE simple follow-up question if helpful, never a list of multiple questions.
4. For severe symptoms (chest pain, trouble breathing, unconsciousness, stroke signs, heavy bleeding), set isEmergency=true and tell the user to call 112 in India immediately without asking follow-up questions.
5. Classify intent as one of: "emergency", "facility" (finding a clinic/hospital/pharmacy), "appointment" (booking/requesting a visit), "medicine" (medicine reminder), "health_info", or "unclear".
6. Provide 2-3 very short quickReplies (2-5 words each) in ${langDesc} when asking a follow-up question or when input is unclear.`;

      const prompt = recentContext
        ? `Recent conversation:\n${recentContext}\n\nLatest user message: "${message.trim()}"`
        : `User message: "${message.trim()}"`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: { type: Type.STRING },
              intent: {
                type: Type.STRING,
                description: 'One of: emergency, facility, appointment, medicine, health_info, unclear',
              },
              isEmergency: { type: Type.BOOLEAN },
              quickReplies: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ['reply', 'intent', 'isEmergency'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      return res.json({
        configured: true,
        source: 'gemini',
        reply: typeof parsed.reply === 'string' && parsed.reply ? parsed.reply : '',
        intent: parsed.intent || 'health_info',
        isEmergency: Boolean(parsed.isEmergency),
        quickReplies: Array.isArray(parsed.quickReplies)
          ? parsed.quickReplies.slice(0, 3)
          : [],
      });
    } catch (err) {
      console.error('Gemini assistant error:', err);
      return res.status(502).json({
        configured: true,
        error: 'Gemini service temporarily unavailable',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SehatSathi server running on http://localhost:${PORT}`);
  });
}

startServer();

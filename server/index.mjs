import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

// Load .env into process.env without extra dependencies
function loadEnv() {
  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadEnv();

const PORT = Number(process.env.PORT || 3001);
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3-flash-preview';
const FALLBACK_MODELS = [
  GEMINI_MODEL,
  'gemini-3.1-flash-lite',
  'gemini-flash-latest',
  'gemini-flash-lite-latest',
].filter((m, idx, arr) => arr.indexOf(m) === idx);

const MODE_INSTRUCTIONS = {
  explain: 'Explain the concept clearly using intuitive mental models, real-world analogies, and a concise example.',
  notes: 'Generate structured, scannable study notes with bullet points, key takeaways, and a quick recall prompt.',
  quiz: 'Create a short interactive 2-3 question quiz with multiple-choice options so the student can test their understanding.',
  coding: 'Help solve the coding problem step-by-step: clarify constraints, explain optimal time/space complexity, and give clean code.',
  study_plan: 'Create a realistic, day-by-day actionable study plan tailored to the topic and student goal.',
  mistakes: 'Diagnose common pitfalls and explain why mistakes happen and how to fix them cleanly.',
  hints: 'Provide progressive hints (Hint 1, Hint 2, Hint 3) without immediately spoiling the entire solution.',
  summarize: 'Provide a crisp executive summary highlighting core concepts, trade-offs, and next steps.',
};

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1_000_000) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    });
    return res.end();
  }

  if (req.url === '/api/health' && req.method === 'GET') {
    return sendJson(res, 200, {
      ok: true,
      configured: Boolean(GEMINI_API_KEY),
      model: GEMINI_MODEL,
    });
  }

  if (req.url === '/api/ai/chat' && req.method === 'POST') {
    if (!GEMINI_API_KEY) {
      return sendJson(res, 503, { error: 'GEMINI_API_KEY is not configured on the server.' });
    }

    try {
      const body = await readBody(req);
      const { prompt, mode = 'explain', language = 'en', careerGoal = 'Software Engineering', userName = 'Student' } = body;

      if (!prompt || typeof prompt !== 'string') {
        return sendJson(res, 400, { error: 'Missing prompt' });
      }

      const langDirective =
        language === 'hi'
          ? 'Respond in clear, natural Hindi (Devanagari script), keeping technical code identifiers and keywords in English.'
          : 'Respond in clear, concise English.';

      const modeDirective = MODE_INSTRUCTIONS[mode] || MODE_INSTRUCTIONS.explain;

      const systemText = [
        `You are SkillBridge AI, an encouraging, expert student learning tutor.`,
        `Student name: ${userName}. Target career path: ${careerGoal}.`,
        `Mode instruction: ${modeDirective}`,
        langDirective,
        `Use clean markdown formatting.`,
      ].join(' ');

      let lastStatus = 502;
      let lastError = 'Gemini API request failed';

      for (const modelName of FALLBACK_MODELS) {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent`;

        const apiRes = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': GEMINI_API_KEY,
          },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: systemText }],
            },
            contents: [
              {
                role: 'user',
                parts: [{ text: prompt }],
              },
            ],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 1024,
            },
          }),
        });

        const data = await apiRes.json();

        if (!apiRes.ok) {
          lastStatus = apiRes.status;
          lastError = data?.error?.message || 'Gemini API request failed';
          if (apiRes.status === 404 || apiRes.status === 429 || apiRes.status === 503) {
            continue;
          }
          return sendJson(res, apiRes.status, { error: lastError });
        }

        const reply =
          data?.candidates?.[0]?.content?.parts
            ?.map((p) => p.text)
            .filter(Boolean)
            .join('\n') || '';

        if (reply) {
          return sendJson(res, 200, { reply, provider: 'gemini', model: modelName });
        }
      }

      return sendJson(res, lastStatus, { error: lastError });
    } catch (err) {
      return sendJson(res, 500, { error: err?.message || 'Internal server error' });
    }
  }

  return sendJson(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`[SkillBridge AI Server] Listening on http://localhost:${PORT} (Gemini configured: ${Boolean(GEMINI_API_KEY)})`);
});

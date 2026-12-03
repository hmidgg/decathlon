import { GoogleGenAI } from '@google/genai';

import {
  AI_PLAN_JSON_SCHEMA,
  SYSTEM_PROMPT,
  aiPlanSchema,
  buildUserPrompt,
  personalizeRequestSchema,
} from '../src/features/products/engine/ai-plan.js';

// Server side of "Adapter pour moi". The Gemini key stays here (env var),
// never in the browser bundle. Used by the Vercel function and the Vite dev
// middleware alike.

// Free-tier models, tried in order. Free models are often overloaded (503),
// so each attempt fails fast and the next one is tried.
const DEFAULT_MODELS = 'gemini-3.8-flash,gemini-3.1-flash-lite';
const ATTEMPT_TIMEOUT_MS = 12_000;

const statusOf = (error: unknown) =>
  typeof (error as { status?: unknown }).status === 'number'
    ? (error as { status: number }).status
    : undefined;

const json = (body: unknown, status = 200) => Response.json(body, { status });

export const personalize = async (request: Request): Promise<Response> => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    // The browser falls back to the local plan.
    return json({ message: 'GEMINI_API_KEY is not set' }, 503);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ message: 'Invalid JSON body' }, 400);
  }
  const parsed = personalizeRequestSchema.safeParse(body);
  if (!parsed.success) {
    return json(
      { message: 'Invalid request', issues: parsed.error.issues },
      400,
    );
  }

  const models = (process.env.GEMINI_MODEL || DEFAULT_MODELS)
    .split(',')
    .map((m) => m.trim())
    .filter(Boolean);
  const client = new GoogleGenAI({ apiKey });
  let lastStatus = 502;

  for (const model of models) {
    try {
      const interaction = await client.interactions.create(
        {
          model,
          system_instruction: SYSTEM_PROMPT,
          input: buildUserPrompt(parsed.data),
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: AI_PLAN_JSON_SCHEMA,
          },
          // Nothing to keep server-side: every call is self-contained.
          store: false,
        },
        // The SDK's default backoff turns a 503 into ~30 s of waiting.
        { timeout_ms: ATTEMPT_TIMEOUT_MS, retries: { strategy: 'none' } },
      );

      let raw: unknown;
      try {
        raw = JSON.parse(interaction.output_text ?? '');
      } catch {
        lastStatus = 502;
        continue;
      }
      // The schema constrains the shape; Zod also enforces lengths and limits
      // that Gemini's decoder ignores.
      const plan = aiPlanSchema.safeParse(raw);
      if (!plan.success) {
        lastStatus = 502;
        continue;
      }
      return json({ plan: plan.data, model });
    } catch (error) {
      // 503 overloaded, 429 quota, timeout: try the next model.
      lastStatus = statusOf(error) ?? 504;
    }
  }

  // The browser shows the local plan with this reason.
  return json(
    { message: lastStatus === 429 ? 'Quota reached' : 'Gemini unavailable' },
    lastStatus === 429 ? 429 : 502,
  );
};

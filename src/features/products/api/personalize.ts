import { useMutation } from '@tanstack/react-query';

import { env } from '@/config/env';

import {
  AiPlan,
  PersonalizeRequest,
  offlinePlan,
  personalizeResponseSchema,
} from '../engine/ai-plan';

export type PersonalizeResult = {
  plan: AiPlan;
  source: 'ai' | 'local';
  // Model id when the AI answered, reason when it did not.
  detail: string;
};

const REASONS: Record<number, string> = {
  429: 'quota gratuit atteint',
  502: 'modèles IA gratuits surchargés, réessayez',
  503: 'pas de clé IA configurée',
};

// Above the server's 2 × 12 s model attempts.
const TIMEOUT_MS = 30_000;

// Always resolves: if the AI is unreachable or answers badly, the local plan
// is used so the demo never breaks.
export const personalize = async (
  request: PersonalizeRequest,
): Promise<PersonalizeResult> => {
  try {
    const res = await fetch(`${env.API_URL}/personalize`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      return {
        plan: offlinePlan(request),
        source: 'local',
        detail: REASONS[res.status] ?? `IA indisponible (${res.status})`,
      };
    }
    const parsed = personalizeResponseSchema.safeParse(await res.json());
    if (!parsed.success) {
      return {
        plan: offlinePlan(request),
        source: 'local',
        detail: 'réponse IA invalide',
      };
    }
    return { plan: parsed.data.plan, source: 'ai', detail: parsed.data.model };
  } catch (error) {
    return {
      plan: offlinePlan(request),
      source: 'local',
      detail:
        (error as Error).name === 'TimeoutError'
          ? 'l’IA a mis trop de temps'
          : 'hors ligne',
    };
  }
};

// 'always': we handle offline ourselves (local plan); the default would pause
// the mutation while offline and leave the button spinning.
export const usePersonalize = () =>
  useMutation({ mutationFn: personalize, networkMode: 'always' });

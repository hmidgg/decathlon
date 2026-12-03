import { personalize } from '../server/personalize.js';

// Vercel Function: POST /api/personalize
export function POST(request: Request) {
  return personalize(request);
}

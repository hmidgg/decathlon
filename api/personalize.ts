import { personalize } from '../server/personalize';

// Vercel Function: POST /api/personalize
export function POST(request: Request) {
  return personalize(request);
}

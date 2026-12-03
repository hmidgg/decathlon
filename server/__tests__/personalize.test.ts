// @vitest-environment node
import { personalize } from '../personalize';

const post = (body: unknown) =>
  new Request('http://localhost/api/personalize', {
    method: 'POST',
    body: JSON.stringify(body),
  });

afterEach(() => {
  vi.unstubAllEnvs();
});

test('answers 503 without a key, so the browser uses the local plan', async () => {
  vi.stubEnv('GEMINI_API_KEY', '');
  const res = await personalize(post({}));
  expect(res.status).toBe(503);
});

test('rejects malformed requests before calling Gemini', async () => {
  vi.stubEnv('GEMINI_API_KEY', 'test-key');
  const res = await personalize(post({ level: 'pirate' }));
  expect(res.status).toBe(400);
});

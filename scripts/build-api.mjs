// Writes the product API as static JSON into dist/, at the URLs the app
// calls (/api/products, /api/products/:id). The mock service worker serves
// the same data when it runs; these files cover browsers without it.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const DATA = new URL('../src/testing/mocks/data/', import.meta.url);
const OUT = new URL('../dist/api/products/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const products = readdirSync(DATA)
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(readFileSync(new URL(f, DATA), 'utf8')));

const summaries = products.map((p) => ({
  id: p.supermodelId,
  label: p.webLabel,
  brand: p.brandLabel,
  image: p.models[0]?.medias.images.product[0]?.url,
  price: Math.min(...p.models.flatMap((m) => m.skus.map((s) => s.price))),
}));

writeFileSync(new URL('index.json', OUT), JSON.stringify({ data: summaries }));
for (const p of products) {
  writeFileSync(new URL(`${p.supermodelId}.json`, OUT), JSON.stringify({ data: p }));
}
console.log(`api: wrote ${products.length} products to dist/api/products`);

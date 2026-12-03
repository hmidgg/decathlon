import { HttpResponse, http } from 'msw';

import { env } from '@/config/env';
import { Product, ProductSummary } from '@/types/api';

import chaussettes from '../data/chaussettes.json';
import velo from '../data/velo.json';
import { networkDelay } from '../utils';

// Drop a new Decathlon product JSON in ../data and add it here:
// the product page adapts to it without any other change.
const products = [chaussettes, velo] as unknown as Product[];

const toSummary = (p: Product): ProductSummary => ({
  id: p.supermodelId,
  label: p.webLabel,
  brand: p.brandLabel,
  image: p.models[0]?.medias.images.product[0]?.url,
  price: Math.min(...p.models.flatMap((m) => m.skus.map((s) => s.price))),
});

export const productsHandlers = [
  http.get(`${env.API_URL}/products`, async () => {
    await networkDelay();
    return HttpResponse.json({ data: products.map(toSummary) });
  }),

  http.get(`${env.API_URL}/products/:productId`, async ({ params }) => {
    await networkDelay();
    const product = products.find((p) => p.supermodelId === params.productId);
    if (!product) {
      return HttpResponse.json(
        { message: 'Produit introuvable' },
        { status: 404 },
      );
    }
    return HttpResponse.json({ data: product });
  }),
];

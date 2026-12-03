import chaussettes from '@/testing/mocks/data/chaussettes.json';
import velo from '@/testing/mocks/data/velo.json';
import { Product } from '@/types/api';

import { getProfile, recommendSize } from '../personality';

const socks = chaussettes as unknown as Product;
const bike = velo as unknown as Product;

test('socks are an everyday grab-and-go product', () => {
  const profile = getProfile(socks);

  expect(profile.archetype).toBe('grab-and-go');
  expect(profile.packSize).toBe(3);
  expect(profile.sizeGuide.kind).toBe('shoe');
  expect(profile.co2Kg).toBeCloseTo(1.45, 1);
});

test('the gravel bike is a technical expedition product', () => {
  const profile = getProfile(bike);

  expect(profile.archetype).toBe('expedition');
  expect(profile.complexity).toBeGreaterThan(0.8);
  expect(profile.sizeGuide.kind).toBe('height');
  expect(profile.deliveryLabel).toBe('Livré en 48 h');
});

test('recommends a size from height or shoe size', () => {
  expect(recommendSize(getProfile(bike).sizeGuide, 178)?.size).toBe('M');
  // 173 cm sits between S and M: the smaller one is advised.
  expect(recommendSize(getProfile(bike).sizeGuide, 173)?.size).toBe('S');
  expect(recommendSize(getProfile(socks).sizeGuide, 41)?.size).toBe('39/42');
});

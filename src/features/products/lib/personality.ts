import { Product, Sku } from '@/types/api';

// The "personality engine": reads any Decathlon product payload and decides
// how the page should behave. Nothing here is specific to socks or bikes, so a
// new product JSON gets a fitting page without new code.

export type Archetype = 'grab-and-go' | 'expedition';

export type SizeGuide =
  | { kind: 'height'; ranges: { size: string; min: number; max: number }[] }
  | { kind: 'shoe'; ranges: { size: string; min: number; max: number }[] }
  | { kind: 'plain'; sizes: string[] };

export type ProductProfile = {
  archetype: Archetype;
  // 0 = everyday basic, 1 = technical, committing purchase
  complexity: number;
  price: number;
  currency: string;
  packSize: number;
  level?: string;
  guaranteeYears: number;
  lifetimeFrame: boolean;
  weightKg?: number;
  maxLoadKg?: number;
  sizeGuide: SizeGuide;
  co2Kg?: number;
  deliveryLabel?: string;
  storesWithStock: number;
};

const clamp = (n: number) => Math.min(1, Math.max(0, n));

const allSkus = (p: Product): Sku[] => p.models.flatMap((m) => m.skus);

const practiceLevel = (p: Product) =>
  p.structurationValues.find(
    (v) => v.structurationTypeLabel === 'niveau de pratique',
  )?.structurationValueLabel;

const LEVEL_WEIGHT: Record<string, number> = {
  débutant: 0,
  'tous niveaux': 0.3,
  intermédiaire: 0.5,
  confirmé: 0.8,
  expert: 1,
};

export const parseSizeGuide = (p: Product): SizeGuide => {
  // e.g. "XS : 154 - 165 cm" inside the "CHOISIR LA TAILLE" functionality
  const text = p.functionalities.map((f) => f.functionalityValue).join('\n');
  const heightRanges = [
    ...text.matchAll(
      /^\s*(XXS|XS|S|M|L|XL|XXL)\s*:\s*(\d+)\s*-\s*(\d+)\s*cm/gm,
    ),
  ].map(([, size, min, max]) => ({ size, min: +min, max: +max }));
  if (heightRanges.length > 1) return { kind: 'height', ranges: heightRanges };

  // e.g. sku sizes "35/38", "39/42"
  const labels = [...new Set(allSkus(p).map((s) => s.sizeValueLabel))];
  const shoeRanges = labels
    .map((size) => size.match(/^(\d+)\/(\d+)$/))
    .filter((m): m is RegExpMatchArray => !!m)
    .map(([size, min, max]) => ({ size, min: +min, max: +max }));
  if (shoeRanges.length === labels.length && shoeRanges.length > 0) {
    return { kind: 'shoe', ranges: shoeRanges };
  }

  return { kind: 'plain', sizes: labels };
};

export const recommendSize = (guide: SizeGuide, value: number) => {
  if (guide.kind === 'plain') return undefined;
  const matches = guide.ranges.filter((r) => value >= r.min && value <= r.max);
  // Between two sizes: the data says the smaller one rides more comfortably.
  return matches[0];
};

// "Ne pas dépasser le poids maximal cycliste + équipement de 110 Kg"
const parseMaxLoad = (restriction?: string) => {
  const match = restriction?.match(/(\d+)\s*kg/i);
  return match ? Number(match[1]) : undefined;
};

const DELIVERY: Record<string, string> = {
  'ud-0-48': 'Livré en 48 h',
};

export const getProfile = (p: Product): ProductProfile => {
  const skus = allSkus(p);
  const price = Math.min(...skus.map((s) => s.price));
  const level = practiceLevel(p);
  const guaranteeYears = parseInt(p.guarantee ?? '0', 10) || 0;
  const lifetime = /à vie/i.test(p.guarantee ?? '');

  const signals = [
    clamp(Math.log10(Math.max(price, 1)) / Math.log10(1500)),
    clamp(p.functionalities.length / 8),
    p.usageRestriction ? 1 : 0,
    p.notice ? 1 : 0,
    level ? (LEVEL_WEIGHT[level] ?? 0.5) : 0.5,
    lifetime ? 1 : clamp(guaranteeYears / 5),
  ];
  const complexity = signals.reduce((a, b) => a + b, 0) / signals.length;

  const co2 = parseFloat(p.climateImpactKgCO2e?.total ?? '');
  const leadTime = p.models[0]?.leadTimes?.[0]?.values[0]?.id;

  return {
    archetype: complexity >= 0.5 ? 'expedition' : 'grab-and-go',
    complexity,
    price,
    currency: skus[0]?.currency ?? 'EUR',
    packSize: skus[0]?.itemQuantity ?? 1,
    level,
    guaranteeYears,
    lifetimeFrame: lifetime,
    weightKg: skus[0]?.weight?.value,
    maxLoadKg: parseMaxLoad(p.usageRestriction),
    sizeGuide: parseSizeGuide(p),
    co2Kg: Number.isFinite(co2) ? co2 : undefined,
    deliveryLabel: leadTime ? DELIVERY[leadTime] : undefined,
    storesWithStock: new Set(skus.flatMap((s) => s.availableInStores ?? []))
      .size,
  };
};

import type { CSSProperties } from 'react';

// The chameleon stays inside Decathlon's identity: actions keep the brand
// blue, and the product colour tints the photo mat the product sits on.

const hexToRgb = (hex: string) => {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const mix = (a: number[], b: number[], t: number) =>
  a.map((v, i) => Math.round(v + (b[i] - v) * t));

const toHex = (rgb: number[]) =>
  `#${rgb.map((v) => v.toString(16).padStart(2, '0')).join('')}`;

const WORKSHOP = hexToRgb('#eef0f8');

export const productThemeVars = (hex: string): CSSProperties => {
  const rgb = hexToRgb(hex);
  return {
    // Light enough for black product photos, still visibly the product's hue.
    '--mat': toHex(mix(WORKSHOP, rgb, 0.12)),
    '--product-swatch': hex,
  } as CSSProperties;
};

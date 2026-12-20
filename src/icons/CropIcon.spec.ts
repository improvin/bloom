import { describe, expect, it } from 'vitest';
import { cropIconKind } from './CropIcon';

describe('cropIconKind', () => {
  it.each([
    ['malting barley', 'barley'],
    ['Feed barley', 'barley'],
    ['oats', 'oats'],
    ['winter wheat', 'wheat'],
    ['rye', 'rye'],
    ['rapeseed', 'oilseed'],
    ['turnip rape', 'oilseed'],
    ['field beans', 'legumes'],
    ['peas', 'legumes'],
    ['red clover', 'forage_legumes'],
    ['grass silage', 'forage_grass'],
    ['sugar beet', 'sugarbeet'],
  ])('%s → %s', (crop, kind) => {
    expect(cropIconKind(crop)).toBe(kind);
  });

  it('has no icon for crops Sprout does not cover', () => {
    expect(cropIconKind('buckwheat')).toBeUndefined();
    expect(cropIconKind('potato')).toBeUndefined();
  });
});

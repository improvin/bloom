import { describe, expect, it } from 'vitest';
import { cn } from './utils';

describe('cn', () => {
  it("keeps a colour beside Sprout's named text sizes", () => {
    expect(cn('text-small text-primary')).toBe('text-small text-primary');
    expect(cn('text-xsmall', 'text-tertiary')).toBe(
      'text-xsmall text-tertiary',
    );
    expect(cn('text-display text-brand')).toBe('text-display text-brand');
  });

  it('lets a later size replace an earlier one', () => {
    expect(cn('text-small', 'text-base')).toBe('text-base');
    expect(cn('text-sm', 'text-xsmall')).toBe('text-xsmall');
  });

  it('lets a later gap replace a named one, and the other way round', () => {
    expect(cn('gap-inline', 'gap-3')).toBe('gap-3');
    expect(cn('gap-3', 'gap-section')).toBe('gap-section');
    expect(cn('p-cards', 'p-2')).toBe('p-2');
    expect(cn('gap-cards', 'gap-x-2')).toBe('gap-cards gap-x-2');
  });
});

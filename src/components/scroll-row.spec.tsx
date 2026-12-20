import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ScrollRow } from './scroll-row';

describe('ScrollRow', () => {
  afterEach(cleanup);

  it('fades the left edge once scrolled', () => {
    render(
      <ScrollRow aria-label="Options">
        <button type="button">One</button>
      </ScrollRow>,
    );
    const start = screen.getByTestId('scroll-row-shadow-start');
    expect(start.className).toContain('opacity-0');

    const row = screen.getByRole('group', { name: 'Options' });
    row.scrollLeft = 40;
    fireEvent.scroll(row);
    expect(start.className).toContain('opacity-100');

    row.scrollLeft = 0;
    fireEvent.scroll(row);
    expect(start.className).toContain('opacity-0');
  });
});

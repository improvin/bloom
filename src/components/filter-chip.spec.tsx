import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FilterChip } from './filter-chip';

// The chip for a filter in use, shared by My farmers and My tasks (TASK-9).
describe('FilterChip', () => {
  afterEach(cleanup);

  it('shows its label and removes the filter on click', () => {
    const onRemove = vi.fn();
    render(<FilterChip label="Anna Exempel" onRemove={onRemove} />);
    const chip = screen.getByRole('button', {
      name: 'Remove filter: Anna Exempel',
    });
    expect(chip.textContent).toBe('Anna Exempel');
    fireEvent.click(chip);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});

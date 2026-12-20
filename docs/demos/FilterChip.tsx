import { useState } from 'react';
import { FilterChip } from '../../src/components/filter-chip';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Chips & tags', height: 160, subtitle: 'An applied filter you can remove' };

export default function FilterChipDemo() {
  const [chips, setChips] = useState(['Wheat', 'North', 'Has contract']);
  return (
    <Demo>
      <Variant label="click × to remove">
        {chips.map(label => (
          <FilterChip key={label} label={label} onRemove={() => setChips(chips.filter(chip => chip !== label))} />
        ))}
      </Variant>
    </Demo>
  );
}

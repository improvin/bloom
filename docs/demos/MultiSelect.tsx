import { useState } from 'react';
import { MultiSelect } from '../../src/components/multi-select';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Forms', height: 300, subtitle: 'Several choices: filled, dark' };

const OPTIONS = [
  { value: 'north', label: 'North' },
  { value: 'south', label: 'South' },
  { value: 'east', label: 'East' },
];

function One({ variant, initial }: { variant: 'filled' | 'dark'; initial: string[] }) {
  const [values, setValues] = useState<string[]>(initial);
  return <MultiSelect values={values} onValuesChange={setValues} options={OPTIONS} allLabel="All regions" variant={variant} aria-label="Region" />;
}

export default function MultiSelectDemo() {
  return (
    <Demo>
      <Variant label="filled (brand): none · one · several">
        <One variant="filled" initial={[]} />
        <One variant="filled" initial={['north']} />
        <One variant="filled" initial={['north', 'east']} />
      </Variant>
      <Variant label="dark (default): floating glass">
        <One variant="dark" initial={[]} />
      </Variant>
    </Demo>
  );
}

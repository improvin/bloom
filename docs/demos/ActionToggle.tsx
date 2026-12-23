import { useState } from 'react';
import { ActionToggle } from '../../src/components/action-toggle';
import { ComputerIcon, PhoneIcon } from '../../src/icons/sprout';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Actions', height: 300, subtitle: 'Two ways to do one thing: the chosen one is the button' };

const OPTIONS = [
  { value: 'phone', label: 'Capture call', icon: <PhoneIcon aria-hidden /> },
  { value: 'noPhone', label: 'Capture without phone', icon: <ComputerIcon aria-hidden /> },
] as const;

function One({ start }: { start: 'phone' | 'noPhone' }) {
  const [value, setValue] = useState<'phone' | 'noPhone'>(start);
  return (
    <div className="w-96">
      <ActionToggle options={OPTIONS} value={value} onValueChange={setValue} onAction={() => undefined} aria-label="Capture call" />
    </div>
  );
}

export default function ActionToggleDemo() {
  return (
    <Demo>
      <Variant label="with the phone (default) · without phone chosen">
        <One start="phone" />
        <One start="noPhone" />
      </Variant>
    </Demo>
  );
}

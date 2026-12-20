import { useState } from 'react';
import { Switch } from '../../src/components/switch';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Actions', height: 220, subtitle: 'On/off with its label' };

function One({ size, initial }: { size?: 'default' | 'sm'; initial: boolean }) {
  const [checked, setChecked] = useState(initial);
  return <Switch checked={checked} onCheckedChange={setChecked} label="Reminders" size={size} />;
}

export default function SwitchDemo() {
  return (
    <Demo>
      <Variant label="default: off · on">
        <One initial={false} />
        <One initial />
      </Variant>
      <Variant label="sm">
        <One size="sm" initial={false} />
        <One size="sm" initial />
      </Variant>
    </Demo>
  );
}

import { useState } from 'react';
import { Toggle } from '../../src/components/toggle';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Actions', height: 440, subtitle: 'Two options in a pill track' };

const OPTIONS = [
  { value: 'list', label: 'List' },
  { value: 'map', label: 'Map' },
] as const;

function One(props: { inverted?: boolean; outlined?: boolean; floating?: boolean; size?: 'default' | 'sm' }) {
  const [value, setValue] = useState<'list' | 'map'>('list');
  return <Toggle options={OPTIONS} value={value} onValueChange={setValue} aria-label="View" {...props} />;
}

export default function ToggleDemo() {
  return (
    <Demo>
      <Variant label="default · sm">
        <One />
        <One size="sm" />
      </Variant>
      <Variant label="inverted (on a card)">
        <div className="rounded-lg bg-foreground p-4">
          <One inverted />
        </div>
      </Variant>
      <Variant label="outlined (on floating cards)">
        <One outlined />
      </Variant>
      <Variant label="floating (glass, over a photo or map)">
        <div className="flex w-full items-center justify-center rounded-lg bg-[linear-gradient(135deg,#5b6b3a,#c9a86a_55%,#3b5160)] p-6">
          <One floating />
        </div>
      </Variant>
    </Demo>
  );
}

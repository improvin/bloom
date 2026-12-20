import { useState } from 'react';
import { Select } from '../../src/components/select';
import { FilterIcon } from '../../src/icons/sprout';
import { CropIcon } from '../../src/icons/CropIcon';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Forms', height: 520, subtitle: 'One choice: default, filled, selector, quiet; sm' };

const OPTIONS = [
  // No icon: text only, at the very left.
  { value: 'all', label: 'All crops' },
  // Crops with their icon, in the brand colour, in the list and on the button.
  { value: 'wheat', label: 'Wheat', icon: <CropIcon crop="wheat" className="size-5" /> },
  { value: 'barley', label: 'Malting barley', icon: <CropIcon crop="barley" className="size-5" /> },
  { value: 'oats', label: 'Oats', icon: <CropIcon crop="oats" className="size-5" /> },
];

function One(props: { variant?: 'default' | 'filled' | 'selector' | 'quiet'; size?: 'default' | 'sm'; disabled?: boolean; icon?: boolean; crop?: string }) {
  const [value, setValue] = useState(props.crop ?? 'all');
  // Every Select fills its container's width: here 224px.
  return (
    <div className="w-56">
    <Select
      value={value}
      onValueChange={setValue}
      options={OPTIONS}
      aria-label="Crop"
      variant={props.variant}
      size={props.size}
      disabled={props.disabled}
      icon={props.icon ? <FilterIcon aria-hidden className="size-5" /> : undefined}
    />
    </div>
  );
}

export default function SelectDemo() {
  return (
    <Demo>
      <Variant label="default (floating glass) · sm · disabled">
        <One />
        <One crop="wheat" />
        <One size="sm" />
        <One disabled />
      </Variant>
      <Variant label="filled · with filter icon">
        <One variant="filled" />
        <One variant="filled" icon />
      </Variant>
      <Variant label="selector · with filter icon">
        <One variant="selector" />
        <One variant="selector" icon />
      </Variant>
      <Variant label="quiet">
        <One variant="quiet" />
        <One variant="quiet" icon />
      </Variant>
    </Demo>
  );
}

import { useState } from 'react';
import { DropdownList, DropdownOption } from '../../src/components/dropdown';
import { Input } from '../../src/components/input';
import { ChevronDownIcon } from '../../src/icons/sprout';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Forms', height: 380, subtitle: 'The shared dropdown panel every menu and list uses' };

const FARMERS = ['Aino Virta', 'Eero Laine', 'Helmi Koski'];

export default function DropdownDemo() {
  const [active, setActive] = useState(0);
  const [chosen, setChosen] = useState('');
  return (
    <Demo>
      <Variant label="a field's list, under the field (as wide as it)">
        <div className="relative mb-48 w-72">
          <div className="relative">
            <Input value={chosen} placeholder="Choose a farmer" readOnly role="combobox" aria-expanded aria-controls="farmers" shape="pill" className="pr-12" />
            <ChevronDownIcon aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-6 -translate-y-1/2 text-brand-primary" />
          </div>
          <DropdownList id="farmers" label="Farmers" hidden={false}>
            {FARMERS.map((name, index) => (
              <DropdownOption key={name} id={`farmer-${index}`} active={active === index} onActivate={() => setActive(index)} onChoose={() => setChosen(name)}>
                {name}
              </DropdownOption>
            ))}
          </DropdownList>
        </div>
      </Variant>
    </Demo>
  );
}

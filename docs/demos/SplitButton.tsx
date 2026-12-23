import { useState } from 'react';
import { ComputerIcon, MicIcon, PhoneIcon } from '../../src/icons/sprout';
import { SplitButton } from '../../src/components/split-button';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = {
  group: 'Actions',
  height: 320,
  subtitle: 'A selector: choose a way in the menu, then press the button',
};

type Way = 'phone' | 'computer' | 'record';

export default function SplitButtonDemo() {
  const [way, setWay] = useState<Way>('phone');
  return (
    <Demo>
      <Variant label="click the chevron to choose">
        <div style={{ width: 340 }}>
          <SplitButton<Way>
            label="Call Helmi Malli"
            options={[
              {
                value: 'phone',
                label: 'Call with phone',
                mainLabel: 'Call Helmi Malli',
                icon: <PhoneIcon />,
              },
              {
                value: 'computer',
                label: 'Call from this computer',
                mainLabel: 'Call Helmi Malli',
                icon: <ComputerIcon />,
              },
              {
                value: 'record',
                label: 'Record without calling',
                icon: <MicIcon />,
                disabled: true,
                note: 'A capture is running.',
              },
            ]}
            value={way}
            onChange={setWay}
            onMain={() => {}}
            menuLabel="More ways to call"
          />
        </div>
      </Variant>
    </Demo>
  );
}

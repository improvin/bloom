import { Chip } from '../../src/components/card';
import { ScrollRow } from '../../src/components/scroll-row';
import { CropIcon } from '../../src/icons/CropIcon';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Navigation', height: 220, subtitle: 'A row that scrolls sideways, fading at the edges' };

const CROPS = ['Wheat', 'Malting barley', 'Oats', 'Rye', 'Rapeseed', 'Peas', 'Forage grass', 'Sugar beet', 'Corn', 'Legumes'];

export default function ScrollRowDemo() {
  return (
    <Demo>
      <Variant label="with arrows (hover)">
        <div className="w-80">
          <ScrollRow arrows aria-label="Crops" rowClassName="gap-inline" fadeClassName="to-background">
            {CROPS.map(crop => (
              <Chip key={crop} className="min-w-0 shrink-0 bg-foreground px-4">
                <CropIcon crop={crop} className="mr-1 size-4 text-brand-primary" />
                {crop}
              </Chip>
            ))}
          </ScrollRow>
        </div>
      </Variant>
    </Demo>
  );
}

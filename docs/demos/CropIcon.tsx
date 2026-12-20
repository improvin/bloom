import { CropIcon } from '../../src/icons/CropIcon';
import { Demo, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Icons', height: 380, subtitle: 'The one place a crop name maps to its icon' };

const CROPS = ['wheat', 'rye', 'malting barley', 'oats', 'corn', 'sugar beet', 'rapeseed', 'peas', 'forage legumes', 'forage grass', 'sugar', 'flowers', 'garlic', 'oil plant', 'almond tree', 'pepper'];

export default function CropIconDemo() {
  return (
    <Demo>
      <div className="flex flex-wrap gap-cards">
        {CROPS.map(crop => (
          <div key={crop} className="flex w-28 flex-col items-center gap-2 rounded-lg bg-foreground p-3 text-center">
            <CropIcon crop={crop} className="size-6 text-brand-primary" />
            <span className="text-small capitalize">{crop}</span>
          </div>
        ))}
      </div>
    </Demo>
  );
}

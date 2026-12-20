import * as icons from '../../src/icons/sprout';
import { Demo, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Icons', height: 2400, subtitle: 'Every Sprout icon, in currentColor; size with a class' };

export default function SproutIconsDemo() {
  return (
    <Demo>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-cards">
        {Object.entries(icons).map(([name, Icon]) => (
          <div key={name} className="flex flex-col items-center gap-2 rounded-lg bg-foreground p-3 text-center">
            <Icon className="size-6 text-primary" />
            <span className="text-xsmall leading-4 break-all text-tertiary">{name.replace(/Icon$/, '')}</span>
          </div>
        ))}
      </div>
    </Demo>
  );
}

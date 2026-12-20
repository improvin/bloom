import { cn } from '../../src/lib/utils';
import { FLOATING_CARD } from '../../src/components/floating';
import { WaterIcon } from '../../src/icons/sprout';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Containers', height: 320, subtitle: "FLOATING_CARD: the start page's blurred cards over the photo" };

export default function FloatingCardDemo() {
  return (
    <Demo>
      <Variant label="over a photo">
        <div className="flex h-48 w-full items-center justify-center rounded-lg bg-[linear-gradient(135deg,#5b6b3a,#c9a86a_55%,#3b5160)] p-6">
          <div className={cn(FLOATING_CARD, 'flex w-72 flex-col gap-1 rounded-lg p-5')}>
            <div className="flex items-start justify-between gap-4">
              <p className="label-caps text-tertiary">Weather</p>
              <WaterIcon aria-hidden className="size-5 shrink-0 text-tertiary" />
            </div>
            <p className="text-2xl">4° · light rain</p>
          </div>
        </div>
      </Variant>
    </Demo>
  );
}

import { Button } from '../../src/components/button';
import { ArrowForwardIcon, ChevronDownIcon, ChevronUpIcon, EditIcon, FarmerIcon, MoreIcon, PlusIcon } from '../../src/icons/sprout';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Actions', height: 820, subtitle: 'Pill buttons: primary, outline, tertiary, ghost, link, destructive' };

const VARIANTS = ['default', 'outline', 'tertiary', 'ghost', 'link', 'destructive'] as const;

export default function ButtonDemo() {
  return (
    <Demo>
      {VARIANTS.map(variant => (
        <Variant key={variant} label={variant === 'default' ? 'default (primary)' : variant}>
          <Button variant={variant}>
            <PlusIcon aria-hidden /> Add task
          </Button>
          <Button variant={variant} size="sm">
            <EditIcon aria-hidden /> Small
          </Button>
          <Button variant={variant} disabled>
            Disabled
          </Button>
        </Variant>
      ))}
      <Variant label="icon">
        <Button size="icon" variant="tertiary" aria-label="More">
          <MoreIcon aria-hidden />
        </Button>
        <Button size="icon" variant="ghost" aria-label="Edit">
          <EditIcon aria-hidden />
        </Button>
      </Variant>
      <Variant label="Full width: icon and label left, chevron right">
        <div className="w-full max-w-md">
          <Button variant="outline" width="full">
            <FarmerIcon aria-hidden /> All farmers
            <ChevronDownIcon aria-hidden />
          </Button>
        </div>
      </Variant>
      <Variant label="collapse: a wide card · a narrow card (icon only, label on hover)">
        {[448, 300].map(width => (
          <div key={width} style={{ width }} className="@container flex items-center gap-4 rounded-lg bg-foreground px-5 py-4">
            <p className="min-w-0 flex-1 truncate text-base">M. Näyte</p>
            <Button size="sm" collapse>
              <ArrowForwardIcon aria-hidden /> Open detailed view
            </Button>
            <Button size="icon-sm" variant="outline" aria-label="Hide">
              <ChevronUpIcon aria-hidden />
            </Button>
          </div>
        ))}
      </Variant>
      <Variant label="Secondary left, main action right">
        <div className="flex w-full max-w-md justify-between">
          <Button variant="outline">Cancel</Button>
          <Button>Save</Button>
        </div>
      </Variant>
    </Demo>
  );
}

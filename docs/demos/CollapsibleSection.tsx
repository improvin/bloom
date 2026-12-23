import { Button } from '../../src/components/button';
import { CollapsibleSection } from '../../src/components/collapsible-section';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = {
  group: 'Containers',
  height: 560,
  subtitle: 'A titled group that shows and hides',
};

export default function CollapsibleSectionDemo() {
  return (
    <Demo>
      <Variant label="a group in a list (no background), with count and action">
        <div className="w-full max-w-xl">
          <CollapsibleSection
            title="Today"
            count={4}
            action={
              <Button size="sm" variant="outline">
                Add task
              </Button>
            }
          >
            <p className="text-small text-tertiary">Four tasks due today.</p>
          </CollapsibleSection>
        </div>
      </Variant>
      <Variant label="standing alone: card, open">
        <div className="w-full max-w-xl">
          <CollapsibleSection title="Unlinked calls" count={3} card>
            <p className="text-small text-tertiary">
              Three calls without a farmer.
            </p>
          </CollapsibleSection>
        </div>
      </Variant>
      <Variant label="card, folded: the same gap above and below, title and chevron where they are when open">
        <div className="w-full max-w-xl">
          <CollapsibleSection
            title="Unlinked calls"
            count={3}
            card
            defaultOpen={false}
          >
            <p className="text-small text-tertiary">
              Three calls without a farmer.
            </p>
          </CollapsibleSection>
        </div>
      </Variant>
    </Demo>
  );
}

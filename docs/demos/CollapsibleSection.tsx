import { Button } from '../../src/components/button';
import { CollapsibleSection } from '../../src/components/collapsible-section';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Containers', height: 420, subtitle: 'A titled group that shows and hides' };

export default function CollapsibleSectionDemo() {
  return (
    <Demo>
      <Variant label="on the page, with count and action">
        <div className="w-full max-w-xl">
          <CollapsibleSection title="Today" count={4} action={<Button size="sm" variant="outline">Add task</Button>}>
            <p className="text-small text-tertiary">Four tasks due today.</p>
          </CollapsibleSection>
        </div>
      </Variant>
      <Variant label="onCard, folded">
        <div className="w-full max-w-xl rounded-lg bg-foreground p-5">
          <CollapsibleSection title="Done" count={12} onCard defaultOpen={false}>
            <p className="text-small text-tertiary">Twelve tasks done.</p>
          </CollapsibleSection>
        </div>
      </Variant>
    </Demo>
  );
}

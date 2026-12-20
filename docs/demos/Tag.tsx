import { Count } from '../../src/components/count';
import { Tag } from '../../src/components/tag';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Chips & tags', height: 220, subtitle: 'Tag (passive, new) and Count' };

export default function TagDemo() {
  return (
    <Demo>
      <Variant label="Tag: passive · new">
        <Tag>WIP</Tag>
        <Tag variant="new">New</Tag>
      </Variant>
      <Variant label="Count: (N) in tertiary grey">
        <span className="text-base">Tasks <Count value={4} /></span>
        <span className="text-base text-brand-primary">Calls <Count value={12} /></span>
      </Variant>
    </Demo>
  );
}

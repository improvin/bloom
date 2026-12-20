import { MoreMenu } from '../../src/components/more-menu';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Actions', height: 300, subtitle: 'The ⋯ menu; a danger item in the error colour' };

export default function MoreMenuDemo() {
  return (
    <Demo>
      <Variant label="click to open">
        <MoreMenu
          label="More for this call"
          items={[
            { label: 'Change farmer', onSelect: () => {} },
            { label: 'Download transcript', onSelect: () => {} },
            { label: 'Not available yet', onSelect: () => {}, disabled: true },
            { label: 'Delete call', onSelect: () => {}, danger: true },
          ]}
        />
      </Variant>
    </Demo>
  );
}

import { StatusTag } from '../../src/components/activity-tag';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Chips & tags', height: 260, subtitle: 'Success, warning or error, in the palette colours' };

const STATES = [
  { status: 'success', label: 'Completed' },
  { status: 'warning', label: 'Due today' },
  { status: 'error', label: 'Overdue' },
] as const;

export default function StatusTagDemo() {
  return (
    <Demo>
      <Variant label="filled: grey, icon in colour">
        {STATES.map(s => <StatusTag key={s.status} status={s.status}>{s.label}</StatusTag>)}
      </Variant>
      <Variant label="semantic: the state's colour on a 15% fill">
        {STATES.map(s => <StatusTag key={s.status} status={s.status} look="semantic">{s.label}</StatusTag>)}
      </Variant>
      <Variant label="icon only (filled · semantic)">
        {STATES.map(s => <StatusTag key={s.status} status={s.status} iconOnly>{s.label}</StatusTag>)}
        {STATES.map(s => <StatusTag key={`${s.status}-s`} status={s.status} look="semantic" iconOnly>{s.label}</StatusTag>)}
      </Variant>
    </Demo>
  );
}

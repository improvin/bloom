import { ActivityTag } from '../../src/components/activity-tag';
import { PhoneIcon, InfoIcon, TextIcon } from '../../src/icons/sprout';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Chips & tags', height: 200, subtitle: "A farmer's activity: a new message, tasks due today" };

export default function ActivityTagDemo() {
  return (
    <Demo>
      <Variant label="filled: grey, icon in primary · secondary · accent (a button when it opens the activity)">
        <ActivityTag icon={<TextIcon />} onClick={() => {}}>
          1 New
        </ActivityTag>
        <ActivityTag icon={<InfoIcon />} tone="secondary" onClick={() => {}}>
          2 tasks today
        </ActivityTag>
        <ActivityTag icon={<PhoneIcon />} tone="accent" onClick={() => {}}>
          1 missed call
        </ActivityTag>
      </Variant>
      <Variant label="semantic: the tone's colour on a 15% fill">
        <ActivityTag icon={<TextIcon />} look="semantic">
          1 New
        </ActivityTag>
        <ActivityTag icon={<InfoIcon />} tone="secondary" look="semantic">
          2 tasks today
        </ActivityTag>
        <ActivityTag icon={<PhoneIcon />} tone="accent" look="semantic">
          1 missed call
        </ActivityTag>
      </Variant>
    </Demo>
  );
}

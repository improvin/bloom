import { useState } from 'react';
import { IconButtonToggle } from '../../src/components/icon-button-toggle';
import { Toggle } from '../../src/components/toggle';
import { ListBulletedIcon, QueryStatsIcon } from '../../src/icons/sprout';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Actions', height: 640, subtitle: 'Two options in a pill track, with or without icons' };

const OPTIONS = [
  { value: 'list', label: 'List' },
  { value: 'map', label: 'Map' },
] as const;

function One(props: { inverted?: boolean; outlined?: boolean; floating?: boolean; size?: 'default' | 'sm' }) {
  const [value, setValue] = useState<'list' | 'map'>('list');
  return <Toggle options={OPTIONS} value={value} onValueChange={setValue} aria-label="View" {...props} />;
}

const VIEWS = [
  { value: 'graph', label: 'Graph', icon: QueryStatsIcon },
  { value: 'list', label: 'List', icon: ListBulletedIcon },
] as const;

function Icons(props: { inverted?: boolean; iconOnly?: boolean; start?: 'graph' | 'list' }) {
  const [value, setValue] = useState<'graph' | 'list'>(props.start ?? 'graph');
  return <IconButtonToggle options={VIEWS} value={value} onValueChange={setValue} aria-label="Show prices as" inverted={props.inverted} iconOnly={props.iconOnly} />;
}

export default function ToggleDemo() {
  return (
    <Demo>
      <Variant label="default · sm">
        <One />
        <One size="sm" />
      </Variant>
      <Variant label="inverted (on a card)">
        <div className="rounded-lg bg-foreground p-4">
          <One inverted />
        </div>
      </Variant>
      <Variant label="outlined (on floating cards)">
        <One outlined />
      </Variant>
      <Variant label="IconButtonToggle · Graph chosen · List chosen">
        <Icons />
        <Icons start="list" />
      </Variant>
      <Variant label="IconButtonToggle iconOnly · Graph chosen · List chosen">
        <Icons iconOnly />
        <Icons iconOnly start="list" />
      </Variant>
      <Variant label="IconButtonToggle inverted (on a card)">
        <div className="rounded-lg bg-foreground p-4">
          <Icons inverted />
        </div>
      </Variant>
      <Variant label="floating (glass, over a photo or map)">
        <div className="flex w-full items-center justify-center rounded-lg bg-[linear-gradient(135deg,#5b6b3a,#c9a86a_55%,#3b5160)] p-6">
          <One floating />
        </div>
      </Variant>
    </Demo>
  );
}

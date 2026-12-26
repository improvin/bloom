import {
  Avatar,
  Card,
  CardTitle,
  Chip,
  SmallCard,
  SmallCardLabel,
} from '../../src/components/card';
import { CropIcon } from '../../src/icons/CropIcon';
import { DealIcon, WeightIcon } from '../../src/icons/sprout';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = {
  group: 'Containers',
  height: 560,
  subtitle: 'Card, CardTitle, SmallCard, Chip and Avatar',
};

export default function CardDemo() {
  return (
    <Demo>
      <Variant label="Card with CardTitle: label at the left, icon top right">
        <Card className="flex w-80 flex-col gap-cards">
          <CardTitle icon={DealIcon}>Today's price</CardTitle>
          <p className="text-display">€214/t</p>
          <p className="text-small text-tertiary">Malting barley, delivered</p>
        </Card>
      </Variant>
      <Variant label="SmallCard: label 13px white, unit grey, value with its icon · with no data">
        <div className="grid w-[36rem] grid-cols-3 gap-cards rounded-lg bg-foreground p-5">
          <SmallCard
            label="Today's price"
            unit="€/t"
            icon={DealIcon}
            value="213"
          />
          <SmallCard label="Volume" unit="t" icon={WeightIcon} value="90" />
          <SmallCard
            label="Volume"
            unit="t"
            icon={WeightIcon}
            value={<span className="text-tertiary">N/A</span>}
          />
        </div>
      </Variant>
      <Variant label="SmallCardLabel on an outlined card (no unit)">
        <div className="w-80 rounded-lg bg-foreground p-5">
          <div className="flex flex-col gap-3 rounded-lg border border-[var(--background-color-background)] p-4">
            <SmallCardLabel>Contact details</SmallCardLabel>
            <p className="text-sm text-primary">+358 40 000 0000</p>
          </div>
        </div>
      </Variant>
      <Variant label="Chip (on a card) · Avatar (hover for the name)">
        <div className="flex gap-inline rounded-lg bg-foreground p-4">
          <Chip>
            <CropIcon crop="wheat" className="mr-1 size-4 text-brand-primary" />{' '}
            Wheat
          </Chip>
          <Chip>Oats</Chip>
        </div>
        <Avatar name="Koski Farm" />
        <Avatar name="Aino Virta" />
      </Variant>
    </Demo>
  );
}

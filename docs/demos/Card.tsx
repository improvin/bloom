import { Avatar, Card, CardTitle, Chip } from '../../src/components/card';
import { CropIcon } from '../../src/icons/CropIcon';
import { DealIcon } from '../../src/icons/sprout';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Containers', height: 380, subtitle: 'Card, CardTitle, Chip and Avatar' };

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
      <Variant label="Chip (on a card) · Avatar (hover for the name)">
        <div className="flex gap-inline rounded-lg bg-foreground p-4">
        <Chip>
          <CropIcon crop="wheat" className="mr-1 size-4 text-brand-primary" /> Wheat
        </Chip>
        <Chip>Oats</Chip>
        </div>
        <Avatar name="Koski Farm" />
        <Avatar name="Aino Virta" />
      </Variant>
    </Demo>
  );
}

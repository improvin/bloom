import { SectionCard } from '../../src/components/section-card';
import { Switch } from '../../src/components/switch';
import { ContractsIcon, FieldIcon } from '../../src/icons/sprout';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Containers', height: 520, subtitle: 'A card with an icon title that folds' };

export default function SectionCardDemo() {
  return (
    <Demo>
      <Variant label="open, with note, tooltip and action">
        <div className="w-full max-w-xl">
          <SectionCard
            title="Contracts"
            titleNote="(3)"
            titleTooltip="Signed this season"
            icon={ContractsIcon}
            action={<Switch checked onCheckedChange={() => {}} label="" aria-label="Only open" size="sm" />}
          >
            <p className="text-small text-tertiary">Three contracts, 420 t in all.</p>
          </SectionCard>
        </div>
      </Variant>
      <Variant label="small · folded at first">
        <div className="w-full max-w-xl">
          <SectionCard title="Fields" icon={FieldIcon} small defaultOpen={false}>
            <p className="text-small text-tertiary">12 fields, 86 ha.</p>
          </SectionCard>
        </div>
      </Variant>
    </Demo>
  );
}

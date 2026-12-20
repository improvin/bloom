import { Button } from '../../src/components/button';
import { Tooltip } from '../../src/components/tooltip';
import { TooltipRich } from '../../src/components/tooltip-rich';
import { EditIcon, InfoIcon } from '../../src/icons/sprout';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Feedback', height: 260, subtitle: 'Tooltip and TooltipRich: on hover only, never on focus' };

export default function TooltipDemo() {
  return (
    <Demo>
      <Variant label="Tooltip: hover the buttons">
        <Tooltip label="Opens the farmer">
          <Button variant="outline">Hover me</Button>
        </Tooltip>
        <Button size="icon" variant="tertiary" aria-label="Edit note">
          <EditIcon aria-hidden />
        </Button>
      </Variant>
      <Variant label="TooltipRich: hover the ? icon">
        <span className="flex items-center gap-2 text-base">
          Reached <TooltipRich label="Reached" text="The farmer was told about the new price." />
        </span>
        <span className="flex items-center gap-2 text-base">
          <InfoIcon aria-hidden className="size-5" /> Not recorded
        </span>
      </Variant>
    </Demo>
  );
}

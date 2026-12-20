import { MenuFlyout, menuItemClass } from '../../src/components/menu-flyout';
import { FarmerIcon, OverviewIcon, DocumentsIcon } from '../../src/icons/sprout';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Navigation', height: 260, subtitle: "The collapsed side menu's name flyout, on hover" };

export default function MenuFlyoutDemo() {
  return (
    <Demo>
      <Variant label="hover an icon: current · plain · disabled">
        <div className="flex flex-col gap-2 rounded-lg bg-foreground p-2">
          <MenuFlyout label="Overview" icon={<OverviewIcon />} current>
            <a href="#" className={menuItemClass({ current: true })} aria-label="Overview"><OverviewIcon /></a>
          </MenuFlyout>
          <MenuFlyout label="Farmers" icon={<FarmerIcon />}>
            <a href="#" className={menuItemClass({})} aria-label="Farmers"><FarmerIcon /></a>
          </MenuFlyout>
          <MenuFlyout label="Documents" icon={<DocumentsIcon />} disabled reason="Coming soon" tag={{ label: 'WIP' }}>
            <span className={menuItemClass({ disabled: true })} aria-disabled aria-label="Documents"><DocumentsIcon /></span>
          </MenuFlyout>
        </div>
      </Variant>
    </Demo>
  );
}

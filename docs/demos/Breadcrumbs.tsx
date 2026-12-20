import { Breadcrumbs } from '../../src/components/breadcrumbs';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Navigation', height: 150, subtitle: 'Under a page title; earlier steps link' };

export default function BreadcrumbsDemo() {
  return (
    <Demo>
      <Variant label="three steps">
        <Breadcrumbs crumbs={[{ label: 'Farmers', to: '#' }, { label: 'Koski Farm', to: '#' }, { label: 'Calls' }]} />
      </Variant>
    </Demo>
  );
}

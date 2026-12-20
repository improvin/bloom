import { Input } from '../../src/components/input';
import { SearchIcon } from '../../src/icons/sprout';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Forms', height: 260, subtitle: 'Text field; typed text shows in brand primary while focused' };

export default function InputDemo() {
  return (
    <Demo>
      <Variant label="search bar (pill) · field: filled · disabled">
        <div className="grid w-full max-w-xl gap-cards">
          <Input shape="pill" icon={<SearchIcon />} aria-label="Search farmers" placeholder="Type to search" />
          <Input placeholder="Type a crop" defaultValue="Malting barley" />
          <Input placeholder="Not editable" disabled />
        </div>
      </Variant>
    </Demo>
  );
}

import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Containers', height: 360, subtitle: 'Brand thumb on a rounded 8px track, on every scrolling area' };

const ROWS = Array.from({ length: 14 }, (_, index) => `Koski Farm field ${index + 1}`);

function List() {
  return (
    <div className="h-48 w-64 overflow-y-auto pr-2">
      {ROWS.map(row => (
        <p key={row} className="py-1.5 text-base">{row}</p>
      ))}
    </div>
  );
}

export default function ScrollbarDemo() {
  return (
    <Demo>
      <Variant label="on the page · on a card (scrollbar-on-card)">
        <List />
        <div className="scrollbar-on-card rounded-lg bg-foreground p-4">
          <List />
        </div>
      </Variant>
      <Variant label="sideways">
        <div className="w-full max-w-md overflow-x-auto pb-2">
          <p className="w-[900px] text-base">A long row that scrolls sideways, with the same brand thumb under it.</p>
        </div>
      </Variant>
    </Demo>
  );
}

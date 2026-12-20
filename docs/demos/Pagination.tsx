import { useState } from 'react';
import { PagerBar, Pagination } from '../../src/components/pagination';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Navigation', height: 360, subtitle: 'Pagination and the PagerBar under long lists' };

export default function PaginationDemo() {
  const [page, setPage] = useState(3);
  const [round, setRound] = useState(1);
  const [bar, setBar] = useState(5);
  return (
    <Demo>
      <Variant label="Pagination">
        <Pagination page={page} pageCount={12} onPageChange={setPage} />
      </Variant>
      <Variant label="Pagination round">
        <Pagination page={round} pageCount={4} onPageChange={setRound} round />
      </Variant>
      <Variant label="PagerBar">
        <div className="relative h-24 w-full overflow-hidden rounded-lg">
          <PagerBar page={bar} pageCount={20} onPageChange={setBar} className="!absolute" />
        </div>
      </Variant>
    </Demo>
  );
}

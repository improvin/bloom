import { Fragment } from 'react';
import { cn } from '../lib/utils';
import { useLink, useT } from '../lib/text';

// Breadcrumbs under a page title, in Sprout xsmall (11px) caps and tertiary
// grey; the current page is bolder. The brand primary only shows on
// an earlier step while it is hovered or clicked. A step links (`to`) or
// acts (`onClick`).

export interface Crumb {
  label: string;
  to?: string;
  onClick?: () => void;
}

const step =
  'rounded-sm text-tertiary transition-colors hover:text-brand-primary active:text-brand-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-primary';

export function Breadcrumbs({
  crumbs,
  className,
}: {
  crumbs: Crumb[];
  className?: string;
}) {
  const t = useT();
  const Link = useLink();
  return (
    <nav aria-label={t('common.breadcrumb')} className={className}>
      <ol className="flex flex-wrap items-center gap-2 text-xsmall leading-4 font-medium tracking-[0.04em] uppercase">
        {crumbs.map((crumb, index) => {
          const current = index === crumbs.length - 1;
          return (
            <Fragment key={`${index}-${crumb.label}`}>
              {index > 0 && (
                <li aria-hidden className="text-tertiary">
                  /
                </li>
              )}
              <li>
                {current ? (
                  <span
                    aria-current="page"
                    className="font-semibold text-tertiary"
                  >
                    {crumb.label}
                  </span>
                ) : crumb.to ? (
                  <Link to={crumb.to} className={step}>
                    {crumb.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={crumb.onClick}
                    className={cn(step, 'uppercase')}
                  >
                    {crumb.label}
                  </button>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}

import { CloseIcon } from '../icons/sprout';
import { Button } from './button';
import { useT } from '../lib/text';

/** A filter in use, as on My farmers; clicking it removes it. */
export function FilterChip({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  const t = useT();
  return (
    <Button
      size="sm"
      variant="outline"
      onClick={onRemove}
      aria-label={t('farmers.removeFilter', { label })}
      className="min-w-0 shrink-0"
    >
      {label}
      <CloseIcon />
    </Button>
  );
}

import { Dialog as DialogPrimitive } from 'radix-ui';
import type { ComponentType, ReactNode, SVGProps } from 'react';
import { CloseIcon } from '../icons/sprout';
import { Button } from './button';
import { useT } from '../lib/text';

// Sprout's Dialog: a box in the background grey (outlined faintly) over a
// dimmed page, centred, 640px at most and the screen less 16px a side on a
// phone, 32px inside on every edge (24px on a phone). At the top an icon and the title (white), the close cross as an
// outline icon button on the right; then the content, whose actions follow
// Sprout: secondary left and primary right, or stacked full width (primary
// on top) on a phone.

export function Dialog({
  open,
  onOpenChange,
  title,
  icon: Icon,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  children: ReactNode;
}) {
  const t = useT();
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-40 bg-black/60" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="@container fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-160 -translate-x-1/2 -translate-y-1/2 flex-col gap-section overflow-y-auto rounded-lg border border-white/20 bg-background p-6 text-primary shadow-lg focus-visible:outline-none sm:p-8"
        >
          <div className="flex items-center gap-3">
            {Icon && <Icon aria-hidden className="size-6 shrink-0" />}
            <DialogPrimitive.Title className="mr-auto text-lg leading-7 font-normal">
              {title}
            </DialogPrimitive.Title>
            <Button
              variant="outline"
              size="icon-sm"
              aria-label={t('common.close')}
              onClick={() => onOpenChange(false)}
            >
              <CloseIcon />
            </Button>
          </div>
          {children}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

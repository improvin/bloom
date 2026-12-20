import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Sprout's named text sizes (index.css) are font sizes: without this,
// tailwind-merge would take text-small for a colour and drop text-primary.
// The named spacing (gap-section, gap-cards, gap-inline) is spacing: without
// it, a later gap-3 would not replace gap-inline.
const twMerge = extendTailwindMerge({
  extend: {
    theme: { spacing: ['section', 'cards', 'inline'] },
    classGroups: {
      'font-size': [{ text: ['xsmall', 'small', 'display'] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

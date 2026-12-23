// A count after a label: in brackets, regular weight, in the tertiary grey
// ("Calls (3)"). Inside a brand-filled control (a main button, an active
// tab or pill) it keeps that control's own text colour, as tertiary grey
// on brand green is unreadable (DES-23).

export function Count({ value }: { value: number }) {
  return (
    <span className="font-normal text-tertiary tabular-nums in-[.bg-brand-primary]:text-current">
      ({value})
    </span>
  );
}

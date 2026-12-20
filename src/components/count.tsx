// A count after a label: in brackets, regular weight, in the tertiary grey
// ("Calls (3)").

export function Count({ value }: { value: number }) {
  return (
    <span className="font-normal text-tertiary tabular-nums">({value})</span>
  );
}

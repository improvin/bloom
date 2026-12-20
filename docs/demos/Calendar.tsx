import { useState } from 'react';
import { Calendar } from '../../src/components/calendar';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Forms', height: 470, subtitle: "The date fields' calendar, Monday first" };

export default function CalendarDemo() {
  const [value, setValue] = useState('2026-12-18');
  return (
    <Demo>
      <Variant label="chosen day filled, today outlined">
        <div className="w-80 rounded-lg bg-foreground p-4">
          <Calendar value={value} onChoose={setValue} today="2026-12-20" />
        </div>
      </Variant>
    </Demo>
  );
}

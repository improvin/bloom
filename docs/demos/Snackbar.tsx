import { useEffect } from 'react';
import { Button } from '../../src/components/button';
import { SnackbarProvider, useSnackbar } from '../../src/components/snackbar';
import { CheckCircleIcon } from '../../src/icons/sprout';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Feedback', height: 260, subtitle: 'A light brand note, top right, gone after 6 s' };

function Trigger() {
  const show = useSnackbar();
  const snack = { title: 'Task saved', caption: 'Call Koski Farm on Monday.', icon: CheckCircleIcon, action: { label: 'Okay, got it' } };
  useEffect(() => show(snack), [show]); // eslint-disable-line react-hooks/exhaustive-deps
  return <Button variant="outline" onClick={() => show(snack)}>Show snackbar</Button>;
}

export default function SnackbarDemo() {
  return (
    <SnackbarProvider>
      <Demo>
        <Variant label="click to show again">
          <Trigger />
        </Variant>
      </Demo>
    </SnackbarProvider>
  );
}

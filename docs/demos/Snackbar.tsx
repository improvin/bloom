import { useEffect } from 'react';
import { Button } from '../../src/components/button';
import { SnackbarProvider, useSnackbar } from '../../src/components/snackbar';
import { CheckCircleIcon } from '../../src/icons/sprout';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Feedback', height: 320, subtitle: 'A light brand note, top right, gone after 6 s' };

const WITH_BUTTON = { title: 'Task saved', caption: 'Call Koski Farm on Monday.', icon: CheckCircleIcon, action: { label: 'Okay, got it' } };
const WITHOUT_BUTTON = { title: 'Task saved', caption: 'Call Koski Farm on Monday.', icon: CheckCircleIcon };

function Trigger({ snack, label, auto = false }: { snack: Parameters<ReturnType<typeof useSnackbar>>[0]; label: string; auto?: boolean }) {
  const show = useSnackbar();
  useEffect(() => {
    if (auto) show(snack);
  }, [show]); // eslint-disable-line react-hooks/exhaustive-deps
  return <Button variant="outline" onClick={() => show(snack)}>{label}</Button>;
}

export default function SnackbarDemo() {
  return (
    <SnackbarProvider>
      <Demo>
        <Variant label="with button · click to show again">
          <Trigger snack={WITH_BUTTON} label="Show with button" auto />
        </Variant>
        <Variant label="without button">
          <Trigger snack={WITHOUT_BUTTON} label="Show without button" />
        </Variant>
      </Demo>
    </SnackbarProvider>
  );
}

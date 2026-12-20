import { useState } from 'react';
import { Button } from '../../src/components/button';
import { Dialog } from '../../src/components/dialog';
import { MicOffIcon } from '../../src/icons/sprout';
import { Demo, Variant, type DemoMeta } from './_kit';

export const meta: DemoMeta = { group: 'Containers', height: 460, subtitle: 'Modal with title, icon and close; Cancel left, main action right' };

export default function DialogDemo() {
  const [open, setOpen] = useState(true);
  return (
    <Demo>
      <Variant label="opens on load; Cancel left, main action right">
        <Button variant="outline" onClick={() => setOpen(true)}>
          Open dialog
        </Button>
      </Variant>
      <Dialog open={open} onOpenChange={setOpen} title="Not recorded" icon={MicOffIcon}>
        <p className="text-base">Mark this call as not recorded? The farmer's timeline will say so.</p>
        <div className="mt-cards flex justify-between">
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={() => setOpen(false)}>Mark as not recorded</Button>
        </div>
      </Dialog>
    </Demo>
  );
}

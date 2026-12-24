import { useState } from 'react';
import { feeAccount } from '../data';
import { useApp } from '../context';
import { Badge, Button, Card, Modal } from '../components/ui';

export default function FeesPage() {
  const { outstanding, feeNote, setFeeNote } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">Fees</h1>
          <p className="mt-1 text-sm text-muted">Family account · {feeAccount.method}</p>
        </div>
        <Button onClick={() => setOpen(true)}>Keep a fee note</Button>
      </header>

      <Card>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Outstanding balance</p>
        <p className="mt-1 font-display text-4xl font-semibold text-brand">${outstanding.toLocaleString()}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Badge tone="warning">{feeAccount.status}</Badge>
          <span className="text-sm text-muted">Listed due {feeAccount.nextDue}</span>
        </div>
        {feeNote ? <p className="mt-3 text-sm text-muted">{feeNote}</p> : null}
      </Card>

      <Card title="Recent activity" bodyClassName="p-0">
        <ul className="divide-y divide-line">
          {feeAccount.lineItems.map((item) => (
            <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-sm">
              <div>
                <p className="font-semibold">{item.label}</p>
                <p className="text-xs text-muted">
                  {item.child} · Due {item.due}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold">${item.amount.toLocaleString()}</span>
                <Badge tone={item.status === 'Paid' ? 'success' : 'warning'}>{item.status}</Badge>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Fee note">
        <p className="text-sm text-muted">
          This page lists the September tuition installment. Keeping a note does not charge a card.
        </p>
        <p className="my-4 font-display text-3xl font-semibold text-brand">$1,850.00</p>
        <div className="flex gap-2">
          <Button
            className="flex-1"
            onClick={() => {
              setFeeNote('A fee note is kept on this page. No payment was taken.');
              setOpen(false);
            }}
          >
            Keep this note
          </Button>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
        </div>
      </Modal>
    </div>
  );
}

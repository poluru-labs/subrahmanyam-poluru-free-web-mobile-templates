import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type InboxFilter = 'all' | 'open' | 'waiting';

interface InboxRow {
  thread: string;
  priority: string;
  assignee: string;
  status: 'Open' | 'Waiting';
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<InboxFilter>('all');

  protected readonly threads = [
    { channel: '#billing', subject: 'Refund policy question', unread: '4', owner: 'Ananya Poluru' },
    { channel: '#onboarding', subject: 'Seat limit change', unread: '2', owner: 'Rohan Poluru' },
    { channel: '#ops', subject: 'Webhook retries', unread: '7', owner: 'Meera Poluru' },
  ];

  protected readonly inbox: InboxRow[] = [
    { thread: 'Enterprise renewal', priority: 'High', assignee: 'Priya Poluru', status: 'Open' },
    {
      thread: 'SSO configuration',
      priority: 'Medium',
      assignee: 'Ananya Poluru',
      status: 'Waiting',
    },
    { thread: 'Invoice export', priority: 'Low', assignee: 'Rohan Poluru', status: 'Open' },
  ];

  protected readonly visibleInbox = computed(() => {
    const current = this.filter();
    if (current === 'open') {
      return this.inbox.filter((row) => row.status === 'Open');
    }
    if (current === 'waiting') {
      return this.inbox.filter((row) => row.status === 'Waiting');
    }
    return this.inbox;
  });

  protected readonly stats = computed(() => [
    { label: 'Sample threads', value: '3', note: 'Listed on the Threads screen' },
    {
      label: 'Sample inbox rows',
      value: String(this.visibleInbox().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample settings', value: '3', note: 'Listed on the Settings screen' },
    {
      label: 'Open on this list',
      value: String(this.visibleInbox().filter((row) => row.status === 'Open').length),
      note: 'From the three sample inbox rows',
    },
  ]);

  protected readonly statusBars = computed(() => {
    const rows = this.visibleInbox();
    return ['Open', 'Waiting'].map((name) => {
      const count = rows.filter((row) => row.status === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected setFilter(next: InboxFilter): void {
    this.filter.set(next);
  }
}

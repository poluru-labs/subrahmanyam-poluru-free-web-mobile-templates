import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type TicketFilter = 'all' | 'open' | 'waiting' | 'escalated';

interface TicketRow {
  ticket: string;
  priority: string;
  assignee: string;
  status: 'Open' | 'Waiting' | 'Escalated';
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<TicketFilter>('all');

  protected readonly tickets: TicketRow[] = [
    { ticket: '#4821 Login loop', priority: 'High', assignee: 'Ananya Poluru', status: 'Open' },
    {
      ticket: '#4810 Invoice PDF',
      priority: 'Medium',
      assignee: 'Rohan Poluru',
      status: 'Waiting',
    },
    {
      ticket: '#4802 API timeout',
      priority: 'High',
      assignee: 'Meera Poluru',
      status: 'Escalated',
    },
  ];

  protected readonly teams = [
    { team: 'Tier 1', ticket: '#4821 Login loop', lead: 'Ananya Poluru' },
    { team: 'Billing', ticket: '#4810 Invoice PDF', lead: 'Rohan Poluru' },
    { team: 'Platform', ticket: '#4802 API timeout', lead: 'Meera Poluru' },
  ];

  protected readonly visibleTickets = computed(() => {
    const current = this.filter();
    if (current === 'open') {
      return this.tickets.filter((row) => row.status === 'Open');
    }
    if (current === 'waiting') {
      return this.tickets.filter((row) => row.status === 'Waiting');
    }
    if (current === 'escalated') {
      return this.tickets.filter((row) => row.status === 'Escalated');
    }
    return this.tickets;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample tickets',
      value: String(this.visibleTickets().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample teams', value: '3', note: 'Listed on the Teams screen' },
    { label: 'Sample status rows', value: '3', note: 'Listed on the Status screen' },
    {
      label: 'Open on this list',
      value: String(this.visibleTickets().filter((row) => row.status === 'Open').length),
      note: 'From the three sample tickets',
    },
  ]);

  protected readonly statusBars = computed(() => {
    const rows = this.visibleTickets();
    return ['Open', 'Waiting', 'Escalated'].map((name) => {
      const count = rows.filter((row) => row.status === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected setFilter(next: TicketFilter): void {
    this.filter.set(next);
  }
}

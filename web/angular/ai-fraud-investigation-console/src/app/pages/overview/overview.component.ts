import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type CaseFilter = 'all' | 'open' | 'review' | 'listed';

interface CaseRow {
  caseId: string;
  priority: string;
  analyst: string;
  status: 'Open' | 'Review' | 'Listed';
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<CaseFilter>('all');

  protected readonly cases: CaseRow[] = [
    { caseId: 'CASE-884', priority: 'P1', analyst: 'Ananya Poluru', status: 'Open' },
    { caseId: 'CASE-872', priority: 'P2', analyst: 'Rohan Poluru', status: 'Review' },
    { caseId: 'CASE-861', priority: 'P3', analyst: 'Riya Poluru', status: 'Listed' },
  ];

  protected readonly signals = [
    { signal: 'Velocity spike', source: 'Payments', owner: 'Riya Poluru' },
    { signal: 'Device mismatch', source: 'Login', owner: 'Meera Poluru' },
    { signal: 'Address change', source: 'Account', owner: 'Ananya Poluru' },
  ];

  protected readonly visibleCases = computed(() => {
    const current = this.filter();
    if (current === 'open') {
      return this.cases.filter((row) => row.status === 'Open');
    }
    if (current === 'review') {
      return this.cases.filter((row) => row.status === 'Review');
    }
    if (current === 'listed') {
      return this.cases.filter((row) => row.status === 'Listed');
    }
    return this.cases;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample cases',
      value: String(this.visibleCases().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample signals', value: '3', note: 'Listed on the Signals screen' },
    { label: 'Sample dispositions', value: '3', note: 'Listed on the Dispositions screen' },
    {
      label: 'Open on this list',
      value: String(this.visibleCases().filter((row) => row.status === 'Open').length),
      note: 'From the three sample cases',
    },
  ]);

  protected readonly statusBars = computed(() => {
    const rows = this.visibleCases();
    return ['Open', 'Review', 'Listed'].map((name) => {
      const count = rows.filter((row) => row.status === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected filterCountLabel(): string {
    const count = this.visibleCases().length;
    return count === 1 ? '1 row on this filter' : `${count} rows on this filter`;
  }

  protected setFilter(next: CaseFilter): void {
    this.filter.set(next);
  }
}

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type SessionFilter = 'all' | 'product' | 'engineering' | 'design';

interface SessionRow {
  candidate: string;
  role: 'Product' | 'Engineering' | 'Design';
  coach: string;
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<SessionFilter>('all');

  protected readonly sessions: SessionRow[] = [
    { candidate: 'Ananya Poluru', role: 'Product', coach: 'Sana Poluru' },
    { candidate: 'Rohan Poluru', role: 'Engineering', coach: 'Ananya Poluru' },
    { candidate: 'Meera Poluru', role: 'Design', coach: 'Rohan Poluru' },
  ];

  protected readonly feedback = [
    { session: 'Product practice', strength: 'Structure', reviewer: 'Rohan Poluru' },
    { session: 'Engineering practice', strength: 'Depth', reviewer: 'Meera Poluru' },
    { session: 'Design practice', strength: 'Pace', reviewer: 'Ananya Poluru' },
  ];

  protected readonly visibleSessions = computed(() => {
    const current = this.filter();
    if (current === 'product') {
      return this.sessions.filter((row) => row.role === 'Product');
    }
    if (current === 'engineering') {
      return this.sessions.filter((row) => row.role === 'Engineering');
    }
    if (current === 'design') {
      return this.sessions.filter((row) => row.role === 'Design');
    }
    return this.sessions;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample sessions',
      value: String(this.visibleSessions().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample feedback rows', value: '3', note: 'Listed on the Feedback screen' },
    { label: 'Sample rubrics', value: '3', note: 'Listed on the Rubrics screen' },
    {
      label: 'Product on this list',
      value: String(this.visibleSessions().filter((row) => row.role === 'Product').length),
      note: 'From the three sample sessions',
    },
  ]);

  protected readonly statusBars = computed(() => {
    const rows = this.visibleSessions();
    return ['Product', 'Engineering', 'Design'].map((name) => {
      const count = rows.filter((row) => row.role === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected filterCountLabel(): string {
    const count = this.visibleSessions().length;
    return count === 1 ? '1 row on this filter' : `${count} rows on this filter`;
  }

  protected setFilter(next: SessionFilter): void {
    this.filter.set(next);
  }
}

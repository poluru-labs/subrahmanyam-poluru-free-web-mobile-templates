import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type ReviewFilter = 'all' | 'review' | 'changes' | 'approved';

interface ReviewRow {
  pr: string;
  repo: string;
  author: string;
  status: 'In review' | 'Changes' | 'Approved';
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<ReviewFilter>('all');

  protected readonly reviews: ReviewRow[] = [
    {
      pr: '#842 auth middleware',
      repo: 'platform-api',
      author: 'Ananya Poluru',
      status: 'In review',
    },
    { pr: '#839 cache bust', repo: 'web-app', author: 'Rohan Poluru', status: 'Changes' },
    { pr: '#835 metric export', repo: 'data-pipeline', author: 'Meera Poluru', status: 'Approved' },
  ];

  protected readonly repositories = [
    { repository: 'platform-api', reviews: '1', lead: 'Dev Poluru' },
    { repository: 'web-app', reviews: '1', lead: 'Ananya Poluru' },
    { repository: 'data-pipeline', reviews: '1', lead: 'Rohan Poluru' },
  ];

  protected readonly visibleReviews = computed(() => {
    const current = this.filter();
    if (current === 'review') {
      return this.reviews.filter((row) => row.status === 'In review');
    }
    if (current === 'changes') {
      return this.reviews.filter((row) => row.status === 'Changes');
    }
    if (current === 'approved') {
      return this.reviews.filter((row) => row.status === 'Approved');
    }
    return this.reviews;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample reviews',
      value: String(this.visibleReviews().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample repositories', value: '3', note: 'Listed on the Repositories screen' },
    { label: 'Sample metrics', value: '3', note: 'Listed on the Metrics screen' },
    {
      label: 'In review on this list',
      value: String(this.visibleReviews().filter((row) => row.status === 'In review').length),
      note: 'From the three sample reviews',
    },
  ]);

  protected readonly statusBars = computed(() => {
    const rows = this.visibleReviews();
    return ['In review', 'Changes', 'Approved'].map((name) => {
      const count = rows.filter((row) => row.status === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected setFilter(next: ReviewFilter): void {
    this.filter.set(next);
  }
}

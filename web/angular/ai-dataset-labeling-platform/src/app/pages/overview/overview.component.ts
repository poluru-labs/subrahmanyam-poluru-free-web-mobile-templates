import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type DatasetFilter = 'all' | 'active' | 'paused' | 'review';

interface DatasetRow {
  dataset: string;
  lead: string;
  status: 'Active' | 'Paused' | 'Review';
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<DatasetFilter>('all');

  protected readonly datasets: DatasetRow[] = [
    { dataset: 'Retail images', lead: 'Ananya Poluru', status: 'Active' },
    { dataset: 'Support transcripts', lead: 'Rohan Poluru', status: 'Paused' },
    { dataset: 'SKU tags', lead: 'Meera Poluru', status: 'Review' },
  ];

  protected readonly queue = [
    { batch: 'IMG-204', priority: 'High', assignee: 'Meera Poluru' },
    { batch: 'TXT-118', priority: 'Medium', assignee: 'Mira Poluru' },
    { batch: 'SKU-041', priority: 'Low', assignee: 'Ananya Poluru' },
  ];

  protected readonly visibleDatasets = computed(() => {
    const current = this.filter();
    if (current === 'active') {
      return this.datasets.filter((row) => row.status === 'Active');
    }
    if (current === 'paused') {
      return this.datasets.filter((row) => row.status === 'Paused');
    }
    if (current === 'review') {
      return this.datasets.filter((row) => row.status === 'Review');
    }
    return this.datasets;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample datasets',
      value: String(this.visibleDatasets().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample queue rows', value: '3', note: 'Listed on the Queue screen' },
    { label: 'Sample quality rows', value: '3', note: 'Listed on the Quality screen' },
    {
      label: 'Active on this list',
      value: String(this.visibleDatasets().filter((row) => row.status === 'Active').length),
      note: 'From the three sample datasets',
    },
  ]);

  protected readonly statusBars = computed(() => {
    const rows = this.visibleDatasets();
    return ['Active', 'Paused', 'Review'].map((name) => {
      const count = rows.filter((row) => row.status === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected filterCountLabel(): string {
    const count = this.visibleDatasets().length;
    return count === 1 ? '1 row on this filter' : `${count} rows on this filter`;
  }

  protected setFilter(next: DatasetFilter): void {
    this.filter.set(next);
  }
}

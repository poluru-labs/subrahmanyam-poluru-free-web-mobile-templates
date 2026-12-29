import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type DatasetFilter = 'all' | 'warehouse' | 'stream' | 'file';

interface DatasetRow {
  dataset: string;
  source: 'Warehouse' | 'Stream' | 'File';
  steward: string;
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
    { dataset: 'orders_fact', source: 'Warehouse', steward: 'Aarav Poluru' },
    { dataset: 'web_events', source: 'Stream', steward: 'Meera Poluru' },
    { dataset: 'catalog_dim', source: 'File', steward: 'Ananya Poluru' },
  ];

  protected readonly reports = [
    { report: 'Revenue daily', schedule: 'Daily', owner: 'Ananya Poluru' },
    { report: 'Churn cohort', schedule: 'Weekly', owner: 'Rohan Poluru' },
    { report: 'Inventory weekly', schedule: 'Weekly', owner: 'Meera Poluru' },
  ];

  protected readonly visibleDatasets = computed(() => {
    const current = this.filter();
    if (current === 'warehouse') {
      return this.datasets.filter((row) => row.source === 'Warehouse');
    }
    if (current === 'stream') {
      return this.datasets.filter((row) => row.source === 'Stream');
    }
    if (current === 'file') {
      return this.datasets.filter((row) => row.source === 'File');
    }
    return this.datasets;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample datasets',
      value: String(this.visibleDatasets().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample reports', value: '3', note: 'Listed on the Reports screen' },
    { label: 'Sample notebooks', value: '3', note: 'Listed on the Notebooks screen' },
    {
      label: 'Warehouse on this list',
      value: String(this.visibleDatasets().filter((row) => row.source === 'Warehouse').length),
      note: 'From the three sample datasets',
    },
  ]);

  protected readonly sourceBars = computed(() => {
    const rows = this.visibleDatasets();
    return ['Warehouse', 'Stream', 'File'].map((name) => {
      const count = rows.filter((row) => row.source === name).length;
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

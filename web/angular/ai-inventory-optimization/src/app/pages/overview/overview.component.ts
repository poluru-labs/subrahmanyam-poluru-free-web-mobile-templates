import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type SkuFilter = 'all' | 'low' | 'watch' | 'listed';

interface SkuRow {
  sku: string;
  owner: string;
  status: 'Low' | 'Watch' | 'Listed';
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<SkuFilter>('all');

  protected readonly skus: SkuRow[] = [
    { sku: 'SKU-9021', owner: 'Nila Poluru', status: 'Low' },
    { sku: 'SKU-4410', owner: 'Ananya Poluru', status: 'Watch' },
    { sku: 'SKU-1180', owner: 'Rohan Poluru', status: 'Listed' },
  ];

  protected readonly warehouses = [
    { site: 'West DC', lead: 'Nila Poluru' },
    { site: 'East DC', lead: 'Aarav Poluru' },
    { site: 'North DC', lead: 'Meera Poluru' },
  ];

  protected readonly visibleSkus = computed(() => {
    const current = this.filter();
    if (current === 'low') {
      return this.skus.filter((row) => row.status === 'Low');
    }
    if (current === 'watch') {
      return this.skus.filter((row) => row.status === 'Watch');
    }
    if (current === 'listed') {
      return this.skus.filter((row) => row.status === 'Listed');
    }
    return this.skus;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample SKUs',
      value: String(this.visibleSkus().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample reorder rows', value: '3', note: 'Listed on the Reorder screen' },
    { label: 'Sample warehouses', value: '3', note: 'Listed on the Warehouses screen' },
    {
      label: 'Low on this list',
      value: String(this.visibleSkus().filter((row) => row.status === 'Low').length),
      note: 'From the three sample SKUs',
    },
  ]);

  protected readonly statusBars = computed(() => {
    const rows = this.visibleSkus();
    return ['Low', 'Watch', 'Listed'].map((name) => {
      const count = rows.filter((row) => row.status === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected filterCountLabel(): string {
    const count = this.visibleSkus().length;
    return count === 1 ? '1 row on this filter' : `${count} rows on this filter`;
  }

  protected setFilter(next: SkuFilter): void {
    this.filter.set(next);
  }
}

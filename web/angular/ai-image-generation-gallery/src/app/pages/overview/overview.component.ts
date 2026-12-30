import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type AssetFilter = 'all' | 'live' | 'draft' | 'listed';

interface AssetRow {
  asset: string;
  format: string;
  author: string;
  status: 'Live' | 'Draft' | 'Listed';
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<AssetFilter>('all');

  protected readonly assets: AssetRow[] = [
    { asset: 'Hero spring', format: 'PNG', author: 'Ananya Poluru', status: 'Live' },
    { asset: 'Product set A', format: 'WebP', author: 'Rohan Poluru', status: 'Draft' },
    { asset: 'Team portrait', format: 'PNG', author: 'Mira Poluru', status: 'Listed' },
  ];

  protected readonly collections = [
    { collection: 'Brand pack Q4', license: 'Internal', curator: 'Mira Poluru' },
    { collection: 'Partner kit', license: 'Restricted', curator: 'Meera Poluru' },
    { collection: 'Event stills', license: 'Internal', curator: 'Ananya Poluru' },
  ];

  protected readonly visibleAssets = computed(() => {
    const current = this.filter();
    if (current === 'live') {
      return this.assets.filter((row) => row.status === 'Live');
    }
    if (current === 'draft') {
      return this.assets.filter((row) => row.status === 'Draft');
    }
    if (current === 'listed') {
      return this.assets.filter((row) => row.status === 'Listed');
    }
    return this.assets;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample assets',
      value: String(this.visibleAssets().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample collections', value: '3', note: 'Listed on the Collections screen' },
    { label: 'Sample usage rows', value: '3', note: 'Listed on the Usage screen' },
    {
      label: 'Live on this list',
      value: String(this.visibleAssets().filter((row) => row.status === 'Live').length),
      note: 'From the three sample assets',
    },
  ]);

  protected readonly statusBars = computed(() => {
    const rows = this.visibleAssets();
    return ['Live', 'Draft', 'Listed'].map((name) => {
      const count = rows.filter((row) => row.status === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected filterCountLabel(): string {
    const count = this.visibleAssets().length;
    return count === 1 ? '1 row on this filter' : `${count} rows on this filter`;
  }

  protected setFilter(next: AssetFilter): void {
    this.filter.set(next);
  }
}

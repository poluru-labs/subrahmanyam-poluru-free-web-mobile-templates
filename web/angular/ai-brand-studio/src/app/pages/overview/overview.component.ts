import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type AssetFilter = 'all' | 'approved' | 'draft';

interface SampleAsset {
  name: string;
  type: string;
  owner: string;
  status: 'Approved' | 'In review' | 'Draft';
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<AssetFilter>('all');

  protected readonly assets: SampleAsset[] = [
    { name: 'Logo lockup', type: 'SVG', owner: 'Ananya Poluru', status: 'Approved' },
    { name: 'App icon set', type: 'PNG', owner: 'Meera Poluru', status: 'In review' },
    { name: 'Partner lockup', type: 'PDF', owner: 'Rohan Poluru', status: 'Draft' },
    { name: 'Illustration pack', type: 'Figma', owner: 'Ananya Poluru', status: 'Approved' },
  ];

  protected readonly visibleAssets = computed(() => {
    const current = this.filter();
    if (current === 'approved') {
      return this.assets.filter((row) => row.status === 'Approved');
    }
    if (current === 'draft') {
      return this.assets.filter((row) => row.status === 'Draft');
    }
    return this.assets;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample assets',
      value: String(this.visibleAssets().length),
      note: 'Rows in the list below',
    },
    { label: 'Guideline sections', value: '4', note: 'Listed on the Guidelines screen' },
    { label: 'Sample approvals', value: '3', note: 'Listed on the Approvals screen' },
    {
      label: 'Draft on this list',
      value: String(this.visibleAssets().filter((row) => row.status === 'Draft').length),
      note: 'From the four sample assets',
    },
  ]);

  protected readonly tokens = [
    { name: 'Violet 600', hex: '#6D28D9', usage: 'Primary' },
    { name: 'Lilac 100', hex: '#EDE9FE', usage: 'Surface' },
    { name: 'Ink 900', hex: '#1E1B2E', usage: 'Text' },
  ];

  protected readonly typescale = [
    { role: 'Display', spec: 'Lato 32 / 900' },
    { role: 'Heading', spec: 'Lato 20 / 700' },
    { role: 'Body', spec: 'Roboto 15 / 400' },
  ];

  protected readonly statusBars = computed(() => {
    const rows = this.visibleAssets();
    return ['Approved', 'In review', 'Draft'].map((name) => {
      const count = rows.filter((row) => row.status === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected readonly activity = [
    { time: '10:48', title: 'Color token listed', detail: 'Kiran Poluru · Primary violet' },
    { time: '09:55', title: 'Asset row listed', detail: 'Ananya Poluru · Logo lockup' },
    { time: '09:12', title: 'Approval row listed', detail: 'Rohan Poluru · Partner one-pager' },
  ];

  protected setFilter(next: AssetFilter): void {
    this.filter.set(next);
  }
}

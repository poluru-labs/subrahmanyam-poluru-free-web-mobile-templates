import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type CampaignFilter = 'all' | 'scheduled' | 'draft' | 'listed';

interface CampaignRow {
  campaign: string;
  status: 'Scheduled' | 'Draft' | 'Listed';
  owner: string;
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<CampaignFilter>('all');

  protected readonly campaigns: CampaignRow[] = [
    { campaign: 'Q4 renewal', status: 'Scheduled', owner: 'Ananya Poluru' },
    { campaign: 'Product launch', status: 'Draft', owner: 'Rohan Poluru' },
    { campaign: 'Newsletter', status: 'Listed', owner: 'Meera Poluru' },
  ];

  protected readonly drafts = [
    { subject: 'Your invoice is ready', author: 'Meera Poluru', review: 'Pending' },
    { subject: 'Welcome sequence', author: 'Aarav Poluru', review: 'Approved' },
    { subject: 'Q4 follow-up', author: 'Ananya Poluru', review: 'Listed' },
  ];

  protected readonly visibleCampaigns = computed(() => {
    const current = this.filter();
    if (current === 'scheduled') {
      return this.campaigns.filter((row) => row.status === 'Scheduled');
    }
    if (current === 'draft') {
      return this.campaigns.filter((row) => row.status === 'Draft');
    }
    if (current === 'listed') {
      return this.campaigns.filter((row) => row.status === 'Listed');
    }
    return this.campaigns;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample campaigns',
      value: String(this.visibleCampaigns().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample drafts', value: '3', note: 'Listed on the Drafts screen' },
    { label: 'Sample delivery rows', value: '3', note: 'Listed on the Delivery screen' },
    {
      label: 'Scheduled on this list',
      value: String(this.visibleCampaigns().filter((row) => row.status === 'Scheduled').length),
      note: 'From the three sample campaigns',
    },
  ]);

  protected readonly statusBars = computed(() => {
    const rows = this.visibleCampaigns();
    return ['Scheduled', 'Draft', 'Listed'].map((name) => {
      const count = rows.filter((row) => row.status === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected filterCountLabel(): string {
    const count = this.visibleCampaigns().length;
    return count === 1 ? '1 row on this filter' : `${count} rows on this filter`;
  }

  protected setFilter(next: CampaignFilter): void {
    this.filter.set(next);
  }
}

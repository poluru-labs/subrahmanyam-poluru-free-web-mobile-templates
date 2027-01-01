import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type CampaignFilter = 'all' | 'scheduled' | 'draft' | 'listed';

interface CampaignRow {
  campaign: string;
  channel: string;
  owner: string;
  status: 'Scheduled' | 'Draft' | 'Listed';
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
    { campaign: 'Q4 launch', channel: 'Email', owner: 'Ananya Poluru', status: 'Scheduled' },
    { campaign: 'Retarget web', channel: 'Paid', owner: 'Rohan Poluru', status: 'Draft' },
    { campaign: 'Newsletter', channel: 'Email', owner: 'Meera Poluru', status: 'Listed' },
  ];

  protected readonly audiences = [
    { segment: 'Trial users', lead: 'Meera Poluru' },
    { segment: 'Churn risk', lead: 'Aarav Poluru' },
    { segment: 'Newsletter list', lead: 'Ananya Poluru' },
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
    { label: 'Sample audience rows', value: '3', note: 'Listed on the Audiences screen' },
    { label: 'Sample performance rows', value: '3', note: 'Listed on the Performance screen' },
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

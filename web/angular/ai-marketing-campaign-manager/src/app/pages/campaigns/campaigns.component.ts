import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-campaigns',
  templateUrl: './campaigns.component.html',
  styleUrl: './campaigns.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CampaignsComponent {
  protected readonly rows: { campaign: string; channel: string; owner: string; status: string }[] =
    [
      { campaign: 'Q4 launch', channel: 'Email', owner: 'Ananya Poluru', status: 'Scheduled' },
      { campaign: 'Retarget web', channel: 'Paid', owner: 'Rohan Poluru', status: 'Draft' },
      { campaign: 'Newsletter', channel: 'Email', owner: 'Meera Poluru', status: 'Listed' },
    ];
}

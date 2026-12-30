import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-campaigns',
  templateUrl: './campaigns.component.html',
  styleUrl: './campaigns.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CampaignsComponent {
  protected readonly rows: { campaign: string; status: string; owner: string }[] = [
    { campaign: 'Q4 renewal', status: 'Scheduled', owner: 'Ananya Poluru' },
    { campaign: 'Product launch', status: 'Draft', owner: 'Rohan Poluru' },
    { campaign: 'Newsletter', status: 'Listed', owner: 'Meera Poluru' },
  ];
}

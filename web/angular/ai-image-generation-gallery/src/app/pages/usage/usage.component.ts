import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-usage',
  templateUrl: './usage.component.html',
  styleUrl: './usage.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsageComponent {
  protected readonly rows: { channel: string; status: string; owner: string }[] = [
    { channel: 'Marketing site', status: 'Listed on this board', owner: 'Ananya Poluru' },
    { channel: 'Partner portal', status: 'Listed on this board', owner: 'Rohan Poluru' },
    { channel: 'Internal wiki', status: 'Listed on this board', owner: 'Mira Poluru' },
  ];
}

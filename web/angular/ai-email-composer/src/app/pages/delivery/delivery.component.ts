import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-delivery',
  templateUrl: './delivery.component.html',
  styleUrl: './delivery.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeliveryComponent {
  protected readonly rows: { campaign: string; status: string; owner: string }[] = [
    { campaign: 'Q4 renewal', status: 'Listed on this board', owner: 'Ananya Poluru' },
    { campaign: 'Product launch', status: 'Listed on this board', owner: 'Rohan Poluru' },
    { campaign: 'Newsletter', status: 'Listed on this board', owner: 'Meera Poluru' },
  ];
}

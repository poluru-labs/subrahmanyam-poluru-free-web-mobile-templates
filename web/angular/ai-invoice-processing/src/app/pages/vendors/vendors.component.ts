import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-vendors',
  templateUrl: './vendors.component.html',
  styleUrl: './vendors.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VendorsComponent {
  protected readonly rows: { vendor: string; terms: string; owner: string }[] = [
    { vendor: 'CloudHost', terms: 'Net 30', owner: 'Vikram Poluru' },
    { vendor: 'SupplyNet', terms: 'Net 45', owner: 'Ananya Poluru' },
    { vendor: 'TravelCo', terms: 'Net 15', owner: 'Rohan Poluru' },
  ];
}

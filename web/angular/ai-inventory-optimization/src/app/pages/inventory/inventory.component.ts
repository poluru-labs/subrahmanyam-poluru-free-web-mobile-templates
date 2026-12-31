import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  styleUrl: './inventory.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InventoryComponent {
  protected readonly rows: { sku: string; owner: string; status: string }[] = [
    { sku: 'SKU-9021', owner: 'Nila Poluru', status: 'Low' },
    { sku: 'SKU-4410', owner: 'Ananya Poluru', status: 'Watch' },
    { sku: 'SKU-1180', owner: 'Rohan Poluru', status: 'Listed' },
  ];
}

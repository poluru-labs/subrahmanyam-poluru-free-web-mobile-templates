import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-adjustments',
  templateUrl: './adjustments.component.html',
  styleUrl: './adjustments.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdjustmentsComponent {
  protected readonly rows: { sku: string; planner: string; reason: string }[] = [
    { sku: 'SKU-9021', planner: 'Rohan Poluru', reason: 'Promo lift' },
    { sku: 'SKU-1180', planner: 'Meera Poluru', reason: 'Season end' },
    { sku: 'SKU-4410', planner: 'Dev Poluru', reason: 'Listed on this board' },
  ];
}

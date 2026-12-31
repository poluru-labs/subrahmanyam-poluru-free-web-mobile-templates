import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-reorder',
  templateUrl: './reorder.component.html',
  styleUrl: './reorder.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReorderComponent {
  protected readonly rows: { sku: string; planner: string; status: string }[] = [
    { sku: 'SKU-1180', planner: 'Rohan Poluru', status: 'Open' },
    { sku: 'SKU-3340', planner: 'Meera Poluru', status: 'Open' },
    { sku: 'SKU-9021', planner: 'Nila Poluru', status: 'Listed' },
  ];
}

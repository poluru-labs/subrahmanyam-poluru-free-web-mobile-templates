import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-warehouses',
  templateUrl: './warehouses.component.html',
  styleUrl: './warehouses.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WarehousesComponent {
  protected readonly rows: { site: string; lead: string; status: string }[] = [
    { site: 'West DC', lead: 'Nila Poluru', status: 'Listed' },
    { site: 'East DC', lead: 'Aarav Poluru', status: 'Listed' },
    { site: 'North DC', lead: 'Meera Poluru', status: 'Listed' },
  ];
}

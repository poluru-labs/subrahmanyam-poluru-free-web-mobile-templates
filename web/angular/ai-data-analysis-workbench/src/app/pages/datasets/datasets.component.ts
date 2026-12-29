import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-datasets',
  templateUrl: './datasets.component.html',
  styleUrl: './datasets.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatasetsComponent {
  protected readonly rows: { dataset: string; source: string; steward: string }[] = [
    { dataset: 'orders_fact', source: 'Warehouse', steward: 'Aarav Poluru' },
    { dataset: 'web_events', source: 'Stream', steward: 'Meera Poluru' },
    { dataset: 'catalog_dim', source: 'File', steward: 'Ananya Poluru' },
  ];
}

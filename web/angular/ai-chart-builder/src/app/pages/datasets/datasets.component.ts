import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-datasets',
  templateUrl: './datasets.component.html',
  styleUrl: './datasets.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatasetsComponent {
  protected readonly datasets = [
    {
      id: 'finance_q4',
      source: 'Warehouse',
      charts: 1,
      steward: 'Meera Poluru',
      note: 'Sample dataset',
    },
    {
      id: 'growth_weekly',
      source: 'Product API',
      charts: 2,
      steward: 'Ananya Poluru',
      note: 'Sample dataset',
    },
    {
      id: 'ops_metrics',
      source: 'Time series',
      charts: 1,
      steward: 'Aarav Poluru',
      note: 'Sample dataset',
    },
  ];
}

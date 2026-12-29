import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportsComponent {
  protected readonly rows: { report: string; schedule: string; owner: string }[] = [
    { report: 'Revenue daily', schedule: 'Daily', owner: 'Ananya Poluru' },
    { report: 'Churn cohort', schedule: 'Weekly', owner: 'Rohan Poluru' },
    { report: 'Inventory weekly', schedule: 'Weekly', owner: 'Meera Poluru' },
  ];
}

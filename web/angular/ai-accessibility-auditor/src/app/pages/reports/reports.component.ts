import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportsComponent {
  protected readonly reports = [
    { name: 'Checkout contrast sample', author: 'Kavita Poluru', date: 'Sep 26, 2026', status: 'Sample note' },
    { name: 'Signup label sample', author: 'Rohan Poluru', date: 'Sep 18, 2026', status: 'Draft sample' },
    { name: 'Pricing heading sample', author: 'Ananya Poluru', date: 'Sep 10, 2026', status: 'Sample note' },
  ];
}

import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-metrics',
  templateUrl: './metrics.component.html',
  styleUrl: './metrics.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MetricsComponent {
  protected readonly rows: Array<{ metric: string; count: string; note: string }> = [
    { metric: 'Reviews in review', count: '1', note: 'From the three sample reviews' },
    { metric: 'Reviews with changes', count: '1', note: 'From the three sample reviews' },
    { metric: 'Approved reviews', count: '1', note: 'From the three sample reviews' },
  ];
}

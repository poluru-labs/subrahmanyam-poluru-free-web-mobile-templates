import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-forecasts',
  templateUrl: './forecasts.component.html',
  styleUrl: './forecasts.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ForecastsComponent {
  protected readonly rows: { region: string; horizon: string; owner: string }[] = [
    { region: 'North America', horizon: '13w', owner: 'Dev Poluru' },
    { region: 'EU', horizon: '13w', owner: 'Ananya Poluru' },
    { region: 'APAC', horizon: '13w', owner: 'Rohan Poluru' },
  ];
}

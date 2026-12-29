import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type ForecastFilter = 'all' | 'na' | 'eu' | 'apac';

interface ForecastRow {
  region: 'North America' | 'EU' | 'APAC';
  horizon: string;
  owner: string;
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<ForecastFilter>('all');

  protected readonly forecasts: ForecastRow[] = [
    { region: 'North America', horizon: '13w', owner: 'Dev Poluru' },
    { region: 'EU', horizon: '13w', owner: 'Ananya Poluru' },
    { region: 'APAC', horizon: '13w', owner: 'Rohan Poluru' },
  ];

  protected readonly skus = [
    { sku: 'SKU-4410', risk: 'Low' },
    { sku: 'SKU-9021', risk: 'High' },
    { sku: 'SKU-1180', risk: 'Low' },
  ];

  protected readonly visibleForecasts = computed(() => {
    const current = this.filter();
    if (current === 'na') {
      return this.forecasts.filter((row) => row.region === 'North America');
    }
    if (current === 'eu') {
      return this.forecasts.filter((row) => row.region === 'EU');
    }
    if (current === 'apac') {
      return this.forecasts.filter((row) => row.region === 'APAC');
    }
    return this.forecasts;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample forecasts',
      value: String(this.visibleForecasts().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample SKUs', value: '3', note: 'Listed on the SKUs screen' },
    { label: 'Sample adjustments', value: '3', note: 'Listed on the Adjustments screen' },
    {
      label: 'North America on this list',
      value: String(this.visibleForecasts().filter((row) => row.region === 'North America').length),
      note: 'From the three sample forecasts',
    },
  ]);

  protected readonly regionBars = computed(() => {
    const rows = this.visibleForecasts();
    return ['North America', 'EU', 'APAC'].map((name) => {
      const count = rows.filter((row) => row.region === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected filterCountLabel(): string {
    const count = this.visibleForecasts().length;
    return count === 1 ? '1 row on this filter' : `${count} rows on this filter`;
  }

  protected setFilter(next: ForecastFilter): void {
    this.filter.set(next);
  }
}

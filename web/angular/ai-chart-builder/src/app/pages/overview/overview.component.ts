import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type ChartFilter = 'all' | 'published' | 'draft';

interface SampleChart {
  name: string;
  type: string;
  dataset: string;
  owner: string;
  status: 'Published' | 'Draft';
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<ChartFilter>('all');

  protected readonly charts: SampleChart[] = [
    {
      name: 'Revenue trend',
      type: 'Line',
      dataset: 'finance_q4',
      owner: 'Rohan Poluru',
      status: 'Published',
    },
    {
      name: 'Signup funnel',
      type: 'Bar',
      dataset: 'growth_weekly',
      owner: 'Ananya Poluru',
      status: 'Published',
    },
    {
      name: 'Cohort heatmap',
      type: 'Matrix',
      dataset: 'growth_weekly',
      owner: 'Meera Poluru',
      status: 'Draft',
    },
    {
      name: 'Latency bands',
      type: 'Area',
      dataset: 'ops_metrics',
      owner: 'Aarav Poluru',
      status: 'Published',
    },
  ];

  protected readonly visibleCharts = computed(() => {
    const current = this.filter();
    if (current === 'published') {
      return this.charts.filter((row) => row.status === 'Published');
    }
    if (current === 'draft') {
      return this.charts.filter((row) => row.status === 'Draft');
    }
    return this.charts;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample charts',
      value: String(this.visibleCharts().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample datasets', value: '3', note: 'Listed on the Datasets screen' },
    { label: 'Sample embed rows', value: '3', note: 'Listed on the Sharing screen' },
    {
      label: 'Draft on this list',
      value: String(this.visibleCharts().filter((row) => row.status === 'Draft').length),
      note: 'From the four sample charts',
    },
  ]);

  protected readonly types = computed(() => {
    const rows = this.visibleCharts();
    return ['Line', 'Bar', 'Matrix', 'Area'].map((name) => {
      const count = rows.filter((row) => row.type === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected readonly embeds = [
    { chart: 'revenue-trend', host: 'docs.poluru-demo.com', owner: 'Meera Poluru' },
    { chart: 'latency-bands', host: 'status.poluru-demo.com', owner: 'Aarav Poluru' },
    { chart: 'signup-funnel', host: 'intranet.poluru-demo.com', owner: 'Ananya Poluru' },
  ];

  protected readonly activity = [
    { time: '14:05', title: 'Dataset row listed', detail: 'Rohan Poluru · growth_weekly' },
    { time: '13:40', title: 'Embed row listed', detail: 'Ananya Poluru · revenue-trend' },
    { time: '12:58', title: 'Draft chart listed', detail: 'Meera Poluru · cohort-heatmap' },
  ];

  protected setFilter(next: ChartFilter): void {
    this.filter.set(next);
  }
}

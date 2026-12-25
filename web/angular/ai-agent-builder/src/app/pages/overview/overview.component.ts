import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type RunFilter = 'all' | 'succeeded' | 'queued';

interface SampleRun {
  agent: string;
  duration: string;
  owner: string;
  status: 'Succeeded' | 'Queued';
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<RunFilter>('all');

  protected readonly runs: SampleRun[] = [
    { agent: 'invoice-router', duration: '2.1s', owner: 'Nila Poluru', status: 'Succeeded' },
    { agent: 'support-triage', duration: '4.8s', owner: 'Aarav Poluru', status: 'Succeeded' },
    { agent: 'crm-sync', duration: '—', owner: 'Meera Poluru', status: 'Queued' },
  ];

  protected readonly visibleRuns = computed(() => {
    const current = this.filter();
    if (current === 'succeeded') {
      return this.runs.filter((row) => row.status === 'Succeeded');
    }
    if (current === 'queued') {
      return this.runs.filter((row) => row.status === 'Queued');
    }
    return this.runs;
  });

  protected readonly stats = computed(() => [
    { label: 'Sample agents', value: '4', note: 'Listed on the Agents screen' },
    { label: 'Sample tools', value: '4', note: 'Listed on the Tools screen' },
    {
      label: 'Sample runs',
      value: String(this.visibleRuns().length),
      note: 'Rows in the list below',
    },
    {
      label: 'Queued on this list',
      value: String(this.visibleRuns().filter((row) => row.status === 'Queued').length),
      note: 'From the three sample runs',
    },
  ]);

  protected readonly pipeline = [
    { stage: 'Draft', count: 1, pct: 25 },
    { stage: 'Validated', count: 1, pct: 25 },
    { stage: 'Production', count: 2, pct: 50 },
  ];

  protected readonly events = [
    { time: '14:22', title: 'Tool row listed', detail: 'Kavita Poluru · slack-notify' },
    { time: '13:58', title: 'Agent row listed', detail: 'Nila Poluru · invoice-router' },
    { time: '13:11', title: 'Queued run listed', detail: 'Meera Poluru · crm-sync' },
  ];

  protected setFilter(next: RunFilter): void {
    this.filter.set(next);
  }
}

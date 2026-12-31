import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type IncidentFilter = 'all' | 'mitigating' | 'monitoring' | 'listed';

interface IncidentRow {
  incident: string;
  severity: string;
  commander: string;
  status: 'Mitigating' | 'Monitoring' | 'Listed';
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<IncidentFilter>('all');

  protected readonly incidents: IncidentRow[] = [
    { incident: 'INC-441', severity: 'SEV1', commander: 'Rohan Poluru', status: 'Mitigating' },
    { incident: 'INC-438', severity: 'SEV2', commander: 'Ananya Poluru', status: 'Monitoring' },
    { incident: 'INC-429', severity: 'SEV3', commander: 'Meera Poluru', status: 'Listed' },
  ];

  protected readonly onCall = [
    { rotation: 'Platform', primary: 'Rohan Poluru', backup: 'Meera Poluru' },
    { rotation: 'Data', primary: 'Aarav Poluru', backup: 'Ananya Poluru' },
    { rotation: 'Apps', primary: 'Meera Poluru', backup: 'Rohan Poluru' },
  ];

  protected readonly visibleIncidents = computed(() => {
    const current = this.filter();
    if (current === 'mitigating') {
      return this.incidents.filter((row) => row.status === 'Mitigating');
    }
    if (current === 'monitoring') {
      return this.incidents.filter((row) => row.status === 'Monitoring');
    }
    if (current === 'listed') {
      return this.incidents.filter((row) => row.status === 'Listed');
    }
    return this.incidents;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample incidents',
      value: String(this.visibleIncidents().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample on-call rows', value: '3', note: 'Listed on the On-call screen' },
    { label: 'Sample postmortems', value: '3', note: 'Listed on the Postmortems screen' },
    {
      label: 'Mitigating on this list',
      value: String(this.visibleIncidents().filter((row) => row.status === 'Mitigating').length),
      note: 'From the three sample incidents',
    },
  ]);

  protected readonly statusBars = computed(() => {
    const rows = this.visibleIncidents();
    return ['Mitigating', 'Monitoring', 'Listed'].map((name) => {
      const count = rows.filter((row) => row.status === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected filterCountLabel(): string {
    const count = this.visibleIncidents().length;
    return count === 1 ? '1 row on this filter' : `${count} rows on this filter`;
  }

  protected setFilter(next: IncidentFilter): void {
    this.filter.set(next);
  }
}

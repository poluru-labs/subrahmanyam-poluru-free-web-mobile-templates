import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type FindingFilter = 'all' | 'critical' | 'serious';

interface Finding {
  id: string;
  rule: string;
  criterion: string;
  page: string;
  owner: string;
  severity: 'Critical' | 'Serious' | 'Moderate';
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<FindingFilter>('all');

  protected readonly findings: Finding[] = [
    {
      id: 'A11Y-102',
      rule: '1.4.3 Contrast',
      criterion: 'Contrast',
      page: '/checkout',
      owner: 'Nila Poluru',
      severity: 'Critical',
    },
    {
      id: 'A11Y-098',
      rule: '2.4.6 Headings',
      criterion: 'Headings',
      page: '/pricing',
      owner: 'Ananya Poluru',
      severity: 'Serious',
    },
    {
      id: 'A11Y-091',
      rule: '1.1.1 Alt text',
      criterion: 'Alt text',
      page: '/blog/launch',
      owner: 'Rohan Poluru',
      severity: 'Moderate',
    },
    {
      id: 'A11Y-087',
      rule: '3.3.2 Labels',
      criterion: 'Labels',
      page: '/signup',
      owner: 'Meera Poluru',
      severity: 'Serious',
    },
  ];

  protected readonly visibleFindings = computed(() => {
    const current = this.filter();
    if (current === 'critical') {
      return this.findings.filter((row) => row.severity === 'Critical');
    }
    if (current === 'serious') {
      return this.findings.filter((row) => row.severity === 'Serious');
    }
    return this.findings;
  });

  protected readonly stats = computed(() => {
    const rows = this.visibleFindings();
    return [
      { label: 'Sample findings', value: String(rows.length), note: 'Rows in the list below' },
      { label: 'Sample pages', value: '4', note: 'Listed on the Pages screen' },
      { label: 'Sample reports', value: '3', note: 'Listed on the Reports screen' },
      {
        label: 'Critical on this list',
        value: String(rows.filter((row) => row.severity === 'Critical').length),
        note: 'From the four sample findings',
      },
    ];
  });

  protected readonly categories = computed(() => {
    const rows = this.visibleFindings();
    return ['Contrast', 'Headings', 'Alt text', 'Labels'].map((name) => {
      const count = rows.filter((row) => row.criterion === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected readonly severityCounts = computed(() => {
    const rows = this.visibleFindings();
    return [
      { name: 'Critical', count: rows.filter((row) => row.severity === 'Critical').length },
      { name: 'Serious', count: rows.filter((row) => row.severity === 'Serious').length },
      { name: 'Moderate', count: rows.filter((row) => row.severity === 'Moderate').length },
    ];
  });

  protected readonly activity = [
    {
      time: '11:04',
      title: 'Checkout finding listed',
      detail: 'Nila Poluru · Contrast on the primary button',
    },
    { time: '10:37', title: 'Signup finding listed', detail: 'Meera Poluru · Date field label' },
    {
      time: '09:52',
      title: 'Report row listed',
      detail: 'Kavita Poluru · Checkout contrast sample',
    },
  ];

  protected setFilter(next: FindingFilter): void {
    this.filter.set(next);
  }
}

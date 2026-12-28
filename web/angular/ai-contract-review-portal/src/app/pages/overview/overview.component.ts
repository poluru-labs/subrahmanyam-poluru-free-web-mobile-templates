import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type ContractFilter = 'all' | 'review' | 'negotiation' | 'sign';

interface ContractRow {
  agreement: string;
  counterparty: string;
  stage: 'Legal review' | 'Negotiation' | 'Awaiting sign';
  owner: string;
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<ContractFilter>('all');

  protected readonly contracts: ContractRow[] = [
    {
      agreement: 'MSA — Nord Supply',
      counterparty: 'Vendor',
      stage: 'Legal review',
      owner: 'Aarav Poluru',
    },
    {
      agreement: 'DPA — CloudHost',
      counterparty: 'Processor',
      stage: 'Negotiation',
      owner: 'Meera Poluru',
    },
    {
      agreement: 'SOW — BuildCo',
      counterparty: 'Customer',
      stage: 'Awaiting sign',
      owner: 'Ananya Poluru',
    },
  ];

  protected readonly clauses = [
    { clause: 'Liability cap', playbook: 'Standard v4', note: 'Higher cap listed' },
    { clause: 'Termination notice', playbook: 'Standard v4', note: 'Match' },
    { clause: 'Data residency', playbook: 'EU pack', note: 'Non-standard region' },
  ];

  protected readonly visibleContracts = computed(() => {
    const current = this.filter();
    if (current === 'review') {
      return this.contracts.filter((row) => row.stage === 'Legal review');
    }
    if (current === 'negotiation') {
      return this.contracts.filter((row) => row.stage === 'Negotiation');
    }
    if (current === 'sign') {
      return this.contracts.filter((row) => row.stage === 'Awaiting sign');
    }
    return this.contracts;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample contracts',
      value: String(this.visibleContracts().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample clauses', value: '3', note: 'Listed on the Clauses screen' },
    { label: 'Sample playbook rows', value: '3', note: 'Listed on the Playbook screen' },
    {
      label: 'Legal review on this list',
      value: String(this.visibleContracts().filter((row) => row.stage === 'Legal review').length),
      note: 'From the three sample contracts',
    },
  ]);

  protected readonly stageBars = computed(() => {
    const rows = this.visibleContracts();
    return ['Legal review', 'Negotiation', 'Awaiting sign'].map((name) => {
      const count = rows.filter((row) => row.stage === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected setFilter(next: ContractFilter): void {
    this.filter.set(next);
  }
}

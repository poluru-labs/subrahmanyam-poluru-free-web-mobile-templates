import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type ExpenseFilter = 'all' | 'infrastructure' | 'travel' | 'supplies';

interface ExpenseRow {
  merchant: string;
  amount: string;
  category: 'Infrastructure' | 'Travel' | 'Supplies';
  owner: string;
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<ExpenseFilter>('all');

  protected readonly expenses: ExpenseRow[] = [
    { merchant: 'CloudHost', amount: '$420', category: 'Infrastructure', owner: 'Aarav Poluru' },
    { merchant: 'TravelCo', amount: '$186', category: 'Travel', owner: 'Rohan Poluru' },
    { merchant: 'OfficeHub', amount: '$64', category: 'Supplies', owner: 'Meera Poluru' },
  ];

  protected readonly categories = [
    { rule: 'SaaS vendors', match: 'contains cloud', category: 'Software' },
    { rule: 'Meals', match: 'MCC 5812', category: 'Meals' },
    { rule: 'Travel vendors', match: 'contains travel', category: 'Travel' },
  ];

  protected readonly visibleExpenses = computed(() => {
    const current = this.filter();
    if (current === 'infrastructure') {
      return this.expenses.filter((row) => row.category === 'Infrastructure');
    }
    if (current === 'travel') {
      return this.expenses.filter((row) => row.category === 'Travel');
    }
    if (current === 'supplies') {
      return this.expenses.filter((row) => row.category === 'Supplies');
    }
    return this.expenses;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample expenses',
      value: String(this.visibleExpenses().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample categories', value: '3', note: 'Listed on the Categories screen' },
    { label: 'Sample policy rows', value: '3', note: 'Listed on the Policies screen' },
    {
      label: 'Infrastructure on this list',
      value: String(
        this.visibleExpenses().filter((row) => row.category === 'Infrastructure').length,
      ),
      note: 'From the three sample expenses',
    },
  ]);

  protected readonly categoryBars = computed(() => {
    const rows = this.visibleExpenses();
    return ['Infrastructure', 'Travel', 'Supplies'].map((name) => {
      const count = rows.filter((row) => row.category === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected filterCountLabel(): string {
    const count = this.visibleExpenses().length;
    return count === 1 ? '1 row on this filter' : `${count} rows on this filter`;
  }

  protected setFilter(next: ExpenseFilter): void {
    this.filter.set(next);
  }
}

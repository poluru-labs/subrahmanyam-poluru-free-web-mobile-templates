import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type ArticleFilter = 'all' | 'account' | 'billing' | 'integrations';

interface ArticleRow {
  title: string;
  category: 'Account' | 'Billing' | 'Integrations';
  owner: string;
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<ArticleFilter>('all');

  protected readonly articles: ArticleRow[] = [
    { title: 'Reset password', category: 'Account', owner: 'Meera Poluru' },
    { title: 'Billing FAQ', category: 'Billing', owner: 'Ananya Poluru' },
    { title: 'SSO setup', category: 'Integrations', owner: 'Rohan Poluru' },
  ];

  protected readonly categories = [
    { category: 'Account', lead: 'Meera Poluru' },
    { category: 'Integrations', lead: 'Rohan Poluru' },
    { category: 'Billing', lead: 'Ananya Poluru' },
  ];

  protected readonly visibleArticles = computed(() => {
    const current = this.filter();
    if (current === 'account') {
      return this.articles.filter((row) => row.category === 'Account');
    }
    if (current === 'billing') {
      return this.articles.filter((row) => row.category === 'Billing');
    }
    if (current === 'integrations') {
      return this.articles.filter((row) => row.category === 'Integrations');
    }
    return this.articles;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample articles',
      value: String(this.visibleArticles().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample category rows', value: '3', note: 'Listed on the Categories screen' },
    { label: 'Sample search terms', value: '3', note: 'Listed on the Analytics screen' },
    {
      label: 'Account on this list',
      value: String(this.visibleArticles().filter((row) => row.category === 'Account').length),
      note: 'From the three sample articles',
    },
  ]);

  protected readonly statusBars = computed(() => {
    const rows = this.visibleArticles();
    return ['Account', 'Billing', 'Integrations'].map((name) => {
      const count = rows.filter((row) => row.category === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected filterCountLabel(): string {
    const count = this.visibleArticles().length;
    return count === 1 ? '1 row on this filter' : `${count} rows on this filter`;
  }

  protected setFilter(next: ArticleFilter): void {
    this.filter.set(next);
  }
}

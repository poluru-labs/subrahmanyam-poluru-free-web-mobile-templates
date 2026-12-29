import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type DocumentFilter = 'all' | 'review' | 'approved' | 'draft';

interface DocumentRow {
  document: string;
  version: string;
  owner: string;
  status: 'In review' | 'Approved' | 'Draft';
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<DocumentFilter>('all');

  protected readonly documents: DocumentRow[] = [
    { document: 'Vendor MSA', version: 'v4', owner: 'Rohan Poluru', status: 'In review' },
    { document: 'Security policy', version: 'v2', owner: 'Meera Poluru', status: 'Approved' },
    { document: 'Q4 handbook', version: 'v1', owner: 'Aarav Poluru', status: 'Draft' },
  ];

  protected readonly reviews = [
    { doc: 'Vendor MSA', reviewer: 'Ananya Poluru', outcome: 'Pending' },
    { doc: 'Q4 handbook', reviewer: 'Aarav Poluru', outcome: 'Changes' },
    { doc: 'Security policy', reviewer: 'Meera Poluru', outcome: 'Listed' },
  ];

  protected readonly visibleDocuments = computed(() => {
    const current = this.filter();
    if (current === 'review') {
      return this.documents.filter((row) => row.status === 'In review');
    }
    if (current === 'approved') {
      return this.documents.filter((row) => row.status === 'Approved');
    }
    if (current === 'draft') {
      return this.documents.filter((row) => row.status === 'Draft');
    }
    return this.documents;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample documents',
      value: String(this.visibleDocuments().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample reviews', value: '3', note: 'Listed on the Reviews screen' },
    { label: 'Sample templates', value: '3', note: 'Listed on the Templates screen' },
    {
      label: 'In review on this list',
      value: String(this.visibleDocuments().filter((row) => row.status === 'In review').length),
      note: 'From the three sample documents',
    },
  ]);

  protected readonly statusBars = computed(() => {
    const rows = this.visibleDocuments();
    return ['In review', 'Approved', 'Draft'].map((name) => {
      const count = rows.filter((row) => row.status === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected filterCountLabel(): string {
    const count = this.visibleDocuments().length;
    return count === 1 ? '1 row on this filter' : `${count} rows on this filter`;
  }

  protected setFilter(next: DocumentFilter): void {
    this.filter.set(next);
  }
}

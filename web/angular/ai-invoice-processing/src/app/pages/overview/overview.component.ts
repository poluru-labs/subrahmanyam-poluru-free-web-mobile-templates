import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type InvoiceFilter = 'all' | 'auto' | 'manual' | 'listed';

interface InvoiceRow {
  invoice: string;
  vendor: string;
  amount: string;
  match: 'Auto' | 'Manual' | 'Listed';
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<InvoiceFilter>('all');

  protected readonly invoices: InvoiceRow[] = [
    { invoice: 'INV-8801', vendor: 'CloudHost', amount: '$1,240', match: 'Auto' },
    { invoice: 'INV-8794', vendor: 'TravelCo', amount: '$418', match: 'Manual' },
    { invoice: 'INV-8788', vendor: 'OfficeHub', amount: '$64', match: 'Listed' },
  ];

  protected readonly vendors = [
    { vendor: 'CloudHost', terms: 'Net 30', owner: 'Vikram Poluru' },
    { vendor: 'SupplyNet', terms: 'Net 45', owner: 'Ananya Poluru' },
    { vendor: 'TravelCo', terms: 'Net 15', owner: 'Rohan Poluru' },
  ];

  protected readonly visibleInvoices = computed(() => {
    const current = this.filter();
    if (current === 'auto') {
      return this.invoices.filter((row) => row.match === 'Auto');
    }
    if (current === 'manual') {
      return this.invoices.filter((row) => row.match === 'Manual');
    }
    if (current === 'listed') {
      return this.invoices.filter((row) => row.match === 'Listed');
    }
    return this.invoices;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample invoices',
      value: String(this.visibleInvoices().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample vendor rows', value: '3', note: 'Listed on the Vendors screen' },
    { label: 'Sample exceptions', value: '3', note: 'Listed on the Exceptions screen' },
    {
      label: 'Auto on this list',
      value: String(this.visibleInvoices().filter((row) => row.match === 'Auto').length),
      note: 'From the three sample invoices',
    },
  ]);

  protected readonly statusBars = computed(() => {
    const rows = this.visibleInvoices();
    return ['Auto', 'Manual', 'Listed'].map((name) => {
      const count = rows.filter((row) => row.match === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected filterCountLabel(): string {
    const count = this.visibleInvoices().length;
    return count === 1 ? '1 row on this filter' : `${count} rows on this filter`;
  }

  protected setFilter(next: InvoiceFilter): void {
    this.filter.set(next);
  }
}

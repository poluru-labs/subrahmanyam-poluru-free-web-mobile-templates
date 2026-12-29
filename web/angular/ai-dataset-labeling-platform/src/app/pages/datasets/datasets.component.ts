import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-datasets',
  templateUrl: './datasets.component.html',
  styleUrl: './datasets.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatasetsComponent {
  protected readonly rows: { dataset: string; lead: string; status: string }[] = [
    { dataset: 'Retail images', lead: 'Ananya Poluru', status: 'Active' },
    { dataset: 'Support transcripts', lead: 'Rohan Poluru', status: 'Paused' },
    { dataset: 'SKU tags', lead: 'Meera Poluru', status: 'Review' },
  ];
}

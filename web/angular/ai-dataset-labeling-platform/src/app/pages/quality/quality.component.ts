import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-quality',
  templateUrl: './quality.component.html',
  styleUrl: './quality.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QualityComponent {
  protected readonly rows: { dispute: string; dataset: string; status: string }[] = [
    { dispute: 'Boundary mismatch', dataset: 'Retail images', status: 'Open' },
    { dispute: 'Class overlap', dataset: 'SKU tags', status: 'Resolved' },
    { dispute: 'Transcript gap', dataset: 'Support transcripts', status: 'Open' },
  ];
}

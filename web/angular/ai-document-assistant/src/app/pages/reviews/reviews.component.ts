import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-reviews',
  templateUrl: './reviews.component.html',
  styleUrl: './reviews.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReviewsComponent {
  protected readonly rows: { doc: string; reviewer: string; outcome: string }[] = [
    { doc: 'Vendor MSA', reviewer: 'Ananya Poluru', outcome: 'Pending' },
    { doc: 'Q4 handbook', reviewer: 'Aarav Poluru', outcome: 'Changes' },
    { doc: 'Security policy', reviewer: 'Meera Poluru', outcome: 'Listed' },
  ];
}

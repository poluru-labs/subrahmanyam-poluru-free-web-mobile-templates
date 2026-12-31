import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeedbackComponent {
  protected readonly rows: { session: string; strength: string; gap: string; reviewer: string }[] =
    [
      {
        session: 'Product practice',
        strength: 'Structure',
        gap: 'Metrics',
        reviewer: 'Rohan Poluru',
      },
      {
        session: 'Engineering practice',
        strength: 'Depth',
        gap: 'Concision',
        reviewer: 'Meera Poluru',
      },
      { session: 'Design practice', strength: 'Pace', gap: 'Detail', reviewer: 'Ananya Poluru' },
    ];
}

import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-learners',
  templateUrl: './learners.component.html',
  styleUrl: './learners.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LearnersComponent {
  protected readonly rows: { learner: string; level: string; coach: string }[] = [
    { learner: 'Group A', level: 'B1', coach: 'Rohan Poluru' },
    { learner: 'Group B', level: 'A2', coach: 'Meera Poluru' },
    { learner: 'Group C', level: 'B2', coach: 'Ananya Poluru' },
  ];
}

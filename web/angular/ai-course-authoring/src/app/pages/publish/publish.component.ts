import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-publish',
  templateUrl: './publish.component.html',
  styleUrl: './publish.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PublishComponent {
  protected readonly rows: { course: string; note: string; owner: string; status: string }[] = [
    { course: 'Onboarding 101', note: 'On this board', owner: 'Ananya Poluru', status: 'Draft' },
    { course: 'Security basics', note: 'On this board', owner: 'Rohan Poluru', status: 'Review' },
    { course: 'Billing admin', note: 'Nov 30', owner: 'Meera Poluru', status: 'Scheduled' },
  ];
}

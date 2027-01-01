import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-audiences',
  templateUrl: './audiences.component.html',
  styleUrl: './audiences.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AudiencesComponent {
  protected readonly rows: { segment: string; lead: string }[] = [
    { segment: 'Trial users', lead: 'Meera Poluru' },
    { segment: 'Churn risk', lead: 'Aarav Poluru' },
    { segment: 'Newsletter list', lead: 'Ananya Poluru' },
  ];
}

import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-progress',
  templateUrl: './progress.component.html',
  styleUrl: './progress.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressComponent {
  protected readonly rows: { cohort: string; status: string; owner: string }[] = [
    { cohort: 'Evening B1', status: 'Listed', owner: 'Mira Poluru' },
    { cohort: 'Morning A2', status: 'Listed', owner: 'Meera Poluru' },
    { cohort: 'Weekend B2', status: 'Listed', owner: 'Rohan Poluru' },
  ];
}

import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-performance',
  templateUrl: './performance.component.html',
  styleUrl: './performance.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PerformanceComponent {
  protected readonly rows: { campaign: string; status: string; owner: string }[] = [
    { campaign: 'Q4 launch', status: 'Listed', owner: 'Ananya Poluru' },
    { campaign: 'Retarget web', status: 'Listed', owner: 'Rohan Poluru' },
    { campaign: 'Newsletter', status: 'Listed', owner: 'Meera Poluru' },
  ];
}

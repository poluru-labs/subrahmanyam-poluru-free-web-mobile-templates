import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-on-call',
  templateUrl: './on-call.component.html',
  styleUrl: './on-call.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OnCallComponent {
  protected readonly rows: { rotation: string; primary: string; backup: string; status: string }[] =
    [
      { rotation: 'Platform', primary: 'Rohan Poluru', backup: 'Meera Poluru', status: 'Listed' },
      { rotation: 'Data', primary: 'Aarav Poluru', backup: 'Ananya Poluru', status: 'Listed' },
      { rotation: 'Apps', primary: 'Meera Poluru', backup: 'Rohan Poluru', status: 'Listed' },
    ];
}

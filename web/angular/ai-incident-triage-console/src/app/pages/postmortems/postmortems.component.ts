import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-postmortems',
  templateUrl: './postmortems.component.html',
  styleUrl: './postmortems.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PostmortemsComponent {
  protected readonly rows: { incident: string; owner: string; state: string }[] = [
    { incident: 'INC-420', owner: 'Rohan Poluru', state: 'Draft' },
    { incident: 'INC-401', owner: 'Meera Poluru', state: 'Listed' },
    { incident: 'INC-388', owner: 'Ananya Poluru', state: 'Listed' },
  ];
}

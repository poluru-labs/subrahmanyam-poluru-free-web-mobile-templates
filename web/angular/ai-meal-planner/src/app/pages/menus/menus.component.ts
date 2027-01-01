import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-menus',
  templateUrl: './menus.component.html',
  styleUrl: './menus.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenusComponent {
  protected readonly rows: { day: string; owner: string }[] = [
    { day: 'Monday', owner: 'Tara Poluru' },
    { day: 'Tuesday', owner: 'Ananya Poluru' },
    { day: 'Wednesday', owner: 'Meera Poluru' },
  ];
}

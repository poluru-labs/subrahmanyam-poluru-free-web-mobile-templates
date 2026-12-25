import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-page-inventory',
  templateUrl: './page-inventory.component.html',
  styleUrl: './page-inventory.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageInventoryComponent {
  protected readonly pages = [
    { path: '/checkout', findings: 1, owner: 'Nila Poluru' },
    { path: '/pricing', findings: 1, owner: 'Ananya Poluru' },
    { path: '/blog/launch', findings: 1, owner: 'Rohan Poluru' },
    { path: '/signup', findings: 1, owner: 'Meera Poluru' },
  ];
}

import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-playbook',
  templateUrl: './playbook.component.html',
  styleUrl: './playbook.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlaybookComponent {
  protected readonly rows: { section: string; note: string; owner: string }[] = [
    { section: 'Indemnity', note: 'Listed on this board', owner: 'Aarav Poluru' },
    { section: 'Payment terms', note: 'Listed on this board', owner: 'Meera Poluru' },
    { section: 'Confidentiality', note: 'Listed on this board', owner: 'Rohan Poluru' },
  ];
}

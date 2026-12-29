import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-clauses',
  templateUrl: './clauses.component.html',
  styleUrl: './clauses.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClausesComponent {
  protected readonly rows: {
    clause: string;
    playbook: string;
    note: string;
    reviewer: string;
  }[] = [
    {
      clause: 'Liability cap',
      playbook: 'Standard v4',
      note: 'Higher cap listed',
      reviewer: 'Rohan Poluru',
    },
    {
      clause: 'Termination notice',
      playbook: 'Standard v4',
      note: 'Match',
      reviewer: 'Aarav Poluru',
    },
    {
      clause: 'Data residency',
      playbook: 'EU pack',
      note: 'Non-standard region',
      reviewer: 'Meera Poluru',
    },
  ];
}

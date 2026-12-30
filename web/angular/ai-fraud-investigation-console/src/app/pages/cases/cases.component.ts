import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-cases',
  templateUrl: './cases.component.html',
  styleUrl: './cases.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CasesComponent {
  protected readonly rows: { caseId: string; priority: string; analyst: string; status: string }[] =
    [
      { caseId: 'CASE-884', priority: 'P1', analyst: 'Ananya Poluru', status: 'Open' },
      { caseId: 'CASE-872', priority: 'P2', analyst: 'Rohan Poluru', status: 'Review' },
      { caseId: 'CASE-861', priority: 'P3', analyst: 'Riya Poluru', status: 'Listed' },
    ];
}

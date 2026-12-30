import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-dispositions',
  templateUrl: './dispositions.component.html',
  styleUrl: './dispositions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DispositionsComponent {
  protected readonly rows: { caseId: string; outcome: string; reviewer: string }[] = [
    { caseId: 'CASE-801', outcome: 'Confirmed', reviewer: 'Ananya Poluru' },
    { caseId: 'CASE-790', outcome: 'Benign', reviewer: 'Riya Poluru' },
    { caseId: 'CASE-784', outcome: 'Listed', reviewer: 'Meera Poluru' },
  ];
}

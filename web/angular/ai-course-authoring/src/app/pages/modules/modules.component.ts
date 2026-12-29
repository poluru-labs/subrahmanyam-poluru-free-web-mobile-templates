import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-modules',
  templateUrl: './modules.component.html',
  styleUrl: './modules.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModulesComponent {
  protected readonly rows: { module: string; course: string; stage: string; reviewer: string }[] = [
    {
      module: 'Lesson 4 quiz',
      course: 'Onboarding 101',
      stage: 'Draft',
      reviewer: 'Kavita Poluru',
    },
    { module: 'Lab setup', course: 'Security basics', stage: 'Review', reviewer: 'Ananya Poluru' },
    {
      module: 'Admin checklist',
      course: 'Billing admin',
      stage: 'Ready',
      reviewer: 'Meera Poluru',
    },
  ];
}

import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-notebooks',
  templateUrl: './notebooks.component.html',
  styleUrl: './notebooks.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotebooksComponent {
  protected readonly rows: { notebook: string; runtime: string; author: string }[] = [
    { notebook: 'funnel_explore', runtime: 'Python', author: 'Aarav Poluru' },
    { notebook: 'pricing_sim', runtime: 'SQL', author: 'Meera Poluru' },
    { notebook: 'cohort_notes', runtime: 'SQL', author: 'Ananya Poluru' },
  ];
}

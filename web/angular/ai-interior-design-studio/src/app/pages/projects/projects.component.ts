import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
  protected readonly rows: { project: string; phase: string; lead: string }[] = [
    { project: 'Loft refresh', phase: 'Selections', lead: 'Mira Poluru' },
    { project: 'Office suite', phase: 'Install', lead: 'Ananya Poluru' },
    { project: 'Studio lounge', phase: 'Listed', lead: 'Rohan Poluru' },
  ];
}

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type ProjectFilter = 'all' | 'selections' | 'install' | 'listed';

interface ProjectRow {
  project: string;
  phase: 'Selections' | 'Install' | 'Listed';
  lead: string;
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<ProjectFilter>('all');

  protected readonly projects: ProjectRow[] = [
    { project: 'Loft refresh', phase: 'Selections', lead: 'Mira Poluru' },
    { project: 'Office suite', phase: 'Install', lead: 'Ananya Poluru' },
    { project: 'Studio lounge', phase: 'Listed', lead: 'Rohan Poluru' },
  ];

  protected readonly moodboards = [
    { board: 'Living warm', palette: 'Terracotta', owner: 'Rohan Poluru' },
    { board: 'Kitchen minimal', palette: 'Slate', owner: 'Meera Poluru' },
    { board: 'Bedroom linen', palette: 'Listed', owner: 'Ananya Poluru' },
  ];

  protected readonly visibleProjects = computed(() => {
    const current = this.filter();
    if (current === 'selections') {
      return this.projects.filter((row) => row.phase === 'Selections');
    }
    if (current === 'install') {
      return this.projects.filter((row) => row.phase === 'Install');
    }
    if (current === 'listed') {
      return this.projects.filter((row) => row.phase === 'Listed');
    }
    return this.projects;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample projects',
      value: String(this.visibleProjects().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample moodboards', value: '3', note: 'Listed on the Moodboards screen' },
    { label: 'Sample vendor rows', value: '3', note: 'Listed on the Vendors screen' },
    {
      label: 'Selections on this list',
      value: String(this.visibleProjects().filter((row) => row.phase === 'Selections').length),
      note: 'From the three sample projects',
    },
  ]);

  protected readonly statusBars = computed(() => {
    const rows = this.visibleProjects();
    return ['Selections', 'Install', 'Listed'].map((name) => {
      const count = rows.filter((row) => row.phase === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected filterCountLabel(): string {
    const count = this.visibleProjects().length;
    return count === 1 ? '1 row on this filter' : `${count} rows on this filter`;
  }

  protected setFilter(next: ProjectFilter): void {
    this.filter.set(next);
  }
}

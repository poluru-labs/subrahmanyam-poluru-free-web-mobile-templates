import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type CourseFilter = 'all' | 'draft' | 'review' | 'ready';

interface CourseRow {
  course: string;
  stage: 'Draft' | 'Review' | 'Ready';
  owner: string;
  modules: string;
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<CourseFilter>('all');

  protected readonly courses: CourseRow[] = [
    { course: 'Onboarding 101', stage: 'Draft', owner: 'Ananya Poluru', modules: '1' },
    { course: 'Security basics', stage: 'Review', owner: 'Rohan Poluru', modules: '1' },
    { course: 'Billing admin', stage: 'Ready', owner: 'Meera Poluru', modules: '1' },
  ];

  protected readonly modules = [
    { module: 'Lesson 4 quiz', course: 'Onboarding 101', stage: 'Draft' },
    { module: 'Lab setup', course: 'Security basics', stage: 'Review' },
    { module: 'Admin checklist', course: 'Billing admin', stage: 'Ready' },
  ];

  protected readonly visibleCourses = computed(() => {
    const current = this.filter();
    if (current === 'draft') {
      return this.courses.filter((row) => row.stage === 'Draft');
    }
    if (current === 'review') {
      return this.courses.filter((row) => row.stage === 'Review');
    }
    if (current === 'ready') {
      return this.courses.filter((row) => row.stage === 'Ready');
    }
    return this.courses;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample courses',
      value: String(this.visibleCourses().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample modules', value: '3', note: 'Listed on the Modules screen' },
    { label: 'Sample schedule rows', value: '3', note: 'Listed on the Schedule screen' },
    {
      label: 'Draft on this list',
      value: String(this.visibleCourses().filter((row) => row.stage === 'Draft').length),
      note: 'From the three sample courses',
    },
  ]);

  protected readonly stageBars = computed(() => {
    const rows = this.visibleCourses();
    return ['Draft', 'Review', 'Ready'].map((name) => {
      const count = rows.filter((row) => row.stage === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected setFilter(next: CourseFilter): void {
    this.filter.set(next);
  }
}

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type LessonFilter = 'all' | 'b1' | 'b2' | 'a2';

interface LessonRow {
  lesson: string;
  level: 'B1' | 'B2' | 'A2';
  tutor: string;
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<LessonFilter>('all');

  protected readonly lessons: LessonRow[] = [
    { lesson: 'Past tense drill', level: 'B1', tutor: 'Mira Poluru' },
    { lesson: 'Business email', level: 'B2', tutor: 'Ananya Poluru' },
    { lesson: 'Travel phrases', level: 'A2', tutor: 'Rohan Poluru' },
  ];

  protected readonly learners = [
    { learner: 'Group A', level: 'B1', coach: 'Rohan Poluru' },
    { learner: 'Group B', level: 'A2', coach: 'Meera Poluru' },
    { learner: 'Group C', level: 'B2', coach: 'Ananya Poluru' },
  ];

  protected readonly visibleLessons = computed(() => {
    const current = this.filter();
    if (current === 'b1') {
      return this.lessons.filter((row) => row.level === 'B1');
    }
    if (current === 'b2') {
      return this.lessons.filter((row) => row.level === 'B2');
    }
    if (current === 'a2') {
      return this.lessons.filter((row) => row.level === 'A2');
    }
    return this.lessons;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample lessons',
      value: String(this.visibleLessons().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample learner rows', value: '3', note: 'Listed on the Learners screen' },
    { label: 'Sample progress rows', value: '3', note: 'Listed on the Progress screen' },
    {
      label: 'B1 on this list',
      value: String(this.visibleLessons().filter((row) => row.level === 'B1').length),
      note: 'From the three sample lessons',
    },
  ]);

  protected readonly statusBars = computed(() => {
    const rows = this.visibleLessons();
    return ['B1', 'B2', 'A2'].map((name) => {
      const count = rows.filter((row) => row.level === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected filterCountLabel(): string {
    const count = this.visibleLessons().length;
    return count === 1 ? '1 row on this filter' : `${count} rows on this filter`;
  }

  protected setFilter(next: LessonFilter): void {
    this.filter.set(next);
  }
}

import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-lessons',
  templateUrl: './lessons.component.html',
  styleUrl: './lessons.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LessonsComponent {
  protected readonly rows: { lesson: string; level: string; tutor: string }[] = [
    { lesson: 'Past tense drill', level: 'B1', tutor: 'Mira Poluru' },
    { lesson: 'Business email', level: 'B2', tutor: 'Ananya Poluru' },
    { lesson: 'Travel phrases', level: 'A2', tutor: 'Rohan Poluru' },
  ];
}

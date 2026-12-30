import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoriesComponent {
  protected readonly rows: { rule: string; match: string; category: string }[] = [
    { rule: 'SaaS vendors', match: 'contains cloud', category: 'Software' },
    { rule: 'Meals', match: 'MCC 5812', category: 'Meals' },
    { rule: 'Travel vendors', match: 'contains travel', category: 'Travel' },
  ];
}

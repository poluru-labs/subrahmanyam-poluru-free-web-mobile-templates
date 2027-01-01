import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoriesComponent {
  protected readonly rows: { category: string; lead: string }[] = [
    { category: 'Account', lead: 'Meera Poluru' },
    { category: 'Integrations', lead: 'Rohan Poluru' },
    { category: 'Billing', lead: 'Ananya Poluru' },
  ];
}

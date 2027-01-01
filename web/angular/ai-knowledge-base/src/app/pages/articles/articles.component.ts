import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-articles',
  templateUrl: './articles.component.html',
  styleUrl: './articles.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArticlesComponent {
  protected readonly rows: { title: string; category: string; owner: string }[] = [
    { title: 'Reset password', category: 'Account', owner: 'Meera Poluru' },
    { title: 'Billing FAQ', category: 'Billing', owner: 'Ananya Poluru' },
    { title: 'SSO setup', category: 'Integrations', owner: 'Rohan Poluru' },
  ];
}

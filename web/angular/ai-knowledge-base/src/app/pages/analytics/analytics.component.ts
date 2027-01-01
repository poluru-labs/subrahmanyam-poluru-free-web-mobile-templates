import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-analytics',
  templateUrl: './analytics.component.html',
  styleUrl: './analytics.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnalyticsComponent {
  protected readonly rows: { searchTerm: string; status: string; owner: string }[] = [
    { searchTerm: 'invoice export', status: 'Listed', owner: 'Meera Poluru' },
    { searchTerm: 'SSO setup', status: 'Listed', owner: 'Rohan Poluru' },
    { searchTerm: 'password reset', status: 'Listed', owner: 'Ananya Poluru' },
  ];
}

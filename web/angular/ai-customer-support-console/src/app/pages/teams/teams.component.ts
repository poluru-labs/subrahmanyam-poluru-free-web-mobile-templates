import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-teams',
  templateUrl: './teams.component.html',
  styleUrl: './teams.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamsComponent {
  protected readonly rows: { team: string; ticket: string; lead: string }[] = [
    { team: 'Tier 1', ticket: '#4821 Login loop', lead: 'Ananya Poluru' },
    { team: 'Billing', ticket: '#4810 Invoice PDF', lead: 'Rohan Poluru' },
    { team: 'Platform', ticket: '#4802 API timeout', lead: 'Meera Poluru' },
  ];
}

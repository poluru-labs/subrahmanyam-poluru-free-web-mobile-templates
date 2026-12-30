import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-signals',
  templateUrl: './signals.component.html',
  styleUrl: './signals.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignalsComponent {
  protected readonly rows: { signal: string; source: string; owner: string }[] = [
    { signal: 'Velocity spike', source: 'Payments', owner: 'Riya Poluru' },
    { signal: 'Device mismatch', source: 'Login', owner: 'Meera Poluru' },
    { signal: 'Address change', source: 'Account', owner: 'Ananya Poluru' },
  ];
}

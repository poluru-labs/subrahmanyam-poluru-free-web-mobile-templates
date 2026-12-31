import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-sessions',
  templateUrl: './sessions.component.html',
  styleUrl: './sessions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SessionsComponent {
  protected readonly rows: { candidate: string; role: string; coach: string }[] = [
    { candidate: 'Ananya Poluru', role: 'Product', coach: 'Sana Poluru' },
    { candidate: 'Rohan Poluru', role: 'Engineering', coach: 'Ananya Poluru' },
    { candidate: 'Meera Poluru', role: 'Design', coach: 'Rohan Poluru' },
  ];
}

import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-satisfaction',
  templateUrl: './satisfaction.component.html',
  styleUrl: './satisfaction.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SatisfactionComponent {
  protected readonly rows: { status: string; count: string; note: string }[] = [
    { status: 'Open tickets', count: '1', note: 'From the three sample tickets' },
    { status: 'Waiting tickets', count: '1', note: 'From the three sample tickets' },
    { status: 'Escalated tickets', count: '1', note: 'From the three sample tickets' },
  ];
}

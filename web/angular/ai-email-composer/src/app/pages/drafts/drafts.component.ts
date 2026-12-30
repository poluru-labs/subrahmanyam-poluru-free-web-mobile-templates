import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-drafts',
  templateUrl: './drafts.component.html',
  styleUrl: './drafts.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DraftsComponent {
  protected readonly rows: { subject: string; author: string; review: string }[] = [
    { subject: 'Your invoice is ready', author: 'Meera Poluru', review: 'Pending' },
    { subject: 'Welcome sequence', author: 'Aarav Poluru', review: 'Approved' },
    { subject: 'Q4 follow-up', author: 'Ananya Poluru', review: 'Listed' },
  ];
}

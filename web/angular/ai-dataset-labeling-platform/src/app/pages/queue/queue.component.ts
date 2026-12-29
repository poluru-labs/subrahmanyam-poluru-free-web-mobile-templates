import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-queue',
  templateUrl: './queue.component.html',
  styleUrl: './queue.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QueueComponent {
  protected readonly rows: { batch: string; priority: string; assignee: string }[] = [
    { batch: 'IMG-204', priority: 'High', assignee: 'Meera Poluru' },
    { batch: 'TXT-118', priority: 'Medium', assignee: 'Mira Poluru' },
    { batch: 'SKU-041', priority: 'Low', assignee: 'Ananya Poluru' },
  ];
}

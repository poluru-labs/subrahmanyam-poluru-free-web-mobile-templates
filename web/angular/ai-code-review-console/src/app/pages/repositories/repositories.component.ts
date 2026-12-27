import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-repositories',
  templateUrl: './repositories.component.html',
  styleUrl: './repositories.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RepositoriesComponent {
  protected readonly rows: Array<{ repository: string; reviews: string; lead: string }> = [
    { repository: 'platform-api', reviews: '1', lead: 'Dev Poluru' },
    { repository: 'web-app', reviews: '1', lead: 'Ananya Poluru' },
    { repository: 'data-pipeline', reviews: '1', lead: 'Rohan Poluru' },
  ];
}

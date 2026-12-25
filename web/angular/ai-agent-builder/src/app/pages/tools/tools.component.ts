import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-tools',
  templateUrl: './tools.component.html',
  styleUrl: './tools.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToolsComponent {
  protected readonly tools = [
    {
      name: 'slack-notify',
      type: 'HTTP',
      scope: 'Workspace',
      maintainer: 'Kavita Poluru',
      note: 'Sample tool',
    },
    {
      name: 'postgres-query',
      type: 'Data',
      scope: 'Read-only',
      maintainer: 'Rohan Poluru',
      note: 'Sample tool',
    },
    {
      name: 's3-export',
      type: 'Storage',
      scope: 'Bucket',
      maintainer: 'Tara Poluru',
      note: 'Sample tool',
    },
    {
      name: 'calendar-slot',
      type: 'API',
      scope: 'Org',
      maintainer: 'Priya Poluru',
      note: 'Sample tool',
    },
  ];
}

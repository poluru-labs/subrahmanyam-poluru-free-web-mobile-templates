import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-templates',
  templateUrl: './templates.component.html',
  styleUrl: './templates.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TemplatesComponent {
  protected readonly rows: { template: string; category: string; maintainer: string }[] = [
    { template: 'NDA standard', category: 'Legal', maintainer: 'Ananya Poluru' },
    { template: 'SOW brief', category: 'Sales', maintainer: 'Meera Poluru' },
    { template: 'Policy outline', category: 'Records', maintainer: 'Rohan Poluru' },
  ];
}

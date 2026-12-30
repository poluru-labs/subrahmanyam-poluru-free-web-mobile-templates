import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-collections',
  templateUrl: './collections.component.html',
  styleUrl: './collections.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CollectionsComponent {
  protected readonly rows: { collection: string; license: string; curator: string }[] = [
    { collection: 'Brand pack Q4', license: 'Internal', curator: 'Mira Poluru' },
    { collection: 'Partner kit', license: 'Restricted', curator: 'Meera Poluru' },
    { collection: 'Event stills', license: 'Internal', curator: 'Ananya Poluru' },
  ];
}

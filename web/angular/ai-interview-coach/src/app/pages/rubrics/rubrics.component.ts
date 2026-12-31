import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-rubrics',
  templateUrl: './rubrics.component.html',
  styleUrl: './rubrics.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RubricsComponent {
  protected readonly rows: { dimension: string; owner: string; status: string }[] = [
    { dimension: 'Communication', owner: 'Sana Poluru', status: 'Listed' },
    { dimension: 'Problem solving', owner: 'Ananya Poluru', status: 'Listed' },
    { dimension: 'Collaboration', owner: 'Meera Poluru', status: 'Listed' },
  ];
}

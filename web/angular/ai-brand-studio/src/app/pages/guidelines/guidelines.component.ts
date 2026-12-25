import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-guidelines',
  templateUrl: './guidelines.component.html',
  styleUrl: './guidelines.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuidelinesComponent {
  protected readonly sections = [
    { title: 'Logo usage', note: 'Sample section', updated: 'Oct 24', owner: 'Kiran Poluru' },
    { title: 'Color system', note: 'Sample section', updated: 'Oct 18', owner: 'Ananya Poluru' },
    { title: 'Voice and tone', note: 'Sample section', updated: 'Oct 02', owner: 'Meera Poluru' },
    { title: 'Photography', note: 'Sample section', updated: 'Sep 28', owner: 'Rohan Poluru' },
  ];
}

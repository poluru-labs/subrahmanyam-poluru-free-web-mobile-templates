import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-moodboards',
  templateUrl: './moodboards.component.html',
  styleUrl: './moodboards.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MoodboardsComponent {
  protected readonly rows: { board: string; palette: string; owner: string }[] = [
    { board: 'Living warm', palette: 'Terracotta', owner: 'Rohan Poluru' },
    { board: 'Kitchen minimal', palette: 'Slate', owner: 'Meera Poluru' },
    { board: 'Bedroom linen', palette: 'Listed', owner: 'Ananya Poluru' },
  ];
}

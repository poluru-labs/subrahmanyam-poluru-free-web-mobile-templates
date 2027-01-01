import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-shopping',
  templateUrl: './shopping.component.html',
  styleUrl: './shopping.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShoppingComponent {
  protected readonly rows: { item: string; aisle: string; status: string }[] = [
    { item: 'Spinach', aisle: 'Produce', status: 'Listed' },
    { item: 'Brown rice', aisle: 'Grains', status: 'Listed' },
    { item: 'Olive oil', aisle: 'Pantry', status: 'Listed' },
  ];
}

import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecipesComponent {
  protected readonly rows: { recipe: string; tags: string; author: string }[] = [
    { recipe: 'Lentil bowl', tags: 'Vegan', author: 'Meera Poluru' },
    { recipe: 'Chicken curry', tags: 'GF', author: 'Rohan Poluru' },
    { recipe: 'Tomato soup', tags: 'Listed', author: 'Ananya Poluru' },
  ];
}

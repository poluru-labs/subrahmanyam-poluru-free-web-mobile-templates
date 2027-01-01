import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type MenuFilter = 'all' | 'monday' | 'tuesday' | 'wednesday';

interface MenuRow {
  day: 'Monday' | 'Tuesday' | 'Wednesday';
  owner: string;
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  protected readonly filter = signal<MenuFilter>('all');

  protected readonly menus: MenuRow[] = [
    { day: 'Monday', owner: 'Tara Poluru' },
    { day: 'Tuesday', owner: 'Ananya Poluru' },
    { day: 'Wednesday', owner: 'Meera Poluru' },
  ];

  protected readonly recipes = [
    { recipe: 'Lentil bowl', tags: 'Vegan', author: 'Meera Poluru' },
    { recipe: 'Chicken curry', tags: 'GF', author: 'Rohan Poluru' },
    { recipe: 'Tomato soup', tags: 'Listed', author: 'Ananya Poluru' },
  ];

  protected readonly visibleMenus = computed(() => {
    const current = this.filter();
    if (current === 'monday') {
      return this.menus.filter((row) => row.day === 'Monday');
    }
    if (current === 'tuesday') {
      return this.menus.filter((row) => row.day === 'Tuesday');
    }
    if (current === 'wednesday') {
      return this.menus.filter((row) => row.day === 'Wednesday');
    }
    return this.menus;
  });

  protected readonly stats = computed(() => [
    {
      label: 'Sample menus',
      value: String(this.visibleMenus().length),
      note: 'Rows in the list below',
    },
    { label: 'Sample recipe rows', value: '3', note: 'Listed on the Recipes screen' },
    { label: 'Sample shopping rows', value: '3', note: 'Listed on the Shopping screen' },
    {
      label: 'Monday on this list',
      value: String(this.visibleMenus().filter((row) => row.day === 'Monday').length),
      note: 'From the three sample menus',
    },
  ]);

  protected readonly statusBars = computed(() => {
    const rows = this.visibleMenus();
    return ['Monday', 'Tuesday', 'Wednesday'].map((name) => {
      const count = rows.filter((row) => row.day === name).length;
      return {
        name,
        count,
        pct: rows.length ? Math.round((count / rows.length) * 100) : 0,
      };
    });
  });

  protected filterCountLabel(): string {
    const count = this.visibleMenus().length;
    return count === 1 ? '1 row on this filter' : `${count} rows on this filter`;
  }

  protected setFilter(next: MenuFilter): void {
    this.filter.set(next);
  }
}

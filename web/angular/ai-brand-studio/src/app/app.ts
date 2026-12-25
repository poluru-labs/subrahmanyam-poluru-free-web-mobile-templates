import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs/operators';

import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly router = inject(Router);

  protected readonly brand = environment.brand;
  protected readonly tagline = environment.tagline;
  protected readonly eyebrow = environment.eyebrow;
  protected readonly leadName = environment.leadName;
  protected readonly leadRole = environment.leadRole;
  protected readonly boardNote = signal(
    'Four sample assets, four guideline sections, and three sample approvals. Counts match the lists on this board.',
  );

  protected readonly nav = [
    { path: '/', label: 'Overview', exact: true, icon: 'home' },
    { path: '/assets', label: 'Assets', exact: false, icon: 'folder' },
    { path: '/guidelines', label: 'Guidelines', exact: false, icon: 'file' },
    { path: '/approvals', label: 'Approvals', exact: false, icon: 'file' },
  ];

  protected readonly heading = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map(() => this.resolveHeading()),
      startWith(this.resolveHeading()),
    ),
    { initialValue: 'Four sample assets' },
  );

  protected initials(name: string): string {
    return name
      .split(' ')
      .map((p) => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }

  protected keepAssetList(): void {
    if (typeof document === 'undefined') {
      return;
    }

    const csv = [
      'name,format,owner,status',
      'Logo lockup,SVG,Ananya Poluru,Approved',
      'App icon set,PNG,Meera Poluru,In review',
      'Partner lockup,PDF,Rohan Poluru,Draft',
      'Illustration pack,Figma,Ananya Poluru,Approved',
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'brandmark-sample-assets.csv';
    link.click();
    URL.revokeObjectURL(url);
    this.boardNote.set('A CSV of the sample asset list is kept on this device. Nothing was sent.');
  }

  private resolveHeading(): string {
    let route = this.router.routerState.root;
    while (route.firstChild) {
      route = route.firstChild;
    }
    return (route.snapshot.data['heading'] as string) ?? 'Four sample assets';
  }
}

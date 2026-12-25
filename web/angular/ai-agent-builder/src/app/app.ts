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
    'Four sample agents, four tools, and three sample runs. Counts match the lists on this board.',
  );

  protected readonly nav = [
    { path: '/', label: 'Overview', exact: true },
    { path: '/agents', label: 'Agents', exact: false },
    { path: '/tools', label: 'Tools', exact: false },
    { path: '/deployments', label: 'Deployments', exact: false },
  ];

  protected readonly heading = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map(() => this.resolveHeading()),
      startWith(this.resolveHeading()),
    ),
    { initialValue: 'Four sample agents' },
  );

  protected initials(name: string): string {
    return name
      .split(' ')
      .map((p) => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }

  protected keepRunLog(): void {
    if (typeof document === 'undefined') {
      return;
    }

    const csv = [
      'agent,duration,owner,status',
      'invoice-router,2.1s,Nila Poluru,Succeeded',
      'support-triage,4.8s,Aarav Poluru,Succeeded',
      'crm-sync,—,Meera Poluru,Queued',
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'flowagent-sample-runs.csv';
    link.click();
    URL.revokeObjectURL(url);
    this.boardNote.set('A CSV of the sample run table is kept on this device. Nothing was sent.');
  }

  private resolveHeading(): string {
    let route = this.router.routerState.root;
    while (route.firstChild) {
      route = route.firstChild;
    }
    return (route.snapshot.data['heading'] as string) ?? 'Four sample agents';
  }
}

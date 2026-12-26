import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-sharing',
  templateUrl: './sharing.component.html',
  styleUrl: './sharing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SharingComponent {
  protected readonly log = [
    {
      chart: 'revenue-trend',
      embedId: 'emb_7k2m',
      domain: 'docs.poluru-demo.com',
      owner: 'Meera Poluru',
    },
    {
      chart: 'latency-bands',
      embedId: 'emb_9p1x',
      domain: 'status.poluru-demo.com',
      owner: 'Aarav Poluru',
    },
    {
      chart: 'signup-funnel',
      embedId: 'emb_3a8q',
      domain: 'intranet.poluru-demo.com',
      owner: 'Ananya Poluru',
    },
  ];
}

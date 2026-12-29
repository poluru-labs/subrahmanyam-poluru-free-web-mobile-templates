import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-skus',
  templateUrl: './skus.component.html',
  styleUrl: './skus.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkusComponent {
  protected readonly rows: { sku: string; risk: string }[] = [
    { sku: 'SKU-4410', risk: 'Low' },
    { sku: 'SKU-9021', risk: 'High' },
    { sku: 'SKU-1180', risk: 'Low' },
  ];
}

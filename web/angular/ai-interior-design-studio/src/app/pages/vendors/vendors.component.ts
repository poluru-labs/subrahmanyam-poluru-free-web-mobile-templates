import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-vendors',
  templateUrl: './vendors.component.html',
  styleUrl: './vendors.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VendorsComponent {
  protected readonly rows: { vendor: string; quote: string; status: string }[] = [
    { vendor: 'Oakline', quote: '$4,200', status: 'Approved' },
    { vendor: 'Lumen Co', quote: '$890', status: 'Pending' },
    { vendor: 'Clayworks', quote: '$1,150', status: 'Listed' },
  ];
}

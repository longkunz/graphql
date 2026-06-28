import { Component, Input } from '@angular/core';
import { VehicleStatus } from '../../../core/graphql/generated';

@Component({
  selector: 'app-vehicle-status-badge',
  standalone: true,
  template: `
    <span class="status" [class]="status.toLowerCase()">{{ status }}</span>
  `,
  styles: [`
    .status {
      display: inline-flex;
      min-width: 76px;
      justify-content: center;
      border-radius: 999px;
      padding: 4px 10px;
      font-size: 12px;
      font-weight: 700;
      line-height: 1.4;
    }

    .online {
      background: #e4f7ec;
      color: #17613a;
    }

    .moving {
      background: #e7f1ff;
      color: #1d4f91;
    }

    .stopped {
      background: #fff1d6;
      color: #835313;
    }

    .offline {
      background: #edf0f2;
      color: #4c5963;
    }
  `]
})
export class VehicleStatusBadgeComponent {
  @Input({ required: true }) status!: VehicleStatus;
}

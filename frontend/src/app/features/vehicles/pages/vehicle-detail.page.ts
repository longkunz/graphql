import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription as RxSubscription } from 'rxjs';
import { VehicleStatusBadgeComponent } from '../components/vehicle-status-badge.component';
import {
  DeleteVehicleGQL,
  GetVehicleGQL,
  UpdateVehicleStatusGQL,
  Vehicle,
  VehicleStatus
} from '../../../core/graphql/generated';

@Component({
  selector: 'app-vehicle-detail-page',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    FormsModule,
    RouterLink,
    MatButtonModule,
    MatFormFieldModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatSnackBarModule,
    VehicleStatusBadgeComponent
  ],
  template: `
    <main class="page">
      <a class="back-link" routerLink="/vehicles">Quay lại danh sách</a>

      @if (isLoading()) {
        <section class="state">
          <mat-spinner diameter="36" />
          <span>Đang tải chi tiết xe...</span>
        </section>
      } @else if (errorMessage()) {
        <section class="state error">{{ errorMessage() }}</section>
      } @else if (vehicle()) {
        <section class="detail">
          <header>
            <div>
              <p class="eyebrow">Chi tiết xe</p>
              <h1>{{ vehicle()!.plateNo }}</h1>
            </div>
            <app-vehicle-status-badge [status]="vehicle()!.status" />
          </header>

          <dl>
            <div>
              <dt>Tài xế</dt>
              <dd>{{ vehicle()!.driverName }}</dd>
            </div>
            <div>
              <dt>IMEI</dt>
              <dd>{{ vehicle()!.deviceImei }}</dd>
            </div>
            <div>
              <dt>Ngày tạo</dt>
              <dd>{{ vehicle()!.createdAt | date: 'medium' }}</dd>
            </div>
            <div>
              <dt>Cập nhật lần cuối</dt>
              <dd>{{ vehicle()!.updatedAt ? (vehicle()!.updatedAt | date: 'medium') : 'Chưa cập nhật' }}</dd>
            </div>
          </dl>

          <div class="actions">
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <mat-label>Trạng thái</mat-label>
              <mat-select [(ngModel)]="selectedStatus">
                @for (status of statuses; track status) {
                  <mat-option [value]="status">{{ status }}</mat-option>
                }
              </mat-select>
            </mat-form-field>
            <button mat-flat-button color="primary" type="button" (click)="updateStatus()">
              Cập nhật trạng thái
            </button>
            <button mat-button color="warn" type="button" (click)="deleteVehicle()">
              Xóa xe
            </button>
          </div>
        </section>
      }
    </main>
  `,
  styles: [`
    .page {
      width: min(860px, calc(100% - 32px));
      margin: 0 auto;
      padding: 32px 0 48px;
    }

    .back-link {
      display: inline-flex;
      align-items: center;
      margin-bottom: 20px;
      color: #0b63ce;
      font-weight: 700;
      text-decoration: none;
    }

    .detail,
    .state {
      border: 1px solid #dce3e8;
      border-radius: 8px;
      background: #ffffff;
      padding: 24px;
    }

    .state {
      display: flex;
      min-height: 220px;
      align-items: center;
      justify-content: center;
      gap: 12px;
      color: #53626d;
    }

    .error {
      color: #b42318;
    }

    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 24px;
    }

    .eyebrow {
      margin: 0 0 4px;
      color: #53626d;
      font-size: 13px;
      font-weight: 700;
      text-transform: uppercase;
    }

    h1 {
      margin: 0;
    }

    dl {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
      margin: 0 0 28px;
    }

    dl div {
      border-top: 1px solid #e6ecef;
      padding-top: 12px;
    }

    dt {
      color: #53626d;
      font-size: 13px;
      font-weight: 700;
    }

    dd {
      margin: 4px 0 0;
      font-size: 16px;
      font-weight: 600;
    }

    .actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
    }

    @media (max-width: 680px) {
      header {
        align-items: flex-start;
        flex-direction: column;
      }

      dl {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class VehicleDetailPage implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly getVehicleGql = inject(GetVehicleGQL);
  private readonly updateVehicleStatusGql = inject(UpdateVehicleStatusGQL);
  private readonly deleteVehicleGql = inject(DeleteVehicleGQL);
  private readonly snackBar = inject(MatSnackBar);
  private readonly subscriptions = new RxSubscription();

  readonly statuses = Object.values(VehicleStatus);
  readonly vehicle = signal<Vehicle | null>(null);
  readonly isLoading = signal(true);
  readonly errorMessage = signal('');
  selectedStatus = VehicleStatus.Offline;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.errorMessage.set('Thiếu vehicle id');
      this.isLoading.set(false);
      return;
    }

    this.subscriptions.add(
      this.getVehicleGql.watch({ variables: { id } }).valueChanges.subscribe({
        next: ({ data, loading }) => {
          const vehicle = (data?.vehicleById ?? null) as Vehicle | null;
          this.vehicle.set(vehicle);
          this.isLoading.set(loading);
          this.errorMessage.set(vehicle || loading ? '' : 'Không tìm thấy xe');

          if (vehicle) {
            this.selectedStatus = vehicle.status;
          }
        },
        error: (error: unknown) => {
          this.isLoading.set(false);
          this.errorMessage.set(formatError(error));
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  updateStatus(): void {
    const vehicle = this.vehicle();

    if (!vehicle) {
      return;
    }

    this.updateVehicleStatusGql
      .mutate({ variables: { input: { vehicleId: vehicle.id, status: this.selectedStatus } } })
      .subscribe({
        next: ({ data }) => {
          const updatedVehicle = data?.updateVehicleStatus;

          if (updatedVehicle) {
            this.vehicle.update(current => current ? { ...current, ...updatedVehicle } : current);
            this.snackBar.open('Đã cập nhật trạng thái', 'Đóng', { duration: 2500 });
          }
        },
        error: (error: unknown) => this.snackBar.open(formatError(error), 'Đóng', { duration: 3500 })
      });
  }

  deleteVehicle(): void {
    const vehicle = this.vehicle();

    if (!vehicle) {
      return;
    }

    this.deleteVehicleGql.mutate({ variables: { id: vehicle.id } }).subscribe({
      next: async () => {
        this.snackBar.open('Đã xóa xe', 'Đóng', { duration: 2500 });
        await this.router.navigateByUrl('/vehicles');
      },
      error: (error: unknown) => this.snackBar.open(formatError(error), 'Đóng', { duration: 3500 })
    });
  }
}

function formatError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return 'Có lỗi xảy ra khi gọi GraphQL API';
}

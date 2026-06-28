import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';
import { Subscription as RxSubscription } from 'rxjs';
import { VehicleFormComponent } from '../components/vehicle-form.component';
import { VehicleStatusBadgeComponent } from '../components/vehicle-status-badge.component';
import {
  CreateVehicleGQL,
  CreateVehicleInput,
  GetVehiclesGQL,
  OnVehicleStatusChangedGQL,
  UpdateVehicleStatusGQL,
  Vehicle,
  VehicleStatus
} from '../../../core/graphql/generated';

@Component({
  selector: 'app-vehicle-list-page',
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
    VehicleFormComponent,
    VehicleStatusBadgeComponent
  ],
  template: `
    <main class="page">
      <header class="topbar">
        <div>
          <p class="eyebrow">GraphQL Vehicle Demo</p>
          <h1>Quản lý xe</h1>
        </div>
        <button mat-flat-button color="primary" type="button" (click)="showCreateForm.set(true)">
          Thêm xe
        </button>
      </header>

      <section class="summary" aria-label="Vehicle status summary">
        <div>
          <strong>{{ vehicles().length }}</strong>
          <span>Tổng xe</span>
        </div>
        <div>
          <strong>{{ onlineCount() }}</strong>
          <span>Đang online</span>
        </div>
        <div>
          <strong>{{ movingCount() }}</strong>
          <span>Đang di chuyển</span>
        </div>
      </section>

      @if (showCreateForm()) {
        <section class="form-panel">
          <h2>Thêm xe mới</h2>
          <app-vehicle-form
            (save)="createVehicle($event)"
            (cancel)="showCreateForm.set(false)" />
        </section>
      }

      <section class="table-section">
        @if (isLoading()) {
          <div class="loading">
            <mat-spinner diameter="36" />
            <span>Đang tải danh sách xe...</span>
          </div>
        } @else if (errorMessage()) {
          <div class="empty-state error">{{ errorMessage() }}</div>
        } @else if (vehicles().length === 0) {
          <div class="empty-state">Chưa có xe nào.</div>
        } @else {
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Biển số</th>
                  <th>Tài xế</th>
                  <th>IMEI</th>
                  <th>Trạng thái</th>
                  <th>Ngày tạo</th>
                  <th>Cập nhật trạng thái</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                @for (vehicle of vehicles(); track vehicle.id) {
                  <tr>
                    <td>
                      <a [routerLink]="['/vehicles', vehicle.id]">{{ vehicle.plateNo }}</a>
                    </td>
                    <td>{{ vehicle.driverName }}</td>
                    <td>{{ vehicle.deviceImei }}</td>
                    <td><app-vehicle-status-badge [status]="vehicle.status" /></td>
                    <td>{{ vehicle.createdAt | date: 'short' }}</td>
                    <td>
                      <div class="status-control">
                        <mat-form-field appearance="outline" subscriptSizing="dynamic">
                          <mat-select
                            [ngModel]="pendingStatuses()[vehicle.id] ?? vehicle.status"
                            (ngModelChange)="setPendingStatus(vehicle.id, $event)">
                            @for (status of statuses; track status) {
                              <mat-option [value]="status">{{ status }}</mat-option>
                            }
                          </mat-select>
                        </mat-form-field>
                        <button mat-button type="button" (click)="updateStatus(vehicle)">
                          Cập nhật
                        </button>
                      </div>
                    </td>
                    <td>
                      <a mat-button [routerLink]="['/vehicles', vehicle.id]">Chi tiết</a>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </section>
    </main>
  `,
  styles: [`
    .page {
      width: min(1180px, calc(100% - 32px));
      margin: 0 auto;
      padding: 32px 0 48px;
    }

    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      margin-bottom: 24px;
    }

    .eyebrow {
      margin: 0 0 4px;
      color: #53626d;
      font-size: 13px;
      font-weight: 700;
      text-transform: uppercase;
    }

    h1,
    h2 {
      margin: 0;
    }

    .summary {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
      margin-bottom: 24px;
    }

    .summary div,
    .form-panel,
    .table-section {
      border: 1px solid #dce3e8;
      border-radius: 8px;
      background: #ffffff;
    }

    .summary div {
      padding: 18px;
    }

    .summary strong {
      display: block;
      font-size: 28px;
      line-height: 1;
    }

    .summary span {
      color: #53626d;
      font-size: 14px;
    }

    .form-panel {
      display: grid;
      gap: 16px;
      margin-bottom: 24px;
      padding: 20px;
    }

    .table-section {
      overflow: hidden;
    }

    .table-wrap {
      overflow-x: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      min-width: 920px;
    }

    th,
    td {
      border-bottom: 1px solid #e6ecef;
      padding: 14px 16px;
      text-align: left;
      vertical-align: middle;
    }

    th {
      color: #53626d;
      font-size: 13px;
      font-weight: 700;
    }

    a {
      color: #0b63ce;
      font-weight: 700;
      text-decoration: none;
    }

    .status-control {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 220px;
    }

    .status-control mat-form-field {
      width: 132px;
    }

    .loading,
    .empty-state {
      display: flex;
      min-height: 180px;
      align-items: center;
      justify-content: center;
      gap: 12px;
      color: #53626d;
    }

    .error {
      color: #b42318;
    }

    @media (max-width: 720px) {
      .topbar {
        align-items: stretch;
        flex-direction: column;
      }

      .summary {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class VehicleListPage implements OnInit, OnDestroy {
  private readonly getVehiclesGql = inject(GetVehiclesGQL);
  private readonly createVehicleGql = inject(CreateVehicleGQL);
  private readonly updateVehicleStatusGql = inject(UpdateVehicleStatusGQL);
  private readonly statusChangedGql = inject(OnVehicleStatusChangedGQL);
  private readonly snackBar = inject(MatSnackBar);
  private readonly subscriptions = new RxSubscription();

  readonly statuses = Object.values(VehicleStatus);
  readonly vehicles = signal<Vehicle[]>([]);
  readonly pendingStatuses = signal<Partial<Record<string, VehicleStatus>>>({});
  readonly showCreateForm = signal(false);
  readonly isLoading = signal(true);
  readonly errorMessage = signal('');
  readonly onlineCount = computed(() => this.vehicles().filter(vehicle => vehicle.status === VehicleStatus.Online).length);
  readonly movingCount = computed(() => this.vehicles().filter(vehicle => vehicle.status === VehicleStatus.Moving).length);

  ngOnInit(): void {
    const vehicleQuery = this.getVehiclesGql.watch();

    this.subscriptions.add(
      vehicleQuery.valueChanges.subscribe({
        next: ({ data, loading }) => {
          this.vehicles.set((data?.vehicles ?? []) as Vehicle[]);
          this.isLoading.set(loading);
          this.errorMessage.set('');
        },
        error: (error: unknown) => {
          this.isLoading.set(false);
          this.errorMessage.set(formatError(error));
        }
      })
    );

    this.subscriptions.add(
      this.statusChangedGql.subscribe().subscribe({
        next: ({ data }) => {
          const changedVehicle = data?.vehicleStatusChanged;

          if (changedVehicle) {
            this.upsertVehicle(changedVehicle);
          }
        },
        error: (error: unknown) => this.snackBar.open(formatError(error), 'Đóng', { duration: 3500 })
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  setPendingStatus(vehicleId: string, status: VehicleStatus): void {
    this.pendingStatuses.update(statuses => ({
      ...statuses,
      [vehicleId]: status
    }));
  }

  createVehicle(input: CreateVehicleInput): void {
    this.createVehicleGql.mutate({ variables: { input } }).subscribe({
      next: ({ data }) => {
        const vehicle = data?.createVehicle;

        if (vehicle) {
          this.upsertVehicle(vehicle as Vehicle);
          this.showCreateForm.set(false);
          this.snackBar.open('Đã tạo xe mới', 'Đóng', { duration: 2500 });
        }
      },
      error: (error: unknown) => this.snackBar.open(formatError(error), 'Đóng', { duration: 3500 })
    });
  }

  updateStatus(vehicle: Vehicle): void {
    const status = this.pendingStatuses()[vehicle.id] ?? vehicle.status;

    this.updateVehicleStatusGql
      .mutate({ variables: { input: { vehicleId: vehicle.id, status } } })
      .subscribe({
        next: ({ data }) => {
          const updatedVehicle = data?.updateVehicleStatus;

          if (updatedVehicle) {
            this.upsertVehicle(updatedVehicle);
            this.snackBar.open('Đã cập nhật trạng thái', 'Đóng', { duration: 2500 });
          }
        },
        error: (error: unknown) => this.snackBar.open(formatError(error), 'Đóng', { duration: 3500 })
      });
  }

  private upsertVehicle(vehicle: Partial<Vehicle> & Pick<Vehicle, 'id'>): void {
    this.vehicles.update(vehicles => {
      const existing = vehicles.find(item => item.id === vehicle.id);

      if (!existing) {
        return [...vehicles, vehicle as Vehicle].sort((left, right) => left.plateNo.localeCompare(right.plateNo));
      }

      return vehicles.map(item => item.id === vehicle.id ? { ...item, ...vehicle } : item);
    });
  }
}

function formatError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return 'Có lỗi xảy ra khi gọi GraphQL API';
}

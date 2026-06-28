import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CreateVehicleInput } from '../../../core/graphql/generated';

@Component({
  selector: 'app-vehicle-form',
  standalone: true,
  imports: [ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatInputModule],
  template: `
    <form class="vehicle-form" [formGroup]="form" (ngSubmit)="submit()">
      <mat-form-field appearance="outline">
        <mat-label>Biển số xe</mat-label>
        <input matInput formControlName="plateNo" maxlength="20" autocomplete="off">
        @if (form.controls.plateNo.invalid && form.controls.plateNo.touched) {
          <mat-error>Biển số xe là bắt buộc</mat-error>
        }
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>Tên tài xế</mat-label>
        <input matInput formControlName="driverName" maxlength="255" autocomplete="off">
        @if (form.controls.driverName.invalid && form.controls.driverName.touched) {
          <mat-error>Tên tài xế là bắt buộc</mat-error>
        }
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>IMEI thiết bị</mat-label>
        <input matInput formControlName="deviceImei" maxlength="50" autocomplete="off">
        @if (form.controls.deviceImei.invalid && form.controls.deviceImei.touched) {
          <mat-error>IMEI thiết bị là bắt buộc</mat-error>
        }
      </mat-form-field>

      <div class="actions">
        <button mat-flat-button color="primary" type="submit">Lưu xe</button>
        <button mat-button type="button" (click)="cancel.emit()">Hủy</button>
      </div>
    </form>
  `,
  styles: [`
    .vehicle-form {
      display: grid;
      gap: 16px;
    }

    .actions {
      display: flex;
      gap: 8px;
      justify-content: flex-end;
    }
  `]
})
export class VehicleFormComponent {
  private readonly formBuilder = inject(FormBuilder);

  @Output() readonly save = new EventEmitter<CreateVehicleInput>();
  @Output() readonly cancel = new EventEmitter<void>();

  readonly form = this.formBuilder.nonNullable.group({
    plateNo: ['', Validators.required],
    driverName: ['', Validators.required],
    deviceImei: ['', Validators.required]
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.save.emit({
      plateNo: value.plateNo.trim(),
      driverName: value.driverName.trim(),
      deviceImei: value.deviceImei.trim()
    });
    this.form.reset();
  }
}

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup,
  ValidatorFn,
  ValidationErrors,
  AbstractControl,
} from '@angular/forms';
import { MATERIAL } from '../../shared/ui/material.import';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CommonService } from '../../core/services/common.service';

// function passwordMatchValidator(): ValidatorFn {
//   return (control: AbstractControl): ValidationErrors | null => {
//     const password = control.get('password');
//     const confirmPassword = control.get('confirmPassword');
//     if (!password || !confirmPassword) return null;

//     return password.value === confirmPassword.value
//       ? null
//       : { passwordMismatch: true };
//   };
// }

function passwordMatchValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');
    if (!password || !confirmPassword) return null;

    if (password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    } else {
      // clear only passwordMismatch error, not others
      if (confirmPassword.errors?.['passwordMismatch']) {
        const errors = { ...confirmPassword.errors };
        delete errors['passwordMismatch'];
        confirmPassword.setErrors(Object.keys(errors).length ? errors : null);
      }
      return null;
    }
  };
}


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, ...MATERIAL],
  template: `
    <h2 class="d-flex justify-content-center mb-5 fw-bold">Register</h2>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <mat-form-field class="w mb-4" appearance="outline">
        <mat-label>Username</mat-label>
        <input matInput formControlName="username" required />
        @if (form.get('username')?.errors?.['required']) {
        <mat-error>Username is <strong>required</strong></mat-error>
        }
      </mat-form-field>

      <mat-form-field class="w mb-4" appearance="outline">
        <mat-label>Email</mat-label>
        <input matInput formControlName="email" type="email" required />
        @if (form.get('email')?.errors?.['required']) {
        <mat-error>Email is <strong>required</strong></mat-error>
        } @if (form.get('email')?.errors?.['email']) {
        <mat-error
          >Please enter a <strong>valid</strong> email address</mat-error
        >
        }
      </mat-form-field>

      <mat-form-field class="w mb-4" appearance="outline">
        <mat-label>Password</mat-label>
        <input matInput type="password" formControlName="password" required />
        @if (form.get('password')?.errors?.['required']) {
        <mat-error>Password is <strong>required</strong></mat-error>
        } @if (form.get('password')?.errors?.['minLength']) {
        <mat-error>Password must be of atleast 6 characters</mat-error>
        } @if (form.get('password')?.errors?.['pattern']) {
        <mat-error
          >Password must contain at least one <strong>uppercase letter</strong>,
          one <strong>lowercase</strong> letter, one <strong>number</strong>,
          and one <strong>special character</strong></mat-error
        >
        } @if (form.get('password')?.errors?.['maxLength']) {
        <mat-error>Password cannot exceed 20 characters</mat-error>
        }
      </mat-form-field>

      <mat-form-field class="w mb-4" appearance="outline">
        <mat-label>Confirm Password</mat-label>
        <input
          matInput
          type="password"
          formControlName="confirmPassword"
          required
        />
        @if (form.get('confirmPassword')?.errors?.['required']) {
        <mat-error>Confirm Password is <strong>required</strong></mat-error>
        } @if (form.get('confirmPassword')?.errors?.['passwordMismatch']) {
  <mat-error>Password does not match</mat-error>
}
      </mat-form-field>

      <div class="mb-4 d-flex justify-content-center ">
        <button
          class="w-100 fw-bold fs-6"
          style="height:50px;"
          mat-raised-button
          color="primary"
          [disabled]="form.invalid || loading"
        >
          {{ loading ? 'Please wait…' : 'Create Account' }}
        </button>
      </div>
      <div class="d-flex d-flex justify-content-center">
        <a
          routerLink="/login"
          class=" fw-bold text-decoration-none"
          style="margin-left:12px;"
          >Back to Login?</a
        >
      </div>
    </form>
  `,
  styles: [
    `
      .w {
        width: 100%;
      }
    `,
  ],
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private commonService = inject(CommonService);

  form: FormGroup;

  loading = false;

  constructor() {
    this.form = this.fb.group(
      {
        username: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password: [
          '',
          [
            Validators.required,
            Validators.minLength(6),
            Validators.maxLength(20),
            Validators.pattern(
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,20}$/
            ),
          ],
        ],
        confirmPassword: ['', Validators.required],
        roleId: [2],
      },
      { validators: passwordMatchValidator() }
    );
  }

  submit() {
    if (this.form.invalid) {
      return;
    }
    console.log('valid or not ', this.form.valid);
    this.loading = true;
    this.auth.register(this.form.value as any).subscribe({
      next: () => {
        this.loading = false;
        this.commonService.showSuccess('Registered! Please login.');
        location.href = '/login';
      },
      error: (err) => {
        this.loading = false;
        this.commonService.showError(err?.error.message || 'Registration failed');
      },
    });
  }
}

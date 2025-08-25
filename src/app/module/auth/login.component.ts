import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup,
} from '@angular/forms';
import { MATERIAL } from '../../shared/ui/material.import';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CommonService } from '../../core/services/common.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, ...MATERIAL],
  template: `
    <h2 class="d-flex justify-content-center mb-5 fw-bold">Login</h2>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <mat-form-field class="w mb-4" appearance="outline">
        <mat-label>Email</mat-label>
        <input matInput formControlName="email" required />

        @if (form.get('email')?.errors?.['required']) {
        <mat-error>Email is <strong>required</strong></mat-error>
        } @if (form.get('email')?.errors?.['email']) {
        <mat-error
          >Please enter a <strong>valid</strong> email address</mat-error
        >
        }

        <!-- @if (form.hasError('email') && !form.hasError('required')) {
        <mat-error>Please enter a valid email address</mat-error>
        } @if (form.hasError('required')) {
        <mat-error>Email is <strong>required</strong></mat-error>
        } -->
      </mat-form-field>

      <mat-form-field class="w mb-4" appearance="outline">
        <mat-label>Password</mat-label>
        <input matInput type="password" formControlName="password" required />
        @if (form.get('password')?.errors?.['required']) {
        <mat-error>Password is <strong>required</strong></mat-error>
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
          {{ loading ? 'Signing in…' : 'Login' }}
        </button>
      </div>
      <div class="d-flex d-flex justify-content-center">
        <span
          >Don't have an account?
          <a
            routerLink="/register"
            class="m-0 fw-bold text-decoration-none"
            style="margin-left:12px;"
            >Create account</a
          ></span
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
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private commonService = inject(CommonService);

  form: FormGroup;

  loading = false;

  constructor() {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.auth
      .login({
        email: this.form.value.email!,
        password: this.form.value.password!,
      })
      .subscribe({
        next: () => {
          this.auth.validate().subscribe(() => {
            this.loading = false;
            this.commonService.showSuccess('Welcome User !!');
            this.router.navigate(['/tasks']);
          });
        },
        error: (err) => {
          this.loading = false;
          this.commonService.showError(err?.error.message || 'Login failed');
        },
      });
  }
}

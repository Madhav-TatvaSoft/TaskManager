import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MATERIAL } from '../../shared/ui/material.import';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, ...MATERIAL],
  template: `
    <h2>Register</h2>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <mat-form-field class="w" appearance="outline">
        <mat-label>Username</mat-label>
        <input matInput formControlName="username" required />
      </mat-form-field>

      <mat-form-field class="w" appearance="outline">
        <mat-label>Email</mat-label>
        <input matInput formControlName="email" type="email" required />
      </mat-form-field>

      <mat-form-field class="w" appearance="outline">
        <mat-label>Password</mat-label>
        <input matInput type="password" formControlName="password" required />
      </mat-form-field>

      <mat-form-field class="w" appearance="outline">
        <mat-label>Confirm Password</mat-label>
        <input matInput type="password" formControlName="confirmPassword" required />
      </mat-form-field>

      <button
        mat-raised-button
        color="primary"
        [disabled]="form.invalid || loading"
      >
        {{ loading ? 'Please wait…' : 'Create Account' }}
      </button>
      <a routerLink="/login" style="margin-left:12px;">Back to login</a>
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
  private snack = inject(MatSnackBar);

  loading = false;

  form = this.fb.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    confirmPassword: ['', Validators.required],
    roleId:[2]
  });

  submit() {
    if (this.form.invalid) return;
    console.log("valid or not ", this.form.valid);
    this.loading = true;
    console.log("step1");
    this.auth.register(this.form.value as any).subscribe({
      next: () => {
        console.log("step2");
        this.loading = false;
        this.snack.open('Registered! Please login.', 'Close', {
          duration: 1800,
        });
        location.href = '/login'; // Redirect to login after registration
      },
      error: (err) => {
        console.log("step3");
        this.loading = false;
        this.snack.open(err?.error.message || 'Registration failed', 'Close', {
          duration: 2200,
        });
      },
    });
  }
}

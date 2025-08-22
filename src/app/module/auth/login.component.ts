import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MATERIAL } from '../../shared/ui/material.import';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, ...MATERIAL],
  template: `
    <h2>Login</h2>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <mat-form-field class="w" appearance="outline">
        <mat-label>Email</mat-label>
        <input matInput formControlName="email" required />
      </mat-form-field>

      <mat-form-field class="w" appearance="outline">
        <mat-label>Password</mat-label>
        <input matInput type="password" formControlName="password" required />
      </mat-form-field>

      <button
        mat-raised-button
        color="primary"
        [disabled]="form.invalid || loading"
      >
        {{ loading ? 'Signing in…' : 'Login' }}
      </button>
      <a routerLink="/register" style="margin-left:12px;">Create account</a>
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
  private snack = inject(MatSnackBar);

  loading = false;

  form = this.fb.group({
    email: ['', [Validators.required,Validators.email]],
    password: ['', Validators.required],
  });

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
            this.snack.open('Welcome!', 'Close', { duration: 1200 });
            this.router.navigate(['/tasks']);
          });
        },
        error: (err) => {
          this.loading = false;
          this.snack.open(err?.error.message || 'Login failed', 'Close', {
            duration: 2000,
          });
        },
      });
  }
}

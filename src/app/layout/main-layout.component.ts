import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MATERIAL } from '../shared/ui/material.import';
import { UserStoreService } from '../core/services/user-store.service';
import { AuthService } from '../core/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, ...MATERIAL],
  template: `
    <mat-toolbar>
      <span routerLink="/tasks" style="font-weight:600;cursor:pointer;"
        >Tasky</span
      >
      <span style="flex:1 1 auto;"></span>
      <h1 *ngIf="username" style="padding-right: 20px; font-weight: 600;">Hello, {{ username }}</h1>
      <button mat-raised-button (click)="logout()" style="background-color: black; color: white;">Logout</button>

    </mat-toolbar>

    <div style="padding:16px;">
      <router-outlet></router-outlet>
    </div>
  `,
})
export class MainLayoutComponent {
  private userStore = inject(UserStoreService);
  private auth = inject(AuthService);
  private snack = inject(MatSnackBar);

  username: string | null = null;

  constructor() {
    this.userStore.state$.subscribe((s) => (this.username = s.username));
  }

  logout() {
    this.auth.logout();
    this.snack.open('Logged out', 'Close', { duration: 1500 });
    location.href = '/login';
  }
}

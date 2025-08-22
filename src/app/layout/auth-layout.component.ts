import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MATERIAL } from '../shared/ui/material.import';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, ...MATERIAL],
  template: `
    <div
      class="min-h-screen flex items-center justify-center"
      style="background:#f8fafc;padding:16px;"
    >
      <mat-card style="width:420px;max-width:100%;">
        <mat-card-content>
          <router-outlet></router-outlet>
        </mat-card-content>
      </mat-card>
    </div>
  `,
})
export class AuthLayoutComponent {}

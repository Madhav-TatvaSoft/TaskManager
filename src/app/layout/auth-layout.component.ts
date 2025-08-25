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
      class="container d-flex justify-content-center align-items-center min-vh-100">
      <mat-card class="cardMat" style="width:420px;">
        <mat-card-content>
          <router-outlet></router-outlet>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [
    `
      .cardMat {
        padding: 20px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        border-radius: 8px;
      }
    `,
  ],
})
export class AuthLayoutComponent {}

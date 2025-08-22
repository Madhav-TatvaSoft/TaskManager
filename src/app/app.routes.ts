import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './layout/auth-layout.component';
import { MainLayoutComponent } from './layout/main-layout.component';
import { LoginComponent } from './module/auth/login.component';
import { RegisterComponent } from './module/auth/register.component';
import { TaskListComponent } from './module/tasks/task-list.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },
      { path: '', pathMatch: 'full', redirectTo: 'login' }
    ]
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'tasks', component: TaskListComponent },
      { path: '', pathMatch: 'full', redirectTo: 'tasks' }
    ]
  },
  { path: '**', redirectTo: '' }
];

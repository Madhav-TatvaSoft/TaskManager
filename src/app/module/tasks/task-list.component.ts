import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MATERIAL } from '../../shared/ui/material.import';
import {
  TaskEntity,
  TaskCreateDTO,
  TaskUpdateDTO,
} from '../../core/models/task.models';
import { TaskService } from '../../core/services/task.service';
import { MatDialog } from '@angular/material/dialog';
import { TaskDialogComponent } from './task-dialog.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserStoreService } from '../../core/services/user-store.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, ...MATERIAL],
  template: `
    <!-- <div class="header">
      <h2>My Tasks</h2>
      <button mat-raised-button color="primary" (click)="openCreate()">
        Add Task
      </button>
    </div>

    <mat-table
      [dataSource]="tasks"
      class="mat-elevation-z1"
      *ngIf="!loading && tasks.length > 0; else noDataTpl"
    >
      <ng-container matColumnDef="title">
        <mat-header-cell *matHeaderCellDef> Title </mat-header-cell>
        <mat-cell *matCellDef="let t"> {{ t.title }} </mat-cell>
      </ng-container>

      <ng-container matColumnDef="dueDate">
        <mat-header-cell *matHeaderCellDef> Due </mat-header-cell>
        <mat-cell *matCellDef="let t">
          {{ t.dueDate ? (t.dueDate | date : 'mediumDate') : '-' }}
        </mat-cell>
      </ng-container>

      <ng-container matColumnDef="category">
        <mat-header-cell *matHeaderCellDef> Category </mat-header-cell>
        <mat-cell *matCellDef="let t"> {{ t.category }} </mat-cell>
      </ng-container>

      <ng-container matColumnDef="priority">
        <mat-header-cell *matHeaderCellDef> Priority </mat-header-cell>
        <mat-cell *matCellDef="let t"> {{ t.priority }} </mat-cell>
      </ng-container>

      <ng-container matColumnDef="isCompleted">
        <mat-header-cell *matHeaderCellDef> Done </mat-header-cell>
        <mat-cell *matCellDef="let t">
          <mat-chip>{{ t.isCompleted ? 'Yes' : 'No' }}</mat-chip>
        </mat-cell>
      </ng-container>

      <ng-container matColumnDef="actions">
        <mat-header-cell *matHeaderCellDef> Actions </mat-header-cell>
        <mat-cell *matCellDef="let t">
          <button mat-icon-button matTooltip="Edit" (click)="openEdit(t)">
            <mat-icon>edit</mat-icon>
          </button>
          <button mat-icon-button matTooltip="Delete" (click)="remove(t)">
            <mat-icon>delete</mat-icon>
          </button>
        </mat-cell>
      </ng-container>

      <mat-header-row *matHeaderRowDef="cols"></mat-header-row>
      <mat-row *matRowDef="let row; columns: cols"></mat-row>
    </mat-table>

    <ng-template #noDataTpl>
      <div class="text-center text-gray-500 mt-4">No tasks found</div>
    </ng-template> -->

    <!-- <ng-template #loadingTpl>
      <div class="loading">
        <mat-progress-spinner mode="indeterminate"></mat-progress-spinner>
      </div>
    </ng-template> -->
    <div class="header">
      <h2>My Tasks</h2>
      <button mat-raised-button color="primary" (click)="openCreate()">
        Add Task
      </button>
    </div>

    <!-- Loader -->
    <div *ngIf="loading" class="loading">
      <mat-progress-spinner mode="indeterminate"></mat-progress-spinner>
    </div>

    <!-- Table -->
    <mat-table [dataSource]="tasks" class="mat-elevation-z1" *ngIf="!loading">
      <!-- Title -->
      <ng-container matColumnDef="title">
        <mat-header-cell *matHeaderCellDef> Title </mat-header-cell>
        <mat-cell *matCellDef="let t"> {{ t.title }} </mat-cell>
      </ng-container>

      <!-- Due Date -->
      <ng-container matColumnDef="dueDate">
        <mat-header-cell *matHeaderCellDef> Due </mat-header-cell>
        <mat-cell *matCellDef="let t">
          {{ t.duedate ? (t.duedate | date : 'mediumDate') : '-' }}
        </mat-cell>
      </ng-container>

      <!-- Category -->
      <ng-container matColumnDef="category">
        <mat-header-cell *matHeaderCellDef> Category </mat-header-cell>
        <mat-cell *matCellDef="let t"> {{ t.category }} </mat-cell>
      </ng-container>

      <!-- Priority -->
      <ng-container matColumnDef="priority">
        <mat-header-cell *matHeaderCellDef> Priority </mat-header-cell>
        <mat-cell *matCellDef="let t"> {{ t.priority }} </mat-cell>
      </ng-container>

      <!-- Completed -->
      <ng-container matColumnDef="isCompleted">
        <mat-header-cell *matHeaderCellDef> Done </mat-header-cell>
        <mat-cell *matCellDef="let t">
          <mat-chip>{{ t.isCompleted ? 'Yes' : 'No' }}</mat-chip>
        </mat-cell>
      </ng-container>

      <!-- Actions -->
      <ng-container matColumnDef="actions">
        <mat-header-cell *matHeaderCellDef> Actions </mat-header-cell>
        <mat-cell *matCellDef="let t">
          <button mat-icon-button matTooltip="Edit" (click)="openEdit(t)">
            <mat-icon>edit</mat-icon>
          </button>
          <button mat-icon-button matTooltip="Delete" (click)="remove(t)">
            <mat-icon>delete</mat-icon>
          </button>
        </mat-cell>
      </ng-container>

      <!-- Header Row -->
      <mat-header-row *matHeaderRowDef="cols"></mat-header-row>

      <!-- Data Row -->
      <mat-row *matRowDef="let row; columns: cols"></mat-row>

      <!-- No Data Row -->
      <mat-row *matNoDataRow>
        <mat-cell colspan="6" class="text-center text-gray-500">
          No tasks found
        </mat-cell>
      </mat-row>
    </mat-table>
  `,
  styles: [
    `
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }
      .loading {
        display: flex;
        justify-content: center;
        padding: 32px;
      }
      mat-table {
        width: 100%;
      }
    `,
  ],
})
export class TaskListComponent implements OnInit {
  private tasksApi = inject(TaskService);
  private dialog = inject(MatDialog);
  private snack = inject(MatSnackBar);
  private userStore = inject(UserStoreService);

  tasks: TaskEntity[] = [];
  cols = ['title', 'dueDate', 'category', 'priority', 'isCompleted', 'actions'];
  loading = false;

  get userId(): number | null {
    return this.userStore.snapshot.userId;
  }

  ngOnInit() {
    this.load();
  }

  load() {
    if (!this.userId) return;
    this.loading = true;
    this.tasksApi.getAll().subscribe({
      next: (res) => {
        console.log('Tasks loaded:', res);
        this.tasks = res;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.snack.open('Failed to load tasks', 'Close', { duration: 2000 });
      },
    });
  }

  openCreate() {
    if (!this.userId) return;
    const ref = this.dialog.open(TaskDialogComponent, {
      data: { mode: 'create', userId: this.userId },
    });
    ref.afterClosed().subscribe((dto: TaskCreateDTO | undefined) => {
      if (!dto) return;
      this.tasksApi.create(dto).subscribe({
        next: (created) => {
          this.tasks = [created, ...this.tasks];
          this.snack.open('Task created', 'Close', { duration: 1400 });
        },
        error: () =>
          this.snack.open('Create failed', 'Close', { duration: 2000 }),
      });
    });
  }

  openEdit(entity: TaskEntity) {
    const ref = this.dialog.open(TaskDialogComponent, {
      data: { mode: 'edit', entity, userId: entity.userId },
    });
    ref.afterClosed().subscribe((dto: TaskUpdateDTO | undefined) => {
      if (!dto) return;
      this.tasksApi.update(entity.id, dto).subscribe({
        next: () => {
          // optimistic: local update
          this.tasks = this.tasks.map((t) =>
            t.id === entity.id ? ({ ...t, ...dto } as any) : t
          );
          this.snack.open('Task updated', 'Close', { duration: 1400 });
        },
        error: () =>
          this.snack.open('Update failed', 'Close', { duration: 2000 }),
      });
    });
  }

  remove(entity: TaskEntity) {
    if (!confirm('Delete this task?')) return;
    this.tasksApi.remove(entity.id).subscribe({
      next: () => {
        this.tasks = this.tasks.filter((t) => t.id !== entity.id);
        this.snack.open('Task deleted', 'Close', { duration: 1200 });
      },
      error: () =>
        this.snack.open('Delete failed', 'Close', { duration: 2000 }),
    });
  }
}

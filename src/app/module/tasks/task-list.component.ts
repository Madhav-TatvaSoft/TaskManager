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
import { UserStoreService } from '../../core/services/user-store.service';
import { CommonService } from '../../core/services/common.service';
import { MatTableModule } from '@angular/material/table';
import { CdkTableModule } from '@angular/cdk/table';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, ...MATERIAL, MatTableModule, CdkTableModule],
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

    <!-- Task Table -->
    <div class="table">
      <table class="table-responsive">
        <thead>
          <tr>
            <th class="tableHeading">Title</th>
            <th class="tableHeading">Due Date</th>
            <th class="tableHeading">Category</th>
            <th class="tableHeading">Priority</th>
            <th class="tableHeading">Completed</th>
            <th class="tableHeading">Actions</th>
          </tr>
        </thead>
        <tbody>
          @if(!loading) { @for(t of tasks; track $index) {
          <tr>
            <td class="tableHeading">{{ t.title }}</td>
            <td class="tableHeading">
              {{ t.duedate ? (t.duedate | date : 'mediumDate') : '-' }}
            </td>
            <td class="tableHeading">{{ t.category }}</td>
            <td class="tableHeading">{{ t.priority }}</td>
            <td class="tableHeading">
              <mat-chip>{{ t.isCompleted ? 'Yes' : 'No' }}</mat-chip>
            </td>
            <td class="tableHeading">
              <button mat-icon-button matTooltip="Edit" (click)="openEdit(t)">
                <mat-icon>edit</mat-icon>
              </button>
              <button mat-icon-button matTooltip="Delete" (click)="remove(t)">
                <mat-icon>delete</mat-icon>
              </button>
            </td>
          </tr>
          } @empty {
          <tr>
            <td colspan="6" class="tableHeading text-center text-danger">
              No records available
            </td>
          </tr>
          } }
        </tbody>
      </table>
    </div>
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
      .tableHeading {
        padding-left: 93px;
        padding-top: 20px;
        padding-bottom: 20px;
        border: 1px solid #ddd;
        white-space: nowrap;
        padding-right: 150px;
      }
    `,
  ],
})
export class TaskListComponent {
  private tasksApi = inject(TaskService);
  private dialog = inject(MatDialog);
  private commonService = inject(CommonService);
  private userStore = inject(UserStoreService);

  tasks: any;
  cols = ['title', 'dueDate', 'category', 'priority', 'isCompleted', 'actions'];
  loading = false;

  get userId(): number | null {
    return this.userStore.snapshot.userId;
  }

  constructor() {
    this.load();
  }

  load() {
    if (!this.userId) return;
    this.loading = true;
    this.tasksApi.getAll().subscribe({
      next: (res) => {
        console.log('res  :', res);
        this.tasks = res;
        this.loading = false;
        console.log(this.loading);
      },
      error: () => {
        this.loading = false;
        this.commonService.showError('Something went wrong');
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
          this.commonService.showSuccess('Task created successfully');
        },
        error: () => this.commonService.showError('Failed to create task'),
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
          this.tasks = this.tasks.map((t: { id: number }) =>
            t.id === entity.id ? ({ ...t, ...dto } as any) : t
          );
          this.commonService.showSuccess('Task Updated successfully');
        },
        error: () => this.commonService.showError('Failed to update task'),
      });
    });
  }

  remove(entity: TaskEntity) {
    if (!confirm('Delete this task?')) return;
    this.tasksApi.remove(entity.id).subscribe({
      next: () => {
        this.tasks = this.tasks.filter(
          (t: { id: number }) => t.id !== entity.id
        );
        this.commonService.showSuccess('Task deleted successfully');
      },
      error: () => this.commonService.showError('Failed to delete task'),
    });
  }
}

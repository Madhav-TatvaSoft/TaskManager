import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MATERIAL } from '../../shared/ui/material.import';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TaskEntity, TaskCreateDTO, TaskUpdateDTO } from '../../core/models/task.models';

export interface TaskDialogData {
  mode: 'create' | 'edit';
  entity?: TaskEntity;
  userId: number;
}

@Component({
  selector: 'app-task-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ...MATERIAL],
  template: `
    <h2 mat-dialog-title>{{ data.mode === 'create' ? 'Add Task' : 'Edit Task' }}</h2>
    <form [formGroup]="form" (ngSubmit)="save()" style="padding:0 24px 24px">
      <mat-form-field class="w" appearance="outline">
        <mat-label>Title</mat-label>
        <input matInput formControlName="title">
      </mat-form-field>

      <mat-form-field class="w" appearance="outline">
        <mat-label>Description</mat-label>
        <textarea rows="3" matInput formControlName="description"></textarea>
      </mat-form-field>

      <div class="row">
        <mat-form-field class="col" appearance="outline">
          <mat-label>Due Date</mat-label>
          <input matInput [matDatepicker]="picker" formControlName="dueDate">
          <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
          <mat-datepicker #picker></mat-datepicker>
        </mat-form-field>

        <mat-form-field class="col" appearance="outline">
          <mat-label>Category</mat-label>
          <mat-select formControlName="category">
            <mat-option value="Work">Work</mat-option>
            <mat-option value="Personal">Personal</mat-option>
            <mat-option value="Home">Home</mat-option>
            <mat-option value="Study">Study</mat-option>
            <mat-option value="Other">Other</mat-option>
          </mat-select>
        </mat-form-field>
      </div>

      <div class="row">
        <mat-form-field class="col" appearance="outline">
          <mat-label>Priority</mat-label>
          <mat-select formControlName="priority">
            <mat-option value="Low">Low</mat-option>
            <mat-option value="Medium">Medium</mat-option>
            <mat-option value="High">High</mat-option>
          </mat-select>
        </mat-form-field>

        <mat-checkbox class="col" formControlName="isCompleted">Completed</mat-checkbox>
      </div>

      <div class="actions">
        <button mat-stroked-button type="button" (click)="close()">Cancel</button>
        <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">Save</button>
      </div>
    </form>
  `,
  styles: [`
    .w{width:100%}
    .row{display:flex;gap:12px}
    .col{flex:1}
    .actions{display:flex;gap:8px;justify-content:flex-end;margin-top:12px}
  `]
})
export class TaskDialogComponent {
  private fb = inject(FormBuilder);
  private ref = inject(MatDialogRef<TaskDialogComponent>);
  constructor(@Inject(MAT_DIALOG_DATA) public data: TaskDialogData) {
    if (data.mode === 'edit' && data.entity) {
      this.form.patchValue({
        title: data.entity.title,
        description: data.entity.description,
        dueDate: data.entity.duedate ? new Date(data.entity.duedate) : null,
        category: data.entity.category,
        priority: data.entity.priority,
        isCompleted: data.entity.isCompleted
      });
    }
  }

  form = this.fb.group({
    title: ['', Validators.required],
    description: [''],
    dueDate: <Date | null>(null),
    category: ['Other', Validators.required],
    priority: ['Medium', Validators.required],
    isCompleted: [false]
  });

  save() {
    const v = this.form.getRawValue();
    if (this.data.mode === 'create') {
      const dto: TaskCreateDTO = {
        title: v.title!,
        description: v.description || '',
        duedate: v.dueDate ? v.dueDate.toISOString() : null,
        category: v.category!,
        priority: v.priority!,
        userId: this.data.userId
      };
      this.ref.close(dto);
    } else {
      const dto: TaskUpdateDTO = {
        id: this.data.entity!.id,
        title: v.title!,
        description: v.description || '',
        duedate: v.dueDate ? v.dueDate.toISOString() : null,
        category: v.category!,
        priority: v.priority!,
        isCompleted: !!v.isCompleted
      };
      this.ref.close(dto);
    }
  }

  close() { this.ref.close(); }
}

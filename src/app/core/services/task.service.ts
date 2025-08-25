import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import {
  TaskCreateDTO,
  TaskEntity,
  TaskResponse,
  TaskUpdateDTO,
} from '../models/task.models';
import { map, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private http = inject(HttpClient);

  getAll(): Observable<any> {
    return this.http
      .get<any>(`${environment.apiBase}${environment.tasks.getAll}`)
      .pipe(map((res) => res ?? []));
  }

  create(dto: TaskCreateDTO): Observable<TaskEntity> {
    return this.http.post<TaskEntity>(
      `${environment.apiBase}${environment.tasks.create}`,
      dto
    );
  }

  update(id: number, dto: TaskUpdateDTO): Observable<void> {
    return this.http.put<void>(
      `${environment.apiBase}${environment.tasks.update(id)}`,
      dto
    );
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(
      `${environment.apiBase}${environment.tasks.delete(id)}`
    );
  }
}

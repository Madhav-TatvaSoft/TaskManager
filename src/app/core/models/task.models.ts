export interface TaskEntity {
  id: number;
  title: string;
  description: string;
  duedate?: string | null;
  category: string;
  priority: string;
  userId: number;
  isCompleted: boolean;
}

export interface TaskResponse {
  TaskEntity: TaskEntity[];
  Message: string;
}
export interface TaskCreateDTO {
  title: string;
  description: string;
  duedate?: string | null;
  category: string;
  priority: string;
  userId: number;
}

export interface TaskUpdateDTO {
  id: number;
  title: string;
  description: string;
  duedate?: string | null;
  category: string;
  priority: string;
  isCompleted: boolean;
}

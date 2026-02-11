import { Task } from '../entities/task.entity';

export type CreateTaskData = Omit<Task, 'id' | 'createdAt' | 'updatedAt'>;

export type UpdateTaskData = Partial<
  Omit<Task, 'id' | 'createdAt' | 'updatedAt'>
>;

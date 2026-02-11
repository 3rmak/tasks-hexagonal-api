import { Task } from '../entities/task.entity';
import { CreateTaskData, UpdateTaskData } from '../types/task.types';

export interface ITaskRepository {
  create(task: CreateTaskData): Promise<Task>;
  findAll(filters?: { creatorId?: string }): Promise<Task[]>;
  findById(id: string): Promise<Task | null>;
  update(id: string, updates: UpdateTaskData): Promise<Task>;
  delete(id: string): Promise<void>;
  assignUser(taskId: string, userId: string): Promise<void>;
  isUserAssigned(taskId: string, userId: string): Promise<boolean>;
}

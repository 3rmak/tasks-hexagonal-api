import { Injectable, Inject } from '@nestjs/common';
import { ITaskRepository } from '../../domain/repositories/task.repository.interface';
import { TASK_REPOSITORY } from '../../domain/repositories/task.repository.token';
import { TaskResponseDto } from '../dto/task-response.dto';

@Injectable()
export class ListTasksUseCase {
  constructor(
    @Inject(TASK_REPOSITORY)
    private readonly taskRepository: ITaskRepository,
  ) {}

  async execute(filters?: { creatorId?: string }): Promise<TaskResponseDto[]> {
    const tasks = await this.taskRepository.findAll(filters);

    return tasks.map((task) => ({
      id: task.id,
      title: task.title,
      description: task.description,
      creatorId: task.creatorId,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    }));
  }
}

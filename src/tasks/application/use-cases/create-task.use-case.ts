import { Injectable, Inject } from '@nestjs/common';
import { ITaskRepository } from '../../domain/repositories/task.repository.interface';
import { TASK_REPOSITORY } from '../../domain/repositories/task.repository.token';
import { CreateTaskDto } from '../dto/create-task.dto';
import { TaskResponseDto } from '../dto/task-response.dto';

@Injectable()
export class CreateTaskUseCase {
  constructor(
    @Inject(TASK_REPOSITORY)
    private readonly taskRepository: ITaskRepository,
  ) {}

  async execute(
    createTaskDto: CreateTaskDto,
    creatorId: string,
  ): Promise<TaskResponseDto> {
    const task = await this.taskRepository.create({
      title: createTaskDto.title,
      description: createTaskDto.description,
      creatorId,
    });

    return {
      id: task.id,
      title: task.title,
      description: task.description,
      creatorId: task.creatorId,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    };
  }
}

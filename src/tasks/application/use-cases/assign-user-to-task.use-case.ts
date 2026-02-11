import {
  ConflictException,
  Injectable,
  NotFoundException,
  Inject,
} from '@nestjs/common';
import { ITaskRepository } from '../../domain/repositories/task.repository.interface';
import { TASK_REPOSITORY } from '../../domain/repositories/task.repository.token';
import { AssignUserDto } from '../dto/assign-user.dto';

@Injectable()
export class AssignUserToTaskUseCase {
  constructor(
    @Inject(TASK_REPOSITORY)
    private readonly taskRepository: ITaskRepository,
  ) {}

  async execute(taskId: string, assignUserDto: AssignUserDto): Promise<void> {
    const task = await this.taskRepository.findById(taskId);

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    const isAlreadyAssigned = await this.taskRepository.isUserAssigned(
      taskId,
      assignUserDto.userId,
    );

    if (isAlreadyAssigned) {
      throw new ConflictException('User is already assigned to this task');
    }

    await this.taskRepository.assignUser(taskId, assignUserDto.userId);
  }
}

import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../../shared/presentation/guards/jwt-auth.guard';
import { CurrentUser } from '../../../shared/presentation/decorators/current-user.decorator';
import { AuthenticatedUser } from '../../../shared/presentation/types/authenticated-user.type';
import { CreateTaskUseCase } from '../../application/use-cases/create-task.use-case';
import { ListTasksUseCase } from '../../application/use-cases/list-tasks.use-case';
import { UpdateTaskUseCase } from '../../application/use-cases/update-task.use-case';
import { DeleteTaskUseCase } from '../../application/use-cases/delete-task.use-case';
import { AssignUserToTaskUseCase } from '../../application/use-cases/assign-user-to-task.use-case';
import { CreateTaskDto } from '../../application/dto/create-task.dto';
import { UpdateTaskDto } from '../../application/dto/update-task.dto';
import { AssignUserDto } from '../../application/dto/assign-user.dto';
import { TaskResponseDto } from '../../application/dto/task-response.dto';

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(
    private readonly createTaskUseCase: CreateTaskUseCase,
    private readonly listTasksUseCase: ListTasksUseCase,
    private readonly updateTaskUseCase: UpdateTaskUseCase,
    private readonly deleteTaskUseCase: DeleteTaskUseCase,
    private readonly assignUserToTaskUseCase: AssignUserToTaskUseCase,
  ) {}

  @Post()
  async create(
    @Body() createTaskDto: CreateTaskDto,
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<TaskResponseDto> {
    return this.createTaskUseCase.execute(createTaskDto, user.userId);
  }

  @Get()
  async findAll(
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<TaskResponseDto[]> {
    const filters = { creatorId: user.userId };
    return this.listTasksUseCase.execute(filters);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateTaskDto: UpdateTaskDto,
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<TaskResponseDto> {
    return this.updateTaskUseCase.execute(id, updateTaskDto, user.userId);
  }

  @Delete(':id')
  async delete(
    @Param('id') id: string,
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<void> {
    return this.deleteTaskUseCase.execute(id, user.userId);
  }

  @Post(':id/assign')
  async assignUser(
    @Param('id') id: string,
    @Body() assignUserDto: AssignUserDto,
  ): Promise<void> {
    return this.assignUserToTaskUseCase.execute(id, assignUserDto);
  }
}

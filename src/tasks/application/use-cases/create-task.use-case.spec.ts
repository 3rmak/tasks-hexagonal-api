import { Test, TestingModule } from '@nestjs/testing';
import { CreateTaskUseCase } from './create-task.use-case';
import { ITaskRepository } from '../../domain/repositories/task.repository.interface';
import { TASK_REPOSITORY } from '../../domain/repositories/task.repository.token';
import { Task } from '../../domain/entities/task.entity';

describe('CreateTaskUseCase', () => {
  let useCase: CreateTaskUseCase;
  let taskRepository: jest.Mocked<ITaskRepository>;

  beforeEach(async () => {
    const mockTaskRepository = {
      create: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      assignUser: jest.fn(),
      isUserAssigned: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateTaskUseCase,
        {
          provide: TASK_REPOSITORY,
          useValue: mockTaskRepository,
        },
      ],
    }).compile();

    useCase = module.get<CreateTaskUseCase>(CreateTaskUseCase);
    taskRepository = module.get(TASK_REPOSITORY);
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should create a task successfully', async () => {
    const createTaskDto = {
      title: 'Test Task',
      description: 'Test Description',
    };
    const creatorId = 'user-123';

    const expectedTask = new Task(
      'task-123',
      createTaskDto.title,
      createTaskDto.description,
      creatorId,
      new Date(),
      new Date(),
    );

    taskRepository.create.mockResolvedValue(expectedTask);

    const result = await useCase.execute(createTaskDto, creatorId);

    expect(taskRepository.create).toHaveBeenCalledWith({
      title: createTaskDto.title,
      description: createTaskDto.description,
      creatorId,
    });

    expect(result).toEqual({
      id: expectedTask.id,
      title: expectedTask.title,
      description: expectedTask.description,
      creatorId: expectedTask.creatorId,
      createdAt: expectedTask.createdAt,
      updatedAt: expectedTask.updatedAt,
    });
  });
});

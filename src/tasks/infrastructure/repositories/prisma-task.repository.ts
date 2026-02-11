import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../shared/infrastructure/prisma/prisma.service';
import { Task } from '../../domain/entities/task.entity';
import { ITaskRepository } from '../../domain/repositories/task.repository.interface';
import { CreateTaskData, UpdateTaskData } from '../../domain/types/task.types';

@Injectable()
export class PrismaTaskRepository implements ITaskRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(taskData: CreateTaskData): Promise<Task> {
    const task = await this.prisma.task.create({
      data: {
        title: taskData.title,
        description: taskData.description,
        creatorId: taskData.creatorId,
      },
    });

    return new Task(
      task.id,
      task.title,
      task.description,
      task.creatorId,
      task.createdAt,
      task.updatedAt,
    );
  }

  async findAll(filters?: { creatorId?: string }): Promise<Task[]> {
    const tasks = await this.prisma.task.findMany({
      where: filters,
      orderBy: { createdAt: 'desc' },
    });

    return tasks.map(
      (task) =>
        new Task(
          task.id,
          task.title,
          task.description,
          task.creatorId,
          task.createdAt,
          task.updatedAt,
        ),
    );
  }

  async findById(id: string): Promise<Task | null> {
    const task = await this.prisma.task.findUnique({
      where: { id },
    });

    if (!task) {
      return null;
    }

    return new Task(
      task.id,
      task.title,
      task.description,
      task.creatorId,
      task.createdAt,
      task.updatedAt,
    );
  }

  async update(id: string, updates: UpdateTaskData): Promise<Task> {
    const task = await this.prisma.task.update({
      where: { id },
      data: updates,
    });

    return new Task(
      task.id,
      task.title,
      task.description,
      task.creatorId,
      task.createdAt,
      task.updatedAt,
    );
  }

  async delete(id: string): Promise<void> {
    await this.prisma.task.delete({
      where: { id },
    });
  }

  async assignUser(taskId: string, userId: string): Promise<void> {
    await this.prisma.taskAssignment.create({
      data: {
        taskId,
        userId,
      },
    });
  }

  async isUserAssigned(taskId: string, userId: string): Promise<boolean> {
    const assignment = await this.prisma.taskAssignment.findUnique({
      where: {
        taskId_userId: {
          taskId,
          userId,
        },
      },
    });

    return !!assignment;
  }
}

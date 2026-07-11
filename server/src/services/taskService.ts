import type { Prisma } from "@prisma/client";
import { prisma } from "../prisma/client.js";
import { AppError } from "../utils/AppError.js";
import type { CreateTaskInput, GetTasksQuery, UpdateTaskInput } from "../validators/taskValidator.js";

const buildTaskWhere = (query: GetTasksQuery): Prisma.TaskWhereInput => {
  const where: Prisma.TaskWhereInput = {};

  if (query.search) {
    where.title = {
      contains: query.search,
      mode: "insensitive"
    };
  }

  if (query.status === "active") {
    where.completed = false;
  }

  if (query.status === "completed") {
    where.completed = true;
  }

  if (query.priority) {
    where.priority = query.priority;
  }

  return where;
};

const normalizeCreateTaskInput = (input: CreateTaskInput): Prisma.TaskCreateInput => ({
  title: input.title,
  description: input.description?.trim() || null,
  priority: input.priority,
  dueDate: input.dueDate,
  completed: input.completed ?? false
});

const normalizeUpdateTaskInput = (input: UpdateTaskInput): Prisma.TaskUpdateInput => {
  const data: Prisma.TaskUpdateInput = {};

  if (input.title !== undefined) {
    data.title = input.title;
  }

  if (input.description !== undefined) {
    data.description = input.description?.trim() || null;
  }

  if (input.priority !== undefined) {
    data.priority = input.priority;
  }

  if (input.dueDate !== undefined) {
    data.dueDate = input.dueDate;
  }

  if (input.completed !== undefined) {
    data.completed = input.completed;
  }

  return data;
};

export const taskService = {
  async getTasks(query: GetTasksQuery) {
    return prisma.task.findMany({
      where: buildTaskWhere(query),
      orderBy: [{ completed: "asc" }, { dueDate: "asc" }, { createdAt: "desc" }]
    });
  },

  async createTask(input: CreateTaskInput) {
    return prisma.task.create({
      data: normalizeCreateTaskInput(input)
    });
  },

  async updateTask(id: string, input: UpdateTaskInput) {
    await this.ensureTaskExists(id);

    return prisma.task.update({
      where: { id },
      data: normalizeUpdateTaskInput(input)
    });
  },

  async deleteTask(id: string) {
    await this.ensureTaskExists(id);
    await prisma.task.delete({ where: { id } });
  },

  async ensureTaskExists(id: string) {
    const task = await prisma.task.findUnique({ where: { id }, select: { id: true } });

    if (!task) {
      throw new AppError("Task not found", 404);
    }
  }
};

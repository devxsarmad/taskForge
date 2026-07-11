import type { Request, Response } from "express";
import { sendSuccess } from "../utils/apiResponse.js";
import { taskService } from "../services/taskService.js";
import type { CreateTaskInput, GetTasksQuery, UpdateTaskInput } from "../validators/taskValidator.js";

export const taskController = {
  async getTasks(req: Request, res: Response) {
    const tasks = await taskService.getTasks(req.query as GetTasksQuery);
    sendSuccess(res, tasks);
  },

  async createTask(req: Request, res: Response) {
    const task = await taskService.createTask(req.body as CreateTaskInput);
    sendSuccess(res, task, 201, "Task created");
  },

  async updateTask(req: Request, res: Response) {
    const task = await taskService.updateTask(req.params.id, req.body as UpdateTaskInput);
    sendSuccess(res, task, 200, "Task updated");
  },

  async deleteTask(req: Request, res: Response) {
    await taskService.deleteTask(req.params.id);
    sendSuccess(res, { id: req.params.id }, 200, "Task deleted");
  }
};

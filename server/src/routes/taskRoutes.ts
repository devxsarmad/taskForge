import { Router } from "express";
import { taskController } from "../controllers/taskController.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { validate } from "../middleware/validate.js";
import {
  createTaskSchema,
  getTasksQuerySchema,
  taskIdParamsSchema,
  updateTaskSchema
} from "../validators/taskValidator.js";

export const taskRouter = Router();

taskRouter.get("/", validate({ query: getTasksQuerySchema }), asyncHandler(taskController.getTasks));
taskRouter.post("/", validate({ body: createTaskSchema }), asyncHandler(taskController.createTask));
taskRouter.patch(
  "/:id",
  validate({ params: taskIdParamsSchema, body: updateTaskSchema }),
  asyncHandler(taskController.updateTask)
);
taskRouter.delete(
  "/:id",
  validate({ params: taskIdParamsSchema }),
  asyncHandler(taskController.deleteTask)
);

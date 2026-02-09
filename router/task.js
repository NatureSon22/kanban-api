import { Router } from "express";
import * as taskController from "../controller/task.js";
import * as taskValidation from "../validation/task.js";
import validationHandler from "../middleware/validationhandler.js";

const taskRouter = Router();

taskRouter.get(
  "/",
  validationHandler(taskValidation.getTasks),
  taskController.getTasks,
);
taskRouter.post(
  "/",
  validationHandler(taskValidation.createTask),
  taskController.createTask,
);
taskRouter.put(
  "/:taskId",
  validationHandler(taskValidation.updateTask),
  taskController.updateTask,
);
taskRouter.delete(
  "/:taskId",
  validationHandler(taskValidation.deleteTask),
  taskController.deleteTask,
);

export default taskRouter;

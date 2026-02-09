import { Router } from "express";
import * as columnController from "../controller/column.js";
import * as columnValidation from "../validation/column.js";
import validationHandler from "../middleware/validationhandler.js";

const columnRouter = Router();

columnRouter.get("/", columnController.getColumns);
columnRouter.get(
  "/:columnId",
  validationHandler(columnValidation.getColumn),
  columnController.getColumn,
);
columnRouter.post(
  "/",
  validationHandler(columnValidation.createColumn),
  columnController.createColumn,
);
columnRouter.put(
  "/:columnId",
  validationHandler(columnValidation.updateColumn),
  columnController.updateColumn,
);
columnRouter.delete(
  "/:columnId",
  validationHandler(columnValidation.deleteColumn),
  columnController.deleteColumn,
);

export default columnRouter;

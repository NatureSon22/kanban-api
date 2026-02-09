import * as boardController from "../controller/board.js";
import * as boardValidation from "../validation/board.js";
import { Router } from "express";
import validationHandler from "../middleware/validationhandler.js";

const boardRouter = Router();

boardRouter.get("/", boardController.getBoards);
boardRouter.get(
  "/:boardId",
  validationHandler(boardValidation.getBoard),
  boardController.getBoard,
);
boardRouter.post(
  "/",
  validationHandler(boardValidation.createBoard),
  boardController.createBoard,
);
boardRouter.put(
  "/:boardId",
  validationHandler(boardValidation.updateBoard),
  boardController.updateBoard,
);
boardRouter.delete(
  "/:boardId",
  validationHandler(boardValidation.deleteBoard),
  boardController.deleteBoard,
);

export default boardRouter;

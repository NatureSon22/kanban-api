import { prisma } from "../helper/prisma.js";
import AppError from "../helper/appError.js";

const getBoards = async (req, res, next) => {
  try {
    const boards = await prisma.board.findMany({
      include: { columns: true },
    });

    res.status(200).json({
      status: "success",
      data: boards,
    });
  } catch (error) {
    next(error);
  }
};

const getBoard = async (req, res, next) => {
  try {
    const { boardId } = req.params;
    const board = await prisma.board.findUnique({
      where: { id: boardId },
      include: { columns: true },
    });

    if (!board) throw new AppError("Board not found", 404);

    res.status(200).json({
      status: "success",
      data: board,
    });
  } catch (error) {
    next(error);
  }
};

const createBoard = async (req, res, next) => {
  try {
    const { name, note } = req.body;
    const board = await prisma.board.create({
      data: {
        name,
        note,
        columns: {
          create: [
            { name: "To Do", limit: 10 },
            { name: "In Progress", limit: 10 },
            { name: "Done", limit: 10 },
          ],
        },
      },
      include: { columns: true },
    });

    res.status(201).json({
      status: "success",
      message: "Board created successfully!",
      data: board,
    });
  } catch (error) {
    next(error);
  }
};

const updateBoard = async (req, res, next) => {
  try {
    const { boardId } = req.params;
    const { name, note } = req.body;

    const board = await prisma.board.update({
      where: { id: boardId },
      data: { name, note },
      include: { columns: true },
    });

    res.status(200).json({
      status: "success",
      message: "Board updated successfully!",
      data: board,
    });
  } catch (error) {
    next(error);
  }
};

const deleteBoard = async (req, res, next) => {
  try {
    const { boardId } = req.params;

    await prisma.board.delete({
      where: { id: boardId },
    });

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

export { getBoards, getBoard, createBoard, updateBoard, deleteBoard };

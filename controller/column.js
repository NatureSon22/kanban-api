import AppError from "../helper/appError.js";
import { prisma } from "../helper/prisma.js";

const getColumns = async (req, res, next) => {
  try {
    const { boardId } = req.query;

    const columns = await prisma.column.findMany({
      where: boardId ? { boardId } : {},
      include: { tasks: true },
    });

    res.status(200).json({
      status: "success",
      data: columns,
    });
  } catch (error) {
    next(error);
  }
};

const getColumn = async (req, res, next) => {
  try {
    const { columnId } = req.params;

    const column = await prisma.column.findUnique({
      where: { id: columnId },
      include: { tasks: true },
    });

    if (!column) throw new AppError("Column not found", 404);

    res.status(200).json({
      status: "success",
      data: column,
    });
  } catch (error) {
    next(error);
  }
};

const createColumn = async (req, res, next) => {
  try {
    const { name, limit, boardId } = req.body;

    const column = await prisma.column.create({
      data: { name, limit, boardId },
    });

    res.status(201).json({
      status: "success",
      data: column,
      message: "Column created successfully",
    });
  } catch (error) {
    next(error);
  }
};

const updateColumn = async (req, res, next) => {
  try {
    const { columnId } = req.params;
    const { name, limit } = req.body;

    const column = await prisma.column.update({
      where: { id: columnId },
      data: { name, limit },
      include: { tasks: true },
    });

    res.status(200).json({
      status: "success",
      message: "Column updated successfully!",
      data: column,
    });
  } catch (error) {
    next(error);
  }
};

const deleteColumn = async (req, res, next) => {
  try {
    const { columnId } = req.params;

    await prisma.column.delete({
      where: { id: columnId },
    });

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

export { getColumns, getColumn, createColumn, updateColumn, deleteColumn };

import { prisma } from "../helper/prisma.js";

const getTasks = async (req, res, next) => {
  try {
    const { columnId } = req.validated.query;
    const tasks = await prisma.task.findMany({
      where: columnId ? { columnId } : {},
      include: { tag: true },
    });

    res.status(200).json({ status: "success", data: tasks });
  } catch (error) {
    next(error);
  }
};

const createTask = async (req, res, next) => {
  try {
    const { title, content, priority, columnId, dueDate, tags } = req.body;

    const last = await prisma.task.findFirst({
      where: { columnId },
      orderBy: { order: "desc" },
      select: { order: true },
    });

    const nextOrder = (last?.order ?? -1) + 1;

    const task = await prisma.task.create({
      data: {
        title,
        content,
        priority,
        columnId: columnId ?? null,
        dueDate: dueDate ? new Date(dueDate) : null,
        order: nextOrder,
        // Nested create for tags
        tag: tags
          ? {
              create: tags.map((name) => ({ name })),
            }
          : undefined,
      },
      include: { tag: true },
    });

    res.status(201).json({ status: "success", data: task });
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { taskId } = req.params;
    const { title, content, priority, columnId, dueDate, order, tags } =
      req.body;

    const task = await prisma.task.update({
      where: { id: taskId },
      data: {
        title,
        content,
        priority,
        columnId: columnId ?? undefined,
        dueDate: dueDate ? new Date(dueDate) : undefined,
        order,
        // Syncing Tags: Delete existing and recreate new ones
        tag: tags
          ? {
              deleteMany: {},
              create: tags.map((name) => ({ name })),
            }
          : undefined,
      },
      include: { tag: true },
    });

    res.status(200).json({ status: "success", data: task });
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const { taskId } = req.params;

    await prisma.task.delete({
      where: { id: taskId },
    });

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

export { getTasks, createTask, updateTask, deleteTask };

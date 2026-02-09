import Joi from "joi";

const getTasks = {
  query: Joi.object({
    columnId: Joi.string().optional(),
  }),
};

const createTask = {
  body: Joi.object({
    title: Joi.string().optional(),
    content: Joi.string().optional(),
    priority: Joi.string().valid("LOW", "MEDIUM", "HIGH"),
    dueDate: Joi.date().iso().optional(),
    columnId: Joi.string(),
    tags: Joi.array().items(Joi.string()).optional(),
  }),
};

const updateTask = {
  params: Joi.object({
    taskId: Joi.string(),
  }),
  body: Joi.object({
    title: Joi.string().optional(),
    content: Joi.string().optional(),
    priority: Joi.string().valid("LOW", "MEDIUM", "HIGH"),
    dueDate: Joi.date().iso().optional(),
    columnId: Joi.string().optional(),
    order: Joi.number().optional(),
    tags: Joi.array().items(Joi.string()).optional(),
  }),
};

const deleteTask = {
  params: Joi.object({
    taskId: Joi.string(),
  }),
};

export { getTasks, createTask, updateTask, deleteTask };

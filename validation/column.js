import Joi from "joi";

const getColumn = {
  params: Joi.object({
    columnId: Joi.string(),
  }),
};

const createColumn = {
  body: Joi.object({
    name: Joi.string(),
    limit: Joi.number().default(10),
    boardId: Joi.string(),
  }),
};

const updateColumn = {
  params: Joi.object({
    columnId: Joi.string(),
  }),
  body: Joi.object({
    name: Joi.string().optional(),
    limit: Joi.number().optional(),
  }),
};

const deleteColumn = {
  params: Joi.object({
    columnId: Joi.string(),
  }),
};

export { getColumn, createColumn, updateColumn, deleteColumn };

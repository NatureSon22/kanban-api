import Joi from "joi";

const getBoard = {
  params: Joi.object({
    boardId: Joi.string(),
  }),
};

const createBoard = {
  body: Joi.object({
    name: Joi.string().trim(),
    note: Joi.string().trim().allow("").optional(),
  }),
};

const updateBoard = {
  params: Joi.object({
    boardId: Joi.string(),
  }),
  body: Joi.object({
    name: Joi.string().trim().min(1).optional(),
    note: Joi.string().trim().min(1).optional(),
  }),
};

const deleteBoard = {
  params: Joi.object({
    boardId: Joi.string(),
  }),
};

export { getBoard, createBoard, updateBoard, deleteBoard };

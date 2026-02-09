import AppError from "../helper/appError.js";

const validationHandler = (shape) => (req, res, next) => {
  try {
    req.validated ??= {};

    for (const [property, schema] of Object.entries(shape)) {
      const { error, value } = schema.validate(req[property], {
        abortEarly: false,
        stripUnknown: true,
        convert: true,
        errors: {
          wrap: { label: false },
        },
      });

      if (error) {
        const errorDetails = error.details.map((detail) => detail.message);
        return next(new AppError(errorDetails.join(", "), 422));
      }

      if (property === "query") {
        req.validated.query = value;
      } else {
        req[property] = value;
      }
    }

    return next();
  } catch (err) {
    return next(err);
  }
};

export default validationHandler;

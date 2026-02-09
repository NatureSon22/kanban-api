import { Prisma } from "../generated/prisma/index.js";

const globalErrorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // PRISMA MAPPING
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      statusCode = 400;
      message =
        "That information is already in use. Please try a different value.";
    } else if (err.code === "P2025") {
      statusCode = 404;
      message = "The requested item could not be found.";
    } else if (err.code === "P2003") {
      statusCode = 400;
      message =
        "This action cannot be completed because a related record is missing.";
    }
  }

  // Send response
  res.status(statusCode).json({
    status: statusCode >= 500 ? "error" : "fail",
    message: message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
};

export default globalErrorHandler;

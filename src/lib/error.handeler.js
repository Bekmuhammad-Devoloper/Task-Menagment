import { ResData } from "./resData.js";

async function errorHandler(err, req, res, next) {
  try {
    const statusCode = err.statuscode || 500;
    const message = err.message || "Internal Server Error";
    const response = new ResData(statusCode, message);
    res.status(statusCode).json(response);
  } catch (error) {
    next(error);
  }
}

export { errorHandler };

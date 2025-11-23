import { CustomError } from "../lib/customError.js";

class GuardMiddleware {
  verifyRole(...roles) {
    return async function (req, res, next) {
      try {
        if (roles.length === 0) {
          return next();
        }
        const user = req.user;
        if (!user || !roles.includes(user.role)) {
          throw new CustomError(403, "Forbidden: Insufficient permissions");
        }
        next();
      } catch (error) {
        next(error);
      }
    };
  }
}

const guardMiddleware = new GuardMiddleware();

export { guardMiddleware };

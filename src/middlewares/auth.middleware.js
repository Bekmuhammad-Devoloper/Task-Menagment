import { CustomError } from "../lib/customError.js";
import { jwtInstance } from "../lib/generateToken.js";
import { userService } from "../modules/users/users.service.js";

class AuthMiddleware {
  #jwtInstance;
  #userService;
  constructor(jwtInstance, userService) {
    this.#jwtInstance = jwtInstance;
    this.#userService = userService;
  }
  async verifyToken(req, res, next) {
    try {
      let tokenValue = null;
      const authHeader = req.headers.authorization;
      if (authHeader) {
        const [type, val] = authHeader.split(" ");
        if (type === "Bearer" && val) tokenValue = val;
      }
      if (!tokenValue) {
        const cookieHeader = req.headers.cookie || "";
        const cookies = cookieHeader
          .split(";")
          .map((c) => c.trim())
          .reduce((acc, cur) => {
            const [k, v] = cur.split("=");
            if (k) acc[k] = decodeURIComponent(v || "");
            return acc;
          }, {});
        if (cookies["accessToken"]) tokenValue = cookies["accessToken"];
      }
      if (!tokenValue) {
        throw new CustomError(401, "No token provided");
      }
      const payload = this.#jwtInstance.verifyAccessToken(tokenValue);
      const { data } = await this.#userService.getById(payload.id);
      req.user = data;
      next();
    } catch (error) {
      error.statuscode = 401;
      next(error);
    }
  }
}

const authMiddleware = new AuthMiddleware(jwtInstance, userService);

export { authMiddleware };

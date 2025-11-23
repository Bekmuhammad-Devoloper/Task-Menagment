import { CustomError } from "../../lib/customError.js";
import { authService } from "./auth.service.js";
import { config } from "../../common/config/index.js";

class AuthController {
  #authService;
  constructor(authService) {
    this.#authService = authService;
  }
  async login(req, res, next) {
    try {
      const dto = req.body;
      const result = await this.#authService.login(dto);
      if (result && result.data && result.data.token) {
        const { accessToken, refreshToken } = result.data.token;
        res.cookie("accessToken", accessToken, {
          httpOnly: true,
          maxAge: config.ACCESS_TOKEN_TIME * 1000,
        });
        res.cookie("refreshToken", refreshToken, {
          httpOnly: true,
          maxAge: config.REFRESH_TOKEN_TIME * 1000,
        });
      }
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }

  async logout(req, res, next) {
    try {
      res.clearCookie("accessToken");
      res.clearCookie("refreshToken");
      res.status(200).json({ statusCode: 200, message: "Logged out" });
    } catch (error) {
      next(error);
    }
  }

  async me(req, res, next) {
    try {
      if (req.user) {
        res
          .status(200)
          .json({ statusCode: 200, message: "OK", data: { user: req.user } });
        return;
      }
      const cookieHeader = req.headers.cookie || "";
      const cookies = cookieHeader
        .split(";")
        .map((c) => c.trim())
        .reduce((acc, cur) => {
          const [k, v] = cur.split("=");
          if (k) acc[k] = decodeURIComponent(v || "");
          return acc;
        }, {});
      const accessToken = cookies["accessToken"];
      if (!accessToken) {
        res.status(401).json({ statusCode: 401, message: "Not authenticated" });
        return;
      }
      const result = await this.#authService.me(accessToken);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async register(req, res, next) {
    try {
      const dto = req.body;
      const result = await this.#authService.register(dto);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async refresh(req, res, next) {
    try {
      const token = req.body.refreshToken;
      if (!token) {
        throw new CustomError(400, "Refresh token is required");
      }
      const result = await this.#authService.refresh(token);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async changePassword(req, res, next) {
    try {
      const { oldPassword, newPassword, confirmPassword } = req.body;
      const userId = req.user.id;
      const result = await this.#authService.changePassword(
        userId,
        oldPassword,
        newPassword,
        confirmPassword
      );
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
}

const authController = new AuthController(authService);
export { authController };

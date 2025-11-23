import { notificationService } from "./notification.service.js";
import { userService } from "../users/users.service.js";
import { CustomError } from "../../lib/customError.js";
import { mongoIDValidator } from "../../lib/validMongoID.js";

class NotificationController {
  #natificationService;
  #userService;
  constructor() {
    this.#natificationService = notificationService;
    this.#userService = userService;
  }
  async create(req, res, next) {
    try {
      const dto = req.body;
      if (dto.userId) {
        const user = await this.#userService.getById(dto.userId);
        if (!user) {
          throw new CustomError(400, "User does not exist");
        }
      }
      const result = await this.#natificationService.create(dto);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getAll(req, res, next) {
    try {
      const result = await this.#natificationService.getAll();
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getByisGlobal(req, res, next) {
    try {
      const isGlobal = req.params.isGlobal === "true";
      const result = await this.#natificationService.getByisGlobal(isGlobal);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getById(req, res, next) {
    try {
      const id = req.params.id;
      mongoIDValidator(id);
      const result = await this.#natificationService.getById(id);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async update(req, res, next) {
    try {
      const id = req.params.id;
      mongoIDValidator(id);
      const dto = req.body;
      const result = await this.#natificationService.update(id, dto);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async delete(req, res, next) {
    try {
      const id = req.params.id;
      mongoIDValidator(id);
      const result = await this.#natificationService.delete(id);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
}

const notificationController = new NotificationController();
export { notificationController };

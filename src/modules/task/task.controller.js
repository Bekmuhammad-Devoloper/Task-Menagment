import { userService } from "../users/users.service.js";
import { taskService } from "./task.service.js";
import { CustomError } from "../../lib/customError.js";
import { mongoIDValidator } from "../../lib/validMongoID.js";

class TaskController {
  #taskService;
  #userService;
  constructor() {
    this.#taskService = taskService;
    this.#userService = userService;
  }
  async create(req, res, next) {
    try {
      const dto = req.body;
      const user = await this.#userService.getById(dto.userId);
      if (!user) {
        throw new CustomError(400, "User does not exist");
      }
      const result = await this.#taskService.create(dto);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getAll(req, res, next) {
    try {
      const result = await this.#taskService.getAll();
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getById(req, res, next) {
    try {
      const id = req.params.id;
      mongoIDValidator(id);
      const result = await this.#taskService.getById(id);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getByUserId(req, res, next) {
    try {
      const userId = req.params.userId;
      mongoIDValidator(userId);
      const result = await this.#taskService.getByUserId(userId);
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
      const result = await this.#taskService.update(id, dto);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async delete(req, res, next) {
    try {
      const id = req.params.id;
      mongoIDValidator(id);
      const result = await this.#taskService.delete(id);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getByTaskStatus(req, res, next) {
    try {
      const status = req.params.status;
      const result = await this.#taskService.getByTaskStatus(status);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async updateStatus(req, res, next) {
    try {
      const id = req.params.id;
      const status = req.params.status;

      mongoIDValidator(id);

      if (!status) {
        throw new CustomError(400, "Status is required");
      }

      const result = await this.#taskService.updateStatus(id, status);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
}

const taskController = new TaskController();
export { taskController };

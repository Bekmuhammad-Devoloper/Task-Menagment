import { messageService } from "./message.service.js";
import { CustomError } from "../../lib/customError.js";
import { userService } from "../users/users.service.js";
import { mongoIDValidator } from "../../lib/validMongoID.js";

class MessageController {
  #messageService;
  #userService;
  constructor() {
    this.#messageService = messageService;
    this.#userService = userService;
  }
  async create(req, res, next) {
    try {
      const dto = req.body;
      const user = await this.#userService.getById(dto.userId);
      if (!user) {
        throw new CustomError(400, "User does not exist");
      }
      const result = await this.#messageService.create(dto);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getAll(req, res, next) {
    try {
      const result = await this.#messageService.getAll();
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getById(req, res, next) {
    try {
      const id = req.params.id;
      mongoIDValidator(id);
      const result = await this.#messageService.getById(id);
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
      const result = await this.#messageService.update(id, dto);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async delete(req, res, next) {
    try {
      const id = req.params.id;
      mongoIDValidator(id);
      const result = await this.#messageService.delete(id);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
}

const messageController = new MessageController();
export { MessageController, messageController };

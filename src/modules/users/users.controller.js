import { bcryptInstance } from "../../lib/bcrypt.js";
import { CustomError } from "../../lib/customError.js";
import { mongoIDValidator } from "../../lib/validMongoID.js";
import { userService } from "./users.service.js";

class UserController {
  #userService;
  constructor() {
    this.#userService = userService;
  }
  async create(req, res, next) {
    try {
      const dto = req.body;

      try {
        const existingUser = await this.#userService.getByEmail(dto.email);
        if (existingUser && existingUser.data) {
          throw new CustomError(400, "Email already exists");
        }
      } catch (error) {
        if (error.statusCode !== 404 && error.statuscode !== 404) {
          throw error;
        }
      }

      const hash = await bcryptInstance.hash(dto.password);
      dto.password = hash;
      const result = await this.#userService.create(dto);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getAll(req, res, next) {
    try {
      const result = await this.#userService.getAll();
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getByEmail(req, res, next) {
    try {
      const email = req.params.email;
      const result = await this.#userService.getByEmail(email);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getById(req, res, next) {
    try {
      const id = req.params.id;
      mongoIDValidator(id);
      const result = await this.#userService.getById(id);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getByName(req, res, next) {
    try {
      const fullName = decodeURIComponent(req.params.fullName);
      const result = await this.#userService.getByName(fullName);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getByEmail(req, res, next) {
    try {
      const email = req.params.email;
      const result = await this.#userService.getByEmail(email);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getByPhone(req, res, next) {
    try {
      const phone = req.params.phone;
      const result = await this.#userService.getByPhone(phone);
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
      const result = await this.#userService.update(id, dto);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
  async delete(req, res, next) {
    try {
      const id = req.params.id;
      mongoIDValidator(id);
      const result = await this.#userService.delete(id);
      res.status(result.statusCode).json(result);
    } catch (error) {
      next(error);
    }
  }
}

const userController = new UserController();

export { userController };

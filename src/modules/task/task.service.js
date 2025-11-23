import { TaskModel } from "./task.entity.js";
import { validator } from "../../lib/validator.js";
import { createTaskDto } from "./dto/create-task.dto.js";
import { ResData } from "../../lib/resData.js";
import { CustomError } from "../../lib/customError.js";
import { userService } from "../users/users.service.js";
import { updateTaskDto } from "./dto/update-task.dto.js";

class TaskService {
  #repository;
  #userService;
  constructor(repository) {
    this.#repository = repository;
    this.#userService = userService;
  }
  async create(data) {
    const value = validator(createTaskDto, data);
    const task = await this.#repository.create({
      title: value.title,
      description: value.description,
      status: value.status,
      userId: value.userId,
      startDate: value.startDate,
      endDate: value.endDate,
    });
    const user = await this.#userService.getById(value.userId);
    if (!user) {
      throw new CustomError(400, "Invalid userId: User does not exist");
    }
    const response = new ResData(201, "Task created successfully", task);
    return response;
  }
  async getAll() {
    const tasks = await this.#repository.find();
    const response = new ResData(200, "Tasks fetched successfully", tasks);
    return response;
  }
  async getById(id) {
    const task = await this.#repository.findById(id);
    if (!task) {
      throw new CustomError(404, "Task not found");
    }
    const response = new ResData(200, "Task fetched successfully", task);
    return response;
  }
  async getByUserId(userId) {
    const tasks = await this.#repository.findOne({ userId: userId });
    if (!tasks) {
      throw new CustomError(404, "Tasks not found for this user");
    }
    const response = new ResData(200, "Tasks fetched successfully", tasks);
    return response;
  }
  async getByTaskStatus(status) {
    const tasks = await this.#repository.find({ status: status });
    if (!tasks || tasks.length === 0) {
      throw new CustomError(404, "No tasks found with this status");
    }
    const response = new ResData(200, "Tasks fetched successfully", tasks);
    return response;
  }
  async update(id, data) {
    const value = validator(updateTaskDto, data);

    if (value.userId) {
      try {
        const user = await userService.getById(value.userId);
        if (!user || !user.data) {
          throw new CustomError(400, "Invalid userId: User does not exist");
        }
      } catch (error) {
        if (error.statusCode === 404 || error.statuscode === 404) {
          throw new CustomError(400, "Invalid userId: User does not exist");
        }
        throw error;
      }
    }

    const updateData = {};
    if (value.title !== undefined) updateData.title = value.title;
    if (value.description !== undefined)
      updateData.description = value.description;
    if (value.status !== undefined) updateData.status = value.status;
    if (value.userId !== undefined) updateData.userId = value.userId;
    if (value.startDate !== undefined) updateData.startDate = value.startDate;
    if (value.endDate !== undefined) updateData.endDate = value.endDate;

    const task = await this.#repository.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!task) {
      throw new CustomError(404, "Task not found");
    }

    const response = new ResData(200, "Task updated successfully", task);
    return response;
  }
  async delete(id) {
    const task = await this.#repository.findByIdAndDelete(id);
    if (!task) {
      throw new CustomError(404, "Task not found");
    }
    const response = new ResData(200, "Task deleted successfully", task);
    return response;
  }
  async updateStatus(id, status) {
    const task = await this.#repository.findByIdAndUpdate(
      id,
      { status: status },
      { new: true }
    );
    if (!task) {
      throw new CustomError(404, "Task not found");
    }
    const response = new ResData(200, "Task status updated successfully", task);
    return response;
  }
}
const taskService = new TaskService(TaskModel);
export { taskService };

import { notificationModel } from "./notification.entity.js";
import { validator } from "../../lib/validator.js";
import { createNotificationDto } from "./dto/create-notification.dto.js";
import { updateNotificationDto } from "./dto/update-notification.dto.js";
import { ResData } from "../../lib/resData.js";
import { CustomError } from "../../lib/customError.js";

class NotificationService {
  #repository;
  constructor(repository) {
    this.#repository = repository;
  }
  async create(data) {
    const value = validator(createNotificationDto, data);
    const notification = await this.#repository.create({
      title: value.title,
      message: value.message,
      isGlobal: value.isGlobal,
      userId: value.userId,
    });
    const response = new ResData(
      201,
      "Notification created successfully",
      notification
    );
    return response;
  }
  async getAll() {
    const notifications = await this.#repository.find();
    const response = new ResData(
      200,
      "Notifications fetched successfully",
      notifications
    );
    return response;
  }
  async getByisGlobal(isGlobal) {
    const notifications = await this.#repository.find({ isGlobal: isGlobal });
    if (!notifications) {
      throw new CustomError(404, "Notifications not found for this criteria");
    }
    const response = new ResData(
      200,
      "Notifications fetched successfully",
      notifications
    );
    return response;
  }
  async getById(id) {
    const notification = await this.#repository.findById(id);
    if (!notification) {
      throw new CustomError(404, "Notification not found");
    }
    const response = new ResData(
      200,
      "Notification fetched successfully",
      notification
    );
    return response;
  }
  async delete(id) {
    const notification = await this.#repository.findByIdAndDelete(id);
    if (!notification) {
      throw new CustomError(404, "Notification not found");
    }
    const response = new ResData(
      200,
      "Notification deleted successfully",
      notification
    );
    return response;
  }
}

const notificationService = new NotificationService(notificationModel);
export { notificationService };

import { createMessageDto } from "./dto/create-message.dto.js";
import { MessageModel } from "./message.entity.js";
import { validator } from "../../lib/validator.js";
import { ResData } from "../../lib/resData.js";
import { CustomError } from "../../lib/customError.js";
import { updateMessageDto } from "./dto/update-message.dto.js";
import { userService } from "../users/users.service.js";

class MessageService {
  #repository;
  #userService;
  constructor(repository) {
    this.#repository = repository;
    this.#userService = userService;
  }
  async create(data) {
    const value = validator(createMessageDto, data);
    const user = await this.#userService.getById(value.userId);
    if (!user || !user.data) {
      throw new CustomError(400, "User does not exist");
    }
    const message = await this.#repository.create({
      userId: value.userId,
      message: value.message,
      from: value.from,
      to: value.to,
      isRead: value.isRead,
      createdAt: new Date(),
    });
    const response = new ResData(201, "Message created successfully", message);
    return response;
  }
  async getAll() {
    const messages = await this.#repository.find();
    const response = new ResData(
      200,
      "Messages fetched successfully",
      messages
    );
    return response;
  }
  async getById(id) {
    const message = await this.#repository.findById(id);
    if (!message) {
      throw new CustomError(404, "Message not found");
    }
    const response = new ResData(200, "Message fetched successfully", message);
    return response;
  }
  async update(id, data) {
    const value = validator(updateMessageDto, data);
    const message = await this.#repository.findByIdAndUpdate(
      id,
      {
        message: value.message,
        isRead: value.isRead,
      },
      { new: true }
    );
    if (!message) {
      throw new CustomError(404, "Message not found");
    }
    const response = new ResData(200, "Message updated successfully", message);
    return response;
  }
  async delete(id) {
    const message = await this.#repository.findByIdAndDelete(id);
    if (!message) {
      throw new CustomError(404, "Message not found");
    }
    const response = new ResData(200, "Message deleted successfully", message);
    return response;
  }
}

const messageService = new MessageService(MessageModel);
export { messageService };

import { CustomError } from "../../lib/customError.js";
import { ResData } from "../../lib/resData.js";
import { validator } from "../../lib/validator.js";
import { createUsersDto } from "./dto/create-users.dto.js";
import { updateUserDto } from "./dto/update-users.dto.js";
import { UserModel } from "./users.entity.js";

class UserService {
  #userRepository;
  constructor(userRepository) {
    this.#userRepository = userRepository;
  }
  async create(data) {
    const value = validator(createUsersDto, data);
    const user = await this.#userRepository.create({
      email: value.email,
      password: value.password,
      fullName: value.fullName,
      phone: value.phone,
      role: value.role,
    });
    const UserPhone = await this.#userRepository.findOne({
      phone: value.phone,
    });
    if (UserPhone) {
      throw new CustomError(400, "Phone number already exists");
    }
    const response = new ResData(201, "User created successfully", user);
    return response;
  }
  async getAll() {
    const users = await this.#userRepository.find();
    const response = new ResData(200, "Users fetched successfully", users);
    return response;
  }
  async getByEmail(email) {
    const user = await this.#userRepository.findOne({ email: email });
    if (!user) {
      throw new CustomError(404, "User not found");
    }
    const response = new ResData(200, "User fetched successfully", user);
    return response;
  }
  async getById(id) {
    const user = await this.#userRepository.findById(id);
    if (!user) {
      throw new CustomError(404, "User not found");
    }
    const response = new ResData(200, "User fetched successfully", user);
    return response;
  }
  async getByName(fullName) {
    const users = await this.#userRepository.find(
      { fullName: fullName },
      null,
      { collation: { locale: "en", strength: 2 } }
    );

    if (!users || users.length === 0) {
      throw new CustomError(404, "No users found with this name");
    }

    const response = new ResData(
      200,
      `Found ${users.length} user(s) successfully`,
      users
    );
    return response;
  }
  async getByEmail(email) {
    const user = await this.#userRepository.findOne({ email: email });
    if (!user) {
      throw new CustomError(404, "User not found");
    }
    const response = new ResData(200, "User fetched successfully", user);
    return response;
  }
  async getByPhone(phone) {
    const user = await this.#userRepository.findOne({ phone: phone });
    if (!user) {
      throw new CustomError(404, "User not found");
    }
    const response = new ResData(200, "User fetched successfully", user);
    return response;
  }
  async update(id, data) {
    const value = validator(updateUserDto, data);
    const updateData = {};
    if (value.email) updateData.email = value.email;
    if (value.password) updateData.password = value.password;
    if (value.fullName) updateData.fullName = value.fullName;
    if (value.phone) updateData.phone = value.phone;
    if (value.role) updateData.role = value.role;

    const user = await this.#userRepository.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    if (!user) {
      throw new CustomError(404, "User not found");
    }
    const response = new ResData(200, "User updated successfully", user);
    return response;
  }
  async delete(id) {
    const user = await this.#userRepository.findByIdAndDelete(id);
    if (!user) {
      throw new CustomError(404, "User not found");
    }
    const response = new ResData(200, "User deleted successfully", user);
    return response;
  }
}

const userService = new UserService(UserModel);
export { userService };

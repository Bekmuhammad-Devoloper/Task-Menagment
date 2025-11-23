import { bcryptInstance } from "../../lib/bcrypt.js";
import { CustomError } from "../../lib/customError.js";
import { jwtInstance } from "../../lib/generateToken.js";
import { ResData } from "../../lib/resData.js";
import { validator } from "../../lib/validator.js";
import { UserModel } from "../users/users.entity.js";
import { userService } from "../users/users.service.js";
import { authLoginDto } from "./dto/auth.login.dto.js";
import { authRegisterDto } from "./dto/auth.register.dto.js";

class AuthService {
  #userService;
  constructor() {
    this.#userService = userService;
  }
  async login(data) {
    const value = validator(authLoginDto, data);
    const { email, password } = value;
    const isValid = await bcryptInstance.compare(
      password,
      (
        await this.#userService.getByEmail(email)
      ).data.password
    );
    if (!isValid) {
      throw new CustomError(401, "Invalid email or password");
    }
    const tokenData = {
      id: (await this.#userService.getByEmail(email)).data.id,
      email,
    };
    const accessToken = jwtInstance.generateAccessToken(tokenData);
    const refreshToken = jwtInstance.generateRefreshToken(tokenData);
    const response = new ResData(200, "Login successfull", {
      user: value,
      token: { accessToken, refreshToken },
    });
    return response;
  }
  async register(data) {
    const value = validator(authRegisterDto, data);

    let existing = null;
    try {
      existing = await this.#userService.getByEmail(value.email);
    } catch (err) {
      if (err && (err.statusCode === 404 || err.statuscode === 404)) {
        existing = null;
      } else {
        throw err;
      }
    }
    if (existing && existing.data) {
      throw new CustomError(400, "Email already exists");
    }

    const hashed = await bcryptInstance.hash(value.password);

    const userData = {
      email: value.email,
      password: hashed,
      fullName: value.fullName,
      phone: value.phone,
      role: value.role || "user",
    };

    const user = await UserModel.create(userData);

    const response = new ResData(201, "Register successful", user);
    return response;
  }
  async refresh(token) {
    const payload = jwtInstance.verifyRefreshToken(token);
    const { data } = await this.#userService.getById(payload.id);
    if (!data) {
      throw new CustomError(404, "User not found");
    }
    const accessToken = jwtInstance.generateAccessToken(payload);
    const refreshToken = jwtInstance.generateRefreshToken(payload);
    const response = new ResData(200, "Token refreshed successfully!", {
      user: data,
      token: { accessToken, refreshToken },
    });
    return response;
  }
  async me(accessToken) {
    const payload = jwtInstance.verifyAccessToken(accessToken);
    const { data } = await this.#userService.getById(payload.id);
    if (!data) {
      throw new CustomError(404, "User not found");
    }
    const response = new ResData(200, "OK", { user: data });
    return response;
  }
  async changePassword(userId, oldPassword, newPassword, confirmPassword) {
    const user = await this.#userService.getById(userId);
    if (!user) {
      throw new CustomError(404, "User not found");
    }
    const isValid = await bcryptInstance.compare(
      oldPassword,
      user.data.password
    );
    if (!isValid) {
      throw new CustomError(401, "Old password is incorrect");
    }
    if (newPassword !== confirmPassword) {
      throw new CustomError(
        400,
        "New password and confirm password do not match"
      );
    }
    const hash = await bcryptInstance.hash(newPassword);
    const updatePayload = { password: hash };
    const result = await this.#userService.update(userId, updatePayload);
    const response = new ResData(
      200,
      "Password changed successfully",
      result.data
    );
    return response;
  }
}

const authService = new AuthService();
export { authService };

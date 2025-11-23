import dotenv from "dotenv";
import { configSchema } from "../schema/config.schema.js";
dotenv.config();

const config = {
  PORT: Number(process.env.PORT) || 3000,
  MONGODB_URL: process.env.MONGODB_URL,
  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET,
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
  ACCESS_TOKEN_TIME: Number(process.env.ACCESS_TOKEN_TIME) || 900,
  REFRESH_TOKEN_TIME: Number(process.env.REFRESH_TOKEN_TIME) || 86400,
};

export { config };

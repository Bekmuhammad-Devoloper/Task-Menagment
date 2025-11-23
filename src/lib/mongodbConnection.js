import mongoose from "mongoose";
import { config } from "../common/config/index.js";

async function dbConection() {
  try {
    await mongoose.connect(config.MONGODB_URL);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
}

export { dbConection };

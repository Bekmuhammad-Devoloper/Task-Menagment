import mongoose from "mongoose";
import { CustomError } from "./customError.js";

function mongoIDValidator(id) {
  if (!id) {
    throw new CustomError(404, "ID is required");
  }
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new CustomError(400, "Invalid MongoDB ID");
  }
}

export { mongoIDValidator };

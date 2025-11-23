import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  fullName: { type: String, required: true },
  phone: {
    type: String,
    required: true,
    unique: true,
    match: /^\+998[0-9]{9}$/,
  },
  role: {
    type: String,
    required: true,
    enum: ["admin", "user", "manager", "employee", "leader"],
    default: "user",
  },
});

const UserModel = mongoose.model("User", userSchema, "users");
export { UserModel };

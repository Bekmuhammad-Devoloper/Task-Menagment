import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  status: {
    type: String,
    required: true,
    enum: ["created", "started", "inprogress", "ended"],
    default: "created",
  },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  startDate: { type: Date, default: Date.now },
  endDate: { type: Date },
});

const TaskModel = mongoose.model("Task", taskSchema, "tasks");

export { TaskModel };

import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  message: { type: String, required: true },
  isGlobal: { type: Boolean, required: true, default: false },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: false,
  },
  createdAt: { type: Date, default: Date.now },
});

const notificationModel = mongoose.model("Notification", taskSchema);

export { notificationModel };

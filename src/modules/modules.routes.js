import { Router } from "express";
import { usersRouter } from "../modules/users/users.routes.js";
import { authRouter } from "../modules/auth/auth.routes.js";
import { notificationRouter } from "../modules/notification/notification.routes.js";
import { taskRouter } from "../modules/task/task.routes.js";
import { messageRouter } from "../modules/message/message.routes.js";

const modulesRouter = Router();

modulesRouter.use("/users", usersRouter);
modulesRouter.use("/auth", authRouter);
modulesRouter.use("/notifications", notificationRouter);
modulesRouter.use("/tasks", taskRouter);
modulesRouter.use("/messages", messageRouter);

export { modulesRouter };

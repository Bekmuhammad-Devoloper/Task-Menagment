import joi from "joi";

const createTaskDto = joi.object({
  title: joi.string().min(3).max(100).required(),
  description: joi.string().min(10).max(500).required(),
  status: joi
    .string()
    .valid("created", "started", "inprogress", "ended")
    .default("created"),
  userId: joi.string().hex().length(24).required(),
  startDate: joi.date().optional(),
  endDate: joi.date().optional(),
});

export { createTaskDto };

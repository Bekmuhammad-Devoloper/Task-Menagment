import joi from "joi";

const updateNotificationDto = joi
  .object({
    title: joi.string().min(3).max(100).optional(),
    message: joi.string().min(10).max(500).optional(),
    isGlobal: joi.boolean().optional(),
    userId: joi.string().hex().length(24).optional(),
  })
  .min(1);

export { updateNotificationDto };

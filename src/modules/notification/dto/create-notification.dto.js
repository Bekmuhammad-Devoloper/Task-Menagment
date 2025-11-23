import joi from "joi";

const createNotificationDto = joi.object({
    title: joi.string().min(3).max(100).required(),
    message: joi.string().min(10).max(500).required(),
    isGlobal: joi.boolean().default(false).required(),
    userId: joi.string().hex().length(24).optional(),
});

export { createNotificationDto };
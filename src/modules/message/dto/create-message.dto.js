import joi from "joi";

const createMessageDto = joi.object({
    userId: joi.string().required(),
    message: joi.string().required(),
    from: joi.string().required(),
    to: joi.string().required(),
    isRead: joi.boolean().default(false),
});

export { createMessageDto };

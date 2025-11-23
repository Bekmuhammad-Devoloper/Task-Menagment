import joi from "joi";

const updateMessageDto = joi.object({
    message: joi.string().optional(),
    isRead: joi.boolean().optional(),
}).min(1);

export { updateMessageDto };
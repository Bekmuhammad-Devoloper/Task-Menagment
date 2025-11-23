import joi from 'joi';

const updateTaskDto = joi.object({
    title: joi.string().min(3).max(100).optional(),
    description: joi.string().min(10).max(500).optional(),
    status: joi
        .string()
        .valid('created', 'started', 'inprogress', 'ended')
        .optional(),
    userId: joi.string().hex().length(24).optional(),
    startDate: joi.date().optional(),
    endDate: joi.date().optional(),
}).min(1);

export { updateTaskDto };
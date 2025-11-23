import joi from 'joi'

const configSchema = joi.object({
    PORT: joi.number().min(1000).max(9999).required(),
    MONGODB_URL:joi.string().required(),
    JWT_ACCESS_SECRET:joi.string().required(),
    JWT_REFRESH_SECRET:joi.string().required(),
    ACCESS_TOKEN_TIME:joi.number().required(),
    REFRESH_TOKEN_TIME:joi.number().required()
})

export {configSchema}
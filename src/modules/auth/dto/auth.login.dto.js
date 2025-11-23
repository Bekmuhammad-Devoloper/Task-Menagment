import joi from "joi";

const authLoginDto = joi.object({
  email: joi.string().email().required(),
  password: joi.string().min(6).required(),
});

export { authLoginDto };

import joi from "joi";

const authRegisterDto = joi.object({
  email: joi.string().email().required(),
  password: joi.string().min(6).required(),
  fullName: joi.string().min(3).required(),
  phone: joi
    .string()
    .pattern(/^\+998[0-9]{9}$/)
    .required()
    .messages({
      "string.pattern.base":
        "Phone raqami +998 bilan boshlanishi va 9 ta raqamdan iborat bo'lishi kerak. Format: +998XXXXXXXXX",
      "any.required": "Phone raqami majburiy",
    }),
  role: joi
    .string()
    .valid("admin", "user", "manager", "employee", "leader")
    .default("user"),
});

export { authRegisterDto };

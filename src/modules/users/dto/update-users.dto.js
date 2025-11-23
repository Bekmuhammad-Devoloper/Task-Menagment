import joi from "joi";

const updateUserDto = joi
  .object({
    email: joi.string().email().optional(),
    password: joi.string().min(6).optional(),
    fullName: joi.string().min(3).optional(),
    phone: joi
      .string()
      .pattern(/^\+998[0-9]{9}$/)
      .optional()
      .messages({
        "string.pattern.base":
          "Phone raqami +998 bilan boshlanishi va 9 ta raqamdan iborat bo'lishi kerak. Format: +998XXXXXXXXX",
      }),
    role: joi
      .string()
      .valid("admin", "user", "manager", "employee", "leader")
      .optional(),
  })
  .min(1);

export { updateUserDto };

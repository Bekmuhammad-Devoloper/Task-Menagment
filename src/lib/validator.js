import { CustomError } from "./customError.js";

function validator(schema, data) {
  const { error, value } = schema.validate(data);
  if (error) {
    throw new CustomError(400, `Validator Error: ${error.message}`);
  }
  return value;
}

export { validator };

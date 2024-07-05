const Joi = require('joi');

const joiSchema = Joi.object({
    username: Joi.string().min(5).max(20).trim(),
    name: Joi.string().min(2).max(35).trim().pattern(/^[a-zA-Z\s]*$/).messages({
        "string.pattern.base": "Name must contain only alphabets and spaces."
      }),
      email: Joi.string().email(),
      password: Joi.string()
      .min(8)
      .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/)
      .messages({
        "string.pattern.base": "Password must contain at least one lowercase letter, one uppercase letter, one numeric digit, and one special character.",
      }),
      authId: Joi.string().optional(),
  profilePicture: Joi.string().optional(),
  collegename: Joi.string().optional(),
  branchname: Joi.string().optional(),
  year: Joi.string().optional(),
  isAdmin: Joi.boolean().optional(),
    });

module.exports = joiSchema;

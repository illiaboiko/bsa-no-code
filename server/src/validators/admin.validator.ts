import { body } from "express-validator";

export const adminLoginValidator = [
  body("email").trim().isEmail().withMessage("A valid email is required"),
  body("password").isLength({ min: 1 }).withMessage("Password is required"),
];

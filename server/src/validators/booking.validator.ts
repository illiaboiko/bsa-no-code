import { body } from "express-validator";

export const bookingValidator = [
  body("apartmentId").isInt({ min: 1 }).withMessage("apartmentId must be a positive integer").toInt(),
  body("guestName").trim().isLength({ min: 2, max: 100 }).withMessage("Guest name is required"),
  body("guestEmail").trim().isEmail().withMessage("A valid email is required").normalizeEmail(),
  body("guestPhone").trim().isLength({ min: 6, max: 30 }).withMessage("A valid phone number is required"),
  body("checkIn").isISO8601().withMessage("checkIn must be a valid date"),
  body("checkOut").isISO8601().withMessage("checkOut must be a valid date"),
  body("guests").isInt({ min: 1 }).withMessage("guests must be at least 1").toInt(),
];

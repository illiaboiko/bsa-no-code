import { Router } from "express";
import { bookingsController } from "../controllers/bookings.controller";
import { bookingValidator } from "../validators/booking.validator";
import { validateRequest } from "../middleware/validateRequest";

const router = Router();

router.post("/", bookingValidator, validateRequest, bookingsController.create);
router.get("/:bookingNumber", bookingsController.getByNumber);

export default router;

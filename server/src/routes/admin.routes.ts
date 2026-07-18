import { Router } from "express";
import { adminController } from "../controllers/admin.controller";
import { adminLoginValidator } from "../validators/admin.validator";
import { validateRequest } from "../middleware/validateRequest";
import { requireAdminApi } from "../middleware/requireAdminApi";

const router = Router();

router.post("/login", adminLoginValidator, validateRequest, adminController.login);
router.post("/logout", adminController.logout);
router.get("/session", adminController.session);
router.get("/bookings", requireAdminApi, adminController.bookings);

export default router;

import { Router } from "express";
import apartmentsRoutes from "./apartments.routes";
import destinationsRoutes from "./destinations.routes";
import bookingsRoutes from "./bookings.routes";
import adminRoutes from "./admin.routes";

const router = Router();

router.use("/apartments", apartmentsRoutes);
router.use("/destinations", destinationsRoutes);
router.use("/bookings", bookingsRoutes);
router.use("/admin", adminRoutes);

export default router;

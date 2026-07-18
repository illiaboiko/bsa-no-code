import { Router } from "express";
import { apartmentsController } from "../controllers/apartments.controller";

const router = Router();

router.get("/featured", apartmentsController.featured);
router.get("/:id", apartmentsController.getById);
router.get("/", apartmentsController.search);

export default router;

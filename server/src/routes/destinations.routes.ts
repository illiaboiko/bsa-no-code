import { Router } from "express";
import { destinationsController } from "../controllers/destinations.controller";

const router = Router();

router.get("/", destinationsController.list);

export default router;

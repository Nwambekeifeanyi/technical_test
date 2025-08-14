import { Router } from "express";
import {authenticate} from "../middlewares/authMiddleware.js";
import milestoneController from "../controllers/milestoneController.js";

const router = Router();

router.get("/:projectId", authenticate, milestoneController.getMilestonesForProject);

export default router;

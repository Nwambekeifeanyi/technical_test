import { Router } from "express";
import authRoutes from "./auth.js";
import projectRoutes from "./projects.js";
import bidRoutes from "./bids.js";
import milestoneRoutes from "./milestones.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/projects", projectRoutes);
router.use("/bids", bidRoutes);
router.use("/milestones", milestoneRoutes);

export default router;

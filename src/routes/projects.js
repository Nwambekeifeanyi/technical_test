import { Router } from "express";
import {authenticate} from "../middlewares/authMiddleware.js";
import projectController from "../controllers/projectController.js";

const router = Router();

router.post("/", authenticate, projectController.createProject);      //Homeowner
router.get("/:id", authenticate, projectController.getProjectById);

export default router;

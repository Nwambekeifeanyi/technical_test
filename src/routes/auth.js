import { Router } from "express";
import authController from "../controllers/authController.js";

const router = Router();

router.post("/register", authController.userRegistration);
router.post("/login", authController.userLogin);
router.get("/logout", authController.userLogout);

export default router;

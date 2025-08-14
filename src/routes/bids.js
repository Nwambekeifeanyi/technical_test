import { Router } from "express";
import {authenticate} from "../middlewares/authMiddleware.js";
import bidController from "../controllers/bidController.js";

const router = Router();

router.post("/", authenticate, bidController.createBid); //Contractor

export default router;

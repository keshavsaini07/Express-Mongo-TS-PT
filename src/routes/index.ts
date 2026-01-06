import { Router } from "express";
import userRoutes from "./user.routes";
import InfoController from "../controllers/info.controller";

const router = Router();

router.get("/info", (InfoController.info));
router.use("/user", userRoutes);

export default router;

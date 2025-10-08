import express from "express";
import { sendReminders } from "../controllers/workflowController.js";

const router = express.Router();

router.post("/subscription/reminder", sendReminders);

export default router;

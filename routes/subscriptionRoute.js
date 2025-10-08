import express from "express";
import authorization from "../middleware/authMiddleware.js";
import {
  createSubscription,
  getAllSubscription,
  getUserSubscription,
} from "../controllers/subscriptionController.js";

const router = express.Router();

router.post("/create", authorization, createSubscription);
router.get("/getsubscription", getAllSubscription);
router.get("/user/:id", authorization, getUserSubscription);

export default router;

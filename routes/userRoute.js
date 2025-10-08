import express from "express";
import { getAllUser, getUser } from "../controllers/userController.js";
import authorization from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getAllUser);
router.get("/:id", authorization, getUser);
router.put("/", (req, res) => {
  res.send({ title: "create user" });
});
router.delete("/", (req, res) => {
  res.send({ titleL: "Delete User" });
});

export default router;

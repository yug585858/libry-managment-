import express from "express";
import User from "../models/User.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// GET /api/users - admin only

// List all users (admin only)
router.get("/", requireAuth, requireAdmin, async (req, res) => {
  try {
    const users = await User.find({}, "name email role createdAt active").sort({ createdAt: -1 });
    res.json(users);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Activate/inactivate a user (admin only)
router.patch("/:id/active", requireAuth, requireAdmin, async (req, res) => {
  try {
    const { active } = req.body;
    if (typeof active !== "boolean") return res.status(400).json({ message: "Missing or invalid 'active' value" });
    const user = await User.findByIdAndUpdate(req.params.id, { active }, { new: true, select: "name email role createdAt active" });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;

import express from "express";
import User from "../models/User.js";

const router = express.Router();

/* REGISTER */
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json("User exists");

    const user = await User.create({ name, email, password });
    res.json(user);

  } catch (err) {
    res.status(500).json(err.message);
  }
});

/* LOGIN */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user || user.password !== password)
      return res.status(401).json("Invalid credentials");

    res.json(user);

  } catch (err) {
    res.status(500).json(err.message);
  }
});

export default router;
import express from "express";
import mongoose from "mongoose";
import Order from "../models/Order.js";

const router = express.Router();

/* CREATE ORDER */
router.post("/", async (req, res) => {
  try {
    const { userId, items, location, total } = req.body;

    if (!userId || !items?.length || !location || !total)
      return res.status(400).json("Invalid order data");

    const order = await Order.create({
      userId,
      items,
      location,
      total,
      orderId: "ORD" + Date.now()
    });

    res.status(201).json(order);

  } catch (err) {
    console.error(err);
    res.status(500).json(err.message);
  }
});

/* GET USER ORDERS */
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId))
      return res.status(400).json("Invalid ID");

    const orders = await Order.find({ userId })
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (err) {
    res.status(500).json(err.message);
  }
});

export default router;
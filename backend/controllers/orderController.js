import Order from "../models/Order.js";

export const createOrder = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    if (!req.body || !req.body.items) {
      return res.status(400).json({ error: "Invalid order data" });
    }

    const savedOrder = await Order.create({
      orderId: req.body.orderId || "ORD" + Date.now(),
      items: req.body.items,
      location: req.body.location,
      total: req.body.total,
    });

    res.status(201).json(savedOrder);
  } catch (error) {
    console.error("ORDER ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
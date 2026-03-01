import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

/* GET PRODUCTS */
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

/* ADD PRODUCT (optional admin) */
router.post("/", async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

export default router;
import Product from "../models/product";

export async function getProductsByProblem(req, res) {
  const { problem } = req.params;

  const products = await find({
    problem: problem.toLowerCase()
  });

  res.json(products);
}
import express from "express";
import { products } from "../data.js";

const router = express.Router();


router.get("/", (req, res) => {
  let result = [...products];

  const { page = 1, limit = 10, name, minPrice, maxPrice, search } = req.query;

  if (name) {
    result = result.filter(p =>
      p.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  if (search) {
    result = result.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (minPrice) {
    result = result.filter(p => p.price >= Number(minPrice));
  }

  if (maxPrice) {
    result = result.filter(p => p.price <= Number(maxPrice));
  }

  const start = (page - 1) * limit;
  const end = start + Number(limit);

  const paginated = result.slice(start, end);

  res.status(200).json({
    total: result.length,
    page: Number(page),
    data: paginated
  });
});


router.post("/", (req, res) => {
    const newProduct = {
    id: products[products.length-1].id + 1,
    ...req.body
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});


router.patch("/:id", (req, res) => {
  const product = products.find(p => p.id == req.params.id);

  if (!product) return res.status(404).json({ message: "Not found" });

  Object.assign(product, req.body);  

  res.status(200).json(product);
});


router.delete("/:id", (req, res) => {
  const index = products.findIndex(p => p.id == req.params.id);

  if (index === -1) return res.status(404).json({ message: "Not found" });

  products.splice(index, 1);

  res.status(204).send();
});

export default router;

"use strict";
const express = require("express");
const { listProducts, toAdminView, loadProduct } = require("../data/products");

const router = express.Router();

router.get("/products", (req, res) => {
  res.json({ products: listProducts().map(toAdminView) });
});

router.get("/products/:id", loadProduct, (req, res) => {
  res.json(toAdminView(req.product));
});

router.get("/metrics", (req, res) => {
  const all = listProducts();
  const avgMargin = all.reduce((sum, p) => sum + p.margin, 0) / all.length;
  res.json({ productCount: all.length, averageMargin: Number(avgMargin.toFixed(4)) });
});

module.exports = router;

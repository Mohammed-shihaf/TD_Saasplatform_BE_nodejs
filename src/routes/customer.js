"use strict";
const express = require("express");
const { listProducts, toCustomerView, loadProduct } = require("../data/products");

const router = express.Router();

router.get("/products", (req, res) => {
  res.json({ products: listProducts().map(toCustomerView) });
});

router.get("/products/:id", loadProduct, (req, res) => {
  res.json(toCustomerView(req.product));
});

module.exports = router;

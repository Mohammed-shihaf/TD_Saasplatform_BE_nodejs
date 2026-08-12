"use strict";
// Shared product catalog - internal fields are only exposed via the
// admin namespace, never the customer namespace.
const products = [
  { id: 1, name: "Starter Plan", internalCost: 2.5, margin: 0.7 },
  { id: 2, name: "Pro Plan", internalCost: 8.0, margin: 0.6 },
  { id: 3, name: "Enterprise Plan", internalCost: 25.0, margin: 0.5 },
];

function listProducts() {
  return products;
}

function getProduct(id) {
  return products.find((p) => p.id === id);
}

function toCustomerView(product) {
  const { id, name } = product;
  return { id, name };
}

function toAdminView(product) {
  return product;
}

// Shared route middleware: loads a product by :id or responds 404.
// Used by both the customer and admin routers to avoid duplicating
// the lookup + not-found logic across namespaces.
function loadProduct(req, res, next) {
  const product = getProduct(Number(req.params.id));
  if (!product) return res.status(404).json({ error: "product not found" });
  req.product = product;
  next();
}

module.exports = { listProducts, getProduct, toCustomerView, toAdminView, loadProduct };

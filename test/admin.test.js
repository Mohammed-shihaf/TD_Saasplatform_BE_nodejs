"use strict";
const request = require("supertest");
const { expect } = require("chai");
const app = require("../src/app");

describe("GET /api/admin/products", () => {
  it("returns products with internal fields", async () => {
    const res = await request(app).get("/api/admin/products");
    expect(res.body.products[0]).to.have.property("internalCost");
    expect(res.body.products[0]).to.have.property("margin");
  });
});

describe("GET /api/admin/products/:id", () => {
  it("returns a single admin-view product", async () => {
    const res = await request(app).get("/api/admin/products/1");
    expect(res.body.internalCost).to.equal(2.5);
  });
});

describe("GET /api/admin/metrics", () => {
  it("returns aggregate product metrics", async () => {
    const res = await request(app).get("/api/admin/metrics");
    expect(res.body.productCount).to.equal(3);
    expect(res.body.averageMargin).to.be.a("number");
  });
});

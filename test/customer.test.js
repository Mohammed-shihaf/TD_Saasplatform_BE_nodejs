"use strict";
const request = require("supertest");
const { expect } = require("chai");
const app = require("../src/app");

describe("GET /api/customer/products", () => {
  it("returns products without internal fields", async () => {
    const res = await request(app).get("/api/customer/products");
    expect(res.status).to.equal(200);
    expect(res.body.products).to.have.lengthOf(3);
    expect(res.body.products[0]).to.not.have.property("internalCost");
  });
});

describe("GET /api/customer/products/:id", () => {
  it("returns a single customer-view product", async () => {
    const res = await request(app).get("/api/customer/products/2");
    expect(res.body.name).to.equal("Pro Plan");
    expect(res.body).to.not.have.property("margin");
  });

  it("404s for an unknown product", async () => {
    const res = await request(app).get("/api/customer/products/999");
    expect(res.status).to.equal(404);
  });
});

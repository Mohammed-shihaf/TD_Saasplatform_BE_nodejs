"use strict";
const express = require("express");
const customerRouter = require("./routes/customer");
const adminRouter = require("./routes/admin");

const app = express();
app.use(express.json());

// Multi-Product SaaS Platform: one backend, two API namespaces.
// /api/customer/* is public. /api/admin/* is internal (extra fields).
app.use("/api/customer", customerRouter);
app.use("/api/admin", adminRouter);
app.get("/health", (req, res) => res.json({ status: "ok" }));

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`saasplatform-backend-nodejs listening on ${port}`));
}
module.exports = app;

const express = require("express");
const pool = require("./config/db");
const productRoutes = require("./routes/productroutes");

const app = express();

// Middleware
app.use(express.json());

// Root route – DB test
app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({
      message: "DB connected",
      time: result.rows[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB connection failed" });
  }
});

// Product routes
app.use("/products", productRoutes);

module.exports = app;

require("dotenv").config();

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

require("./Models/db");

const AuthRouter = require("./Routes/AuthRouter");
const ProductRouter = require("./Routes/ProductRouter");

const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("Backend Running Successfully 🚀");
});

app.get("/ping", (req, res) => {
  res.send("PONG");
});

// Routes
app.use("/auth", AuthRouter);
app.use("/products", ProductRouter);

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});

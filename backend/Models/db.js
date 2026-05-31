const mongoose = require("mongoose");

const mongo_url = process.env.MONGO_URI;

console.log("Mongo URI:", mongo_url);

mongoose
  .connect(mongo_url)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err.message);
  });

module.exports = mongoose;

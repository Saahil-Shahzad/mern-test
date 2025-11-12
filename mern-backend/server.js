const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/mernlab", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Test Route
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

// defining the new API route '/api/users'
app.get("/api/users", (req, res) => {
  // sample data (we would typically pull this from a database)
  const users = [
    { id: 1, name: "Saahil" },
    { id: 2, name: "Shahzad" },
  ];

  // sending the users array as a JSON response
  res.json(users);
});

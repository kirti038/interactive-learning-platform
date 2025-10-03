const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config(); // loads variables from .env file
const app = express();

// Middleware
app.use(cors()); // allows cross-origin requests
app.use(express.json()); // parses incoming JSON data

// DB connect
connectDB(); // your MongoDB connection function

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/content", require("./routes/contentRoutes"));


// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

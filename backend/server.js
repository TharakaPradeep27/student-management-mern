require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: [
    process.env.CLIENT_URL,
    "http://localhost:5173"
  ].filter(Boolean)
}));

app.use(express.json());

// Main route
app.get("/", (req, res) => {
  res.send("Student Management Backend is Running!");
});

// Student routes
app.use("/api/students", studentRoutes);
// Authentication routes
app.use("/api/auth", authRoutes);

// Start server after database connection
async function startServer() {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
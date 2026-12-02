
const express = require("express");

const app = express();

const PORT = 5000;

console.log("Starting Express server...");

app.get("/", (req, res) => {
  res.send("Student Management Backend is Running!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

const express = require("express");
const app = express();
const PORT = 3000;

// middleware dasar (untuk JSON body)
app.use(express.json());

// route root
app.get("/", (req, res) => {
  res.send("Hello from Express 👋");
});

// health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

// start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

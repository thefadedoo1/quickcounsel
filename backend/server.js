require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");

const connectDB = require("./config/db");
const socketHandler = require("./socket");

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// DB
connectDB();

// Routes
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/experts", require("./routes/expert.routes"));
app.use("/api/appointments", require("./routes/appointment.routes"));
app.use("/api/wallet", require("./routes/wallet.routes"));

// Socket
socketHandler(server);

// Start
const PORT = process.env.PORT || 5000;
server.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);

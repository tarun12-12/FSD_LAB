const express = require("express");
const app = express();

const inventoryRoutes = require("./routes/inventoryRoutes");
const logger = require("./middleware/logger");

// Middleware
app.use(express.json());   // Parse JSON
app.use(logger);           // Custom middleware

// Routes
app.use("/api/inventory", inventoryRoutes);

// Server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
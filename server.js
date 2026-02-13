// Load environment variables from .env file
const dotenv = require("dotenv");
dotenv.config();
const quotesRoutes = require("./routes/quotesRoutes");

// Import Express
const express = require("express");

// Create an Express application
const app = express();

// Get PORT from environment variables, or use 5001 as fallback
const PORT = process.env.PORT || 5001;

// Middleware to parse JSON request bodies
app.use(express.json());

app.use("/api/quotes", quotesRoutes);

// Test route to check if the server is running
app.get("/", (req, res) => {
	res.send("Quotes Learning API is running!");
});

// Start the server
app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});

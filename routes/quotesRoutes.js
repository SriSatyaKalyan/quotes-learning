const express = require("express");
const router = express.Router();

const {
	getAllQuotes,
	getRandomQuote,
	getSpecificQuote,
	createQuote,
	deleteQuote,
} = require("../controllers/quotesController");

// Define routes
router.get("/", getAllQuotes);

router.get("/random", getRandomQuote);

router.get("/:id", getSpecificQuote);

router.post("/", createQuote);

router.delete("/:id", deleteQuote);

module.exports = router;

// Import Quotes data
const quotes = require("../data/quotes.json");
const fs = require("fs");
const path = require("path");

let nextId = quotes.length + 1;
const getLastId = () => {
	const lastQuote = quotes[quotes.length - 1];
	return parseInt(lastQuote.id);
};

// GET /api/quotes - Retrieve all quotes
const getAllQuotes = (req, res) => {
	res.status(200).json({
		success: true,
		count: quotes.length,
		data: quotes,
	});
};

const getRandomQuote = (req, res) => {
	res.status(200).json({
		success: true,
		data: quotes[Math.floor(Math.random() * quotes.length)],
	});
};

const getSpecificQuote = (req, res) => {
	const reqId = parseInt(req.params.id);
	if (reqId < 1 || reqId > getLastId()) {
		return res.status(400).json({
			success: false,
			error: "Invalid quote ID",
		});
	}
	const quote = quotes.find((q) => parseInt(q.id) === reqId);

	res.status(200).json({
		success: true,
		data: quote,
	});
};

const createQuote = (req, res) => {
	const { text, author, category } = req.body;

	if (!text || !author || !category) {
		return res.status(400).json({
			success: false,
			error: "Missing required fields: text, author, category",
		});
	}

	const newQuote = {
		id: String(getLastId() + 1),
		text,
		author,
		category,
	};

	quotes.push(newQuote);
	fs.writeFileSync(
		path.join(__dirname, "../data/quotes.json"),
		JSON.stringify(quotes, null, 2),
	);

	res.status(201).json({
		success: true,
		data: newQuote,
	});
};

const deleteQuote = (req, res) => {
	const reqId = parseInt(req.params.id);

	if (!quotes || quotes.length === 0 || reqId < 1 || reqId > getLastId()) {
		return res.status(400).json({
			success: false,
			error: "Invalid quote ID",
		});
	}

	const quoteIndex = quotes.findIndex((q) => parseInt(q.id) === reqId);
	if (quoteIndex === -1) {
		return res.status(400).json({
			success: false,
			error: "This quote does not exist",
		});
	}

	quotes.splice(quoteIndex, 1);
	fs.writeFileSync(
		path.join(__dirname, "../data/quotes.json"),
		JSON.stringify(quotes, null, 2),
	);

	res.status(202).json({
		success: true,
		data: quotes,
	});
};

module.exports = {
	getAllQuotes,
	getRandomQuote,
	createQuote,
	getSpecificQuote,
	deleteQuote,
};

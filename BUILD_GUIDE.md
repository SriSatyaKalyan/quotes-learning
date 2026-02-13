# Node.js + Express REST API - Build Guide

A step-by-step guide to build a basic REST API framework from scratch with Node.js and Express.

## Overview

You'll be creating a simple API with:

- ✅ Basic item management (GET, POST, PUT, DELETE)
- ✅ Request logging
- ✅ Hot-reload development (nodemon)
- ✅ Port 5000
- ✅ Clean, expandable structure

**Estimated time:** 15-20 minutes  
**Prerequisites:** Node.js and npm installed

---

## Step 1: Initialize Project

### 1.1 Create Project Directory

```bash
mkdir my-api
cd my-api
```

### 1.2 Initialize npm

```bash
npm init -y
```

This creates `package.json`.

---

## Step 2: Install Dependencies

### 2.1 Add Dependencies

```bash
npm install express dotenv
```

### 2.2 Add Dev Dependencies

```bash
npm install --save-dev nodemon
```

### 2.3 Update npm Scripts

Edit `package.json` and replace the `"scripts"` section:

```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

---

## Step 3: Create Environment Configuration

### 3.1 Create `.env` File

```bash
touch .env
```

Add to `.env`:

```
PORT=5000
NODE_ENV=development
```

### 3.2 Create `.env.example`

```bash
touch .env.example
```

Add to `.env.example`:

```
PORT=5000
NODE_ENV=development
```

---

## Step 4: Create Project Folders

```bash
mkdir routes
mkdir middleware
```

This creates:

- `routes/` - API route files
- `middleware/` - Custom middleware

---

## Step 5: Create Middleware

### 5.1 Create Request Logger

Create `middleware/logger.js`:

```javascript
const logger = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
};

module.exports = logger;
```

---

## Step 6: Create Routes

### 6.1 Create Items Route

Create `routes/items.js`:

```javascript
const express = require('express');
const router = express.Router();

// In-memory storage
let items = [
  { id: 1, title: 'Buy groceries', description: 'Milk, eggs, bread' },
  { id: 2, title: 'Fix the fence', description: 'Repair the back fence' }
];

let nextId = 3;

// GET all items
router.get('/', (req, res) => {
  res.json(items);
});

// GET a specific item
router.get('/:id', (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  res.json(item);
});

// POST create new item
router.post('/', (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const newItem = {
    id: nextId++,
    title,
    description: description || ''
  };

  items.push(newItem);
  res.status(201).json(newItem);
});

// PUT update an item
router.put('/:id', (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }

  if (req.body.title) item.title = req.body.title;
  if (req.body.description) item.description = req.body.description;

  res.json(item);
});

// DELETE an item
router.delete('/:id', (req, res) => {
  const index = items.findIndex(i => i.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }

  const deletedItem = items.splice(index, 1);
  res.json(deletedItem[0]);
});

module.exports = router;
```

---

## Step 7: Create Main Server File

Create `server.js`:

```javascript
require('dotenv').config();
const express = require('express');
const logger = require('./middleware/logger');
const itemRoutes = require('./routes/items');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger); // Request logging

// Routes
app.use('/api/items', itemRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
  console.log(`📝 Try: http://localhost:${PORT}/api/items`);
});

module.exports = app;
```

---

## Step 8: Create `.gitignore`

Create `.gitignore`:

```
node_modules/
.env
.DS_Store
*.log
.vscode/
```

---

## Step 9: Run Your Server

### Development (with auto-reload)

```bash
npm run dev
```

### Production

```bash
npm start
```

You should see:

```
✅ Server running at http://localhost:5000
📝 Try: http://localhost:5000/api/items
```

---

## Step 10: Test Your API

### Test with curl

**GET all items:**

```bash
curl http://localhost:5000/api/items
```

**GET specific item:**

```bash
curl http://localhost:5000/api/items/1
```

**CREATE new item:**

```bash
curl -X POST http://localhost:5000/api/items \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy milk","description":"2% milk"}'
```

**UPDATE item:**

```bash
curl -X PUT http://localhost:5000/api/items/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy organic milk"}'
```

**DELETE item:**

```bash
curl -X DELETE http://localhost:5000/api/items/1
```

---

## Final Structure

```
my-api/
├── server.js              # Main server
├── package.json           # Dependencies
├── .env                   # Environment variables (local)
├── .env.example          # Example env (for repo)
├── .gitignore            # Git ignore
├── routes/
│   └── items.js          # Items endpoints
└── middleware/
    └── logger.js         # Request logger
```

---

## Next Steps (When Ready)

- [ ] Add more resources (users, posts, etc.)
- [ ] Add database (MongoDB, PostgreSQL, etc.)
- [ ] Add input validation (joi, express-validator)
- [ ] Add authentication (JWT, sessions)
- [ ] Add API documentation (Swagger/OpenAPI)
- [ ] Add tests (Jest, Supertest)
- [ ] Add rate limiting
- [ ] Add CORS if needed

---

## Troubleshooting

**Port already in use:**

```bash
# Change PORT in .env to 5001 or higher
```

**nodemon not found:**

```bash
npm install --save-dev nodemon
```

**Module not found errors:**

```bash
npm install
```

---

## Commands Reference

```bash
npm install              # Install dependencies
npm run dev              # Start with hot-reload
npm start                # Start production
npm ls                   # List installed packages
```

---

**Happy coding! 🚀**

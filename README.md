# Express REST API Framework

A basic REST API framework built with Node.js and Express. This framework provides a solid foundation for building RESTful APIs with proper structure and best practices.

## Features

- **Express.js** - Fast and minimalist web framework
- **Middleware** - JSON and URL-encoded body parsing
- **Error Handling** - Centralized error handling middleware
- **Route Organization** - Modular route structure
- **Environment Configuration** - Using dotenv for environment variables
- **Development Tools** - Nodemon for hot-reloading during development

## Project Structure

```
.
├── server.js          # Main server entry point
├── routes/
│   ├── users.js       # User resource endpoints
│   └── items.js       # Item resource endpoints
├── .env.example       # Example environment variables
├── .gitignore         # Git ignore rules
├── package.json       # Project dependencies
└── README.md          # This file
```

## Installation

1. Install dependencies:

```bash
npm install
```

1. Create a `.env` file from the example:

```bash
cp .env.example .env
```

1. (Optional) Adjust environment variables in `.env` as needed

## Usage

### Development

Run the server with hot-reloading:

```bash
npm run dev
```

### Production

Start the server:

```bash
npm start
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Health Check

- **GET** `/health` - Check if server is running

### Users Resource

- **GET** `/api/users` - Get all users
- **GET** `/api/users/:id` - Get a specific user
- **POST** `/api/users` - Create a new user
- **PUT** `/api/users/:id` - Update a user
- **DELETE** `/api/users/:id` - Delete a user

### Items Resource

- **GET** `/api/items` - Get all items
- **GET** `/api/items/:id` - Get a specific item
- **POST** `/api/items` - Create a new item
- **PUT** `/api/items/:id` - Update an item
- **DELETE** `/api/items/:id` - Delete an item

## Example Requests

### Create a User

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice Johnson", "email": "alice@example.com"}'
```

### Create an Item

```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"title": "New Task", "description": "Task description"}'
```

### Get All Users

```bash
curl http://localhost:3000/api/users
```

## Next Steps

- Replace in-memory storage with a database (MongoDB, PostgreSQL, etc.)
- Add input validation using a library like `joi` or `express-validator`
- Implement authentication and authorization
- Add API documentation using Swagger/OpenAPI
- Write unit and integration tests
- Add logging using a library like `winston` or `pino`
- Implement rate limiting

## Dependencies

- **express** - Web framework
- **dotenv** - Environment variable management

## Dev Dependencies

- **nodemon** - Auto-restart server during development

## License

MIT

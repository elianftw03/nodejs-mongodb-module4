# NodeJS & MongoDB Project (HackerU Module 4)

This is my backend project for the HackerU full-stack bootcamp (Node.js + MongoDB).

It is a REST API built with Express and MongoDB (Mongoose) that includes:

- Users (register, login, roles)
- Cards (CRUD operations + likes + my-cards)
- JWT authentication
- Joi validation
- bcrypt password hashing
- CORS allowlist
- Request logging with morgan

The project was tested using Postman.

## Tech Stack

- Node.js
- Express
- MongoDB (Local + Atlas)
- Mongoose
- dotenv
- cors
- morgan
- joi
- bcryptjs
- jsonwebtoken

## Installation

Install dependencies:

npm install

## Environment Variables

Create a `.env` file in the root folder (do not commit it).

Example:

NODE_ENV=development
PORT=8181
MONGO_LOCAL_URI=mongodb://127.0.0.1:27017/nodeJSandMongoDB2_0
MONGO_ATLAS_URI=mongodb+srv://<user>:<password>@<cluster>/<db>?retryWrites=true&w=majority
JWT_SECRET=change_this_to_a_long_random_string
CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000

## Running the Server

Start the development server:

npm run dev

If everything is configured correctly, you should see:

- MongoDB connected
- Server running on 8181

Health check endpoint:

GET http://localhost:8181/

Response:
{ "status": "ok" }

## Seed Data

The project includes a seed script that creates:

- 3 users (regular, business, admin)
- 3 cards (owned by the business user)

Run:

npm run seed

Seeded users:

regular@test.com / 123456
business@test.com / 123456
admin@test.com / 123456

Note:
If users or cards were already created manually before running the seed script, you may see additional entries in the database.

## Authentication

Login returns a JWT token.

Protected routes require this header:

Authorization: Bearer <token>

The token payload contains:

- \_id
- isBusiness
- isAdmin

## API Endpoints

### Users

POST /users
Register a new user (public)

POST /users/login
Login user (public) → returns token

GET /users
Get all users (admin only)

GET /users/:id
Get user by ID (self or admin)

PUT /users/:id
Update user (self only)

PATCH /users/:id
Update isBusiness status (self only)

DELETE /users/:id
Delete user (self or admin)

### Cards

GET /cards
Get all cards (public)

GET /cards/my-cards
Get cards created by logged-in user (protected)

GET /cards/:id
Get card by ID (public)

POST /cards
Create new card (business user only)

PUT /cards/:id
Update card (creator only)

PATCH /cards/:id
Like / Unlike card (toggle, protected)

DELETE /cards/:id
Delete card (creator or admin)

## Project Structure (Simplified)

config/
middleware/
models/
routes/
services/
validation/
seed/
app.js

## Notes

- Passwords are hashed using bcrypt before being stored.
- All input is validated with Joi before saving to the database.
- Role-based access is enforced using JWT and custom middleware.
- CORS is restricted using an allowlist from environment variables.
- Logging is handled using morgan.

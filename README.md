# FullStack Backend Server

A Node.js backend server built with Express.js and MongoDB for a full-stack application.

## Description

This project provides a robust backend API for user authentication and post management. It includes user registration, login, logout, and CRUD operations for posts.

## Features

- User authentication (register, login, logout)
- Post management (create, read, update, delete)
- Password hashing with bcrypt
- MongoDB database integration
- Express.js middleware for JSON parsing
- Environment variable configuration

## Tech Stack

- **Node.js**: JavaScript runtime
- **Express.js**: Web framework for Node.js
- **MongoDB**: NoSQL database
- **Mongoose**: ODM for MongoDB
- **bcrypt**: Password hashing
- **dotenv**: Environment variable management

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/SantoshGurjar/FullStack.git
   cd FullStack
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your environment variables:
   ```
   PORT=4000
   MONGODB_URI=your_mongodb_connection_string
   ```

4. Start the server:
   ```bash
   npm run dev  # For development with nodemon
   # or
   npm start    # For production
   ```

## Usage

The server will run on `http://localhost:4000` (or the port specified in `.env`).

### API Endpoints

#### User Routes
- `POST /api/v1/users/register` - Register a new user
  - Body: `{ "username": "string", "password": "string", "email": "string" }`
- `POST /api/v1/users/login` - Login user
  - Body: `{ "email": "string", "password": "string" }`
- `POST /api/v1/users/logout` - Logout user

#### Post Routes
- `POST /api/v1/posts/create` - Create a new post
- `GET /api/v1/posts/getPosts` - Get all posts
- `PATCH /api/v1/posts/update/:id` - Update a post by ID
- `DELETE /api/v1/posts/delete/:id` - Delete a post by ID

## Project Structure

```
Backend/
├── src/
│   ├── app.js              # Express app setup
│   ├── index.js            # Server entry point
│   ├── config/
│   │   ├── database.js     # MongoDB connection
│   │   └── constants.js    # Constants
│   ├── controllers/
│   │   ├── user.controller.js  # User logic
│   │   └── post.controller.js  # Post logic
│   ├── models/
│   │   ├── user.model.js   # User schema
│   │   └── post.model.js   # Post schema
│   └── routes/
│       ├── user.route.js   # User routes
│       └── post.route.js   # Post routes
├── .env                    # Environment variables
├── package.json            # Dependencies and scripts
└── README.md               # This file
```

## Environment Variables

- `PORT`: Server port (default: 8000)
- `MONGODB_URI`: MongoDB connection string

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Author

Santosh
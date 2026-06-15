# PostgreSQL CRUD Backend Boilerplate

A Node.js and Express-based REST API boilerplate for building CRUD operations with PostgreSQL. This project follows best practices with separation of concerns (MVC architecture) and includes error handling, middleware setup, and database configuration.

## 📋 Features

- **Express.js** - Fast and minimal web framework
- **PostgreSQL** - Reliable relational database
- **CORS** - Cross-Origin Resource Sharing enabled
- **Error Handling** - Centralized error handler middleware
- **Environment Variables** - Secure configuration with dotenv
- **Auto Table Creation** - Users table created automatically on startup
- **Nodemon** - Automatic server restart during development
- **MVC Architecture** - Models, Controllers, and Routes separation

## 📁 Project Structure

```
postgreSQL-crud/
├── index.js                      # Main entry point
├── package.json                  # Dependencies and scripts
├── .env                          # Environment variables (not committed)
├── README.md                     # This file
└── src/
    ├── config/
    │   └── db.js                # PostgreSQL connection pool
    ├── controllers/
    │   └── userController.js    # Business logic for user endpoints
    ├── models/
    │   └── userModel.js         # Database service functions
    ├── routes/
    │   └── userRoutes.js        # API route definitions
    ├── middlewares/
    │   └── errorHandler.js      # Centralized error handling
    └── data/
        ├── createUserTable.js   # Table initialization
        └── data.sql            # SQL schema definition
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd postgreSQL-crud
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create a `.env` file** in the root directory
   ```env
   DB_USER=your_postgres_user
   DB_PASSWORD=your_postgres_password
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=your_database_name
   PORT=5000
   ```

4. **Create the database** (if not already created)
   ```bash
   createdb your_database_name
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   The server will start on `http://localhost:5000` and automatically create the `users` table.

## 📊 Database Schema

The `users` table is automatically created with the following structure:

```sql
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

| Column | Type | Description |
|--------|------|-------------|
| `id` | SERIAL | Primary key, auto-incremented |
| `name` | VARCHAR(100) | User's name (required) |
| `email` | VARCHAR(100) | User's email (required, unique) |
| `created_at` | TIMESTAMP | Timestamp of user creation |

## 🔌 API Endpoints

All endpoints are prefixed with `/api`

### Get All Users
```http
GET /api/user
```
Returns a list of all users.

**Response:**
```json
{
  "status": 200,
  "message": "Users retrieved successfully",
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "created_at": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Get User by ID
```http
GET /api/user/:id
```
Returns a specific user by ID.

**Example:** `GET /api/user/1`

**Response:**
```json
{
  "status": 200,
  "message": "User retrieved successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2024-01-15T10:30:00Z"
  }
}
```

### Create User
```http
POST /api/user
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane@example.com"
}
```

**Response:**
```json
{
  "status": 201,
  "message": "User created successfully",
  "data": {
    "id": 2,
    "name": "Jane Smith",
    "email": "jane@example.com",
    "created_at": "2024-01-15T11:45:00Z"
  }
}
```

### Update User
```http
PUT /api/user/:id
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane.doe@example.com"
}
```

**Example:** `PUT /api/user/1`

**Response:**
```json
{
  "status": 200,
  "message": "User updated successfully",
  "data": {
    "id": 1,
    "name": "Jane Doe",
    "email": "jane.doe@example.com",
    "created_at": "2024-01-15T10:30:00Z"
  }
}
```

### Delete User
```http
DELETE /api/user/:id
```

**Example:** `DELETE /api/user/1`

**Response:**
```json
{
  "status": 200,
  "message": "User deleted successfully",
  "data": {
    "id": 1,
    "name": "Jane Doe",
    "email": "jane.doe@example.com",
    "created_at": "2024-01-15T10:30:00Z"
  }
}
```

## 🛠️ Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Run tests (not yet implemented)
npm test
```

## 📝 Code Architecture

### Controllers (`src/controllers/userController.js`)
- Handles HTTP requests and responses
- Calls service layer functions
- Uses centralized error handling

### Models (`src/models/userModel.js`)
- Contains database service functions
- Pure data access layer
- Returns data without HTTP context

### Routes (`src/routes/userRoutes.js`)
- Defines API endpoints
- Maps HTTP methods to controller functions

### Middleware (`src/middlewares/errorHandler.js`)
- Centralized error handling
- Catches and formats all errors
- Returns consistent error responses

### Database (`src/config/db.js`)
- PostgreSQL connection pool
- Singleton pattern for connection management

## 🐛 Troubleshooting

### Connection Refused Error
- Ensure PostgreSQL is running
- Verify DB credentials in `.env` file
- Check if the database exists

### UNIQUE constraint failed for email
- Email already exists in the database
- Use a different email address or update the existing user

### JSON Parse Error in POST/PUT requests
- Ensure your JSON is valid (no trailing commas)
- Set `Content-Type: application/json` header
- Check request body format

### Port Already in Use
- Change the `PORT` in `.env` file
- Or kill the process using the port:
  ```bash
  # On Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  ```

## 📦 Dependencies

- **express** - Web framework
- **pg** - PostgreSQL client
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variable management
- **joi** - Data validation
- **nodemon** - Development server with auto-reload

## 🔐 Security Considerations

- Store sensitive data in `.env` (never commit to version control)
- Add input validation using Joi before processing
- Implement rate limiting for production
- Use HTTPS in production
- Add authentication/authorization as needed

## 📚 Next Steps

1. Add input validation using Joi schema
2. Implement authentication (JWT)
3. Add request/response logging
4. Set up API documentation (Swagger)
5. Add database migrations
6. Implement pagination for list endpoints
7. Add unit and integration tests

## 📄 License

ISC

## 👤 Author

Mukesh R

---

**Happy coding!** 🎉

# Session Cookie Authentication API

A simple RESTful API built with Node.js, Express, MongoDB, and Mongoose that provides user authentication using session cookies.

## Features

- User registration with password hashing (bcrypt)
- User login/logout with session management
- Session persistence using MongoDB store
- Cookie-based authentication
- Protected routes
- RESTful API endpoints

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **express-session** - Session middleware
- **connect-mongo** - MongoDB session store
- **bcrypt** - Password hashing
- **dotenv** - Environment variables

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd session-cookie-test
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
MONGO_URI=mongodb://localhost:27017/session_auth
SESSION_SECRET=your-super-secret-key-here
PORT=3000
```

4. Start MongoDB service (if running locally)

5. Run the application:
```bash
node app.js
```

The server will start on `http://localhost:3000`

## API Endpoints

### Authentication Routes

All authentication routes are prefixed with `/api/auth`

#### Register a new user
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "testuser",
  "password": "testpassword"
}
```

**Response:**
```json
{
  "message": "User registered"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "testuser",
  "password": "testpassword"
}
```

**Response:**
```json
{
  "message": "Logged in"
}
```

#### Logout
```http
POST /api/auth/logout
```

**Response:**
```json
{
  "message": "Logged out"
}
```

#### Check current user session
```http
GET /api/auth/me
```

**Response (if logged in):**
```json
{
  "user": {
    "_id": "user_id",
    "username": "testuser"
  }
}
```

**Response (if not logged in):**
```json
{
  "message": "Not logged in"
}
```

## Testing with Postman

1. **Register a user:**
   - Method: POST
   - URL: `http://localhost:3000/api/auth/register`
   - Body: JSON with username and password

2. **Login:**
   - Method: POST
   - URL: `http://localhost:3000/api/auth/login`
   - Body: JSON with username and password
   - **Important:** Make sure to enable "Send cookies" in Postman settings

3. **Check session:**
   - Method: GET
   - URL: `http://localhost:3000/api/auth/me`
   - The session cookie will be automatically sent

4. **Logout:**
   - Method: POST
   - URL: `http://localhost:3000/api/auth/logout`

## Project Structure

```
session-cookie-test/
├── models/
│   └── User.js          # User schema with password hashing
├── routes/
│   └── auth.js          # Authentication routes
├── app.js               # Main application file
├── package.json         # Dependencies and scripts
├── .env                 # Environment variables (create this)
└── README.md           # This file
```

## How It Works

1. **Registration:** User provides username and password. Password is hashed using bcrypt before storing in MongoDB.

2. **Login:** User credentials are verified. If valid, a session is created and stored in MongoDB. A session cookie is sent to the client.

3. **Session Management:** express-session middleware manages sessions using connect-mongo to store session data in MongoDB.

4. **Authentication:** Protected routes check for valid session cookies to authenticate users.

5. **Logout:** Session is destroyed and cookie is cleared.

## Security Features

- Passwords are hashed using bcrypt with salt rounds of 10
- Session secrets should be kept secure (use environment variables)
- Session cookies have expiration time (1 hour by default)
- Sessions are stored server-side in MongoDB

## Environment Variables

- `MONGO_URI`: MongoDB connection string
- `SESSION_SECRET`: Secret key for session encryption
- `PORT`: Server port (default: 3000)

## Troubleshooting

### Common Issues

1. **"Cannot find module 'bcrypt'" error:**
   ```bash
   npm install bcrypt
   ```

2. **"Invalid credentials" during login:**
   - Make sure you're using the correct username/password
   - If you have old test users, delete them and re-register (due to password hashing changes)

3. **Session not persisting:**
   - Ensure cookies are enabled in your client
   - In Postman, enable "Send cookies" in settings
   - Check that MongoDB is running and accessible

4. **MongoDB connection issues:**
   - Verify MongoDB is running
   - Check the MONGO_URI in your .env file
   - Ensure database permissions are correct

## License

This project is for educational purposes.

## Contributing

Feel free to submit issues and enhancement requests!
# ChatBuzz Server - Backend API

This is the backend server for ChatBuzz, a Node.js/Express API that handles authentication, user management, and chat functionality.

## 🚀 Technologies Used

- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database with Mongoose ODM
- **JWT** - JSON Web Token for authentication
- **Bcrypt** - Password hashing and security
- **Cloudinary** - Cloud-based image storage
- **Multer** - File upload middleware
- **CORS** - Cross-origin resource sharing
- **Cookie Parser** - Parse HTTP request cookies
- **Morgan** - HTTP request logger
- **Dotenv** - Environment variable management

## 📁 Project Structure

```
src/
├── config/              # Configuration files
│   ├── db.js           # MongoDB connection setup
│   └── cloudinary.js   # Cloudinary configuration
├── controller/         # Route controllers
│   ├── authController.js    # Authentication logic
│   ├── userController.js    # User management
│   └── adminController.js   # Admin functionality
├── model/              # Database models
│   ├── userModel.js    # User schema and model
│   └── messageModel.js # Message schema and model
├── router/             # API route definitions
│   ├── authRouter.js   # Authentication routes
│   ├── userRouter.js   # User routes
│   └── adminRouter.js  # Admin routes
├── middleware/         # Custom middleware
│   └── authMiddleware.js    # JWT authentication middleware
├── utils/              # Utility functions
│   └── auth.js         # Authentication utilities
└── seeder/             # Database seeding scripts
```

## 🛠️ Setup and Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Cloudinary account for image storage
- npm or yarn package manager

### Installation Steps

1. **Navigate to the server directory**
```bash
cd Server
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Configuration**
Create a `.env` file in the Server directory with the following variables:
```env
# Server Configuration
PORT=4500
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/chatbuzz
# Or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/chatbuzz

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Google OAuth (optional)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# CORS Origins
CLIENT_URL=http://localhost:5173
```

4. **Start the development server**
```bash
npm run dev
```

The server will be available at `http://localhost:4500`

## 📜 Available Scripts

- **`npm run dev`** - Start development server with nodemon (auto-restart)
- **`npm test`** - Run tests (to be implemented)
- **`npm start`** - Start production server

## 🔗 API Endpoints

### Authentication Routes (`/auth`)
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `POST /auth/google` - Google OAuth authentication
- `GET /auth/verify` - Verify JWT token

### User Routes (`/user`)
- `GET /user/profile` - Get user profile
- `PUT /user/profile` - Update user profile
- `POST /user/upload-avatar` - Upload profile picture
- `GET /user/search` - Search users
- `DELETE /user/account` - Delete user account

### Admin Routes (`/admin`) (if implemented)
- `GET /admin/users` - Get all users
- `DELETE /admin/user/:id` - Delete user by ID
- `PUT /admin/user/:id` - Update user by ID

## 🗃️ Database Models

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  avatar: String (cloudinary URL),
  googleId: String (optional),
  isOnline: Boolean,
  lastSeen: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Message Model
```javascript
{
  sender: ObjectId (ref: User),
  receiver: ObjectId (ref: User),
  content: String,
  messageType: String (text/image/file),
  timestamp: Date,
  isRead: Boolean,
  isEdited: Boolean
}
```

## 🔐 Security Features

- **Password Hashing** - Bcrypt with salt rounds
- **JWT Authentication** - Secure token-based auth
- **CORS Protection** - Configured for specific origins
- **Input Validation** - Request data validation
- **Cookie Security** - HTTP-only cookies for tokens
- **Error Handling** - Centralized error middleware

## 🌐 CORS Configuration

The server is configured to accept requests from:
- `http://localhost:5173` (Vite dev server)
- `http://localhost:5174` (Alternative port)

Credentials are enabled for cookie-based authentication.

## 📝 Middleware

### Authentication Middleware
- Verifies JWT tokens from cookies
- Protects private routes
- Adds user information to request object

### Logger Middleware
- Morgan for HTTP request logging
- Development-friendly log format

### Error Handling Middleware
- Centralized error processing
- Consistent error response format
- Status code management

## ☁️ Cloud Services

### Cloudinary Integration
- Image upload and storage
- Automatic image optimization
- URL-based image delivery
- Connection verification on startup

### MongoDB Connection
- Mongoose ODM for object modeling
- Connection error handling
- Database connection logging

## 🚀 Deployment Considerations

### Environment Variables
- Ensure all required environment variables are set
- Use strong JWT secrets in production
- Configure CORS for production domains

### Database
- Use MongoDB Atlas for production
- Set up proper database indexes
- Configure connection pooling

### Security
- Enable HTTPS in production
- Set secure cookie flags
- Configure rate limiting
- Add request validation

## 🤝 Contributing

When contributing to the backend:
1. Follow RESTful API conventions
2. Add proper error handling
3. Write clear controller functions
4. Use async/await for asynchronous operations
5. Add input validation for all endpoints
6. Update this README for new endpoints

## 📄 License

This project is part of the ChatBuzz application licensed under ISC License.

## 👨‍💻 Author

**Lovelesh Rathore**

---

For more information about the complete application, see the main project README.

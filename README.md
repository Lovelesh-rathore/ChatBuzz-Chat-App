# ChatBuzz - Modern Chat Application

A full-stack real-time chat application built with React and Node.js, featuring user authentication, Google OAuth integration, and modern UI/UX design.

![ChatBuzz](https://img.shields.io/badge/ChatBuzz-Chat%20App-blue)
![React](https://img.shields.io/badge/React-19.1.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-green)

## 🚀 Features

- **Real-time Messaging**: Instant chat functionality
- **User Authentication**: Secure login/registration system
- **Google OAuth**: Quick sign-in with Google account
- **Profile Management**: User profile customization
- **Responsive Design**: Mobile-friendly interface
- **Modern UI**: Built with TailwindCSS and DaisyUI
- **Cloud Storage**: Image uploads via Cloudinary
- **Secure**: JWT-based authentication with bcrypt password hashing

## 🛠️ Tech Stack

### Frontend
- **React 19.1.0** - Modern React with latest features
- **Vite** - Fast build tool and development server
- **TailwindCSS** - Utility-first CSS framework
- **DaisyUI** - Component library for TailwindCSS
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Beautiful notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Token authentication
- **Bcrypt** - Password hashing
- **Cloudinary** - Image cloud storage
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
ChatBuzz/
├── Client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── contexts/      # React context providers
│   │   ├── config/        # Configuration files
│   │   └── assets/        # Static assets
│   ├── public/            # Public assets
│   └── package.json       # Frontend dependencies
│
├── Server/                # Backend Node.js application
│   ├── src/
│   │   ├── controller/    # Route controllers
│   │   ├── model/         # Database models
│   │   ├── router/        # API routes
│   │   ├── middleware/    # Custom middleware
│   │   ├── config/        # Database and service configs
│   │   └── utils/         # Utility functions
│   └── package.json       # Backend dependencies
│
└── README.md              # Project documentation
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Cloudinary account (for image uploads)
- Google OAuth credentials (optional)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Lovelesh-rathore/ChatBuzz-Chat-App.git
cd ChatBuzz-Chat-App
```

2. **Install Backend Dependencies**
```bash
cd Server
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../Client
npm install
```

4. **Environment Setup**

Create `.env` file in the Server directory:
```env
PORT=4500
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

5. **Start the Application**

Start the backend server:
```bash
cd Server
npm run dev
```

Start the frontend development server:
```bash
cd Client
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:4500

## 📱 Pages & Features

- **Home Page**: Landing page with hero section and features
- **Authentication**: Login and registration pages
- **Chat Interface**: Real-time messaging interface
- **Profile Page**: User profile management
- **About Page**: Information about the application

## 🔧 Available Scripts

### Frontend (Client)
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend (Server)
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (not implemented yet)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Lovelesh Rathore**
- GitHub: [@Lovelesh-rathore](https://github.com/Lovelesh-rathore)

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first approach
- MongoDB for the flexible database solution
- Cloudinary for image management
- All open-source contributors

---

**Happy Chatting! 💬**

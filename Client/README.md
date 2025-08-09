# ChatBuzz Client - Frontend React Application

This is the frontend client for ChatBuzz, a modern real-time chat application built with React and Vite.

## 🚀 Technologies Used

- **React 19.1.0** - Latest React with modern features
- **Vite** - Fast build tool and development server
- **TailwindCSS** - Utility-first CSS framework
- **DaisyUI** - Beautiful component library for TailwindCSS
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API requests
- **React Hot Toast** - Elegant notifications
- **React Icons** - Popular icon library
- **JWT Decode** - JWT token decoding
- **Google Auth Library** - Google OAuth integration

## 📁 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Navbar.jsx      # Navigation bar component
│   ├── Chatting.jsx    # Chat interface component
│   └── home/           # Home page components
│       ├── HeroSection.jsx
│       ├── FooterSection.jsx
│       ├── ReviewsSection.jsx
│       └── ServicesSection.jsx
├── pages/              # Page components
│   ├── HomePage.jsx    # Landing page
│   ├── AboutPage.jsx   # About page
│   ├── LoginPage.jsx   # Login page
│   ├── RegisterPage.jsx # Registration page
│   ├── ChatPage.jsx    # Main chat interface
│   ├── ChatInterface.jsx
│   └── ProfilePage.jsx # User profile page
├── contexts/           # React context providers
│   ├── AuthContext.jsx # Authentication context
│   └── ThemeContext.jsx # Theme management
├── config/             # Configuration files
│   ├── api.jsx         # Axios configuration
│   └── googleAuth.jsx  # Google OAuth config
├── assets/             # Static assets
└── App.jsx             # Main application component
```

## 🛠️ Setup and Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Navigate to the client directory**
```bash
cd Client
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Configuration** (if needed)
Create a `.env` file in the Client directory for any environment variables:
```env
VITE_API_URL=http://localhost:4500
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

4. **Start the development server**
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📜 Available Scripts

- **`npm run dev`** - Start development server with hot reload
- **`npm run build`** - Build the application for production
- **`npm run preview`** - Preview the production build locally
- **`npm run lint`** - Run ESLint to check code quality

## 🎨 Styling

This project uses:
- **TailwindCSS** for utility-first styling
- **DaisyUI** for pre-built components
- Responsive design principles
- Modern CSS Grid and Flexbox layouts

## 🔗 API Integration

The client communicates with the backend server through:
- Base URL: `http://localhost:4500`
- Axios instance with credentials support
- JWT token-based authentication
- RESTful API endpoints

## 🚀 Key Features

- **Responsive Design** - Works on all device sizes
- **Real-time Chat** - Instant messaging interface
- **Authentication** - Login/Register with JWT
- **Google OAuth** - Quick sign-in with Google
- **Theme Support** - Light/dark theme switching
- **Hot Toast Notifications** - User-friendly alerts
- **Modern UI/UX** - Clean and intuitive interface

## 🔧 Build Configuration

The project uses Vite for:
- Fast development server
- Hot Module Replacement (HMR)
- Optimized production builds
- ESLint integration for code quality

Vite plugins included:
- `@vitejs/plugin-react` - React support with Fast Refresh
- `@tailwindcss/vite` - TailwindCSS integration

## 📱 Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2015+ support required
- Mobile responsive design

## 🤝 Contributing

When contributing to the frontend:
1. Follow React best practices
2. Use functional components with hooks
3. Maintain consistent styling with TailwindCSS
4. Write clean, readable JSX code
5. Test components thoroughly

## 📄 License

This project is part of the ChatBuzz application licensed under ISC License.

---

For more information about the complete application, see the main project README.

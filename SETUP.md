# FocusZen Setup Guide

## Quick Start

### Prerequisites
- Node.js v16+ installed
- MongoDB (local or MongoDB Atlas cloud)
- Git

### Step 1: Clone & Install

```bash
# Navigate to project directory
cd FocusZen

# Install dependencies
npm install
cd backend && npm install
cd ../frontend && npm install
cd ..
```

### Step 2: Backend Configuration

```bash
# Create .env file in backend directory
cp backend/.env.example backend/.env

# Edit backend/.env with your settings:
MONGO_URI=mongodb://localhost:27017/focuszen
JWT_SECRET=your_super_secret_key_here_change_in_production
JWT_EXPIRE=7d
REFRESH_TOKEN_EXPIRE=30d
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### Step 3: Start Development Servers

```bash
# From root directory - starts both backend and frontend
npm run dev

# Or start separately:
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

Your application will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## Database Setup

### Using MongoDB Locally

```bash
# Install MongoDB from https://www.mongodb.com/try/download/community

# Start MongoDB service
# Windows: mongod
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

### Using MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and cluster
3. Get your connection string
4. Update `MONGO_URI` in backend/.env

## Key Features Setup

### 1. Authentication
- JWT tokens stored in localStorage
- Automatic token refresh before expiration
- Protected routes for authenticated users

### 2. Pomodoro Timer
- Start from Focus Mode page
- Choose between 25-min (full) or 2-min (micro) sessions
- Answer distraction survey after each session

### 3. Task Planning
- Add up to 3 priority tasks per day
- Tasks categorized as work, study, personal, health
- Progress tracking with percentage completion

### 4. Analytics
- Weekly focus time trends
- XP and level progression
- Distraction type breakdown
- Sleep pattern analysis

## Project Structure

```
FocusZen/
├── backend/
│   ├── src/
│   │   ├── config/           # Database config
│   │   ├── controllers/      # Request handlers
│   │   ├── middleware/       # Auth, error handling
│   │   ├── models/           # Mongoose schemas
│   │   ├── routes/           # API routes
│   │   ├── utils/            # Helper functions
│   │   └── server.js         # Main server file
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/       # Reusable React components
    │   ├── pages/            # Page components
    │   ├── services/         # API client
    │   ├── stores/           # Zustand state
    │   ├── styles/           # Global CSS
    │   ├── utils/            # Helper functions
    │   ├── App.jsx           # Root component
    │   └── main.jsx          # Entry point
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Available API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout (client-side)
- `POST /api/auth/refresh` - Refresh JWT token

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/today` - Get today's tasks with progress
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Focus Sessions
- `GET /api/sessions` - Get all sessions
- `GET /api/sessions/today-stats` - Get today's stats
- `POST /api/sessions` - Create new session
- `PUT /api/sessions/:id` - Update session

### Analytics
- `GET /api/analytics/dashboard` - Dashboard stats
- `GET /api/analytics/weekly` - Weekly statistics
- `GET /api/analytics/distraction` - Distraction analytics
- `GET /api/analytics/focus-time` - Focus time chart data

### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update profile
- `PUT /api/user/settings` - Update settings
- `POST /api/user/sleep` - Log sleep data

## Common Issues & Solutions

### Port Already in Use
```bash
# Find process using port 5000 (backend)
lsof -i :5000  # Mac/Linux
netstat -ano | findstr :5000  # Windows

# Kill the process or change PORT in .env
```

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
- Ensure MongoDB service is running
- Check MONGO_URI in .env is correct
- Verify MongoDB is installed

### Frontend requests fail
- Ensure backend is running on port 5000
- Check CORS configuration in backend/src/server.js
- Verify CLIENT_URL in .env matches your frontend URL

## Building for Production

```bash
# Build both frontend and backend
npm run build

# Or individually
npm run build:client
npm run build:server
```

## Deployment Options

### Backend
- Heroku
- Railway
- Render
- DigitalOcean

### Frontend
- Vercel
- Netlify
- GitHub Pages

### Database
- MongoDB Atlas (Cloud)
- AWS MongoDB

## Environment Variables Reference

### Backend (.env)
```
MONGO_URI          # MongoDB connection string
JWT_SECRET         # Secret key for JWT signing
JWT_EXPIRE         # Token expiration time (e.g., 7d)
REFRESH_TOKEN_EXPIRE # Refresh token expiration
PORT               # Server port (default: 5000)
NODE_ENV           # Environment (development/production)
CLIENT_URL         # Frontend URL for CORS
SMTP_HOST          # Email service (optional)
SMTP_PORT          # Email port (optional)
SMTP_USER          # Email username (optional)
SMTP_PASS          # Email password (optional)
```

## Development Tips

### Using Test Data
Create a test user by signing up:
- Email: test@example.com
- Password: Test@123456

### Chrome DevTools for React
Install React Developer Tools extension for better debugging.

### API Testing
Use Postman or Insomnia to test API endpoints directly.

### Dark Mode Testing
Open browser console and run:
```javascript
localStorage.setItem('theme', 'dark');
location.reload();
```

## Performance Optimization

1. **Lazy Loading**: Pages load only when needed
2. **Code Splitting**: Vite automatically splits code
3. **Caching**: API responses cached in browser
4. **Database Indexing**: Indexes on frequently queried fields

## Security Best Practices

1. Never commit .env file with secrets
2. Use HTTPS in production
3. Implement rate limiting for APIs
4. Validate all user inputs
5. Use secure HTTP-only cookies for tokens (future enhancement)

## Troubleshooting

### Application won't start
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
cd backend && npm install
cd ../frontend && npm install
```

### Changes not reflecting
- Hard refresh browser (Ctrl+Shift+R)
- Clear browser cache
- Restart development server

### Database issues
- Check MongoDB connection string
- Verify authentication credentials
- Ensure database exists

## Support & Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev)

## Next Steps

1. Start the development server
2. Create a test account
3. Explore all features
4. View the analytics dashboard
5. Customize based on your needs

Happy focusing! 🎯

---

For more help, check the main README.md or open an issue.

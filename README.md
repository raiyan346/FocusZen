# FocusZen 🎯

A modern, full-stack smart productivity and anti-distraction platform designed for students and developers. FocusZen helps users maintain focus, track productivity, and build consistent work habits using the Pomodoro technique, gamification, and intelligent distraction tracking.

## 🚀 Features

### Core Features
- **Smart Daily Planner**: Add and track top 3 priority tasks per day
- **Focus Mode (Pomodoro)**: 25-minute focus sessions with 5-minute breaks
- **Anti-Distraction Tracker**: Log mobile distractions and track distraction patterns
- **Lazy Mode Detection**: Smart notifications to keep users motivated
- **Micro-Action Button**: Start with just 2-minute sessions to build momentum
- **Sleep & Energy Tracking**: Monitor sleep patterns and daily energy levels
- **Gamification System**: Earn XP, unlock levels, and unlock badges
- **Analytics Dashboard**: Comprehensive charts showing productivity metrics

## 🛠️ Tech Stack

### Frontend
- React 18+ with Vite
- Tailwind CSS
- Framer Motion
- Recharts
- Zustand (State Management)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Bcryptjs for password hashing

### Database
- MongoDB (NoSQL)
- Mongoose ODM

## 📁 Project Structure

```
FocusZen/
├── frontend/                 # React + Vite application
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── stores/          # Zustand stores
│   │   ├── services/        # API services
│   │   ├── utils/           # Utility functions
│   │   ├── styles/          # Global styles
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js
│   └── package.json
│
├── backend/                  # Express.js server
│   ├── src/
│   │   ├── routes/          # API routes
│   │   ├── controllers/      # Route controllers
│   │   ├── models/          # Mongoose schemas
│   │   ├── middleware/      # Custom middleware
│   │   ├── utils/           # Utility functions
│   │   ├── config/          # Configuration files
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── package.json             # Root package.json
├── README.md
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd FocusZen
```

2. **Install root dependencies**
```bash
npm install
```

3. **Setup Backend**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI, JWT_SECRET, etc.
```

4. **Setup Frontend**
```bash
cd frontend
npm install
```

5. **Run Development Server**
```bash
# From root directory
npm run dev
```

This will start both backend (port 5000) and frontend (port 5173) simultaneously.

## 🔐 Authentication

- JWT-based authentication
- Secure password hashing with bcryptjs
- Refresh tokens for session management
- Protected routes on both frontend and backend

## 📊 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh token

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Focus Sessions
- `GET /api/sessions` - Get all sessions
- `POST /api/sessions` - Create new session
- `PUT /api/sessions/:id` - Update session

### Analytics
- `GET /api/analytics/dashboard` - Dashboard stats
- `GET /api/analytics/weekly` - Weekly stats
- `GET /api/analytics/distraction` - Distraction stats

### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update profile
- `PUT /api/user/settings` - Update settings

## 🎨 UI/UX Design

- Minimal and modern design aesthetic
- Dark and Light mode support
- Glassmorphism design patterns
- Calm productivity colors (blue, purple, black)
- Smooth Framer Motion animations
- Fully responsive (mobile + desktop)

## 📈 Gamification System

- **XP Points**: Earned from completed sessions and tasks
- **Levels**: Progress through 10+ levels
- **Badges**:
  - Early Bird (Start session before 8 AM)
  - Deep Focus (10+ uninterrupted sessions)
  - No Distraction Day (Complete day with 0 distractions)
  - Week Warrior (Complete 7 consecutive days)
  - Night Owl (Late night sessions)

## 📝 Environment Variables

Create a `.env` file in the backend directory:

```
MONGO_URI=mongodb://localhost:27017/focuszen
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

## 🚀 Deployment

### Backend
- Deploy to Heroku, Vercel, or Railway
- Set environment variables in deployment platform
- MongoDB Atlas for cloud database

### Frontend
- Build: `npm run build:client`
- Deploy to Vercel, Netlify, or GitHub Pages

## 📱 Features in Detail

### Smart Daily Planner
- Add up to 3 priority tasks
- Visual progress tracking
- Task editing and deletion
- Daily task reset

### Pomodoro Focus Mode
- 25-minute focus timer
- 5-minute break timer
- Customizable session length
- Session counter
- Focus streak tracking
- Sound notifications

### Anti-Distraction Tracker
- Post-session distraction survey
- Mobile usage logging
- Distraction pattern analysis
- Weekly distraction report

### Analytics
- Daily focus time charts
- Weekly productivity scores
- Sleep pattern analysis
- Energy level trends
- Distraction frequency
- XP and level progression

## 🤝 Contributing

This is a personal project, but feel free to create a fork for your own use.

## 📄 License

This project is licensed under the MIT License.

## 📧 Support

For issues or questions, please create an issue in the repository.

---

**Made with ❤️ for students and developers who want to reclaim their focus**

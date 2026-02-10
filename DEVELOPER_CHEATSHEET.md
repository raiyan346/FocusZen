# FocusZen Developer Cheat Sheet

## Quick Commands

### Starting Development
```bash
# Start both backend and frontend
npm run dev

# Start just backend
npm run server

# Start just frontend
npm run client

# Build for production
npm run build
```

### Environment & Configuration
```bash
# Copy env template
cp backend/.env.example backend/.env

# Edit environment variables
nano backend/.env  # or use your editor
```

### Database Operations
```bash
# Connect to local MongoDB
mongosh

# Check MongoDB running
mongosh --eval "db.runCommand('ping')"

# View databases
show databases

# Remove database
db.dropDatabase()
```

### Git Workflow
```bash
# Check status
git status

# Add all changes
git add .

# Commit changes
git commit -m "feat: add new feature"

# Push to remote
git push origin main
```

---

## API Testing (Postman/Insomnia)

### Headers
```
Content-Type: application/json
Authorization: Bearer <your_token_here>
```

### Test Requests

**Signup**
```
POST http://localhost:5000/api/auth/signup
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}
```

**Login**
```
POST http://localhost:5000/api/auth/login
{
  "email": "test@example.com",
  "password": "password123"
}
```

**Create Task**
```
POST http://localhost:5000/api/tasks
Headers: Authorization: Bearer <token>
{
  "title": "Complete project",
  "description": "Finish FocusZen app",
  "priority": 1,
  "category": "work"
}
```

**Start Focus Session**
```
POST http://localhost:5000/api/sessions
Headers: Authorization: Bearer <token>
{
  "duration": 25,
  "focusType": "full",
  "distractionOccurred": false,
  "notes": "Good session"
}
```

---

## Frontend Development

### Adding a New Page

1. Create file: `src/pages/NewPage.jsx`
```jsx
import Layout from '../components/Layout';

const NewPage = ({ isDark, toggleDarkMode }) => {
  return (
    <Layout isDark={isDark} toggleDarkMode={toggleDarkMode}>
      <div className="p-6">
        {/* Content here */}
      </div>
    </Layout>
  );
};

export default NewPage;
```

2. Add route in `App.jsx`:
```jsx
import NewPage from './pages/NewPage';

// Add to routes
<Route
  path="/newpage"
  element={
    <ProtectedRoute isAuthenticated={isAuthenticated}>
      <NewPage isDark={isDark} toggleDarkMode={toggleDarkMode} />
    </ProtectedRoute>
  }
/>
```

3. Add to navigation in `Layout.jsx`:
```jsx
{ name: 'New Page', href: '/newpage', icon: '📌' }
```

### Adding a New Component

Create file: `src/components/ComponentName.jsx`
```jsx
import { motion } from 'framer-motion';
import Card from './UI/Card';
import Button from './UI/Button';

const ComponentName = ({ prop1, prop2 }) => {
  return (
    <motion.div>
      <Card>
        {/* Component content */}
      </Card>
    </motion.div>
  );
};

export default ComponentName;
```

### Styling Classes

```jsx
// Text
<p className="text-gray-600 dark:text-gray-400">Text</p>
<h1 className="text-4xl font-bold text-gray-900 dark:text-white">Heading</h1>

// Backgrounds
className="bg-primary-50 dark:bg-primary-900/20"

// Spacing
className="p-6 mb-4 mt-2"

// Layout
className="flex items-center justify-between"
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"

// Hover
className="hover:bg-gray-100 dark:hover:bg-gray-800"

// Glass effect
className="glass"
```

---

## Backend Development

### Adding a New Route

1. Create controller: `src/controllers/newController.js`
```js
export const getNewData = async (req, res) => {
  try {
    // Logic here
    res.json({ data: [] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
```

2. Create route file: `src/routes/newRoutes.js`
```js
import express from 'express';
import auth from '../middleware/auth.js';
import { getNewData } from '../controllers/newController.js';

const router = express.Router();
router.use(auth);
router.get('/', getNewData);

export default router;
```

3. Add to server.js:
```js
import newRoutes from './routes/newRoutes.js';
app.use('/api/new', newRoutes);
```

### Adding a New Model

Create file: `src/models/NewModel.js`
```js
import mongoose from 'mongoose';

const newSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    field1: String,
    field2: Number,
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const NewModel = mongoose.model('NewModel', newSchema);
export default NewModel;
```

---

## Common Issues & Solutions

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9  # Mac/Linux

# Check port (Windows)
netstat -ano | findstr :5000
```

### MongoDB Connection Failed
```bash
# Check if MongoDB is running
mongosh

# If not installed, install MongoDB locally or use Atlas
```

### Module Not Found Error
```bash
# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Same for backend
cd backend && rm -rf node_modules package-lock.json && npm install
```

### Tailwind Styles Not Applying
```bash
# Rebuild Tailwind
npm run build  # This rebuilds Tailwind CSS

# Or restart dev server
# Ctrl+C then npm run dev
```

### API Not Responding
1. Check backend is running on port 5000
2. Verify CORS settings in server.js
3. Check network tab in browser DevTools
4. Verify API URL in api.js

---

## Browser DevTools Tips

### React DevTools
- Install: Chrome/Firefox React DevTools
- Inspect components in tree
- View props and state
- Use for debugging

### Network Tab
- Check API requests
- View response data
- Check status codes
- See request/response headers

### Console
- Check for errors
- Use `console.log()` for debugging
- View network activity

### Application Tab
- View localStorage
- Check tokens
- View cookies

---

## Code Patterns Used

### State Management (Zustand)
```js
const useStore = create((set) => ({
  state: initial,
  setState: (value) => set({ state: value }),
}));

// Usage
const { state, setState } = useStore();
```

### API Calls
```js
try {
  const response = await apiAPI.endpoint(params);
  // Handle response
} catch (error) {
  console.error(error);
  // Handle error
}
```

### Protected Components
```jsx
const ProtectedRoute = ({ children, condition }) => {
  return condition ? children : <Redirect />;
};
```

### Animations (Framer Motion)
```jsx
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{ duration: 0.3 }}
>
  Content
</motion.div>
```

---

## File Naming Conventions

- **Components**: PascalCase
  - `Button.jsx`, `TaskCard.jsx`
- **Pages**: PascalCase
  - `DashboardPage.jsx`, `LoginPage.jsx`
- **Utils/Services**: camelCase
  - `helpers.js`, `api.js`
- **Stores**: camelCase
  - `authStore.js`, `taskStore.js`

---

## Committing Code

### Commit Message Format
```
feat: add new feature
fix: fix bug
docs: update documentation
style: format code
refactor: reorganize code
perf: improve performance
test: add tests
chore: maintenance tasks
```

### Example
```bash
git add .
git commit -m "feat: add Pomodoro timer component"
git push origin feature-branch
```

---

## Environment Variables

### Backend (.env)
```
MONGO_URI=mongodb://localhost:27017/focuszen
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d
REFRESH_TOKEN_EXPIRE=30d
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### Frontend
```
VITE_API_URL=http://localhost:5000
```

---

## Performance Tips

### Frontend
- Use `React.memo()` for components that don't change often
- Lazy load images
- Use virtual lists for long lists
- Minimize re-renders with useCallback

### Backend
- Use database indexes
- Cache frequently accessed data
- Implement pagination
- Compress responses

---

## Testing Endpoints

### Create Test User
```
Email: test@focuszen.com
Password: Test@12345
```

### Test Flow
1. Signup user
2. Login and get token
3. Create tasks
4. Create focus session
5. View analytics
6. Update profile

---

## Documentation Standards

### Comment Blocks
```js
/**
 * Fetches user data from API
 * @param {string} userId - The user ID
 * @returns {Promise<Object>} User data
 */
export const fetchUser = async (userId) => {
  // Implementation
};
```

### JSX Comments
```jsx
{/* Component description */}
<div>
  {/* Reason for conditional rendering */}
  {condition && <Component />}
</div>
```

---

## Useful Links

- [React Docs](https://react.dev)
- [Express Docs](https://expressjs.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev)
- [Framer Motion](https://www.framer.com/motion/)

---

## Quick Debugging

### Check Token in Console
```js
localStorage.getItem('token')
```

### Check API Response
```js
// In network tab, click on request
// View Response/Preview tabs
```

### Force Dark Mode
```js
// In console
localStorage.setItem('theme', 'dark');
location.reload();
```

### Clear Cache
```bash
# Browser - Ctrl+Shift+Delete
# Or use DevTools: Application > Clear storage
```

---

**Happy Coding! 🚀**

For more info, check README.md and SETUP.md

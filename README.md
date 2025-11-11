# WorkLoom - FastAPI Backend

A modern freelance marketplace platform built with FastAPI and Next.js.

## 🚀 Quick Start

### Backend Setup (FastAPI)

1. **Start the backend server:**
   ```bash
   cd ~/Desktop/WorkLoom
   ./run.sh
   ```

   Or manually:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

2. **Access the API:**
   - **API Root:** http://localhost:8000
   - **API Documentation:** http://localhost:8000/docs
   - **ReDoc:** http://localhost:8000/redoc
   - **Health Check:** http://localhost:8000/api/health

### Frontend Setup (Next.js)

1. **Open a new terminal**

2. **Navigate to frontend:**
   ```bash
   cd ~/Desktop/WorkLoom/workloom-frontend
   ```

3. **Install dependencies:**
   ```bash
   pnpm install
   # or
   npm install
   ```

4. **Start the development server:**
   ```bash
   pnpm run dev
   # or
   npm run dev
   ```

5. **Access the frontend:**
   - **Frontend:** http://localhost:3000
   - **Login:** http://localhost:3000/login
   - **Signup:** http://localhost:3000/signup

## 📁 Project Structure

```
WorkLoom/
├── app/
│   ├── api/              # API utilities
│   ├── core/             # Core functionality
│   │   ├── config.py     # Configuration settings
│   │   ├── security.py   # Authentication & security
│   │   └── database.py   # Database connection
│   ├── models/           # SQLAlchemy models
│   │   ├── user.py
│   │   ├── project.py
│   │   └── task.py
│   ├── schemas/          # Pydantic schemas
│   │   ├── user.py
│   │   ├── project.py
│   │   └── task.py
│   ├── routers/          # API routes
│   │   ├── auth.py       # Authentication endpoints
│   │   ├── projects.py   # Project endpoints
│   │   └── tasks.py      # Task endpoints
│   └── main.py           # FastAPI application
├── workloom-frontend/    # Next.js frontend
├── .env                  # Environment variables
├── requirements.txt      # Python dependencies
└── run.sh               # Startup script
```

## 🔑 API Endpoints

### Authentication (`/api/users`)
- `POST /register/` - Register a new user
- `POST /login/` - Login and get access token
- `GET /me/` - Get current user info (requires auth)

### Projects (`/api/projects`)
- `GET /` - List all projects
- `GET /{project_id}` - Get project details
- `POST /` - Create a new project (clients only)
- `PUT /{project_id}` - Update a project
- `DELETE /{project_id}` - Delete a project

### Tasks (`/api/tasks`)
- `GET /` - List all tasks (optional: ?project_id=X)
- `GET /{task_id}` - Get task details
- `POST /` - Create a new task
- `PUT /{task_id}` - Update a task
- `DELETE /{task_id}` - Delete a task

## 🛠️ Tech Stack

### Backend
- **FastAPI** - Modern, fast web framework
- **SQLAlchemy** - SQL toolkit and ORM
- **SQLite** - Database (easy development setup)
- **Pydantic** - Data validation
- **JWT** - Authentication
- **Uvicorn** - ASGI server

### Frontend
- **Next.js 14** - React framework
- **React Query** - Data fetching
- **Zustand** - State management
- **TailwindCSS** - Styling
- **TypeScript** - Type safety

## 📝 Environment Variables

Create a `.env` file in the root directory:

```env
# API Settings
API_V1_STR=/api
PROJECT_NAME=WorkLoom API

# Security
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Database
DATABASE_URL=sqlite:///./workloom.db

# CORS
BACKEND_CORS_ORIGINS=["http://localhost:3000"]
```

## 🧪 Testing the API

### 1. Register a user
```bash
curl -X POST "http://localhost:8000/api/users/register/" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "password": "password123",
    "password2": "password123",
    "first_name": "Test",
    "last_name": "User",
    "role": "client"
  }'
```

### 2. Login
```bash
curl -X POST "http://localhost:8000/api/users/login/" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 3. Create a project (use token from login)
```bash
curl -X POST "http://localhost:8000/api/projects/" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "title": "Website Development",
    "description": "Need a modern website",
    "budget": 5000.00
  }'
```

## 🎯 Key Features

### ✅ Completed
- User authentication (register, login, JWT)
- User roles (client, freelancer)
- Project CRUD operations
- Task CRUD operations
- Role-based permissions
- CORS configured for frontend
- SQLite database (easy setup)
- Auto-generated API documentation

### 🔄 To Implement
- File uploads
- Real-time notifications
- Payment integration
- Advanced search and filters
- Email notifications
- Password reset
- Profile management

## 🐛 Troubleshooting

### Backend not starting?
1. Make sure you've activated the virtual environment:
   ```bash
   source venv/bin/activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Check if port 8000 is available:
   ```bash
   lsof -i :8000
   ```

### Frontend not connecting?
1. Check that backend is running on port 8000
2. Verify `.env.local` in frontend has:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   ```

### Database issues?
- Delete `workloom.db` and restart the server to recreate the database

## 📚 Documentation

- **API Docs:** http://localhost:8000/docs (Swagger UI)
- **ReDoc:** http://localhost:8000/redoc (Alternative API docs)

## 🎉 Ready to Go!

1. Start the backend: `./run.sh`
2. Start the frontend: `cd workloom-frontend && pnpm run dev`
3. Visit: http://localhost:3000
4. Create an account and start exploring!

---

**Built with ❤️ using FastAPI and Next.js**

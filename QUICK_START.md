# 🚀 Quick Start Guide - WorkLoom FastAPI Backend

## ✅ What's Been Done

I've completely converted your Django backend to **FastAPI**! Here's what's ready:

### ✨ Features Implemented:
- ✅ User authentication (register, login, JWT tokens)
- ✅ User roles (client, freelancer)
- ✅ Project management (CRUD operations)
- ✅ Task management (CRUD operations)  
- ✅ Role-based permissions
- ✅ CORS configured for frontend
- ✅ SQLite database (no PostgreSQL setup needed!)
- ✅ Auto-generated API documentation

---

## 🎯 Start the Backend Server

### Option 1: Using the Script (Recommended)
```bash
cd ~/Desktop/WorkLoom
./run.sh
```

### Option 2: Manual Setup
```bash
cd ~/Desktop/WorkLoom

# Create virtual environment
python3 -m venv venv

# Activate it
source venv/bin/activate

# Install dependencies
pip install --upgrade pip
pip install -r requirements.txt

# Start the server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

---

## 🌐 Access Your API

Once the server is running:

- **API Root:** http://localhost:8000
- **Interactive API Docs:** http://localhost:8000/docs ⭐
- **Alternative Docs:** http://localhost:8000/redoc
- **Health Check:** http://localhost:8000/api/health

---

## 💻 Start the Frontend

Open a **NEW terminal** window:

```bash
cd ~/Desktop/WorkLoom/workloom-frontend

# Install dependencies (first time only)
pnpm install

# Start frontend
pnpm run dev
```

Then visit: **http://localhost:3000**

---

## 🧪 Test It Out

### 1. Register a New User
Go to http://localhost:3000/signup and create an account:
- Email: test@example.com
- Username: testuser
- Password: password123
- Role: Client

### 2. Login
Go to http://localhost:3000/login and sign in

### 3. Explore the Dashboard
You'll be redirected to the dashboard after login!

---

## 📚 API Endpoints

All endpoints are at: `http://localhost:8000/api`

### Authentication (`/api/users`)
- `POST /register/` - Register new user
- `POST /login/` - Login and get token
- `GET /me/` - Get current user (requires auth)

### Projects (`/api/projects`)
- `GET /` - List projects
- `POST /` - Create project (clients only)
- `GET /{id}` - Get project details
- `PUT /{id}` - Update project
- `DELETE /{id}` - Delete project

### Tasks (`/api/tasks`)
- `GET /` - List tasks
- `POST /` - Create task
- `GET /{id}` - Get task details
- `PUT /{id}` - Update task
- `DELETE /{id}` - Delete task

---

## 🐛 Troubleshooting

### "uvicorn: command not found"
Make sure you activate the virtual environment:
```bash
source venv/bin/activate
pip install -r requirements.txt
```

### "Module not found" errors
Reinstall dependencies:
```bash
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
```

### Network/Connection issues during install
Try installing dependencies one at a time:
```bash
source venv/bin/activate
pip install fastapi uvicorn sqlalchemy pydantic pydantic-settings
pip install python-jose passlib python-multipart python-dotenv email-validator
```

### Frontend not connecting
1. Make sure backend is running on port 8000
2. Check `workloom-frontend/.env.local` has:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   ```

---

## 📦 What's Different from Django?

| Feature | Django | FastAPI |
|---------|--------|---------|
| **Speed** | Good | **Faster** ⚡ |
| **Documentation** | Manual | **Auto-generated** 📚 |
| **Type Safety** | Basic | **Full with Pydantic** ✅ |
| **Async Support** | Limited | **Native** 🚀 |
| **Database** | PostgreSQL | **SQLite** (easier setup) |
| **API Testing** | External tools | **Built-in UI** 🎨 |

---

## 🎉 You're All Set!

1. **Terminal 1:** Start backend with `./run.sh`
2. **Terminal 2:** Start frontend with `cd workloom-frontend && pnpm run dev`
3. **Browser:** Visit http://localhost:3000
4. **Create account** and start using WorkLoom!

Need help? Check the interactive docs at http://localhost:8000/docs

---

**Enjoy your new FastAPI backend!** 🚀

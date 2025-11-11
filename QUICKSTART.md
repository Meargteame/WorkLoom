# WorkLoom - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites
- Python 3.11+
- Node.js 18+
- PostgreSQL
- Git

## Backend Setup (Django)

```bash
# 1. Navigate to project root
cd /home/meareg/Desktop/WorkLoom

# 2. Create virtual environment
python3 -m venv venv
source venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Create PostgreSQL database
sudo -u postgres psql
CREATE DATABASE workloom;
CREATE USER postgres WITH PASSWORD 'postgres';
GRANT ALL PRIVILEGES ON DATABASE workloom TO postgres;
\q

# 5. Run migrations
python3 manage.py makemigrations
python3 manage.py migrate

# 6. Create superuser
python3 manage.py createsuperuser
# Email: admin@workloom.com
# Username: admin
# Password: admin123

# 7. Run server
python3 manage.py runserver
```

✅ Backend running at: **http://localhost:8000**
✅ Admin panel at: **http://localhost:8000/admin**
✅ API docs at: **http://localhost:8000/api/docs/**

## Frontend Setup (Next.js)

```bash
# 1. Navigate to frontend directory
cd workloom-frontend

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

✅ Frontend running at: **http://localhost:3000**

## 📊 Project Status

### ✅ Backend (100% Complete)
- [x] Django project setup
- [x] User authentication (JWT)
- [x] Custom User model with roles
- [x] Projects app with CRUD
- [x] Tasks app with CRUD
- [x] Bidding system
- [x] Time tracking
- [x] File uploads
- [x] Admin interface
- [x] API documentation
- [x] Permissions & authorization

### ✅ Frontend (Core Structure Complete - 40%)
- [x] Next.js 14 setup
- [x] TypeScript configuration
- [x] TailwindCSS with dark mode
- [x] API client with Axios
- [x] State management (Zustand)
- [x] React Query setup
- [x] UI components (Button, Card, Input, Modal, Badge)
- [x] Landing page
- [x] App layout & providers
- [x] Theme toggle

### 📋 Frontend (Pages Pending - 60%)
- [ ] Login page
- [ ] Signup page
- [ ] Dashboard (client & freelancer views)
- [ ] Projects list & details
- [ ] Tasks list & details
- [ ] Profile page
- [ ] Navbar & Sidebar
- [ ] Project/Task cards
- [ ] Charts & analytics

## 🎯 Test the Backend

### Using Django Admin
1. Go to http://localhost:8000/admin
2. Login with superuser credentials
3. Create test users (client & freelancer)
4. Create projects and tasks

### Using API (Postman/cURL)

**Register a Client:**
```bash
curl -X POST http://localhost:8000/api/users/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "client@test.com",
    "username": "testclient",
    "password": "test123456",
    "password2": "test123456",
    "role": "client",
    "first_name": "Test",
    "last_name": "Client"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:8000/api/users/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "client@test.com",
    "password": "test123456"
  }'
```

**Create a Project (use access token from login):**
```bash
curl -X POST http://localhost:8000/api/projects/projects/ \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "title": "Test Project",
    "description": "A test project",
    "budget": 5000,
    "deadline": "2024-12-31"
  }'
```

## 📁 Project Structure

```
WorkLoom/
├── manage.py                      # Django management script
├── requirements.txt               # Python dependencies
├── .env.example                   # Environment variables template
│
├── workloom_backend/             # Django project settings
│   ├── settings.py               # ✅ Configured
│   ├── urls.py                   # ✅ API routes
│   ├── wsgi.py                   # ✅ WSGI config
│   └── asgi.py                   # ✅ ASGI config
│
├── users/                        # ✅ User management app
│   ├── models.py                 # Custom User model
│   ├── serializers.py            # User serializers
│   ├── views.py                  # Auth views
│   ├── urls.py                   # User endpoints
│   ├── permissions.py            # Role-based permissions
│   └── admin.py                  # Admin configuration
│
├── projects/                     # ✅ Project management app
│   ├── models.py                 # Project, Bid, Milestone, Document
│   ├── serializers.py            # Project serializers
│   ├── views.py                  # Project viewsets
│   ├── urls.py                   # Project endpoints
│   └── admin.py                  # Admin configuration
│
├── tasks/                        # ✅ Task management app
│   ├── models.py                 # Task, Comment, Attachment, TimeEntry
│   ├── serializers.py            # Task serializers
│   ├── views.py                  # Task viewsets
│   ├── urls.py                   # Task endpoints
│   └── admin.py                  # Admin configuration
│
└── workloom-frontend/            # Next.js frontend
    ├── package.json              # ✅ Dependencies defined
    ├── tsconfig.json             # ✅ TypeScript config
    ├── tailwind.config.ts        # ✅ Tailwind config
    ├── next.config.js            # ✅ Next.js config
    │
    └── src/
        ├── app/                  # ✅ App router
        │   ├── layout.tsx        # ✅ Root layout
        │   ├── page.tsx          # ✅ Landing page
        │   ├── providers.tsx     # ✅ React Query provider
        │   └── globals.css       # ✅ Global styles
        │
        ├── components/
        │   └── ui/               # ✅ UI components
        │       ├── Button.tsx    # ✅ Button component
        │       ├── Card.tsx      # ✅ Card component
        │       ├── Input.tsx     # ✅ Input component
        │       ├── Modal.tsx     # ✅ Modal component
        │       └── Badge.tsx     # ✅ Badge component
        │
        ├── lib/
        │   ├── api.ts            # ✅ Axios client
        │   └── utils.ts          # ✅ Utility functions
        │
        ├── store/
        │   ├── authStore.ts      # ✅ Auth state
        │   └── themeStore.ts     # ✅ Theme state
        │
        └── types/
            └── index.ts          # ✅ TypeScript types
```

## 🔧 Environment Variables

### Backend (.env)
```env
SECRET_KEY=django-insecure-change-this-in-production
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

DB_NAME=workloom
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432

CORS_ALLOWED_ORIGINS=http://localhost:3000
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## 🐛 Troubleshooting

### Backend Issues

**PostgreSQL Connection Error:**
```bash
# Check if PostgreSQL is running
sudo systemctl status postgresql

# Start PostgreSQL
sudo systemctl start postgresql
```

**Migration Errors:**
```bash
# Delete all migrations
find . -path "*/migrations/*.py" -not -name "__init__.py" -delete
find . -path "*/migrations/*.pyc" -delete

# Recreate migrations
python3 manage.py makemigrations
python3 manage.py migrate
```

**CORS Errors:**
- Verify `CORS_ALLOWED_ORIGINS` in settings.py
- Check frontend is running on http://localhost:3000

### Frontend Issues

**TypeScript Errors:**
```bash
# All current errors are due to missing dependencies
npm install
```

**API Connection Failed:**
```bash
# Verify backend is running
curl http://localhost:8000/api/

# Check .env.local file exists
cat .env.local
```

**Build Errors:**
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run dev
```

## 📚 API Endpoints

### Authentication
- `POST /api/users/register/` - Register new user
- `POST /api/users/login/` - Login (returns JWT)
- `POST /api/auth/token/refresh/` - Refresh access token
- `GET /api/users/me/` - Get current user

### Projects
- `GET /api/projects/projects/` - List projects
- `POST /api/projects/projects/` - Create project (client only)
- `GET /api/projects/projects/{id}/` - Get project details
- `PUT /api/projects/projects/{id}/` - Update project
- `DELETE /api/projects/projects/{id}/` - Delete project
- `POST /api/projects/projects/{id}/bid/` - Submit bid (freelancer)

### Tasks
- `GET /api/tasks/tasks/` - List tasks
- `POST /api/tasks/tasks/` - Create task
- `GET /api/tasks/tasks/{id}/` - Get task details
- `PUT /api/tasks/tasks/{id}/` - Update task
- `POST /api/tasks/tasks/{id}/add_comment/` - Add comment
- `POST /api/tasks/tasks/{id}/start_timer/` - Start time tracking
- `POST /api/tasks/tasks/{id}/stop_timer/` - Stop timer

## 🎨 Design System

### Colors
- **Primary**: Blue (#0ea5e9)
- **Accent**: Purple (#d946ef)
- **Success**: Green
- **Warning**: Yellow
- **Danger**: Red

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold, larger sizes
- **Body**: Regular, comfortable reading size

### Components
- **Cards**: Rounded borders, subtle shadows, hover effects
- **Buttons**: Multiple variants (primary, secondary, outline, ghost, danger)
- **Inputs**: Focus rings, error states, labels
- **Modals**: Backdrop blur, scale animations

## 📖 Next Steps

### For Backend
1. ✅ Backend is complete and ready to use
2. Test all endpoints with Postman
3. Create sample data via admin panel
4. Review API documentation

### For Frontend
1. **Install dependencies**: `cd workloom-frontend && npm install`
2. **Create auth pages**: Login and signup forms
3. **Build dashboard**: Role-based views
4. **Add projects page**: List and create projects
5. **Add tasks page**: List and manage tasks
6. **Test integration**: End-to-end user flows

### Recommended Order
1. Login page → Test authentication
2. Signup page → Test registration
3. Dashboard → Test role-based views
4. Projects list → Test project CRUD
5. Tasks list → Test task CRUD
6. Profile page → Test profile updates

## 🚢 Deployment

### Backend (Production)
```bash
# Install gunicorn
pip install gunicorn

# Collect static files
python manage.py collectstatic

# Run with gunicorn
gunicorn workloom_backend.wsgi:application --bind 0.0.0.0:8000
```

### Frontend (Vercel)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd workloom-frontend
vercel
```

## 📞 Support

- **Documentation**: See `PROJECT_SUMMARY.md`
- **Setup Guide**: See `workloom-frontend/SETUP_GUIDE.md`
- **Backend Admin**: http://localhost:8000/admin
- **API Docs**: http://localhost:8000/api/docs/

---

**Status**: Backend ✅ Complete | Frontend ⚙️ In Progress

**Ready to code**: Install frontend dependencies and start building pages!

**Estimated time to complete**: 4-6 hours for remaining frontend pages

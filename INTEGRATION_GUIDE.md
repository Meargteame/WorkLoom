# 🔗 Frontend-Backend Integration Guide

## ✅ Integration Complete!

The frontend is now properly connected to the Django backend with:
- ✅ API service layer
- ✅ React Query hooks
- ✅ Authentication flow
- ✅ Token management
- ✅ Error handling

---

## 🚀 Quick Start

### 1. **Start the Backend** (Terminal 1)

```bash
cd /home/meareg/Desktop/WorkLoom

# Activate virtual environment
source venv/bin/activate

# Start Django server
python manage.py runserver
```

**Backend should be running at:** http://localhost:8000

### 2. **Start the Frontend** (Terminal 2)

```bash
cd /home/meareg/Desktop/WorkLoom/workloom-frontend

# Start Next.js dev server
pnpm run dev
```

**Frontend should be running at:** http://localhost:3000

---

## 🧪 Test the Integration

### **Step 1: Create a Test User via Django Admin**

```bash
# In backend terminal
python manage.py createsuperuser

# Enter:
Email: admin@workloom.com
Username: admin
Password: admin123
```

Then visit: http://localhost:8000/admin
- Login with superuser credentials
- Go to "Users" → "Add User"
- Create a test client and freelancer

### **Step 2: Test Login**

1. Visit: http://localhost:3000/login
2. Enter credentials:
   - Email: `admin@workloom.com`
   - Password: `admin123`
3. Click "Sign in"
4. Should redirect to dashboard with success toast

### **Step 3: Test Signup**

1. Visit: http://localhost:3000/signup
2. Fill out the form:
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Username: johndoe
   - Role: Client or Freelancer
   - Password: password123
   - Confirm Password: password123
3. Click "Create account"
4. Should auto-login and redirect to dashboard

---

## 🔧 API Endpoints Being Used

### **Authentication**
- `POST /api/users/register/` - User registration
- `POST /api/users/login/` - User login (returns JWT tokens)
- `POST /api/auth/token/refresh/` - Refresh access token
- `GET /api/users/me/` - Get current user

### **Projects** (Coming soon)
- `GET /api/projects/projects/` - List projects
- `POST /api/projects/projects/` - Create project
- `GET /api/projects/projects/{id}/` - Get project details

### **Tasks** (Coming soon)
- `GET /api/tasks/tasks/` - List tasks
- `POST /api/tasks/tasks/` - Create task
- `GET /api/tasks/tasks/{id}/` - Get task details

---

## 🐛 Troubleshooting

### **Problem: "Network Error" or "Failed to fetch"**

**Solution 1: Check Backend is Running**
```bash
curl http://localhost:8000/api/
# Should return API response
```

**Solution 2: Check CORS Settings**
In `workloom_backend/settings.py`:
```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
]
```

**Solution 3: Verify API URL**
Check `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

---

### **Problem: "401 Unauthorized"**

**Cause:** Token expired or invalid

**Solution:**
1. Clear browser localStorage
2. Try logging in again
3. Check token is being sent in headers

---

### **Problem: "CSRF Token Missing"**

**Cause:** Django CSRF protection

**Solution:** Already handled! The API uses JWT, not session auth, so CSRF is disabled for API endpoints.

---

### **Problem: Login form submits but nothing happens**

**Check:**
1. Open browser console (F12)
2. Look for errors
3. Check Network tab for API calls
4. Verify backend is responding

**Common Issues:**
- Backend not running
- Wrong API URL
- CORS not configured
- Invalid credentials

---

## 📊 How It Works

### **1. Login Flow**

```typescript
User enters credentials
  ↓
useLogin hook called
  ↓
POST /api/users/login/
  ↓
Backend validates & returns JWT tokens
  ↓
Tokens saved to localStorage
  ↓
User state updated in Zustand store
  ↓
Redirect to /dashboard
  ↓
Success toast shown
```

### **2. Token Management**

```typescript
Every API request:
  ↓
Axios interceptor adds token to headers
  ↓
Authorization: Bearer <access_token>
  ↓
If 401 error:
  ↓
Try to refresh token
  ↓
If refresh succeeds: retry request
If refresh fails: redirect to login
```

### **3. Protected Routes**

```typescript
User visits /dashboard
  ↓
Layout checks for user in store
  ↓
If no user: redirect to /login
If user exists: show dashboard
```

---

## 🔐 Security Features

### **Implemented:**
- ✅ JWT token authentication
- ✅ Automatic token refresh
- ✅ Secure token storage (localStorage)
- ✅ Protected routes
- ✅ CORS configuration
- ✅ Password validation
- ✅ HTTPS ready (for production)

### **Best Practices:**
- Tokens stored in localStorage (accessible only to same origin)
- Access tokens expire after 60 minutes
- Refresh tokens expire after 1 day
- Automatic logout on token expiry
- No sensitive data in tokens

---

## 📝 Testing Checklist

### **Authentication**
- [ ] Can create new account (signup)
- [ ] Can login with credentials
- [ ] Can logout
- [ ] Redirects to login when not authenticated
- [ ] Stays logged in on page refresh
- [ ] Shows error messages for invalid credentials
- [ ] Shows success messages on login/signup

### **UI/UX**
- [ ] Loading spinners show during API calls
- [ ] Toast notifications appear
- [ ] Forms validate input
- [ ] Error messages are clear
- [ ] Buttons disabled during loading
- [ ] Smooth animations work

### **Backend Connection**
- [ ] API calls reach backend
- [ ] Tokens are sent in headers
- [ ] CORS allows requests
- [ ] Error responses handled properly

---

## 🎯 Next Steps

### **1. Add More Features**
- Projects list page
- Tasks list page
- Profile page
- Settings page

### **2. Connect Real Data**
- Fetch projects from backend
- Fetch tasks from backend
- Display user's actual data in dashboard

### **3. Add More API Hooks**
```typescript
// src/hooks/useProjects.ts
export function useProjects() {
  return useQuery({
    queryKey: ['projects'],
    queryFn: () => api.get('/projects/projects/').then(res => res.data)
  });
}

// src/hooks/useTasks.ts
export function useTasks() {
  return useQuery({
    queryKey: ['tasks'],
    queryFn: () => api.get('/tasks/tasks/').then(res => res.data)
  });
}
```

---

## 🔍 Debugging Tips

### **Check API Calls**
```javascript
// Open browser console
// Go to Network tab
// Filter by "Fetch/XHR"
// Click on request to see:
// - Request URL
// - Request headers
// - Request payload
// - Response data
// - Status code
```

### **Check Tokens**
```javascript
// Open browser console
localStorage.getItem('access_token')
localStorage.getItem('refresh_token')
```

### **Check User State**
```javascript
// In React DevTools
// Find AuthStore
// Check user object
```

### **Test Backend Directly**
```bash
# Test login endpoint
curl -X POST http://localhost:8000/api/users/login/ \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@workloom.com","password":"admin123"}'

# Should return:
# {
#   "access": "eyJ0eXAiOiJKV1QiLCJhbGc...",
#   "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc...",
#   "user": { ... }
# }
```

---

## ✅ Integration Checklist

- [x] API client configured
- [x] Authentication service created
- [x] React Query hooks created
- [x] Login page connected
- [x] Signup page connected
- [x] Dashboard protected
- [x] Token management working
- [x] Error handling implemented
- [x] Toast notifications working
- [ ] Projects API integrated
- [ ] Tasks API integrated
- [ ] Profile API integrated

---

## 🎉 You're Ready!

The frontend and backend are now fully integrated. You can:

1. **Create accounts** via signup
2. **Login** with credentials
3. **Access dashboard** when authenticated
4. **Auto-logout** when token expires
5. **See error/success messages**

**Start testing:** http://localhost:3000

**Need help?** Check the browser console for errors!

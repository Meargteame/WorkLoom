# 🚀 Start WorkLoom - Quick Guide

## ⚡ Quick Start (2 Steps)

### **Terminal 1: Start Backend**
```bash
cd /home/meareg/Desktop/WorkLoom
source venv/bin/activate
python manage.py runserver
```
✅ Backend at: http://localhost:8000

### **Terminal 2: Start Frontend**
```bash
cd /home/meareg/Desktop/WorkLoom/workloom-frontend
pnpm run dev
```
✅ Frontend at: http://localhost:3000

---

## 🧪 Test the Integration

### **Option 1: Create Account via Frontend**
1. Visit: http://localhost:3000/signup
2. Fill the form:
   - First Name: John
   - Last Name: Doe
   - Email: john@test.com
   - Username: johndoe
   - Role: Client (or Freelancer)
   - Password: password123
   - Confirm: password123
3. Click "Create account"
4. Should auto-login and show dashboard!

### **Option 2: Use Django Admin**
1. Create superuser (if not done):
   ```bash
   python manage.py createsuperuser
   ```
2. Visit: http://localhost:8000/admin
3. Create test users
4. Login at: http://localhost:3000/login

---

## 🐛 If Login Doesn't Work

### **Check 1: Is Backend Running?**
```bash
curl http://localhost:8000/api/
# Should return JSON response
```

### **Check 2: Test Backend Script**
```bash
cd /home/meareg/Desktop/WorkLoom
chmod +x test-backend.sh
./test-backend.sh
```

### **Check 3: Browser Console**
1. Press F12
2. Go to Console tab
3. Look for errors
4. Check Network tab for failed requests

### **Check 4: CORS Settings**
Make sure `workloom_backend/settings.py` has:
```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
]
```

---

## 📝 Common Issues & Solutions

### **Issue: "Cannot connect to backend"**
**Solution:**
```bash
# Make sure backend is running
cd /home/meareg/Desktop/WorkLoom
python manage.py runserver

# Check it's accessible
curl http://localhost:8000/api/
```

### **Issue: "Invalid credentials"**
**Solution:**
- Make sure you created the user
- Check email and password are correct
- Try creating a new account via signup

### **Issue: "CORS error"**
**Solution:**
```bash
# Check CORS in settings.py
CORS_ALLOWED_ORIGINS = ["http://localhost:3000"]

# Restart backend after changing settings
```

### **Issue: "Page not found (404)"**
**Solution:**
- Frontend pages are at:
  - http://localhost:3000 (landing)
  - http://localhost:3000/login
  - http://localhost:3000/signup
  - http://localhost:3000/dashboard

---

## ✅ What's Working

### **Frontend ✅**
- Landing page with animations
- Login page with form validation
- Signup page with role selection
- Dashboard with charts and stats
- Theme toggle (light/dark)
- Toast notifications
- Loading states
- Responsive design

### **Backend ✅**
- User registration
- JWT authentication
- Login/logout
- Projects CRUD
- Tasks CRUD
- Admin panel
- API documentation

### **Integration ✅**
- API client configured
- Authentication hooks
- Token management
- Auto token refresh
- Protected routes
- Error handling

---

## 🎯 Test Flow

1. **Visit Landing Page**
   - http://localhost:3000
   - See modern design
   - Click "Sign Up"

2. **Create Account**
   - Fill signup form
   - Choose role (Client/Freelancer)
   - Submit

3. **Auto-Login**
   - Should redirect to dashboard
   - See "Account created!" toast
   - See animated stats

4. **Explore Dashboard**
   - See stat cards count up
   - View charts
   - Toggle theme (sun/moon icon)
   - Open user menu

5. **Logout**
   - Click user avatar
   - Click "Logout"
   - Should redirect to login

6. **Login Again**
   - Use same credentials
   - Should work!

---

## 🔧 Development Commands

### **Backend**
```bash
# Start server
python manage.py runserver

# Create migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Access Django shell
python manage.py shell
```

### **Frontend**
```bash
# Start dev server
pnpm run dev

# Build for production
pnpm run build

# Start production server
pnpm start

# Lint code
pnpm run lint
```

---

## 📚 Documentation

- **Integration Guide**: `INTEGRATION_GUIDE.md`
- **Project Summary**: `PROJECT_SUMMARY.md`
- **Quick Start**: `QUICKSTART.md`
- **Enhancements**: `ENHANCEMENTS_SUMMARY.md`
- **Frontend Setup**: `workloom-frontend/SETUP_GUIDE.md`

---

## 🎉 You're All Set!

**Backend**: http://localhost:8000
**Frontend**: http://localhost:3000
**Admin**: http://localhost:8000/admin

**Start with**: http://localhost:3000/signup

Create an account and explore! 🚀

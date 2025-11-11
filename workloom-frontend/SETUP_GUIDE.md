# WorkLoom Frontend - Complete Setup Guide

## Current Status

✅ **Completed:**
- Project configuration (package.json, tsconfig, tailwind.config)
- Core utilities (API client, utils, types)
- State management (auth store, theme store)
- UI components (Button, Card, Input, Modal, Badge)
- Landing page
- App layout and providers

## Installation Steps

### 1. Install Dependencies

```bash
cd workloom-frontend
npm install
```

This will install all required packages:
- Next.js 14
- React & React DOM
- TailwindCSS
- TypeScript
- React Query
- Axios
- Zustand
- Heroicons
- Recharts
- Framer Motion

### 2. Verify Backend Connection

Ensure your Django backend is running on `http://localhost:8000`

### 3. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

## Remaining Files to Create

Due to the extensive nature of the frontend, here are the remaining files organized by feature:

### Authentication Pages

**File: `src/app/(auth)/login/page.tsx`**
- Login form with email/password
- JWT token handling
- Redirect to dashboard on success
- Error handling with toast notifications

**File: `src/app/(auth)/signup/page.tsx`**
- Signup form with role selection (client/freelancer)
- Form validation
- Password confirmation
- Redirect to dashboard after registration

**File: `src/app/(auth)/layout.tsx`**
- Centered auth layout
- Background gradient
- Logo display

### Dashboard Pages

**File: `src/app/(dashboard)/dashboard/page.tsx`**
- Role-based dashboard routing
- Stats cards for both roles
- Recent activity feed
- Quick actions

**File: `src/app/(dashboard)/layout.tsx`**
- Navbar with user menu
- Sidebar navigation
- Theme toggle
- Logout functionality

### Projects Pages

**File: `src/app/(dashboard)/projects/page.tsx`**
- Project list with cards
- Filter by status
- Search functionality
- Create project modal (clients only)

**File: `src/app/(dashboard)/projects/[id]/page.tsx`**
- Project details view
- Task list for project
- Team members
- Project timeline

**File: `src/app/(dashboard)/projects/create/page.tsx`**
- Create project form
- Budget and deadline inputs
- Description editor

### Tasks Pages

**File: `src/app/(dashboard)/tasks/page.tsx`**
- Task list view
- Filter by status, priority, project
- Create task modal
- Assign to freelancers

**File: `src/app/(dashboard)/tasks/[id]/page.tsx`**
- Task details
- Comments section
- Attachments
- Time tracking
- Status updates

### Profile Page

**File: `src/app/(dashboard)/profile/page.tsx`**
- User information display
- Edit profile form
- Avatar upload
- Password change

### Components

**File: `src/components/layout/Navbar.tsx`**
- Logo and branding
- Navigation links
- User dropdown menu
- Theme toggle button
- Notifications bell

**File: `src/components/layout/Sidebar.tsx`**
- Navigation menu
- Role-based links
- Active state highlighting
- Collapse/expand functionality

**File: `src/components/features/ProjectCard.tsx`**
- Project information display
- Status badge
- Progress indicator
- Hover animations

**File: `src/components/features/TaskCard.tsx`**
- Task information
- Priority indicator
- Assigned user avatars
- Due date display

**File: `src/components/features/DashboardStats.tsx`**
- Stat cards with icons
- Animated numbers
- Trend indicators

**File: `src/components/features/Charts.tsx`**
- Earnings chart (Recharts)
- Project progress chart
- Task completion chart

**File: `src/components/ui/Select.tsx`**
- Dropdown select component
- Custom styling
- Search functionality

**File: `src/components/ui/Textarea.tsx`**
- Multiline text input
- Auto-resize option
- Character count

**File: `src/components/ui/Avatar.tsx`**
- User avatar display
- Fallback to initials
- Size variants

**File: `src/components/ui/Dropdown.tsx`**
- Dropdown menu component
- Menu items
- Dividers

**File: `src/components/ui/Toast.tsx`**
- Toast notifications
- Success, error, info variants
- Auto-dismiss

**File: `src/components/ui/Loading.tsx`**
- Loading spinner
- Skeleton loaders
- Full-page loader

### API Hooks

**File: `src/hooks/useAuth.ts`**
- Login function
- Signup function
- Logout function
- Get current user

**File: `src/hooks/useProjects.ts`**
- Fetch projects
- Create project
- Update project
- Delete project

**File: `src/hooks/useTasks.ts`**
- Fetch tasks
- Create task
- Update task
- Delete task

**File: `src/hooks/useProfile.ts`**
- Fetch user profile
- Update profile
- Upload avatar

### Middleware

**File: `src/middleware.ts`**
- Protected route authentication
- Role-based access control
- Redirect unauthenticated users

## Quick Start Template Files

I've created the core structure. To complete the frontend quickly:

### Option 1: Manual Creation
Follow the file list above and create each file with appropriate React components.

### Option 2: Use AI Assistant
Ask me to create specific pages/components one at a time:
- "Create the login page"
- "Create the dashboard page"
- "Create the projects list page"
etc.

### Option 3: Clone from Template
Use the existing structure as a template and adapt components as needed.

## Key Features to Implement

### 1. Authentication Flow
```typescript
// Login flow
1. User enters credentials
2. API call to /api/users/login/
3. Store JWT tokens
4. Redirect to dashboard

// Protected routes
1. Check auth state in middleware
2. Redirect to /login if not authenticated
3. Check user role for role-specific pages
```

### 2. Dashboard Components
```typescript
// Client Dashboard
- Total projects count
- Active projects
- Pending tasks
- Recent activity

// Freelancer Dashboard
- Assigned projects
- My tasks
- Earnings this month
- Time tracked
```

### 3. Project Management
```typescript
// Project CRUD
- List all projects (filtered by role)
- Create new project (clients only)
- View project details
- Update project status
- Assign freelancers
```

### 4. Task Management
```typescript
// Task CRUD
- List tasks by project
- Create new task
- Assign to freelancers
- Update status (freelancers)
- Add comments
- Upload attachments
```

## Styling Guidelines

### Colors
- Primary: Blue (#0ea5e9)
- Accent: Purple (#d946ef)
- Success: Green
- Warning: Yellow
- Danger: Red

### Animations
- Fade in: `animate-fade-in`
- Slide up: `animate-slide-up`
- Scale in: `animate-scale-in`
- Hover: `hover:-translate-y-0.5`

### Components
- Cards: Rounded borders, subtle shadows
- Buttons: Smooth transitions, hover effects
- Inputs: Focus rings, error states
- Modals: Backdrop blur, scale animations

## Testing the Frontend

### 1. Test Authentication
```bash
# Start backend
cd ../
python manage.py runserver

# Start frontend
cd workloom-frontend
npm run dev
```

### 2. Create Test Users
```bash
# In Django shell
python manage.py createsuperuser

# Or use signup page
```

### 3. Test Features
1. Sign up as client
2. Create a project
3. Sign up as freelancer
4. Assign to project
5. Create tasks
6. Update task status

## Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Variables
Set in Vercel dashboard:
- `NEXT_PUBLIC_API_URL=https://your-backend-url.com/api`

## Troubleshooting

### TypeScript Errors
All current TypeScript errors are due to missing dependencies. Run `npm install` to resolve.

### API Connection Issues
- Ensure backend is running
- Check CORS settings in Django
- Verify API_URL in .env.local

### Build Errors
- Clear `.next` folder
- Delete `node_modules` and reinstall
- Check for syntax errors

## Next Steps

1. **Install dependencies**: `npm install`
2. **Create remaining pages**: Start with auth pages (login/signup)
3. **Test authentication**: Verify JWT flow works
4. **Build dashboard**: Create role-based views
5. **Add projects/tasks**: Implement CRUD operations
6. **Polish UI**: Add animations and transitions
7. **Test thoroughly**: All user flows
8. **Deploy**: Push to production

## Support

For issues or questions:
1. Check this guide
2. Review backend API documentation
3. Test API endpoints with Postman
4. Check browser console for errors

---

**Status**: Core structure complete. Ready for page implementation.
**Next**: Create authentication pages and dashboard.

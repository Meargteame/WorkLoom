# WorkLoom Frontend

A modern, sleek Next.js frontend for the WorkLoom freelancer/client management SaaS platform.

## Features

- 🎨 Modern, line-based UI with smooth animations
- 🌓 Dark/Light theme toggle
- 📱 Fully responsive design
- 🔐 JWT authentication
- 📊 Role-based dashboards (Client & Freelancer)
- 📈 Charts and analytics
- ⚡ Fast data fetching with React Query
- 🎯 TypeScript for type safety

## Getting Started

### Prerequisites

- Node.js 18+ installed
- WorkLoom backend running on `http://localhost:8000`

### Installation

1. Install dependencies:
```bash
cd workloom-frontend
npm install
```

2. Set up environment variables:
```bash
cp .env.local .env.local
# Edit .env.local if needed
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
workloom-frontend/
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── (auth)/         # Authentication pages
│   │   ├── (dashboard)/    # Dashboard pages
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Landing page
│   ├── components/         # Reusable components
│   │   ├── ui/            # UI components
│   │   ├── layout/        # Layout components
│   │   └── features/      # Feature-specific components
│   ├── lib/               # Utilities and helpers
│   ├── store/             # Zustand stores
│   └── types/             # TypeScript types
├── public/                # Static assets
└── package.json
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **State Management**: Zustand
- **Data Fetching**: React Query
- **HTTP Client**: Axios
- **Charts**: Recharts
- **Icons**: Heroicons
- **Animations**: Framer Motion

## Environment Variables

- `NEXT_PUBLIC_API_URL` - Backend API URL (default: http://localhost:8000/api)

## Features by Role

### Client Dashboard
- View all projects
- Create new projects
- Manage project tasks
- View project analytics
- Assign freelancers

### Freelancer Dashboard
- View assigned projects
- Track tasks
- Update task status
- View earnings
- Time tracking

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - see LICENSE file for details

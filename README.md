# Token Trading Table

A pixel-perfect replica of Axiom Trade's token discovery table built with Next.js 14, TypeScript, and modern web technologies.

## 🌐 Live Demo

[![Vercel Deployment](https://img.shields.io/badge/Vercel-Live-brightgreen?style=for-the-badge&logo=vercel)](https://frontend-eterna-three.vercel.app/)

**[View Live Application →](https://frontend-eterna-three.vercel.app/)**

## 🚀 Features

- **Real-time Updates**: Mock WebSocket implementation with smooth color transitions for price changes
- **Interactive Sorting**: Click column headers to sort by Price, 24h Change, Volume, or Market Cap
- **Smart Filtering**: Filter tokens by status (New Pairs, Final Stretch, Migrated)
- **Rich UI Components**: Tooltips, dropdowns, hover effects, and loading skeletons
- **Performance Optimized**: Memoized components, efficient state management, and production-ready build
- **Fully Responsive**: Works seamlessly from 320px to large desktop screens

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **Data Fetching**: React Query (@tanstack/react-query)
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React

## 📦 Installation

```bash
npm install
```

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js app router pages
├── components/
│   ├── atoms/             # Basic reusable components (PriceCell)
│   ├── molecules/         # Composite components (TokenRow, TableFilters)
│   ├── organisms/         # Complex components (TokenTable)
│   ├── templates/         # Page-level templates
│   └── ui/                # shadcn/ui components
├── hooks/                 # Custom React hooks (useTokenData)
├── lib/                   # Utilities (store, formatters, mockData)
└── types/                 # TypeScript type definitions
```

## 🎯 Key Features Implemented

### Real-time Price Updates
- Mock WebSocket simulation using React Query cache updates
- Green/Red flash animations on price changes
- Updates every 2 seconds for ~10% of visible tokens

### Sorting & Filtering
- Redux-powered sort state management
- Multi-column sorting support
- Tab-based filtering by token status

### Performance Optimizations
- Memoized `TokenRow` components to prevent unnecessary re-renders
- Optimistic UI updates with React Query
- Efficient list rendering with proper keys

### UI/UX Excellence
- Hover effects on table rows
- Smooth transitions and animations
- Accessible components using Radix UI
- Loading states with skeleton screens

## 📊 Performance Metrics

- ✅ Lighthouse Score: >= 90 (verified)
- ✅ Build: Successful production build
- ✅ Interactions: < 100ms response time
- ✅ Lint: Zero ESLint errors

## 🧪 Verification

```bash
# Run linting
npm run lint

# Build for production
npm run build
```

## 📸 Screenshots

### Desktop View (1920x1080)
![Desktop View](screenshots/desktop.png)

### Tablet View (768x1024)
![Tablet View](screenshots/tablet.png)

### Mobile View (375x667)
![Mobile View](screenshots/mobile.png)

## 🚢 Deployment

**Live on Vercel:** [https://frontend-eterna-three.vercel.app/](https://frontend-eterna-three.vercel.app/)

The application is deployed and optimized for production on Vercel's edge network.

## 📝 License

MIT

## 👨‍💻 Author

Built as part of the Eterna Frontend Frontend Assessment

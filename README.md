# FrontPrep

A modern, full-featured web platform for frontend developer interview preparation. Master coding concepts, practice problems, and ace your next technical interview with structured learning paths and mock interviews.

![Next.js](https://img.shields.io/badge/Next.js-16.2.0-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.2.4-blue?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwindcss)

## Features

- **Learning Modules** - Comprehensive lessons on HTML, React, Next.js, and modern frontend development
- **Practice Problems** - Hands-on coding exercises ranging from beginner to advanced difficulty
- **Quiz Hub** - Test your knowledge with categorized quizzes and track your scores
- **Mock Interviews** - Schedule and practice live interview sessions with feedback
- **Study Guide** - Follow a curated 3-phase learning path with progress tracking
- **Dashboard** - Monitor your progress, stats, and recent activity

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 16.2.0 (App Router) |
| UI Library | React 19.2.4 |
| Styling | Tailwind CSS v4 |
| Components | shadcn/ui + Radix UI |
| Icons | Lucide React |
| Fonts | Geist Sans + Geist Mono |

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm, yarn, or bun package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd frontprep
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open the app**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint code analysis |

## Project Structure

```
src/
├── app/                        # Next.js App Router pages
│   ├── page.js                 # Home/Dashboard
│   ├── layout.js               # Root layout with Navbar
│   ├── globals.css             # Global styles (Tailwind v4)
│   ├── learn/                  # Learning modules
│   │   ├── page.js             # Module list
│   │   └── [id]/page.js        # Dynamic topic detail
│   ├── practice/               # Practice problems
│   ├── quiz/                   # Quiz hub
│   ├── mock-interview/         # Mock interviews
│   └── study-guide/            # Structured curriculum
├── components/
│   ├── ui/                     # shadcn UI primitives
│   ├── dashboard/              # Dashboard-specific components
│   ├── header/                 # Navigation (Navbar)
│   ├── learn/                  # Learning components
│   └── reuseable/              # Shared components (Title)
├── lib/
│   ├── utils.js                # cn() utility helper
│   └── learningData.js         # Learning content data
└── hooks/
    └── use-mobile.js           # Mobile breakpoint hook
```

## Pages Overview

| Route | Description |
|-------|-------------|
| `/` | Dashboard with stats, quick actions, and activity |
| `/learn` | Browse all learning modules |
| `/learn/[id]` | Individual topic detail with code examples |
| `/practice` | Coding practice problem sets with progress |
| `/quiz` | Quiz hub with category filtering |
| `/mock-interview` | Interview scheduling and history |
| `/study-guide` | 3-phase structured learning curriculum |

## Learning Curriculum

The study guide organizes content into three phases:

1. **Foundation Building** (2-3 weeks)
   - HTML Basics & Semantics
   - Mastering React Hooks

2. **Framework Mastery** (1-2 weeks)
   - Next.js App Router Fundamentals

3. **Performance & Best Practices** (1-2 weeks)
   - Frontend Performance Optimization
   - Robust API Handling

## Color Theme

The app uses modern OKLCH color space with full dark mode support:

- **Primary**: Blue (`oklch(0.6231 0.1880 259.8145)`)
- **Dark Mode**: Toggle via `.dark` class on HTML element
- **Font**: Geist Sans (sans-serif), Geist Mono (monospace)

## Code Quality

- ESLint configured for code analysis
- Build passes with no errors
- All pages statically generated where possible
- Dynamic routing for topic detail pages

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add your feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

## License

MIT License - feel free to use this project for learning or building your own interview prep platform.

## Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [shadcn/ui](https://ui.shadcn.com/) - UI component library
- [Radix UI](https://www.radix-ui.com/) - Accessible primitives
- [Lucide Icons](https://lucide.dev/) - Icon library
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS

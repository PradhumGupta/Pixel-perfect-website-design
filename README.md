# Pixel-Perfect Website Design

A modern, responsive SaaS dashboard template with a pixel-perfect landing page. Built with React, TypeScript, and Tailwind CSS. Features a complete authentication system, dark/light mode toggle, and a fully-functional admin dashboard with user management.

![Landing Page Hero Section](./screenshot.png)
---

## 🎯 Overview

This project is a premium SaaS template that combines a beautiful landing page with an enterprise-grade dashboard. It's designed to be a starting point for building modern web applications with a focus on design excellence and developer experience.

**Live Features:**

- 🎨 Pixel-perfect responsive design
- 🌓 Dark/Light theme toggle with localStorage persistence
- 👤 User authentication (Login/Signup)
- 📊 Interactive dashboard with multiple views
- 👥 User directory with search, filtering, and pagination
- ⚙️ Settings page with profile management
- 📱 Fully responsive mobile-first design

---

## 🛠️ Tech Stack

| Layer                | Technology                                                                        |
| -------------------- | --------------------------------------------------------------------------------- |
| **Runtime**          | [Node.js](https://nodejs.org/)                                                    |
| **Framework**        | [React 18](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/) |
| **Build Tool**       | [Vite](https://vitejs.dev/)                                                       |
| **Styling**          | [Tailwind CSS](https://tailwindcss.com/) with [PostCSS](https://postcss.org/)     |
| **UI Components**    | [shadcn/ui](https://ui.shadcn.com/) (Radix UI)                                    |
| **Icons**            | [Lucide React](https://lucide.dev/)                                               |
| **Routing**          | [React Router](https://reactrouter.com/)                                          |
| **State Management** | React Context API                                                                 |
| **Package Manager**  | npm                                                                               |

---

## 📦 Setup & Installation

### Prerequisites

- **Node.js** v16 or higher
- **npm** v8 or higher

### Installation Steps

1. **Clone the repository** (or extract the project)

   ```bash
   cd "Pixel-perfect website design"
   ```

2. **Install dependencies**

   ```bash
   npm i
   ```

   This will install all required packages as defined in `package.json`, including Radix UI components, Lucide icons, and Tailwind CSS.

3. **Start the development server**

   ```bash
   npm run dev
   ```

   The server will start at `http://localhost:5172`

4. **Build for production**
   ```bash
   npm run build
   ```
   Creates optimized production build in the `dist/` directory.

---

## ✨ Features Checklist

### Landing Page

- [x] Responsive header with navigation and CTA buttons
- [x] Hero section with compelling headline and call-to-action
- [x] Features showcase section with icons
- [x] Circular design elements and visual hierarchy
- [x] Companies/social proof section
- [x] Trial/subscription section
- [x] Contact/feedback section
- [x] Footer with links and information

### Authentication

- [x] Login page with email & password validation
- [x] Signup page with user registration
- [x] Form state management
- [x] Password field masking
- [x] Navigation between login/signup and home
- [x] Persistent login state using localStorage

### Dashboard (Protected Routes)

- [x] Persistent sidebar navigation
- [x] Dashboard overview page with key metrics
- [x] Real-time user data fetching from API
- [x] Users/Directory page with:
  - [x] Search functionality
  - [x] Sorting (A-Z ascending/descending)
  - [x] Pagination controls
  - [x] User detail modal
  - [x] Data grid with responsive columns
- [x] Settings page with:
  - [x] Profile management (name, email)
  - [x] Theme toggle (Dark/Light mode)
  - [x] Profile data persistence

### Design System

- [x] Dark theme (primary)
- [x] Light theme (secondary)
- [x] Purple/Pink gradient accents
- [x] Consistent spacing and typography
- [x] Responsive breakpoints (mobile, tablet, desktop)
- [x] Smooth animations and transitions
- [x] Accessibility considerations

### Technical Features

- [x] React Context for global state management
- [x] localStorage for persistence
- [x] Responsive grid layouts
- [x] Icon system (24px standard)
- [x] Gradient buttons and elements
- [x] Modal dialogs with animations
- [x] Loading and error states
- [x] TypeScript type safety throughout

---

## 🎨 Key Design Decisions & Tradeoffs

### 1. **Context API vs Redux**

**Decision:** React Context API for state management  
**Rationale:**

- Simple, global state needs (theme, profile) don't justify Redux complexity
- Fewer dependencies = smaller bundle size
- Faster development cycle for prototyping
  **Tradeoff:** May need refinement if app grows significantly; Redux could be added later

### 2. **localStorage for Persistence**

**Decision:** localStorage for theme and profile state  
**Rationale:**

- No backend dependency for prototype phase
- Instant persistence without API calls
- Works offline
  **Tradeoff:** Data is only stored locally; not synced across devices. Would require backend implementation for production

### 3. **Mock Data from JSONPlaceholder**

**Decision:** Using JSONPlaceholder API for user data  
**Rationale:**

- No need to set up a backend for demo purposes
- Realistic API experience
- Free, reliable public API
  **Tradeoff:** Data is read-only; would need a real backend for full CRUD operations

### 4. **Tailwind CSS + shadcn/ui**

**Decision:** Utility-first CSS with pre-built Radix UI components  
**Rationale:**

- Rapid development with minimal custom CSS
- 40+ accessible UI components out of the box
- Consistent design system
- Highly customizable via Tailwind
  **Tradeoff:** Larger initial bundle; requires familiarity with Tailwind's utility classes

### 5. **TypeScript Throughout**

**Decision:** 100% TypeScript codebase  
**Rationale:**

- Type safety catches errors at development time
- Better IDE support and autocomplete
- Self-documenting code through interfaces
  **Tradeoff:** Build step required; learning curve for JavaScript-only developers

### 6. **Client-Side Routing with React Router**

**Decision:** SPA with client-side routing (no SSR)  
**Rationale:**

- Faster navigation between pages
- Simpler deployment (no server required)
- Great developer experience
  **Tradeoff:** Initial load includes entire app; SEO considerations for production

### 7. **Dark Theme as Default**

**Decision:** Dark theme is the primary design  
**Rationale:**

- Modern aesthetic, easier on eyes
- Growing user preference for dark modes
- Reduces power consumption on OLED screens
  **Tradeoff:** Light theme is secondary; may need more refinement

### 8. **No Form Validation Library**

**Decision:** Basic HTML5 validation in forms  
**Rationale:**

- Keeps dependencies minimal
- Sufficient for current use case
- Fast form submission
  **Tradeoff:** Would need to add libraries like React Hook Form or Formik for complex validation rules

### 9. **Vite over Create React App**

**Decision:** Vite for build tooling  
**Rationale:**

- 10-100x faster development server
- Faster builds
- Modern ES modules
- Better HMR (Hot Module Replacement)
  **Tradeoff:** Requires Node.js knowledge; less documentation for absolute beginners

### 10. **Component Co-location**

**Decision:** Components, styles, and logic in same file  
**Rationale:**

- Easier to find related code
- Simpler refactoring
- Clear component boundaries
  **Tradeoff:** Larger individual files; might need folder structure refactoring as app grows

---

## 📝 License

This project is provided as-is for personal and educational use.

---

**Happy coding! 🚀**

# 🚀 LaunchFlow Startup Frontend Template

A production-ready, minimalist, and ultra-high-performance **Next.js 16 (App Router)** template designed for modern SaaS and Web Applications.

---

## ✨ Features Included

- **⚡ Modern Tech Stack**: Next.js 16 (App Router + Turbopack), React 19, TypeScript, Tailwind CSS v4.
- **🔐 Complete Auth Workflow**:
  - Sign In (`/login`)
  - Registration (`/register`)
  - Forgot Password with 6-digit Gmail OTP verification (`/forgot-password`)
  - Password Reset (`/reset-password`)
- **📊 Clean Dashboard Shell**:
  - Full-width fluid responsive layout
  - Header user greeting (`Welcome back, Alex Rivera 👋`)
  - Notification Bell & Profile dropdown menu (`Settings`, `Logout`)
  - Sub-routes (`/dashboard`, `/analytics`, `/projects`, `/customers`, `/settings`)
- **🎨 Global Theme System**:
  - CSS variables for 1-click re-branding (`--primary`, `--secondary`, `--background`, `--card`)
- **🔔 Toast System**: Sonner toast notifications positioned at bottom-right.
- **📝 Form Validation**: Centralized Zod schemas + `react-hook-form`.

---

## 📁 Directory Structure

```text
src/
├── app/
│   ├── (auth)/             # Login, Register, Forgot Password, Reset Password
│   ├── dashboard/          # Dashboard layout & sub-pages (Analytics, Projects, Customers, Settings)
│   ├── globals.css         # Global HSL design variables & Tailwind theme configuration
│   ├── layout.tsx          # Root layout with Plus Jakarta Sans & Sonner Toaster
│   └── page.tsx            # High-conversion Landing Page
├── components/
│   ├── common/             # Reusable UI (Container, Header, Footer, Logo, PageHeader, EmptyState, Skeleton)
│   ├── landing/            # Landing page sections (Hero, Features, Pricing, Testimonials, FAQ)
│   └── ui/                 # Accessible UI components (Button)
├── config/
│   └── site.ts             # Centralized site configuration & navigation
├── lib/
│   └── validations/        # Zod validation schemas
└── types/                  # TypeScript type definitions
```

---

## 🚀 Getting Started

### 1. Installation

```bash
bun install # or npm install
```

### 2. Run Development Server

```bash
bun run dev # or npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
bun run build # or npm run build
```

---

## 🎨 Changing Brand Theme Colors

To customize the primary color for your startup, open `src/app/globals.css` and update `--primary`:

```css
:root {
  /* Change this hex/HSL to your startup's brand color */
  --primary: #2563eb;
}
```

The entire landing page, auth forms, buttons, badges, and dashboard layout will automatically update!

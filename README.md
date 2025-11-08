# Full-Stack Next.js Starter

A comprehensive, production-ready Next.js 15 starter template with Shadcn/UI, Tailwind CSS v4, TypeScript, and powerful integrations. Perfect for building modern web applications quickly.

![Next.js](https://img.shields.io/badge/Next.js-15.3.5-black)
![React](https://img.shields.io/badge/React-19.0.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8)

## ✨ Features

### 🎨 UI & Design
- **60+ Shadcn/UI Components** - Complete component library with buttons, cards, forms, dialogs, and more
- **Tailwind CSS v4** - Latest version with custom design tokens and dark mode support
- **Radix UI Primitives** - Accessible, unstyled components as foundation
- **Framer Motion** - Smooth animations and transitions
- **Lucide Icons** - Beautiful, consistent icon set
- **Next Themes** - Easy dark mode implementation

### 🚀 Framework & Performance
- **Next.js 15** - Latest App Router with Server Components
- **React 19** - Newest React features and improvements
- **Turbopack** - Lightning-fast development with Turbopack bundler
- **TypeScript 5** - Full type safety across the application
- **Image Optimization** - Automatic image optimization with next/image

### 🔧 Developer Experience
- **Error Tracking** - Built-in error reporter for debugging
- **Visual Editing** - Visual editing tools for content management
- **Hot Reload** - Fast refresh for instant development feedback
- **ESLint** - Code quality and consistency
- **PostCSS** - Modern CSS processing

### 📦 Integrations & Libraries
- **React Hook Form** - Performant form handling with validation
- **Zod** - TypeScript-first schema validation
- **Date-fns** - Modern date utility library
- **Recharts** - Composable charting library
- **React Dropzone** - File upload with drag & drop
- **Sonner** - Beautiful toast notifications

### 🔐 Backend Ready
- **Better Auth** - Modern authentication library
- **Drizzle ORM** - Type-safe database toolkit
- **LibSQL** - SQLite for edge and serverless
- **Stripe** - Payment processing integration
- **Bcrypt** - Secure password hashing

### 🎭 Advanced Features
- **React Three Fiber** - 3D graphics with Three.js
- **COBE** - Interactive globe visualization
- **Swiper** - Modern touch slider
- **React Syntax Highlighter** - Code syntax highlighting
- **Particles** - Background particle effects

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or later
- **Bun** (recommended) or npm/yarn/pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd <your-project-name>
   ```

2. **Install dependencies**
   ```bash
   bun install
   # or
   npm install
   ```

3. **Run the development server**
   ```bash
   bun dev
   # or
   npm run dev
   ```

4. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see your application.

## 📁 Project Structure

```
.
├── public/                 # Static assets
│   ├── next.svg
│   ├── vercel.svg
│   └── ...
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── globals.css    # Global styles with Tailwind
│   │   ├── layout.tsx     # Root layout
│   │   ├── page.tsx       # Home page
│   │   └── favicon.ico    # App icon
│   ├── components/        # React components
│   │   ├── ui/           # Shadcn/UI components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   └── ... (60+ components)
│   │   └── ErrorReporter.tsx
│   ├── hooks/            # Custom React hooks
│   │   └── use-mobile.ts
│   ├── lib/              # Utility functions
│   │   ├── utils.ts      # Helper functions (cn, etc.)
│   │   └── hooks/        # Additional hooks
│   └── visual-edits/     # Visual editing tools
├── components.json       # Shadcn/UI configuration
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript configuration
├── postcss.config.mjs    # PostCSS configuration
└── next.config.ts        # Next.js configuration
```

## 🎨 Available Components

### Layout Components
- **Card** - Flexible card container with header, content, and footer
- **Accordion** - Collapsible content sections
- **Tabs** - Tabbed interface for organizing content
- **Separator** - Visual divider between sections
- **Scroll Area** - Custom scrollable area

### Form Components
- **Button** - Multiple variants and sizes
- **Input** - Text input with validation
- **Textarea** - Multi-line text input
- **Select** - Dropdown selection
- **Checkbox** - Boolean input
- **Radio Group** - Single selection from multiple options
- **Switch** - Toggle switch
- **Slider** - Range input
- **Calendar** - Date picker
- **Form** - Form wrapper with React Hook Form integration

### Feedback Components
- **Alert** - Contextual feedback messages
- **Alert Dialog** - Modal confirmation dialogs
- **Dialog** - General purpose modal
- **Sheet** - Slide-out panel
- **Toast** - Notification messages (Sonner)
- **Progress** - Progress indicator
- **Skeleton** - Loading placeholder

### Navigation Components
- **Navigation Menu** - Main navigation
- **Breadcrumb** - Breadcrumb navigation
- **Pagination** - Page navigation
- **Sidebar** - Collapsible sidebar layout

### Data Display
- **Table** - Data table with sorting and filtering
- **Badge** - Status indicators
- **Avatar** - User profile image
- **Tooltip** - Contextual information on hover
- **Hover Card** - Rich hover content
- **Popover** - Floating content container

### And many more...

## 🎯 Usage Examples

### Using Components

```tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MyPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hello World</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Click me</Button>
      </CardContent>
    </Card>
  );
}
```

### Styling with Tailwind

```tsx
<div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-primary to-secondary">
  <h1 className="text-4xl font-bold text-white">
    Welcome
  </h1>
</div>
```

### Using the cn() Utility

```tsx
import { cn } from "@/lib/utils";

<div className={cn(
  "base-styles",
  isActive && "active-styles",
  className
)}>
  Content
</div>
```

## 🎨 Customization

### Tailwind Configuration

The project uses Tailwind CSS v4 with custom design tokens. Edit `src/app/globals.css` to customize:

```css
:root {
  --radius: 0.625rem;
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  /* ... more tokens */
}
```

### Adding New Components

Use Shadcn/UI CLI to add more components:

```bash
npx shadcn@latest add <component-name>
```

### Dark Mode

Toggle dark mode by adding the `dark` class to the root element:

```tsx
<html className="dark">
  {/* Your app */}
</html>
```

## 🔧 Scripts

- `bun dev` - Start development server with Turbopack
- `bun build` - Build for production
- `bun start` - Start production server
- `bun lint` - Run ESLint

## 📦 Key Dependencies

### Core
- `next` (15.3.5) - React framework
- `react` (19.0.0) - UI library
- `typescript` (5.x) - Type safety

### UI & Styling
- `tailwindcss` (v4) - Utility-first CSS
- `@radix-ui/*` - Accessible component primitives
- `framer-motion` (12.x) - Animation library
- `lucide-react` - Icon library

### Forms & Validation
- `react-hook-form` (7.x) - Form management
- `zod` (4.x) - Schema validation
- `@hookform/resolvers` - Form validation resolvers

### Backend & Data
- `better-auth` (1.3.10) - Authentication
- `drizzle-orm` (0.44.7) - ORM toolkit
- `@libsql/client` - Database client
- `stripe` (19.x) - Payment processing

### Utilities
- `date-fns` (4.x) - Date utilities
- `clsx` & `tailwind-merge` - Class name handling
- `sonner` (2.x) - Toast notifications

## 🔐 Environment Variables

Create a `.env.local` file for environment variables:

```env
# Database
DATABASE_URL=

# Authentication
AUTH_SECRET=
AUTH_URL=

# Stripe (if using payments)
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# Add other environment variables as needed
```

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Configure environment variables
4. Deploy!

### Other Platforms

The project can be deployed to any platform that supports Next.js:
- **Netlify**
- **Railway**
- **Cloudflare Pages**
- **AWS Amplify**
- **Self-hosted with Docker**

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Shadcn/UI](https://ui.shadcn.com/) - Beautiful component library
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Radix UI](https://www.radix-ui.com/) - Unstyled, accessible components
- [Vercel](https://vercel.com/) - Deployment platform

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Shadcn/UI Documentation](https://ui.shadcn.com)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 💬 Support

For support, please open an issue in the GitHub repository.

---

**Built with ❤️ using Next.js 15, React 19, and Tailwind CSS v4**
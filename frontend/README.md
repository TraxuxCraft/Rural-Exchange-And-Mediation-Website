# 🌾 Rural Exchange & Meditation Web Application

A modern, responsive web application built with Next.js, TypeScript, and Tailwind CSS, designed to connect people with rural communities through meaningful exchanges and mindful meditation practices.

## ✨ Features

### 🎨 Modern UI/UX
- **Unique Animated Backgrounds** - Each page features custom animated backgrounds with live animations
- **Smooth Transitions** - Framer Motion powered animations throughout the site
- **Responsive Design** - Fully responsive across all devices (mobile, tablet, desktop)
- **Dark Mode Support** - Automatic dark/light theme switching
- **Interactive Elements** - Hover effects, pop-ups, slide-ins, and more

### 📱 Pages

1. **Home** - Hero section with floating animations, features grid, testimonials, and how it works
2. **About** - Company mission, values, timeline, and team members
3. **Exchange** - Browse rural exchange programs with filtering and detailed information
4. **Meditation** - Guided meditation techniques, benefits, timer, and retreats
5. **Blog** - Article listings with categories, tags, and newsletter subscription
6. **Contact** - Contact form, FAQ section, and office location

### 🚀 Performance Optimized
- Built with Next.js 15 for optimal performance
- Server-side rendering (SSR) and static generation
- Optimized for low-end and high-end devices
- Fast page loads and smooth animations
- Code splitting and lazy loading

## 🛠️ Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Package Manager:** npm
- **Linting:** ESLint

## 📦 Installation

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Steps

1. Clone the repository:
```bash
git clone <repository-url>
cd Rural-Exchange-and-Meditation-app-2/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎯 Getting Started

The development server will automatically reload when you make changes to the code.

- Main page: `src/app/page.tsx`
- Layout: `src/app/layout.tsx`
- Components: `src/components/`
- Styles: `src/app/globals.css`

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## 🎨 Animation Features

Each page includes unique animations and backgrounds:

### Home Page
- Mouse-following gradient effect
- Floating particles animation
- Rotating gradient orbs
- Testimonial cards with hover effects
- Step-by-step process animation

### About Page
- Timeline with side-by-side animations
- Team member cards with rotation effects
- Milestone markers with progress indicators
- Floating icons

### Exchange Page
- Category filter with smooth transitions
- Program cards with hover lift effect
- Animated program icons
- Wave pattern backgrounds

### Meditation Page
- Breathing animation for relaxation
- Gradient orbs pulsing effect
- Technique cards with flip animations
- Timer interface with smooth transitions

### Blog Page
- Featured post highlight with scale effects
- Tag cloud with interactive hover states
- Newsletter section with animated icon
- Article cards with image transitions

### Contact Page
- Form fields with focus animations
- FAQ accordion with smooth reveals
- Contact card hover effects
- Map placeholder with gradient

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── blog/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── exchange/
│   │   │   └── page.tsx
│   │   ├── meditation/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       ├── Footer.tsx
│       └── Navigation.tsx
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 🌈 Color Scheme

The application uses a nature-inspired color palette:

- **Primary Green**: `#059669` (Emerald)
- **Secondary Teal**: `#14b8a6` (Teal)
- **Accent Colors**: Amber, Blue, Purple, Indigo
- **Dark Mode**: Gray scale with accent overlays

## 🚀 Build Commands

```bash
# Development
npm run dev          # Start development server with Turbopack

# Production
npm run build        # Build for production
npm start            # Start production server

# Linting
npm run lint         # Run ESLint
```

## 🌐 Cross-Platform Support

This application is fully cross-platform and works seamlessly on:

- ✅ Windows (7, 8, 10, 11)
- ✅ macOS (10.15+)
- ✅ Linux (Ubuntu, Debian, Fedora, etc.)
- ✅ Mobile browsers (iOS Safari, Android Chrome)
- ✅ Tablets (iPad, Android tablets)

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: 1024px - 1536px
- **Large Desktop**: > 1536px

## ⚡ Performance Optimizations

1. **Image Optimization** - Using Next.js Image component
2. **Code Splitting** - Automatic route-based code splitting
3. **Lazy Loading** - Components loaded on-demand
4. **Caching** - Aggressive caching strategies
5. **Minification** - CSS and JS minification
6. **Tree Shaking** - Removing unused code
7. **Font Optimization** - Self-hosted optimized fonts

## 🔧 Configuration Files

- `next.config.ts` - Next.js configuration
- `tailwind.config.ts` - Tailwind CSS configuration (v4)
- `tsconfig.json` - TypeScript configuration
- `eslint.config.mjs` - ESLint configuration
- `postcss.config.mjs` - PostCSS configuration

## 🎯 Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Opera (latest 2 versions)

## 📚 Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)

## 🚀 Deployment

### Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com):

```bash
npm install -g vercel
vercel
```

### Other Platforms

You can also deploy to:
- **Netlify** - Static site hosting
- **AWS Amplify** - Full-stack cloud platform
- **Google Cloud** - Cloud Run or App Engine
- **Docker** - Containerized deployment

## 📄 License

This project is created for Rural Exchange & Meditation platform.

## 👥 Contributors

Built with ❤️ by the Rural Exchange & Meditation team

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Support

For support, email hello@ruralexchange.com or visit our contact page.

---

**Made with Next.js, TypeScript, and Tailwind CSS** 🚀

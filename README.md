# Immersive Developer Portfolio 🚀

A stunning, immersive portfolio website built with React, Three.js, and Tailwind CSS featuring 3D graphics, animated skill logos, and interactive effects designed to stand out and land your next job.

## ✨ Features

### 🎨 Visual Excellence
- **3D Background Scene**: Interactive Three.js scene with animated spheres and floating cubes
- **Cursor Glow Effect**: Dynamic radial gradient that follows your mouse
- **Glassmorphism Design**: Modern backdrop blur effects with translucent cards
- **Gradient Animations**: Smooth color transitions and animated backgrounds
- **Dark Theme**: Eye-catching purple/pink gradient theme

### 🎭 Animations & Interactions
- **Framer Motion**: Smooth page transitions and scroll animations
- **Animated Skill Icons**: Each skill icon floats and rotates on hover
- **Hover Effects**: Cards lift and scale with glowing shadows
- **Staggered Animations**: Elements appear sequentially for impact
- **Interactive 3D Scene**: Auto-rotating camera with orbit controls

### 🛠️ Tech Stack Display
- **Animated Logos**: All skills feature their official brand icons (Java, JavaScript, TypeScript, Python, C, SQL, React, Node.js, Spring Boot, PostgreSQL, MongoDB)
- **Company Logos**: ADnovum and ZLI Zürich logos in experience cards
- **Color-Coded**: Each technology has its signature brand color

### 📱 Responsive Design
- Mobile-first approach
- Smooth scrolling navigation
- Sections: About, Experience, Skills, Projects, Contact
- Professional layout optimized for recruiters

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install --legacy-peer-deps
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The build output will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization

Update the following in `src/App.jsx`:

- **Personal Information**: Update name and location in the hero section
- **Experience**: Modify the `experiences` array with your work history
- **Skills**: Update the `skills` array with your technologies
- **Projects**: Add your projects to the `projects` array
- **Contact Links**: Update email, GitHub, and LinkedIn URLs
- **Company Logos**: Replace logo URLs with your company logos

### Color Scheme

The portfolio uses a purple/pink gradient theme. To change colors, modify the Tailwind classes:
- Primary: `purple-400` to `purple-600`
- Accent: `pink-500` to `pink-600`
- Background: `slate-950` to `purple-950`

## 🛠️ Technologies

- **React 18**: Component-based UI library
- **Three.js**: 3D graphics and animations
- **@react-three/fiber**: React renderer for Three.js
- **@react-three/drei**: Useful helpers for react-three-fiber
- **Framer Motion**: Advanced animation library
- **React Icons**: Icon library with brand logos
- **Tailwind CSS 3**: Utility-first CSS framework
- **Vite 5**: Next-generation frontend tooling

## 🎯 Key Highlights for Employers

- Demonstrates advanced React and Three.js skills
- Shows attention to UI/UX design principles
- Proves ability to work with modern animation libraries
- Clean, maintainable code structure
- Performance-optimized 3D rendering
- Mobile-responsive implementation

## 📄 License

MIT

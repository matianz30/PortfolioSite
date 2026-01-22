import { useEffect, useState } from 'react';
import { SceneProvider } from './context/SceneContext';
import { ProjectProvider } from './context/ProjectContext';
import { useScrollProgress } from './hooks/useScrollProgress';
import Scene3D from './components/Scene3D';
import Navigation from './components/Navigation';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import SkillsAlternative from './components/sections/SkillsAlternative';
import Projects from './components/sections/Projects';
import Contact from './components/sections/Contact';

const AppContent = () => {
  useScrollProgress();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Cursor glow effect */}
      <div
        className="fixed pointer-events-none w-96 h-96 rounded-full opacity-20 blur-3xl transition-all duration-300"
        style={{
          zIndex: 5,
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, transparent 70%)',
          left: `${mousePosition.x}%`,
          top: `${mousePosition.y}%`,
          transform: 'translate(-50%, -50%)'
        }}
      />

      {/* 3D Scene Background */}
      <Scene3D />

      {/* Navigation */}
      <Navigation />

      {/* Content Sections */}
      <main className="relative" style={{ zIndex: 20 }}>
        <Hero />
        <About />
        <Experience />
        <SkillsAlternative />
        <Projects />
        <Contact />
      </main>
    </>
  );
};

function App() {
  return (
    <SceneProvider>
      <ProjectProvider>
        <div className="min-h-screen text-white overflow-x-hidden" style={{ background: '#0a0a0a' }}>
          <AppContent />
        </div>
      </ProjectProvider>
    </SceneProvider>
  );
}

export default App;

import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { useScene } from '../context/SceneContext';
import HeroScene from './three/HeroScene';
import ProjectsScene from './three/ProjectsScene';
import BackgroundParticles from './three/BackgroundParticles';
import SceneFade from './three/SceneFade';

const Scene3D = () => {
  const sceneContext = useScene();
  const { currentSection = 'hero', scrollProgress = 0 } = sceneContext || {};

  return (
    <div
      className="fixed pointer-events-none"
      style={{
        zIndex: 10,
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh'
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false }}
        style={{ width: '100%', height: '100%' }}
      >
        {/* Dynamic lighting based on section */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={0.8} />

        {/* Background particles - always visible */}
        <BackgroundParticles />

        {/* Colored ambient light per section */}
        {currentSection === 'hero' && <ambientLight intensity={0.3} color="#8b5cf6" />}
        {currentSection === 'about' && <ambientLight intensity={0.3} color="#06b6d4" />}
        {currentSection === 'experience' && <ambientLight intensity={0.3} color="#8b5cf6" />}
        {currentSection === 'skills' && <ambientLight intensity={0.3} color="#8b5cf6" />}
        {currentSection === 'projects' && <ambientLight intensity={0.3} color="#ec4899" />}
        {currentSection === 'contact' && <ambientLight intensity={0.3} color="#8b5cf6" />}

        <Suspense fallback={null}>
          {/* Hero scene with smooth fade */}
          <SceneFade isActive={currentSection === 'hero'}>
            <HeroScene progress={scrollProgress} />
          </SceneFade>

          {/* Projects scene with smooth fade transitions */}
          <SceneFade isActive={currentSection === 'projects'}>
            <ProjectsScene progress={scrollProgress} />
          </SceneFade>

          {/* About, Experience, Skills, and Contact sections - only show background particles */}
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Scene3D;

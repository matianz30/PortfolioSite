import { useEffect, useRef } from 'react';
import { useScroll } from 'framer-motion';
import { useScene } from '../context/SceneContext';

const SECTIONS = ['hero', 'about', 'experience', 'skills', 'projects', 'contact'];

export const useScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const { setCurrentSection, setScrollProgress, setDirection } = useScene();
  const prevScrollY = useRef(0);

  useEffect(() => {
    if (!scrollYProgress) return;

    const unsubscribe = scrollYProgress.on('change', (latest) => {
      // Determine scroll direction
      const direction = latest > prevScrollY.current ? 'down' : 'up';
      setDirection(direction);
      prevScrollY.current = latest;

      // Calculate which section we're in
      const sectionIndex = Math.floor(latest * SECTIONS.length);
      const clampedIndex = Math.min(Math.max(sectionIndex, 0), SECTIONS.length - 1);
      const currentSection = SECTIONS[clampedIndex];

      // Calculate progress within current section (0-1)
      const sectionProgress = Math.max(0, Math.min(1, (latest * SECTIONS.length) - sectionIndex));

      setCurrentSection(currentSection);
      setScrollProgress(sectionProgress);
    });

    return () => unsubscribe();
  }, [scrollYProgress, setCurrentSection, setScrollProgress, setDirection]);

  return { sections: SECTIONS };
};

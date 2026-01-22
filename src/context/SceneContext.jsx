import { createContext, useContext, useState, useEffect } from 'react';

const SceneContext = createContext();

export const SceneProvider = ({ children }) => {
  const [currentSection, setCurrentSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [direction, setDirection] = useState('down');

  const value = {
    currentSection,
    setCurrentSection,
    scrollProgress,
    setScrollProgress,
    direction,
    setDirection
  };

  return (
    <SceneContext.Provider value={value}>
      {children}
    </SceneContext.Provider>
  );
};

export const useScene = () => {
  const context = useContext(SceneContext);
  if (!context) {
    throw new Error('useScene must be used within a SceneProvider');
  }
  return context;
};

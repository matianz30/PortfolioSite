import { createContext, useContext, useState } from 'react';

const ProjectContext = createContext();

export const ProjectProvider = ({ children }) => {
  const [hoveredProject, setHoveredProject] = useState(null);

  const value = {
    hoveredProject,
    setHoveredProject
  };

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    return { hoveredProject: null, setHoveredProject: () => {} };
  }
  return context;
};

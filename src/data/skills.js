export const skills = [
  // Core (center) - Primary languages
  {
    id: 'java',
    name: 'Java',
    category: 'core',
    proficiency: 90,
    experience: '3 years',
    color: '#f89820',
    connections: ['springboot', 'postgresql'],
    orbitRadius: 1.2,
    orbitSpeed: 0.3,
    size: 0.4
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'core',
    proficiency: 95,
    experience: '3 years',
    color: '#f7df1e',
    connections: ['react', 'nodejs', 'typescript'],
    orbitRadius: 1.2,
    orbitSpeed: 0.35,
    size: 0.4
  },
  {
    id: 'python',
    name: 'Python',
    category: 'core',
    proficiency: 75,
    experience: '2 years',
    color: '#3776ab',
    connections: ['c'],
    orbitRadius: 1.2,
    orbitSpeed: 0.32,
    size: 0.35
  },

  // Inner orbit - Frameworks
  {
    id: 'react',
    name: 'React',
    category: 'framework',
    proficiency: 90,
    experience: '2.5 years',
    color: '#61dafb',
    connections: ['javascript', 'nodejs', 'typescript'],
    orbitRadius: 2.5,
    orbitSpeed: 0.4,
    size: 0.3
  },
  {
    id: 'springboot',
    name: 'Spring Boot',
    category: 'framework',
    proficiency: 85,
    experience: '2 years',
    color: '#6db33f',
    connections: ['java', 'postgresql'],
    orbitRadius: 2.5,
    orbitSpeed: 0.35,
    size: 0.3
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'framework',
    proficiency: 85,
    experience: '2 years',
    color: '#339933',
    connections: ['javascript', 'react', 'mongodb'],
    orbitRadius: 2.5,
    orbitSpeed: 0.45,
    size: 0.3
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'framework',
    proficiency: 80,
    experience: '1.5 years',
    color: '#3178c6',
    connections: ['javascript', 'react'],
    orbitRadius: 2.5,
    orbitSpeed: 0.42,
    size: 0.28
  },

  // Outer orbit - Databases and tools
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'database',
    proficiency: 85,
    experience: '2 years',
    color: '#336791',
    connections: ['java', 'springboot', 'sql'],
    orbitRadius: 4,
    orbitSpeed: 0.25,
    size: 0.25
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'database',
    proficiency: 75,
    experience: '1.5 years',
    color: '#47a248',
    connections: ['nodejs', 'sql'],
    orbitRadius: 4,
    orbitSpeed: 0.3,
    size: 0.25
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'database',
    proficiency: 88,
    experience: '2.5 years',
    color: '#e38c00',
    connections: ['postgresql', 'mongodb'],
    orbitRadius: 4,
    orbitSpeed: 0.27,
    size: 0.25
  },
  {
    id: 'c',
    name: 'C',
    category: 'language',
    proficiency: 70,
    experience: '1 year',
    color: '#555555',
    connections: ['python'],
    orbitRadius: 4,
    orbitSpeed: 0.22,
    size: 0.23
  }
];

export const getSkillConnections = () => {
  const connections = [];

  skills.forEach((skill) => {
    skill.connections.forEach((connectedId) => {
      const connectedSkill = skills.find((s) => s.id === connectedId);
      if (connectedSkill) {
        // Avoid duplicate connections
        const exists = connections.some(
          (c) =>
            (c.from === skill.id && c.to === connectedId) ||
            (c.from === connectedId && c.to === skill.id)
        );
        if (!exists) {
          connections.push({
            from: skill.id,
            to: connectedId,
            fromSkill: skill,
            toSkill: connectedSkill
          });
        }
      }
    });
  });

  return connections;
};

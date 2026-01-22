import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useProject } from '../../context/ProjectContext';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { setHoveredProject } = useProject();

  const projects = [
    {
      title: 'TaskFlow Pro',
      description: 'Full-stack task management platform with real-time collaboration, drag-and-drop boards, and team analytics.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Socket.io'],
      gradient: 'from-purple-500 to-pink-500',
      features: ['Real-time collaboration', 'Drag-and-drop boards', 'Team analytics']
    },
    {
      title: 'FinanceTracker',
      description: 'Personal finance management app with budget tracking, expense categorization, and visual reports.',
      technologies: ['React', 'Spring Boot', 'PostgreSQL', 'Chart.js'],
      gradient: 'from-blue-500 to-cyan-500',
      features: ['Budget tracking', 'Expense categorization', 'Visual reports']
    },
    {
      title: 'CodeSnippets Hub',
      description: 'Developer tool for organizing code snippets with syntax highlighting, tags, search, and GitHub sync.',
      technologies: ['TypeScript', 'React', 'MongoDB', 'Express'],
      gradient: 'from-orange-500 to-red-500',
      features: ['Syntax highlighting', 'Tags & search', 'GitHub sync']
    }
  ];

  return (
    <section
      id="projects"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center px-6 py-20"
      style={{ background: 'transparent' }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
        >
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group backdrop-blur-lg bg-slate-900/30 p-6 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 hover:-translate-y-2 cursor-pointer"
            >
              <div className={`w-full h-2 bg-gradient-to-r ${project.gradient} rounded-full mb-6`} />

              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-400 group-hover:to-pink-400 transition-all">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-4">
                <p className="text-sm text-gray-400 mb-2">Key Features:</p>
                <ul className="space-y-1">
                  {project.features.map((feature) => (
                    <li key={feature} className="text-sm text-gray-300 flex items-center">
                      <span className="text-purple-400 mr-2">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-xs font-medium border border-purple-500/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-700">
                <span className="text-sm text-purple-400 group-hover:text-pink-400 transition-colors">
                  View Details →
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

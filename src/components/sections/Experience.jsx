import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      company: 'ADnovum',
      period: '2024 - 2026',
      title: 'Software Developer',
      description: 'Working on enterprise-level software solutions with focus on Java, Spring Boot, and modern web technologies. Contributing to secure financial applications and gaining experience in professional development practices.',
      technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'React'],
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      company: 'ZLI Zürich',
      period: '2023 - 2024',
      title: 'Software Development Apprenticeship',
      description: 'Comprehensive training in software development fundamentals. Built multiple projects using JavaScript, React, and Node.js. Developed strong problem-solving skills and learned industry best practices.',
      technologies: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
      gradient: 'from-cyan-500 to-blue-500'
    }
  ];

  return (
    <section
      id="experience"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center px-6 py-20"
      style={{ background: 'transparent' }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
        >
          Experience
        </motion.h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="backdrop-blur-lg bg-slate-900/30 p-8 rounded-2xl border border-purple-500/20 shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {exp.company}
                  </h3>
                  <p className={`text-lg font-semibold bg-gradient-to-r ${exp.gradient} bg-clip-text text-transparent`}>
                    {exp.title}
                  </p>
                </div>
                <span className="text-gray-400 mt-2 md:mt-0">{exp.period}</span>
              </div>

              <p className="text-gray-300 mb-4 leading-relaxed">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

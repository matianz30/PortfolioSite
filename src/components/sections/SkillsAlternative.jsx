import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import * as SiIcons from 'react-icons/si';

const SkillsAlternative = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: 'Languages',
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'JavaScript', icon: SiIcons.SiJavascript, proficiency: 95, color: '#f7df1e' },
        { name: 'Java', icon: SiIcons.SiOpenjdk, proficiency: 90, color: '#f89820' },
        { name: 'TypeScript', icon: SiIcons.SiTypescript, proficiency: 80, color: '#3178c6' },
        { name: 'Python', icon: SiIcons.SiPython, proficiency: 75, color: '#3776ab' },
        { name: 'C', icon: SiIcons.SiC, proficiency: 70, color: '#555555' },
      ]
    },
    {
      title: 'Frameworks & Libraries',
      color: 'from-cyan-500 to-blue-500',
      skills: [
        { name: 'React', icon: SiIcons.SiReact, proficiency: 90, color: '#61dafb' },
        { name: 'Node.js', icon: SiIcons.SiNodedotjs, proficiency: 85, color: '#339933' },
        { name: 'Spring Boot', icon: SiIcons.SiSpring, proficiency: 85, color: '#6db33f' },
      ]
    },
    {
      title: 'Databases & Tools',
      color: 'from-orange-500 to-red-500',
      skills: [
        { name: 'SQL', icon: SiIcons.SiMysql, proficiency: 88, color: '#e38c00' },
        { name: 'PostgreSQL', icon: SiIcons.SiPostgresql, proficiency: 85, color: '#336791' },
        { name: 'MongoDB', icon: SiIcons.SiMongodb, proficiency: 75, color: '#47a248' },
      ]
    }
  ];

  return (
    <section
      id="skills"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center px-6 py-20"
      style={{ background: 'transparent' }}
    >
      <div className="max-w-7xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-4 text-center bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
        >
          Skills & Technologies
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-400 mb-16 text-center"
        >
          Building with modern tools and frameworks
        </motion.p>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: catIndex * 0.2 }}
              className="backdrop-blur-lg bg-slate-900/30 p-6 rounded-2xl border border-purple-500/20 shadow-xl"
            >
              <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                {category.title}
              </h3>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: catIndex * 0.2 + skillIndex * 0.1 }}
                      className="group"
                    >
                      {/* Skill Header */}
                      <div className="flex items-center gap-3 mb-2">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center text-2xl transition-transform group-hover:scale-110"
                          style={{ backgroundColor: `${skill.color}20`, color: skill.color }}
                        >
                          {Icon && <Icon />}
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-center">
                            <span className="text-white font-semibold">{skill.name}</span>
                            <span className="text-sm text-gray-400">{skill.proficiency}%</span>
                          </div>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full h-2 bg-slate-800/50 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.proficiency}%` } : { width: 0 }}
                          transition={{ duration: 1, delay: catIndex * 0.2 + skillIndex * 0.1 + 0.3 }}
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${skill.color}, ${skill.color}cc)`
                          }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CS50 Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex justify-center"
        >
          <div className="backdrop-blur-lg bg-gradient-to-r from-purple-900/30 to-pink-900/30 px-8 py-4 rounded-full border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
            <p className="text-purple-300 font-semibold text-lg">
              🎓 Harvard CS50 - Introduction to Computer Science
            </p>
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400">
            Continuously learning and exploring new technologies
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsAlternative;

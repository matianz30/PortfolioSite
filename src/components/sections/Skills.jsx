import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center px-6"
      style={{ background: 'transparent' }}
    >
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
        >
          Skills & Technologies
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-400 mb-12"
        >
          Building with modern tools and frameworks
        </motion.p>

        {/* The 3D orbital system renders here via Scene3D */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.4 }}
          className="h-[500px] flex items-center justify-center"
        >
          <p className="text-gray-500 text-lg">
            Interactive 3D skill visualization
          </p>
        </motion.div>

        {/* CS50 Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 inline-block backdrop-blur-lg bg-gradient-to-r from-purple-900/30 to-pink-900/30 px-6 py-3 rounded-full border border-purple-500/30"
        >
          <p className="text-purple-300 font-semibold">
            🎓 Harvard CS50 - Introduction to Computer Science
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

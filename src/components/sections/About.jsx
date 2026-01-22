import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center px-6"
      style={{ background: 'transparent' }}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative group">
            {/* Gradient border effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>

            {/* Image container */}
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-slate-900 bg-gradient-to-br from-purple-900/20 to-cyan-900/20 backdrop-blur-lg flex items-center justify-center">
                {/* Placeholder - User will replace with their selfie */}
                <div className="text-center p-8">
                  <div className="text-6xl mb-4">👤</div>
                  <p className="text-gray-400 text-sm">
                    Replace this with your selfie<br/>
                    Edit: src/components/sections/About.jsx
                  </p>
                  {/*
                  To add your selfie, replace the content above with:
                  <img
                    src="/path-to-your-image.jpg"
                    alt="Your Name"
                    className="w-full h-full object-cover"
                  />
                  */}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="backdrop-blur-lg bg-slate-900/30 p-8 rounded-2xl border border-purple-500/20 shadow-xl"
        >
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            About Me
          </h2>

          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>
              I'm a <span className="text-cyan-400 font-semibold">17-year-old software developer</span> based in Zürich,
              Switzerland, with a passion for building scalable and innovative solutions.
            </p>

            <p>
              Currently working at <span className="text-purple-400 font-semibold">ADnovum</span>, I specialize in
              developing enterprise-level applications using modern tech stacks including Java, Spring Boot,
              React, and Node.js.
            </p>

            <p>
              I've completed <span className="text-pink-400 font-semibold">Harvard's CS50</span> course,
              which strengthened my foundation in computer science and problem-solving.
            </p>

            <p>
              I believe in continuous learning and staying up-to-date with the latest technologies.
              Whether it's frontend, backend, or database design, I enjoy tackling complex challenges
              and turning ideas into reality.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

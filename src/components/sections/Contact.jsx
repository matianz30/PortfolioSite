import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Placeholder contact info - user will provide
  const contactInfo = {
    email: 'your.email@example.com',
    github: 'yourusername',
    linkedin: 'yourprofile'
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center px-6"
      style={{ background: 'transparent' }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
        >
          Let's Build Something Amazing
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-400 mb-12"
        >
          I'm always interested in new opportunities and collaborations
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          {/* Email */}
          <a
            href={`mailto:${contactInfo.email}`}
            className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
          >
            <FaEnvelope className="text-2xl" />
            Email Me
          </a>

          {/* GitHub */}
          <a
            href={`https://github.com/${contactInfo.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-4 backdrop-blur-lg bg-slate-900/50 border-2 border-purple-500/50 rounded-full text-white font-semibold text-lg hover:bg-purple-500/20 hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 hover:scale-105"
          >
            <FaGithub className="text-2xl" />
            GitHub
          </a>

          {/* LinkedIn */}
          <a
            href={`https://linkedin.com/in/${contactInfo.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-4 backdrop-blur-lg bg-slate-900/50 border-2 border-cyan-500/50 rounded-full text-white font-semibold text-lg hover:bg-cyan-500/20 hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300 hover:scale-105"
          >
            <FaLinkedin className="text-2xl" />
            LinkedIn
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-gray-500"
        >
          Built with React, Three.js, and Tailwind CSS
        </motion.p>
      </div>
    </section>
  );
};

export default Contact;

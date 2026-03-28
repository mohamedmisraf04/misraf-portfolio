import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Brain, Cpu, Database } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'AI & Web Projects', value: '3', icon: <Brain className="text-accent-purple mb-2" size={28} /> },
    { label: 'Certifications', value: '3+', icon: <Database className="text-accent-blue mb-2" size={28} /> },
    { label: 'Technical Skills', value: '8+', icon: <Code2 className="text-accent-pink mb-2" size={28} /> },
    { label: 'Academic CGPA', value: '8.2', icon: <Cpu className="text-accent-purple mb-2" size={28} /> },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-accent-blue/10 rounded-full blur-[100px] animate-blob z-0 pointer-events-none"></div>
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-accent-purple/10 rounded-full blur-[120px] animate-blob animation-delay-2000 z-0 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-purple to-accent-blue mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <div className="glass p-8 md:p-10 rounded-3xl border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-blue/10 rounded-bl-full -z-10 group-hover:bg-accent-blue/20 transition-colors duration-500"></div>
              <h3 className="text-2xl font-semibold mb-6 font-outfit text-white">
                Transforming ideas into <span className="text-accent-blue">intelligent digital solutions.</span>
              </h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                Motivated and enthusiastic Computer Science and Engineering student with a strong foundation in programming, problem-solving, and emerging technologies.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Passionate about applying technical skills to real-world projects and eager to contribute meaningfully to innovative tech solutions. I aim to build robust systems that merge software engineering principles with AI capabilities.
              </p>
            </div>
          </motion.div>

          <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4 md:gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass p-6 rounded-2xl border border-white/5 flex flex-col items-center text-center hover:border-white/10 hover:shadow-[0_0_15px_rgba(45,156,219,0.1)] transition-all"
              >
                {stat.icon}
                <h4 className="text-3xl font-bold font-outfit text-white mb-2">{stat.value}</h4>
                <p className="text-sm text-gray-400 font-medium tracking-wide uppercase">{stat.label}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;

import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const customSkills = [
    {
      category: "Programming & Web",
      color: "from-accent-purple to-accent-blue",
      items: ["C Programming", "C++", "Python", "HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"]
    },
    {
      category: "Databases & Tools",
      color: "from-accent-blue to-accent-pink",
      items: ["MySQL", "MongoDB", "Git", "GitHub", "VS Code", "Vercel"]
    },
    {
      category: "Currently Learning",
      color: "from-accent-pink to-accent-purple",
      items: ["AI / Machine Learning", "OpenCV", "Flask", "Full Stack Development", "Data Analytics"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-40 right-10 w-80 h-80 bg-accent-pink/10 rounded-full blur-[100px] animate-blob z-0 pointer-events-none"></div>
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-accent-purple/10 rounded-full blur-[120px] animate-blob animation-delay-2000 z-0 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-4">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-purple to-accent-blue mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {customSkills.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-3xl border border-white/5 hover:border-white/10 hover:shadow-[0_0_30px_rgba(45,156,219,0.1)] transition-all group"
            >
              <h3 className="text-xl font-bold font-outfit text-white mb-6 flex items-center gap-3">
                <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${section.color}`}></span>
                {section.category}
              </h3>

              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-3"
              >
                {section.items.map((skill, i) => (
                  <motion.span
                    key={i}
                    variants={itemVariants}
                    whileHover={{ y: -3, scale: 1.05 }}
                    className="px-4 py-2 rounded-full bg-dark/50 border border-white/5 text-sm text-gray-300 font-medium hover:text-white hover:border-white/20 transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;

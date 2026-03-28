import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Activity, Users, LayoutTemplate } from 'lucide-react';

const GithubIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);

const Projects = () => {
  const projects = [
    {
      title: "AI-Based Smart Traffic Management",
      icon: <Activity className="text-accent-pink" size={32} />,
      summary: "AI-powered traffic analysis and optimization system to reduce congestion.",
      features: [
        "Computer vision & traffic density monitoring",
        "Dynamic signal efficiency controls",
        "Real-time analytics dashboard"
      ],
      tags: ["Python", "OpenCV", "Machine Learning", "Flask"],
      demo: "#",
      github: "#"
    },
    {
      title: "Student Performance Monitoring",
      icon: <Users className="text-accent-blue" size={32} />,
      summary: "AI-driven platform for educators to analyze and predict student academic outcomes.",
      features: [
        "Risk prediction based on academic history",
        "Comprehensive teacher dashboard",
        "Actionable performance analytics"
      ],
      tags: ["MongoDB", "AI Models", "React", "Node.js"],
      demo: "#",
      github: "#"
    },
    {
      title: "Modern Personal Portfolio",
      icon: <LayoutTemplate className="text-accent-purple" size={32} />,
      summary: "Premium and highly responsive developer portfolio with sleek UI/UX.",
      features: [
        "Glassmorphism & modern aesthetics",
        "Smooth scroll-triggered animations",
        "Fully optimized component structure"
      ],
      tags: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
      demo: "#",
      github: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-card/30 relative border-y border-white/5 overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-accent-blue/10 rounded-full blur-[120px] animate-blob z-0 pointer-events-none"></div>
      <div className="absolute -bottom-10 right-1/4 w-80 h-80 bg-accent-pink/10 rounded-full blur-[100px] animate-blob animation-delay-4000 z-0 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-purple to-accent-blue mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            A selection of my best work in AI, Data Analysis, and Web Development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-3xl p-8 border border-white/5 hover:border-white/10 relative group overflow-hidden flex flex-col h-full"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/0 via-transparent to-accent-blue/0 group-hover:from-accent-purple/10 group-hover:to-accent-blue/10 transition-colors duration-500 z-0"></div>

              <div className="relative z-10 flex flex-col h-full">
                <div className="mb-6 w-16 h-16 rounded-2xl bg-dark/50 flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform duration-500">
                  {project.icon}
                </div>

                <h3 className="text-2xl font-bold font-outfit text-white mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-6 flex-grow">{project.summary}</p>

                <div className="mb-6 space-y-2">
                  <p className="text-xs uppercase tracking-wider text-accent-blue font-semibold mb-3">Key Features</p>
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-gray-300">
                      <span className="text-accent-purple mt-1">&rarr;</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-medium text-white/70 bg-white/5 px-3 py-1 rounded-full border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                  <a href={project.demo} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-colors border border-white/5 hover:border-white/10">
                    <ExternalLink size={16} /> Live Demo
                  </a>
                  <a href={project.github} className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/5 hover:border-white/10">
                    <GithubIcon size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;

import React from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, Mail } from 'lucide-react';

const GithubIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);

const LinkedinIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-purple/20 rounded-full blur-[100px] animate-blob z-0 pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-accent-blue/20 rounded-full blur-[100px] animate-blob animation-delay-2000 z-0 pointer-events-none"></div>
      <div className="absolute -bottom-10 left-1/3 w-[500px] h-[500px] bg-accent-pink/10 rounded-full blur-[120px] animate-blob animation-delay-4000 z-0 pointer-events-none"></div>

      <div className="container mx-auto px-6 z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">

          {/* Text Content */}
          <div className="w-full lg:w-[55%] text-center lg:text-left flex flex-col items-center lg:items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-accent-blue font-semibold tracking-wider uppercase mb-4 text-sm md:text-base">
                Welcome to my portfolio
              </h2>
              <h1 className="text-5xl md:text-7xl font-bold font-outfit mb-4 leading-tight">
                Hi, I'm <br className="hidden md:block" />
                <span className="text-gradient">J. Mohamed Misraf</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="h-12 mb-6"
            >
              <p className="text-xl md:text-2xl text-gray-300 font-medium">
                <span className="text-white">Computer Science Engineering Student</span>
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-gray-400 text-lg mb-8 max-w-2xl leading-relaxed font-light"
            >
              Building intelligent, impactful, and future-ready digital solutions.
              Engineering impactful solutions through code, creativity, and emerging technologies.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap items-center gap-4 mb-8 justify-center lg:justify-start"
            >
              <a
                href="#projects"
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-accent-purple to-accent-blue text-white font-medium flex items-center gap-2 hover:shadow-[0_0_20px_rgba(45,156,219,0.5)] transition-all transform hover:-translate-y-1"
              >
                View Projects <ArrowRight size={18} />
              </a>
              <a
                href="#contact"
                className="px-8 py-3.5 rounded-full glass border border-white/10 hover:border-white/30 text-white font-medium flex items-center gap-2 transition-all transform hover:-translate-y-1 hover:bg-white/5"
              >
                <Download size={18} /> Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex items-center gap-5 justify-center lg:justify-start"
            >
              <a href="https://www.linkedin.com/in/mohamed-misraf-a34188285/" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full hover:bg-white/10 text-gray-400 hover:text-[#0a66c2] transition-colors border border-white/5 hover:border-white/20">
                <LinkedinIcon size={22} />
              </a>
              <a href="https://github.com/mohamedmisraf04" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors border border-white/5 hover:border-white/20">
                <GithubIcon size={22} />
              </a>
              <a href="mailto:mohamedmisraf04.@gmail.com" className="p-3 glass rounded-full hover:bg-white/10 text-gray-400 hover:text-accent-pink transition-colors border border-white/5 hover:border-white/20">
                <Mail size={22} />
              </a>
            </motion.div>
          </div>

          {/* Right Image/Graphic Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="w-full lg:w-[45%] flex justify-center lg:justify-end mt-12 lg:mt-0"
          >
            <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
              {/* Glowing ring */}
              <div className="absolute inset-0 rounded-full border border-accent-purple/30 animate-[spin_10s_linear_infinite]"></div>
              <div className="absolute inset-4 rounded-full border border-accent-blue/30 border-dashed animate-[spin_15s_linear_infinite_reverse]"></div>
              <div className="absolute inset-8 rounded-full border border-accent-pink/20 animate-[spin_20s_linear_infinite]"></div>

              {/* Premium Avatar Container */}
              <div className="absolute inset-10 rounded-full bg-[#0a0a0a] border border-white/10 z-10 flex items-center justify-center overflow-hidden group shadow-[0_0_60px_rgba(45,156,219,0.15)] hover:shadow-[0_0_80px_rgba(155,81,224,0.3)] transition-all duration-700">
                <div className="w-full h-full bg-gradient-to-br from-[#111] to-[#050505] flex flex-col items-center justify-center relative">
                  {/* Animated Background Orbs inside the avatar */}
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-accent-purple/30 rounded-full blur-[30px] group-hover:bg-accent-blue/40 transition-colors duration-700"></div>
                  <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-accent-pink/20 rounded-full blur-[30px] group-hover:bg-accent-purple/30 transition-colors duration-700"></div>
                  
                  {/* Glowing Grid Overlay */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] rounded-full"></div>

                  <span className="relative z-10 text-6xl md:text-8xl font-black font-outfit tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-300 to-gray-600 group-hover:from-accent-purple group-hover:via-accent-blue group-hover:to-accent-pink transition-all duration-700 drop-shadow-2xl scale-100 group-hover:scale-110">
                    JMD
                  </span>
                </div>
              </div>

              {/* Floating tech badges */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-16 -left-4 md:-left-8 px-5 py-2 glass rounded-2xl text-sm md:text-base font-medium text-white shadow-lg border border-white/10 backdrop-blur-xl z-20"
              >
                <span className="text-accent-blue">AI/ML</span> Enthusiast
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-24 -right-4 md:-right-8 px-5 py-2 glass rounded-2xl text-sm md:text-base font-medium text-white shadow-lg border border-white/10 backdrop-blur-xl z-20"
              >
                Web Developer
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;

import React, { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'glass py-4 shadow-lg shadow-black/50' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Premium Logo */}
        <a href="#" className="flex items-center gap-3 group relative">
          <div className="relative flex items-center justify-center w-12 h-12">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-purple via-accent-blue to-accent-pink rounded-xl blur-md opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative w-full h-full bg-[#0a0a0a] rounded-xl flex items-center justify-center border border-white/20 z-10 overflow-hidden">
              <div className="absolute w-20 h-4 bg-white/20 rotate-45 transform translate-x-[-40px] group-hover:translate-x-[40px] transition-transform duration-700 ease-in-out"></div>
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 font-outfit font-black text-xl tracking-tighter">JMD</span>
            </div>
          </div>
          <div className="flex flex-col hidden sm:flex">
            <span className="font-outfit font-black text-xl tracking-widest leading-none">
              <span className="text-white">J</span>
              <span className="text-gray-400">M</span>
              <span className="text-accent-blue">D</span>
              <span className="text-accent-pink/80">.</span>
            </span>
            <span className="text-[10px] tracking-[0.3em] text-gray-500 uppercase font-medium mt-1">Portfolio</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6 glass px-6 py-2 rounded-full">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-300 hover:text-white hover:text-gradient transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="px-5 py-2 rounded-full border border-accent-purple/50 hover:bg-accent-purple/10 text-white text-sm font-medium transition-colors glow-effect-hover"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-300 hover:text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass border-t border-white/5 py-6 px-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-gray-300 hover:text-white border-b border-white/5 pb-2"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

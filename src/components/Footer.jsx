import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 bg-[#0a0a0a] border-t border-white/5 relative">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-10 h-10">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-purple via-accent-blue to-accent-pink rounded-lg blur opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative w-full h-full bg-[#0a0a0a] rounded-lg flex items-center justify-center border border-white/20 z-10">
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 font-outfit font-black text-sm tracking-tighter">JMD</span>
            </div>
          </div>
          <span className="font-outfit font-medium text-gray-400">
            <span className="text-white font-bold tracking-wider">JMD</span> &copy; {new Date().getFullYear()}
          </span>
        </div>

        <p className="text-sm text-gray-500 font-light text-center md:text-left">
          Designed & Built with <span className="text-accent-pink">&hearts;</span> by J. Mohamed Misraf
        </p>

        <button 
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors border border-white/5 group"
          aria-label="Scroll to top"
        >
          <ArrowUp size={18} className="group-hover:-translate-y-1 transition-transform" />
        </button>

      </div>
    </footer>
  );
};

export default Footer;

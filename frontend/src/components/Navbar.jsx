import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ستايل موحد للنصوص لضمان الوضوح فوق أي خلفية
  const textStyle = "drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] md:drop-shadow-none transition-all duration-300";

  return (
    <nav 
      className={`fixed top-0 left-0 w-full flex items-center justify-between z-[100] transition-all duration-500 px-4 md:px-20 ${
        isScrolled 
        ? "h-12 bg-[var(--terra-dark-olive)]/90 text-[var(--bg-cream)] backdrop-blur-md shadow-lg" 
        : "h-16 bg-transparent text-[var(--terra-dark-olive)]"
      }`}
    >
      
      {/* اللوقو */}
      <Link to="/" className="relative z-10">
        <span className={`text-xl md:text-3xl font-black tracking-tighter ${textStyle}`}>
          Nest<span className="text-[var(--terra-burnt-orange)]">.</span>
        </span>
      </Link>

      {/* الروابط + الزر */}
      <div className="flex items-center gap-4 md:gap-10">
        
        {/* الروابط - تظهر في الجوال بحجم أصغر */}
        <div className="flex items-center gap-3 md:gap-8 font-medium text-[10px] md:text-xs tracking-[0.15em] uppercase">
          {['Home', 'About', 'Contact'].map((item) => (
            <a 
              key={item}
              href={item === 'Home' ? '/' : `#${item.toLowerCase()}`}
              className={`relative group ${textStyle} hover:text-[var(--terra-burnt-orange)]`}
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-[var(--terra-burnt-orange)] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </a>
          ))}
        </div>

        {/* الزر - نحيف وعصري */}
        <motion.button 
          whileTap={{ scale: 0.95 }}
          className="relative h-7 md:h-9 px-4 md:px-6 overflow-hidden group border border-[var(--terra-burnt-orange)] rounded-full transition-all "
        >
          <span className="relative z-10 text-[var(--bg-cream)] text-[10px] md:text-xs font-bold tracking-widest uppercase">
            Start
          </span>
          <div className="absolute inset-0 bg-[var(--terra-burnt-orange)] translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </motion.button>
      </div>

    </nav>
  );
};

export default Navbar;
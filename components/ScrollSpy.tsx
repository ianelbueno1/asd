
import React, { useState, useEffect } from 'react';
import { NAVIGATION } from '../constants';

const ScrollSpy: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const item of NAVIGATION) {
        const section = document.querySelector(item.href) as HTMLElement;
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;

          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveSection(item.href);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger once on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50 hidden md:flex flex-col gap-4">
      {NAVIGATION.map((item) => (
        <a
          key={item.name}
          href={item.href}
          onClick={(e) => scrollToSection(e, item.href)}
          className="group flex items-center flex-row-reverse"
          aria-label={`Ir a ${item.name}`}
        >
          {/* The Indicator Line */}
          <div
            className={`transition-all duration-300 rounded-full ${
              activeSection === item.href
                ? 'w-1 h-8 bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]'
                : 'w-1 h-3 bg-white/20 group-hover:bg-white/50 group-hover:h-5'
            }`}
          />
          
          {/* The Label (Hidden by default, shown on hover or active) */}
          <span
            className={`mr-4 font-mono text-xs tracking-widest uppercase transition-all duration-300 ${
              activeSection === item.href
                ? 'text-white opacity-100 translate-x-0'
                : 'text-gray-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
            }`}
          >
            {item.name}
          </span>
        </a>
      ))}
    </div>
  );
};

export default ScrollSpy;

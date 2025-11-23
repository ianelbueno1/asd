
import React, { useState, useEffect } from 'react';
import { Terminal } from 'lucide-react';
import FocusMode from './FocusMode';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled ? 'bg-black/90 backdrop-blur-md border-white/10 py-4' : 'bg-transparent border-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-3 group cursor-default">
          <Terminal className="w-8 h-8 text-white group-hover:text-gray-400 transition-colors" />
          <span className="font-mono font-bold text-xl tracking-tighter text-white">
            BIO CS <span className="text-xs bg-white text-black px-2 py-0.5 ml-2 rounded-sm hidden sm:inline-block">MANUAL</span>
          </span>
        </div>

        {/* Actions */}
        <div>
          <FocusMode />
        </div>
      </div>
    </header>
  );
};

export default Header;

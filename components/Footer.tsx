import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="mb-8 md:mb-0 text-center md:text-left">
            <h4 className="text-white font-mono font-bold text-2xl tracking-tighter">BIO CS</h4>
            <p className="text-gray-500 text-sm font-mono mt-3">DECODIFICANDO EL RENDIMIENTO HUMANO</p>
        </div>
        
        <div className="flex space-x-10 text-base font-mono text-gray-400">
            <a href="#" className="hover:text-white transition-colors">TWITTER</a>
            <a href="#" className="hover:text-white transition-colors">YOUTUBE</a>
            <a href="#" className="hover:text-white transition-colors">CS2.CAM</a>
        </div>

        <div className="mt-10 md:mt-0 text-gray-600 text-sm font-mono">
            BASED ON RESEARCH BY IAN CARRUCCIO
        </div>
      </div>
    </footer>
  );
};

export default Footer;
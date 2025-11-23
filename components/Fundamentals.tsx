
import React from 'react';
import { FUNDAMENTALS } from '../constants';
import { Cpu } from 'lucide-react';
import { MountainArt } from './Visuals';

const Fundamentals: React.FC = () => {
  // Helper to bold the first sentence (concept title)
  const formatDescription = (text: string) => {
    const firstDotIndex = text.indexOf('.');
    if (firstDotIndex === -1) return <p className="text-gray-400 text-lg md:text-xl leading-relaxed">{text}</p>;
    
    const title = text.substring(0, firstDotIndex + 1);
    const description = text.substring(firstDotIndex + 1);

    return (
      <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
        <strong className="text-white font-bold">{title}</strong>
        {description}
      </p>
    );
  };

  const formatPatchDescription = (text: string) => {
    const firstDotIndex = text.indexOf('.');
    if (firstDotIndex === -1) return <p className="text-gray-300 text-lg md:text-xl leading-relaxed">{text}</p>;
    
    const title = text.substring(0, firstDotIndex + 1);
    const description = text.substring(firstDotIndex + 1);

    return (
      <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
        <strong className="text-white font-bold">{title}</strong>
        {description}
      </p>
    );
  };

  return (
    <section id="hardware" className="py-24 px-6 bg-black relative overflow-hidden scroll-mt-24">
      {/* Background Art - Fixed Z-Index and Opacity */}
      <div className="absolute top-1/2 left-0 w-full h-full -translate-y-1/2 -z-10 opacity-20 pointer-events-none select-none">
        <MountainArt className="w-full h-full object-cover text-neutral-800" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section - Fixed Mobile Alignment */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 pb-12">
            <div>
                <div className="flex items-center space-x-4 text-gray-500 mb-4">
                    <Cpu size={28} />
                    <span className="font-mono text-lg tracking-widest uppercase">ARQUITECTURA DEL SISTEMA</span>
                </div>
                <h2 className="text-6xl md:text-8xl font-bold text-white uppercase tracking-tighter leading-none">LOS<br/>CIMIENTOS</h2>
            </div>
            <p className="text-gray-400 max-w-2xl mt-8 md:mt-0 text-left text-xl md:text-2xl leading-relaxed font-light">
                Para encarar cualquier proceso de cambio —sea un nuevo hábito o aprender una habilidad— necesitás esta base operativa. Estos fundamentos son tu ancla. Si no los tenés claros, ante la primera dificultad vas a tambalear y abandonar.
            </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {FUNDAMENTALS.map((item, index) => (
            <div key={index} className="group relative bg-black border border-white/10 p-6 md:p-12 hover:border-white/30 transition-all duration-500 flex flex-col h-full shadow-2xl">
                
                {/* Header with Icon in Flow */}
                <div className="flex justify-between items-start mb-10">
                   <div className="p-0 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
                      <item.icon size={64} className="text-white" />
                   </div>
                </div>
                
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">{item.title}</h3>
                <p className="text-sm md:text-lg font-mono text-gray-500 mb-10 uppercase tracking-wider">{item.subtitle}</p>
                
                <div className="space-y-10 flex-grow">
                    <div>
                        <span className="text-red-500 font-mono text-lg font-bold block mb-3 uppercase tracking-wider">[EL BUG]</span>
                        {formatDescription(item.bug)}
                    </div>
                    
                    <div className="h-px w-full bg-white/5"></div>

                    <div>
                        <span className="text-green-500 font-mono text-lg font-bold block mb-3 uppercase tracking-wider">[EL PARCHE]</span>
                        {formatPatchDescription(item.patch)}
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-white/10">
                    <span className="text-xs md:text-base text-gray-600 font-mono uppercase tracking-widest">Componente: {item.technical}</span>
                </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Fundamentals;

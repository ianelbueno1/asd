import React from 'react';
import { CYCLE_STEPS } from '../constants';
import { PulseArt, VoidArt, GapArt, NoiseArt, PeakArt } from './Visuals';

const Cycle: React.FC = () => {
  const renderVisual = (type: string) => {
    switch (type) {
      case 'void': return <VoidArt className="mx-auto opacity-50 group-hover:opacity-100 transition-opacity duration-500" />;
      case 'pulse': return <PulseArt className="opacity-50 group-hover:opacity-100 transition-opacity duration-500" />;
      case 'gap': return <GapArt className="opacity-50 group-hover:opacity-100 transition-opacity duration-500" />;
      case 'noise': return <NoiseArt className="opacity-50 group-hover:opacity-100 transition-opacity duration-500" />;
      case 'peak': return <PeakArt className="opacity-50 group-hover:opacity-100 transition-opacity duration-500" />;
      case 'circle': return <VoidArt className="mx-auto opacity-50 group-hover:opacity-100 transition-opacity duration-500" />;
      default: return null;
    }
  };

  return (
    <section id="cycle" className="py-24 px-6 bg-neutral-950 relative overflow-hidden scroll-mt-24">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-32">
            <h2 className="text-6xl md:text-9xl font-bold text-white mb-8 uppercase tracking-tighter leading-none">EL ALGORITMO<br/>BIO-HACKER</h2>
            <p className="text-gray-400 max-w-4xl mx-auto font-mono text-xl md:text-2xl leading-relaxed">
                Esto no es una lista de tareas aisladas. Es un <span className="text-white">bucle biológico continuo</span>.
                Funciona igual para aprender un spray de AK-47, para ir al gimnasio o para estudiar un idioma.
                <span className="text-white block mt-6 font-bold">Si completás el ciclo, integrás el conocimiento. Si lo cortás, retrocedés.</span>
            </p>
        </div>

        <div className="space-y-0">
          {CYCLE_STEPS.map((step, index) => (
            <div key={step.id} className="relative pl-10 md:pl-0">
                
                {/* Mobile Timeline Line */}
                <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10 md:hidden"></div>
                
                {/* Desktop Layout */}
                <div className={`md:flex items-center justify-between group ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} mb-24 md:mb-0`}>
                    
                    {/* Timeline Center Point (Desktop) */}
                    <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-5 h-5 bg-black border border-white/50 group-hover:bg-white group-hover:scale-150 transition-all duration-300 z-20"></div>
                    <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-white/10 -z-10"></div>

                    {/* Content Box */}
                    <div className={`w-full md:w-[42%] ${index % 2 === 0 ? 'md:text-right md:pr-20' : 'md:text-left md:pl-20'} relative`}>
                        {/* Mobile Dot */}
                        <div className="absolute left-[-41px] top-2 w-6 h-6 bg-black border border-white/30 md:hidden flex items-center justify-center text-[10px] font-mono text-white">{index}</div>

                        <div className="inline-flex items-center space-x-4 mb-6 opacity-50 group-hover:opacity-100 transition-opacity justify-start md:justify-inherit">
                            <span className="font-mono text-2xl">{step.id} //</span>
                            <span className="font-mono text-base uppercase tracking-widest text-white">{step.concept}</span>
                        </div>
                        
                        <h3 className="text-4xl md:text-6xl font-bold text-white mb-8 group-hover:text-white transition-colors uppercase tracking-tight leading-none">{step.law}</h3>
                        
                        {/* Visual Art Injection with Reduced Space */}
                        <div className={`my-12 h-32 flex items-center ${index % 2 === 0 ? 'md:justify-end justify-start' : 'justify-start'}`}>
                            <div className="w-full md:w-3/4">
                                {step.visualType && renderVisual(step.visualType)}
                            </div>
                        </div>

                        <div className="bg-neutral-900/80 border border-white/10 p-6 md:p-10 hover:border-white/40 transition-all duration-300 backdrop-blur-sm rounded-sm">
                             <p className="text-gray-300 text-xl md:text-2xl mb-10 leading-relaxed font-light">{step.description}</p>
                             
                             <div className="bg-black/60 p-6 md:p-8 border-l-4 border-white/20 mb-8 text-left">
                                <span className="text-sm md:text-base font-mono text-gray-500 block mb-3 uppercase tracking-wider">Acción Táctica</span>
                                <p className="text-gray-200 text-lg md:text-xl leading-relaxed">{step.action}</p>
                             </div>

                             <p className="text-sm md:text-base text-red-400 font-mono uppercase flex items-center justify-start md:justify-inherit gap-4">
                                <span className="text-xl">⚠</span>
                                <span>{step.warning}</span>
                             </p>
                        </div>
                    </div>

                    {/* Empty space for the other side */}
                    <div className="w-full md:w-[42%] hidden md:block"></div>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cycle;

import React, { useState } from 'react';
import { ArrowDown, Cpu, AlertTriangle, X, Terminal } from 'lucide-react';

const Hero: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  const handleUpdateClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleProceed = () => {
    setShowModal(false);
    const element = document.getElementById('origin');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-32 md:pt-20 border-b border-white/10 overflow-hidden">
      
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-900/40 via-black to-black -z-10"></div>
      
      <div className="max-w-6xl mx-auto text-center flex flex-col items-center w-full relative z-10">
        
        {/* The Phrase */}
        <div className="mb-8 opacity-80">
            <span className="font-mono text-sm md:text-lg text-gray-500 tracking-[0.2em] uppercase">
            "LA VIDA ES UN JUEGO CON REGLAS INVISIBLES, HASTA AHORA."
            </span>
        </div>

        {/* Warning Label - Hidden on Mobile */}
        <div className="mb-8 animate-fade-in-up hidden md:flex items-center space-x-3 text-red-500 bg-red-500/5 px-4 md:px-6 py-3 border border-red-500/20 rounded-sm">
          <AlertTriangle size={20} className="shrink-0" />
          <span className="font-mono text-xs md:text-base font-bold tracking-widest uppercase text-left md:text-center">
            ERROR DE SISTEMA: CONFLICTO BIOLÓGICO
          </span>
        </div>

        {/* Main Headline - Attack the Pain */}
        <h1 className="text-5xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white mb-10 leading-[0.95]">
          TU PROBLEMA<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-gray-500 to-gray-800">NO ES EL AIM.</span>
        </h1>

        {/* Subheadline - Pain Amplification (Hormozi Style) */}
        <p className="text-lg md:text-2xl lg:text-3xl text-gray-400 max-w-4xl mx-auto leading-relaxed font-light mb-16">
          Te matás entrenando, pero seguís estancado. No es mala suerte. <span className="text-white font-bold">Es tu propia biología saboteando tu rendimiento</span> para ahorrar energía. Mientras no reprogrames ese instinto, tu esfuerzo es inútil.
        </p>

        {/* Bio/Tech Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 text-left border-t border-b border-white/10 py-12 w-full mb-16 bg-black/50 backdrop-blur-sm">
            <div className="pl-4 md:pl-0 border-l-2 border-white/10 md:border-l-0">
                <span className="block font-mono text-sm md:text-base text-gray-300 mb-3 uppercase tracking-widest">SÍNTOMA 01</span>
                <span className="text-white font-bold text-2xl md:text-3xl">Inconsistencia Crónica</span>
                <p className="text-lg md:text-xl text-gray-300 mt-4 leading-relaxed">Un día pegás todo, al otro pareces nuevo. No entendés por qué.</p>
            </div>
            <div className="pl-4 md:pl-0 border-l-2 border-white/10 md:border-l-0">
                <span className="block font-mono text-sm md:text-base text-gray-300 mb-3 uppercase tracking-widest">SÍNTOMA 02</span>
                <span className="text-white font-bold text-2xl md:text-3xl">Parálisis por Análisis</span>
                <p className="text-lg md:text-xl text-gray-300 mt-4 leading-relaxed">Pensás tanto la jugada que cuando reaccionás ya estás muerto.</p>
            </div>
            <div className="pl-4 md:pl-0 border-l-2 border-white/10 md:border-l-0">
                <span className="block font-mono text-sm md:text-base text-gray-300 mb-3 uppercase tracking-widest">CAUSA RAÍZ</span>
                <span className="text-red-500 font-bold text-2xl md:text-3xl">Hardware Obsoleto</span>
                <p className="text-lg md:text-xl text-gray-300 mt-4 leading-relaxed">Tu cerebro prioriza el ahorro de energía sobre el alto rendimiento.</p>
            </div>
        </div>

        {/* CTA Button */}
        <div className="flex flex-col items-center w-full md:w-auto">
          <button 
            onClick={handleUpdateClick}
            className="group relative inline-flex h-20 w-full md:w-auto items-center justify-center overflow-hidden bg-white px-12 transition-all duration-300 hover:bg-gray-200 cursor-pointer"
          >
            <Cpu size={28} className="mr-4 text-black" />
            <span className="font-mono text-lg md:text-xl font-bold tracking-widest uppercase text-black">ACTUALIZAR DRIVERS</span>
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-gray-200 to-white opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
          </button>
          <p className="mt-8 text-sm md:text-base font-mono text-gray-600 uppercase tracking-widest">
            BIO CS // MANUAL DE OPTIMIZACIÓN v1.0
          </p>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-gray-700 hidden md:block">
        <ArrowDown size={32} />
      </div>

      {/* SYSTEM ALERT MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-md transition-opacity duration-300" 
            onClick={() => setShowModal(false)}
          />
          
          {/* Modal Content */}
          <div className="relative bg-neutral-950 border border-white/20 w-full max-w-lg shadow-2xl transform transition-all duration-300 animate-fade-in-up max-h-[90vh] overflow-y-auto">
            
            {/* Header */}
            <div className="bg-white/5 border-b border-white/10 px-6 py-4 flex justify-between items-center sticky top-0 backdrop-blur-md z-20">
              <div className="flex items-center space-x-2 text-red-500">
                <Terminal size={20} />
                <span className="font-mono font-bold tracking-wider text-sm uppercase">WARNING: SYSTEM CHECK</span>
              </div>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 md:p-10 space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight uppercase">
                Antes de tocar<br/>tus archivos...
              </h3>
              
              <div className="text-gray-300 text-lg md:text-xl leading-relaxed space-y-4 font-light">
                <p>
                  Nadie descarga un software que no conoce. Si querés crecer como jugador de CS2 (y como persona) como nunca antes, primero tenés que entender <span className="text-white font-black border-b border-white">QUÉ</span> estás actualizando.
                </p>
                <p>
                  No busques atajos. Lee y entendé el contexto de esta página primero. Solo cuando entiendas la lógica, vas a poder hackear tu propia BIOS personal.
                </p>
              </div>

              {/* Action */}
              <button 
                onClick={handleProceed}
                className="w-full bg-white text-black font-mono font-bold text-lg py-4 mt-4 hover:bg-gray-200 transition-colors uppercase tracking-wider"
              >
                SEGUIR LEYENDO
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default Hero;

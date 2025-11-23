
import React from 'react';
import { ArrowRight, Lock, Radio } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section id="cta" className="py-32 px-6 bg-white text-black">
      <div className="max-w-4xl mx-auto text-center">
        
        <div className="inline-flex items-center justify-center p-4 bg-gray-100 rounded-full mb-8">
            <Radio size={28} className="text-black mr-3 animate-pulse" />
            <span className="font-mono text-base font-bold tracking-widest uppercase">Próximamente</span>
        </div>

        <h2 className="text-5xl md:text-8xl font-bold mb-8 tracking-tighter uppercase leading-none">
          Esto recién<br />
          empieza.
        </h2>

        <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
          Este sitio es el diagnóstico. La cura completa se está cocinando.
          <br/><br/>
          Estoy desarrollando la <strong>solución definitiva</strong> para aplicar este sistema a fondo (puede ser un libro, un programa de entrenamiento o una comunidad exclusiva). Si querés ser el primero en enterarte y recibir adelantos tácticos mientras tanto, unire a la lista.
        </p>

        <form className="flex flex-col sm:flex-row gap-6 max-w-lg mx-auto mb-8" onSubmit={(e) => e.preventDefault()}>
            <input 
                type="email" 
                placeholder="tu@email.com" 
                className="flex-1 bg-transparent border-b-2 border-black px-6 py-4 text-black placeholder-gray-400 text-xl focus:outline-none focus:border-gray-400 transition-colors font-mono"
            />
            <button className="bg-black text-white px-10 py-4 font-bold font-mono text-xl hover:bg-gray-800 transition-colors flex items-center justify-center group whitespace-nowrap">
                LISTA DE ESPERA
                <ArrowRight size={24} className="ml-3 group-hover:translate-x-1 transition-transform" />
            </button>
        </form>

        <p className="text-sm md:text-base font-mono text-gray-400 uppercase tracking-widest">
          0% Spam. Solo avisos de alto valor.
        </p>

      </div>
    </section>
  );
};

export default CTA;


import React from 'react';

const Origin: React.FC = () => {
  return (
    <section id="origin" className="py-24 px-6 bg-black border-b border-white/10 relative scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header - No Icon, Strong Intro */}
        <div className="flex items-center space-x-4 text-gray-500 mb-12">
            <span className="font-mono text-sm md:text-base tracking-widest uppercase text-red-500 font-bold">ACÁ COMIENZA TODO</span>
            <span className="font-mono text-sm md:text-base tracking-widest uppercase text-gray-600">// CASO DE ESTUDIO</span>
        </div>

        <div className="grid md:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: The Story */}
            <div className="md:col-span-7 space-y-8">
                <h2 className="text-4xl md:text-6xl font-bold text-white uppercase tracking-tighter leading-[0.95]">
                    De la Teoría a la<br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600">Práctica Sangrienta.</span>
                </h2>
                
                <div className="space-y-6 text-lg md:text-xl text-gray-400 leading-relaxed">
                    <p>
                        <span className="text-white font-bold">Por Ian "kissmyass" Carruccio.</span>
                    </p>
                    <p>
                        Este sistema no salió de un libro. Nació en la experiencia real de más de <strong className="text-white">14 años de carrera</strong> y <strong className="text-white">400 torneos</strong> compitiendo en organizaciones como <span className="text-gray-300">9z, Malvinas Gaming, Procyon y Nocturns</span>.
                    </p>
                    <p>
                        Al formar más de 50 rosters, detecté un <strong>patrón universal</strong>: cada cambio —en el servidor o en la vida— obedece a la misma lógica biológica. Si ignorás esa lógica y dependés del azar, te estancás. Si la entendés, el crecimiento se vuelve inevitable.
                    </p>
                    
                    {/* Warning Block - No Icon */}
                    <div className="border-l-2 border-red-500/50 pl-6 py-2 my-8">
                        <p className="text-red-500 font-mono font-bold mb-3 uppercase tracking-wider">
                            ADVERTENCIA DE INTEGRACIÓN
                        </p>
                        <p className="text-gray-300 text-base md:text-lg">
                            Tengo que ser brutalmente honesto: <strong>Este sistema NO es fácil.</strong> Entender la lógica es la parte rápida; integrarla biológicamente es lento y doloroso.
                        </p>
                        <p className="text-gray-300 text-base md:text-lg mt-4">
                            No existen las "Soluciones Mágicas" en el cerebro humano. Mi trabajo es enseñarte a instalar estos hábitos y conocimientos <strong>lentamente</strong>, capa por capa, para que el cambio sea real y no colapses en el intento.
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Column: The Results (Data) */}
            <div className="md:col-span-5 bg-neutral-900/50 border border-white/10 p-6 md:p-10 rounded-sm relative overflow-hidden">
                
                <h3 className="font-mono text-xl text-white mb-8 uppercase tracking-widest border-b border-white/10 pb-4 relative z-10">Resultados del Sistema</h3>
                
                <div className="space-y-12 relative z-10">
                    {/* Result 1: Physical - Typographic Only */}
                    <div className="group">
                        <span className="block text-4xl md:text-5xl font-bold text-white mb-2 tracking-tighter">-30 KILOS</span>
                        <p className="text-xs md:text-sm font-mono text-red-500 uppercase mb-3 tracking-widest">En menos de 1 año</p>
                        <p className="text-gray-400 text-base leading-snug border-l-2 border-white/10 pl-4">
                            Transformación integral. Logré hábitos que nunca pude sostener: cuidado de la piel, hidratación real, comer sano y dormir 8 horas. Hackée mi biología.
                        </p>
                    </div>

                    {/* Result 2: Professional - Typographic Only */}
                    <div className="group">
                        <span className="block text-4xl md:text-5xl font-bold text-white mb-2 tracking-tighter">FULL TIME</span>
                        <p className="text-xs md:text-sm font-mono text-green-500 uppercase mb-3 tracking-widest">Vivir del Coaching</p>
                        <p className="text-gray-400 text-base leading-snug border-l-2 border-white/10 pl-4">
                            Pasé de la teoría a generar mis primeros ingresos mensuales estables. Hoy vivo del coaching aplicando este mismo método.
                        </p>
                    </div>
                </div>

                <div className="mt-12 pt-6 border-t border-white/10 relative z-10">
                    <p className="text-white text-lg font-bold leading-snug italic opacity-80">
                        "Las leyes que te impiden subir de rango son las mismas que te impiden mantener la dieta."
                    </p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Origin;

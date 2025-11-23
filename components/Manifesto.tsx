
import React from 'react';
import { TrendingUp, RefreshCw, Users, Dumbbell } from 'lucide-react';

const Manifesto: React.FC = () => {
  return (
    <section id="manifesto" className="py-24 px-6 border-b border-white/10 bg-neutral-950 scroll-mt-24">
      <div className="max-w-6xl mx-auto space-y-32">
        
        {/* SECTION 1: THE REALITY CHECK */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
                <div className="inline-block">
                    <span className="font-mono text-base text-red-500 tracking-widest uppercase mb-4 block">INTRODUCCIÓN AL SISTEMA</span>
                    <h2 className="text-5xl md:text-7xl font-bold text-white leading-[0.95] uppercase tracking-tighter">
                    El Algoritmo<br />
                    Oculto de la<br />
                    Progresión.
                    </h2>
                </div>
                <p className="text-gray-400 text-xl md:text-2xl leading-relaxed font-light">
                    Cualquiera que haya intentado masterizar el spray del AK-47 o aprender nuevas granadas sabe que la mejora no es una línea recta ascendente. Es un camino inestable, lleno de desafíos, caídas y estancamientos. Sin embargo, tu frustración nace de creer que ese caos es un error. <span className="text-white font-bold">El caos es parte del código.</span>
                </p>
            </div>
            
            <div className="bg-neutral-900 border border-white/10 p-6 md:p-10 relative overflow-hidden group">
                <div className="absolute -top-3 -left-3 w-6 h-6 border-l-2 border-t-2 border-white opacity-50"></div>
                
                <h3 className="text-white font-mono text-2xl mb-6 flex items-center uppercase relative z-10">
                    <TrendingUp className="mr-4 text-gray-500 shrink-0" size={28} /> 
                    El Mito de la Linealidad
                </h3>
                <p className="text-gray-400 font-mono text-lg md:text-xl leading-relaxed mb-8 relative z-10">
                    No "te volvés bueno" por accidente. Tu sistema nervioso ejecuta un ciclo secuencial repetitivo cada vez que integra una habilidad.
                </p>
                <p className="text-gray-300 font-mono text-lg md:text-xl leading-relaxed border-l-2 border-white/20 pl-6 relative z-10">
                    "Esto aplica a todo: pasa cuando empezás el gimnasio (y al tercer día te querés quedar en cama) o cuando querés dejar de fumar. La estructura biológica es idéntica."
                </p>
            </div>
        </div>

        {/* SECTION 2: THE TRAP */}
        <div className="grid md:grid-cols-12 gap-10 border border-red-900/30 bg-red-950/5 p-6 md:p-16 rounded-sm relative overflow-hidden">
            <div className="md:col-span-5 space-y-8 relative z-10">
                <h3 className="text-4xl md:text-6xl font-bold text-white uppercase tracking-tight leading-none">
                    La Trampa del<br/>
                    <span className="text-red-500">Alivio Inmediato</span>
                </h3>
                <p className="text-gray-400 text-xl md:text-2xl leading-relaxed">
                    Al no entender el ciclo, la mayoría desiste antes de tiempo para buscar alivio (cerrar el juego, abrir TikTok). <strong className="text-white">No "volvés al principio", volvés peor.</strong>
                </p>
            </div>

            <div className="md:col-span-7 space-y-8 relative z-10">
                <div className="bg-black/50 border border-red-900/20 p-6 md:p-8">
                    <h4 className="text-red-400 font-mono text-lg font-bold uppercase mb-3">Neurobiología del Abandono</h4>
                    <p className="text-gray-300 text-xl md:text-2xl leading-snug">
                        Cada vez que abandonás ante la dificultad, tu cerebro libera dopamina de alivio. Eso crea una adicción a rendirse. Entrenaste a tu cerebro para huir del dolor.
                    </p>
                </div>
                <div className="flex items-start space-x-4 md:space-x-6">
                     <div className="text-3xl md:text-5xl font-bold text-white">→</div>
                     <div>
                        <p className="text-white font-bold text-xl uppercase mb-2">El Resultado:</p>
                        <p className="text-gray-400 text-lg md:text-xl">Cada vez te cuesta más aprender o cambiar hábitos. Así se fabrica un jugador estancado.</p>
                     </div>
                </div>
            </div>
        </div>

        {/* SECTION 2.5: COMPOUND INTEREST (THE SOLUTION) */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
                 <h3 className="text-4xl md:text-6xl font-bold text-white mb-8 uppercase tracking-tight leading-none">
                    El Interés Compuesto<br/>
                    <span className="text-green-500">Biológico</span>
                 </h3>
                 <p className="text-gray-400 text-xl md:text-2xl leading-relaxed mb-8">
                    No intentes cambiar todo tu sistema operativo en un día. Tu biología no soporta saltos cuánticos; soporta <strong>micro-adaptaciones</strong>.
                 </p>
                 <div className="border-l-4 border-green-500/50 pl-6 md:pl-8 py-2 space-y-4">
                    <p className="text-white text-xl leading-relaxed">
                        Empezá chico. Ridículamente chico.
                    </p>
                    <p className="text-gray-400 text-xl leading-relaxed">
                        Ver una pequeña mejora hoy te da la neuro-confianza para encarar un hábito más difícil mañana. Es una bola de nieve: lo que hoy te cuesta esfuerzo, mañana es tu calentamiento. Así se construyen los cambios grandes, fuertes y duraderos.
                    </p>
                 </div>
            </div>
            
            {/* Abstract Visual Graph */}
            <div className="order-1 md:order-2 bg-black border border-white/10 p-8 md:p-12 flex flex-col justify-end h-full min-h-[300px] relative overflow-hidden">
                <div className="flex items-end justify-between h-48 space-x-2 md:space-x-4 relative z-10">
                    <div className="w-full bg-green-900/10 h-[15%] relative group"><div className="absolute bottom-0 w-full bg-green-600/40 h-full group-hover:bg-green-500 transition-colors duration-500"></div></div>
                    <div className="w-full bg-green-900/10 h-[25%] relative group"><div className="absolute bottom-0 w-full bg-green-600/50 h-full group-hover:bg-green-500 transition-colors duration-500 delay-75"></div></div>
                    <div className="w-full bg-green-900/10 h-[40%] relative group"><div className="absolute bottom-0 w-full bg-green-600/70 h-full group-hover:bg-green-500 transition-colors duration-500 delay-100"></div></div>
                    <div className="w-full bg-green-900/10 h-[65%] relative group"><div className="absolute bottom-0 w-full bg-green-600/80 h-full group-hover:bg-green-500 transition-colors duration-500 delay-150"></div></div>
                    <div className="w-full bg-green-900/10 h-[100%] relative group"><div className="absolute bottom-0 w-full bg-green-500 h-full shadow-[0_0_30px_rgba(34,197,94,0.3)]"></div></div>
                </div>
                <div className="mt-6 flex justify-between text-xs font-mono text-gray-500 uppercase tracking-widest">
                    <span>Inicio</span>
                    <span className="text-green-500">Maestría</span>
                </div>
            </div>
        </div>

        {/* SECTION 3: THE MIRROR (Vertical Layout) */}
        <div className="pt-20 border-t border-white/5 text-center relative overflow-hidden">
             
             <div className="max-w-4xl mx-auto mb-16 relative z-10">
                <h3 className="text-5xl md:text-8xl font-bold text-white uppercase tracking-tighter mb-8 leading-none">
                    El Juego es un<br/>
                    Espejo de tu Mente
                </h3>
                <p className="text-gray-400 text-xl md:text-3xl leading-relaxed font-light">
                    ¿Pensás que es solo un jueguito? Te equivocás. La forma en que manejás la presión en un 14-14 es la misma forma en que manejás un examen final o una crisis en el laburo.
                </p>
                <div className="mt-12 inline-flex items-center text-sm md:text-base font-mono text-gray-500 uppercase tracking-widest border border-white/10 px-6 py-3 rounded-full bg-black">
                    <RefreshCw size={18} className="mr-3" />
                    Patrones Universales Detectados
                </div>
             </div>

             <div className="grid md:grid-cols-2 gap-10 text-left relative z-10">
                <div className="bg-neutral-900/50 p-6 md:p-10 border border-white/5 hover:border-white/20 transition-colors backdrop-blur-sm">
                    <div className="flex items-center space-x-4 mb-6">
                        <Users className="text-white shrink-0" size={32} />
                        <h4 className="text-white font-mono text-2xl font-bold uppercase">01 // El Equipo</h4>
                    </div>
                    <p className="text-gray-400 text-xl leading-relaxed">
                        Ese equipo que se disuelve (disband) apenas las cosas se ponen difíciles es el mismo patrón que terminar una relación o renunciar al trabajo ante la primera crisis. Buscan alivio, no solución.
                    </p>
                </div>

                <div className="bg-neutral-900/50 p-6 md:p-10 border border-white/5 hover:border-white/20 transition-colors backdrop-blur-sm">
                    <div className="flex items-center space-x-4 mb-6">
                        <Dumbbell className="text-white shrink-0" size={32} />
                        <h4 className="text-white font-mono text-2xl font-bold uppercase">02 // El Gimnasio</h4>
                    </div>
                    <p className="text-gray-400 text-xl leading-relaxed">
                        Abandonar la dieta el viernes porque "fue una semana dura" es la misma señal biológica que tirar GG en la ronda 5 porque "no pegamos nada". Es incapacidad de gestionar la frustración.
                    </p>
                </div>
             </div>
             
             <p className="mt-12 text-white text-2xl md:text-4xl font-bold tracking-tight relative z-10">
                "Como hacés una cosa, hacés todo."
             </p>
        </div>

      </div>
    </section>
  );
};

export default Manifesto;

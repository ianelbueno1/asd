
import { 
  Brain, 
  Target, 
  Zap, 
  Activity, 
  TrendingUp, 
  PauseCircle, 
  Repeat,
  Anchor,
  Flame,
  AlertTriangle
} from 'lucide-react';

export const NAVIGATION = [
  { name: 'ORIGEN', href: '#origin' },
  { name: 'MANIFIESTO', href: '#manifesto' },
  { name: 'HARDWARE', href: '#hardware' },
  { name: 'EL CICLO', href: '#cycle' },
  { name: 'ACCESO', href: '#cta' },
];

export const FUNDAMENTALS = [
  {
    title: "EL NÚCLEO",
    subtitle: "Estabilidad del Autoconcepto",
    icon: Anchor,
    bug: "Identidad fusionada. Creer que 'VOS SOS' tu rango. Si subís, te sentís Dios; si bajás, te sentís basura. Esa inestabilidad emocional activa tu sistema de amenaza (Amígdala) ante cualquier error, bloqueando tu capacidad de pensar.",
    patch: "Identidad de proceso. Tu orgullo no debe depender del resultado (que es variable), sino de tu ética de trabajo (que es controlable). Sos un competidor que evoluciona, no un número en un perfil. Si perdés, no sos menos; tenés más datos.",
    technical: "Metacognición"
  },
  {
    title: "PROPÓSITO",
    subtitle: "Dopamina Tónica (Largo Plazo)",
    icon: Target,
    bug: "Confundir objetivo con propósito. Un objetivo es 'Llegar a Global' (finito). Si vas perdiendo 0-5, el objetivo se aleja y tu cerebro corta la energía. Te querés rendir porque la recompensa inmediata desapareció.",
    patch: "La búsqueda de maestría. El Propósito es infinito: 'Quiero dominar este juego'. No se termina nunca. Esto genera un flujo constante de energía (Dopamina Tónica) que te permite entrenar aburrido y jugar motivado aunque vayas perdiendo.",
    technical: "Inmunidad al Cambio"
  },
  {
    title: "EL DETONANTE",
    subtitle: "Vigor de Iniciación (Dopamina Fásica)",
    icon: Flame,
    bug: "Permitir que la dificultad te apague. Cuando un rival te supera o te sentís 'malo', tu instinto es achicarte y ahorrar energía. Si esperás a sentirte bien para actuar, la fricción límbica siempre gana.",
    patch: "Combustible reactivo. Tus fallas y tus rivales te pueden hundir o te pueden boostear. Usá lo feo, lo difícil y la bronca de perder como nafta inmediata para ACTUAR. No te lamentes; usá ese veneno para romper la inercia. (Advertencia: Usalo solo para arrancar, no para vivir enojado).",
    technical: "Fricción Límbica"
  }
];

export const CYCLE_STEPS = [
  {
    id: "00",
    law: "LEY 0: EL VACÍO",
    concept: "Incubación Neural",
    description: "Todo empieza parando. Neurobiológicamente, aprender tiene un 'Costo Metabólico' alto. Tu cerebro necesita 'limpiar la pizarra' (Homeostasis) antes de gastar energía en escribir algo nuevo. Sin este espacio, saturás el sistema.",
    action: "Reset Forzoso. Si venís de perder o estás saturado, NO busques partida. ABURRITE. Salí a caminar y mirá la nada. No existe proceso de cambio, hábito nuevo ni aprendizaje posible si no generás el espacio vacío primero.",
    warning: "Llenar el vacío con TikTok es matar el aprendizaje.",
    icon: PauseCircle,
    visualType: "void"
  },
  {
    id: "01",
    law: "LEY 1: LA DIFERENCIA",
    concept: "Tensión Creativa vs. Disonancia",
    description: "El vacío te permite ver la verdad: la brecha entre quien sos hoy ('soy manco' / 'tengo sobrepeso') y quien querés ser ('quiero ser pro' / 'estar fit'). Acá tu cerebro intenta protegerte con DISONANCIA COGNITIVA ('fue lag', 'el team es malo'). Si aceptás esa mentira, eliminás el dolor necesario para cambiar.",
    action: "Aceptación Radical. Mirá tu demo y reconocé el error sin excusas ('fue lag'). Mirate al espejo. Decí: 'Soy deficiente en esto'. Ese dolor (Cringe) es la única nafta real para el cambio.",
    warning: "Si culpás al entorno, apagás el motor del cambio.",
    icon: AlertTriangle,
    visualType: "gap"
  },
  {
    id: "02",
    law: "LEY 2: EL PULSO",
    concept: "Energía de Activación",
    description: "Esa visión honesta de la 'Diferencia' genera una señal biológica urgente: 'Tengo que arreglar esto'. Es un chispazo de energía. Pero es volátil. Tu cerebro primitivo va a intentar matarlo en segundos para ahorrar energía (Fricción Límbica).",
    action: "Regla de 5 Segundos. Apenas sientas el impulso, actuá. Abrí el mapa de práctica, ponete las zapatillas. No lo pienses. Si negociás con tu mente, la pereza gana.",
    warning: "La inspiración tiene fecha de vencimiento inmediata.",
    icon: Zap,
    visualType: "pulse"
  },
  {
    id: "03",
    law: "LEY 3: LA RESISTENCIA",
    concept: "Extinction Burst & Fase de Integración",
    description: "Actuaste y ahora... jugás PEOR. Es el 'Extinction Burst'. Entendé esto: Todo cambio requiere una Fase de Integración obligatoria. Al principio siempre vas a cometer errores; es el costo de instalación. Cuanto más compleja es la habilidad, más tiempo lleva. Es normal. Si no te bancás este periodo de torpeza y ajuste, volvés a lo viejo.",
    action: "Una sola cosa a la vez. No intentes arreglar todo tu juego hoy. Elegí un micro-hábito y bancate la torpeza, la presión mental y la fricción del entorno. Si abandonás por dolor, tu cerebro aprende que 'Rendirse = Placer'.",
    warning: "Intensidad sin adaptación es suicidio. Empezá chico.",
    icon: Activity,
    visualType: "noise"
  },
  {
    id: "04",
    law: "LEY 4: EL UMBRAL",
    concept: "La Prueba de Carácter (Histéresis)",
    description: "El punto de quiebre. Es el momento de máxima tensión donde el sistema colapsa hacia atrás (viejos hábitos) o salta hacia adelante. Acá la mayoría falla por dos razones: o se frustran y rompen todo, o se confían prematuramente ('ya gané') y bajan la guardia. Ambas te hacen retroceder.",
    action: "Sostener la Tensión. Tu cerebro te va a gritar que pares (por miedo) o que te relajes (por ego). Es mentira. Ignoralo y seguí ejecutando. No busques alivio ni festejes antes de tiempo. Mantené la disciplina hasta que la ejecución salga sola.",
    warning: "La confianza prematura ('ya gané') es el asesino de la maestría.",
    icon: TrendingUp,
    visualType: "peak"
  },
  {
    id: "05",
    law: "NUEVO VACÍO",
    concept: "Consolidación Macro & Micro",
    description: "Cruzaste el umbral. Ahora la data está volátil en tu RAM (Hipocampo). Para que se vuelva instinto (SSD/Neocorteza), necesitás dormir. Pero también existe el Vacío Macro: después de un torneo o lograr un objetivo grande, necesitás un descanso real para reiniciar el sistema, plantear nuevos objetivos y no quemarte.",
    action: "Dormir 7-8 horas es innegociable. Durante el sueño NREM, los 'Husos del Sueño' fijan la habilidad. Si no dormís, borrás el progreso del día.",
    warning: "Entrenar sin dormir es tiempo perdido.",
    icon: Brain,
    visualType: "void"
  },
  {
    id: "06",
    law: "CIERRE DEL CÍRCULO",
    concept: "Liberación de Ancho de Banda",
    description: "La integración es total. La habilidad ya es instinto (Competencia Inconsciente). Ya no pensás en el spray; te sale solo. Tu 'CPU' queda libre para aprender algo nuevo. El ciclo se reinicia en espiral, buscando una nueva Diferencia.",
    action: "Buscá la Nueva Incomodidad. Ahora que esto es fácil, tu cerebro se aburre. Usá ese 'ancho de banda' libre para detectar tu próximo error, subir la dificultad y reiniciar el ciclo en un nivel superior.",
    warning: "El fin de un ciclo es el comienzo del siguiente.",
    icon: Repeat,
    visualType: "circle"
  }
];


import React, { useState, useRef, useEffect } from 'react';
import { Headphones, Volume2, VolumeX, Loader2 } from 'lucide-react';

const FocusMode: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAudio();
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const stopAudio = () => {
    const currentTime = audioCtxRef.current?.currentTime || 0;
    
    // Fade out
    if (gainNodeRef.current) {
        gainNodeRef.current.gain.cancelScheduledValues(currentTime);
        gainNodeRef.current.gain.exponentialRampToValueAtTime(0.001, currentTime + 1);
    }

    setTimeout(() => {
        oscillatorsRef.current.forEach(osc => {
            try { osc.stop(); osc.disconnect(); } catch (e) {}
        });
        oscillatorsRef.current = [];
        setIsPlaying(false);
    }, 1000);
  };

  const startAudio = async () => {
    try {
      // Initialize Audio Context
      if (!audioCtxRef.current) {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        audioCtxRef.current = new AudioContext();
      }

      // Resume if suspended
      if (audioCtxRef.current.state === 'suspended') {
        await audioCtxRef.current.resume();
      }

      const ctx = audioCtxRef.current;
      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.001; // Start silent
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // Create a "Deep Focus Drone" (Multiple Sine Waves at low frequencies)
      // This mimics a Binaural/Ambient pad, smoother than Brown Noise.
      const frequencies = [55, 110, 112]; // Low A, and a slight detune for binaural effect
      
      oscillatorsRef.current = frequencies.map(freq => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = freq;
        
        // Individual modulation for texture
        const lfo = ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.value = Math.random() * 0.2; // Very slow LFO
        const lfoGain = ctx.createGain();
        lfoGain.gain.value = 2; // Subtle pitch drift
        
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfo.start();

        // Individual Lowpass filter to make it very soft
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 200; 

        // Individual volume per oscillator
        const oscGain = ctx.createGain();
        oscGain.gain.value = 0.15; 

        osc.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(masterGain);
        
        osc.start();
        return osc;
      });

      // Fade In
      masterGain.gain.exponentialRampToValueAtTime(0.4, ctx.currentTime + 2); // Soft fade in

      setIsPlaying(true);
      setIsInitializing(false);

    } catch (error) {
      console.error("Audio Error:", error);
      setIsInitializing(false);
    }
  };

  const toggleAudio = async () => {
    if (isInitializing) return;
    setIsInitializing(true);

    if (isPlaying) {
      stopAudio();
      setIsInitializing(false);
    } else {
      await startAudio();
    }
  };

  return (
    <button 
      onClick={toggleAudio}
      className={`
        group flex items-center space-x-2 px-4 py-2 rounded-full border transition-all duration-300
        ${isPlaying 
          ? 'border-green-500/50 bg-green-500/10 text-green-400 hover:bg-green-500/20' 
          : 'border-white/10 bg-transparent text-gray-500 hover:border-white/30 hover:text-white'
        }
      `}
      aria-label="Activar Modo Enfoque (Drone Ambient)"
    >
      {isInitializing ? (
        <Loader2 size={16} className="animate-spin" />
      ) : isPlaying ? (
        <Volume2 size={16} className="animate-pulse" />
      ) : (
        <Headphones size={16} />
      )}
      
      <span className="font-mono text-xs font-bold tracking-widest uppercase hidden sm:inline-block">
        {isPlaying ? 'ENFOQUE: ON' : 'MODO ENFOQUE'}
      </span>
    </button>
  );
};

export default FocusMode;

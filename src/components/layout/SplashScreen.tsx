"use client";

import { useEffect, useState } from 'react';
import { Hexagon } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Show splash screen once per session for premium feel
    const hasSeenSplash = sessionStorage.getItem('vision_splash_seen');
    
    if (hasSeenSplash) {
      setIsVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setIsFading(true);
      setTimeout(() => {
        setIsVisible(false);
        sessionStorage.setItem('vision_splash_seen', 'true');
      }, 800);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className={cn(
      "fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center transition-all duration-1000",
      isFading && "splash-fade-out"
    )}>
      <div className="relative">
        <div className="absolute inset-0 bg-accent/20 rounded-[3rem] blur-[80px] splash-pulse" />
        <div className="w-32 h-32 rounded-[3rem] bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[0_0_50px_rgba(255,215,0,0.3)] relative z-10 splash-pulse">
          <Hexagon className="w-16 h-16 text-black fill-black" />
        </div>
      </div>
      
      <div className="mt-12 text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <h1 className="text-4xl font-black tracking-[0.2em] text-white">BHARAT VISION</h1>
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-zinc-800" />
          <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.5em]">Elite Social Protocol</p>
          <span className="h-px w-8 bg-zinc-800" />
        </div>
      </div>

      <div className="absolute bottom-16 flex flex-col items-center gap-4">
        <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
          <div className="w-full h-full bg-gradient-to-r from-primary to-accent origin-left animate-[loading_2.5s_ease-in-out_infinite]" />
        </div>
        <p className="text-[8px] text-zinc-700 font-black uppercase tracking-widest">Synchronizing Node Registry...</p>
      </div>

      <style jsx>{`
        @keyframes loading {
          0% { transform: scaleX(0); }
          50% { transform: scaleX(0.7); }
          100% { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
}
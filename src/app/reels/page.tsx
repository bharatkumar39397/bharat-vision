"use client";

import { Navigation } from '@/components/layout/Navigation';
import { useState, useRef, useEffect } from 'react';
import { Heart, MessageCircle, Send, Music, Volume2, VolumeX, MoreVertical, Plus, Zap, CheckCircle2, Star } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function ReelsPage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  return (
    <div className="min-h-screen bg-black text-white flex h-screen overflow-hidden">
      <Navigation onCreatePost={() => setIsCreateModalOpen(true)} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex flex-col items-center bg-black relative">
        <div className="w-full max-w-[480px] h-full snap-y snap-mandatory overflow-y-scroll no-scrollbar reel-container">
          {[1, 2, 3, 4, 5].map((i) => (
            <ReelItem key={i} index={i} isMuted={isMuted} setIsMuted={setIsMuted} />
          ))}
        </div>

        {/* Floating Create Reel Button */}
        <div className="absolute bottom-24 md:bottom-12 right-6 md:right-12 z-50">
          <Button 
            onClick={() => setIsCreateModalOpen(true)}
            className="w-16 h-16 rounded-[2rem] bg-gradient-to-br from-primary to-accent shadow-2xl shadow-primary/40 glowing-capture hover:scale-110 active:scale-95 transition-all p-0 flex items-center justify-center border-4 border-black group"
          >
            <Zap className="w-7 h-7 text-black fill-black group-hover:scale-125 transition-transform" />
          </Button>
        </div>
      </main>
    </div>
  );
}

function ReelItem({ index, isMuted, setIsMuted }: { index: number, isMuted: boolean, setIsMuted: (v: boolean) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          videoRef.current?.play().catch(e => console.log('Autoplay blocked'));
        } else {
          videoRef.current?.pause();
        }
      });
    }, { threshold: 0.5 });

    if (videoRef.current) observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="reel-item">
      <div className="absolute inset-0 bg-black">
        <video 
          ref={videoRef}
          src="https://www.w3schools.com/html/mov_bbb.mp4" 
          className="w-full h-full object-cover"
          loop
          muted={isMuted}
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />
        
        {/* Interaction Overlay */}
        <div className="absolute inset-0 flex flex-col justify-end p-8 pb-32">
          <div className="space-y-6 max-w-[85%]">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Avatar className="w-14 h-14 ring-2 ring-primary ring-offset-4 ring-offset-black">
                  <AvatarImage src={`https://picsum.photos/seed/user${index}/100/100`} />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                {index === 3 && (
                  <div className="absolute -top-1 -right-1 bg-accent rounded-full p-1.5 shadow-xl founder-glow">
                    <Star className="w-3 h-3 text-black fill-black" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-black uppercase tracking-widest text-white">Vision_Node_{index}</p>
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary fill-primary" />
                </div>
                <p className="text-[10px] text-zinc-400 font-black uppercase mt-1 tracking-widest">Registry Protocol v2.5</p>
              </div>
              <Button variant="outline" size="sm" className="rounded-xl border-white/20 bg-white/5 text-white h-9 text-[9px] font-black uppercase tracking-widest px-6 hover:bg-primary hover:text-black transition-all">
                Synchronize
              </Button>
            </div>
            <p className="text-sm line-clamp-2 leading-relaxed font-medium">Immersive vertical exploration of elite professional synchronization. #Visionary #Elite #Registry #FutureNode</p>
            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md w-fit px-4 py-2 rounded-xl border border-white/10">
              <Music className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-300">Elite Audio Stream - System Default</span>
            </div>
          </div>
        </div>

        {/* Vertical Controls */}
        <div className="absolute right-4 bottom-32 flex flex-col gap-8 items-center z-10">
          <div className="flex flex-col items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setIsLiked(!isLiked)}
              className={cn("w-14 h-14 bg-white/5 backdrop-blur-md rounded-2xl hover:bg-red-500/20 group transition-all", isLiked && "bg-red-500/20")}
            >
              <Heart className={cn("w-8 h-8 transition-all", isLiked ? "fill-red-500 text-red-500 scale-110" : "text-white")} />
            </Button>
            <span className="text-[10px] font-black tracking-widest uppercase">2.4M</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Button variant="ghost" size="icon" className="w-14 h-14 bg-white/5 backdrop-blur-md rounded-2xl hover:bg-primary/20 group transition-all">
              <MessageCircle className="w-8 h-8 text-white group-hover:text-primary" />
            </Button>
            <span className="text-[10px] font-black tracking-widest uppercase">128K</span>
          </div>
          <Button variant="ghost" size="icon" className="w-14 h-14 bg-white/5 backdrop-blur-md rounded-2xl hover:bg-primary/20 group transition-all">
            <Send className="w-8 h-8 text-white group-hover:text-primary" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsMuted(!isMuted)}
            className="w-14 h-14 bg-white/5 backdrop-blur-md rounded-2xl hover:bg-primary/20 transition-all"
          >
            {isMuted ? <VolumeX className="w-8 h-8 text-zinc-500" /> : <Volume2 className="w-8 h-8 text-primary" />}
          </Button>
          <MoreVertical className="w-6 h-6 text-zinc-500 cursor-pointer hover:text-white transition-colors" />
        </div>
      </div>
    </section>
  );
}
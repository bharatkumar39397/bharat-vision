"use client";

import { Navigation } from '@/components/layout/Navigation';
import { useState } from 'react';
import { Heart, MessageCircle, Send, Music, UserPlus } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

export default function ReelsPage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white flex h-screen overflow-hidden">
      <Navigation onCreatePost={() => setIsCreateModalOpen(true)} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex flex-col items-center bg-zinc-950">
        <div className="w-full max-w-[450px] h-full snap-y snap-mandatory overflow-y-scroll no-scrollbar">
          {[1, 2, 3, 4, 5].map((i) => (
            <section key={i} className="w-full h-full snap-start relative flex flex-col">
              <div className="flex-1 bg-black relative">
                <img 
                  src={`https://picsum.photos/seed/reel${i}/1080/1920`} 
                  className="w-full h-full object-cover opacity-80" 
                  alt="Reel content"
                />
                
                {/* Content Overlay */}
                <div className="absolute bottom-24 left-6 right-16 space-y-6">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-12 h-12 ring-2 ring-primary">
                      <AvatarImage src={`https://picsum.photos/seed/user${i}/100/100`} />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-black uppercase tracking-widest">Visionary_Creator_{i}</p>
                      <p className="text-xs text-zinc-400 font-bold mt-1">Global Registry Protocol v2.0</p>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-xl border-primary/50 text-primary h-8 text-[10px] font-black uppercase tracking-widest">
                      Sync
                    </Button>
                  </div>
                  <p className="text-sm line-clamp-2">Exploring the frontiers of the elite visionary network. #Future #Visionary #BharatVision</p>
                  <div className="flex items-center gap-3">
                    <Music className="w-4 h-4 text-primary animate-spin" style={{ animationDuration: '3s' }} />
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Original Audio - Elite Frequency</span>
                  </div>
                </div>

                {/* Vertical Actions */}
                <div className="absolute right-4 bottom-24 flex flex-col gap-8 items-center">
                  <div className="flex flex-col items-center gap-2">
                    <Button variant="ghost" size="icon" className="w-14 h-14 bg-white/5 backdrop-blur-md rounded-2xl group hover:bg-red-500/20">
                      <Heart className="w-8 h-8 group-hover:fill-red-500 transition-all" />
                    </Button>
                    <span className="text-[10px] font-black">240K</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <Button variant="ghost" size="icon" className="w-14 h-14 bg-white/5 backdrop-blur-md rounded-2xl">
                      <MessageCircle className="w-8 h-8" />
                    </Button>
                    <span className="text-[10px] font-black">1.2K</span>
                  </div>
                  <Button variant="ghost" size="icon" className="w-14 h-14 bg-white/5 backdrop-blur-md rounded-2xl">
                    <Send className="w-8 h-8" />
                  </Button>
                  <div className="w-10 h-10 rounded-xl bg-zinc-800 border-2 border-white/20 overflow-hidden animate-spin" style={{ animationDuration: '5s' }}>
                    <img src={`https://picsum.photos/seed/music${i}/50/50`} className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
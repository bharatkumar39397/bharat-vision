"use client";

import { Navigation } from '@/components/layout/Navigation';
import { useState } from 'react';
import { Heart, MessageCircle, Send, Music, Volume2, VolumeX, MoreVertical } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

export default function ReelsPage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  return (
    <div className="min-h-screen bg-black text-white flex h-screen overflow-hidden">
      <Navigation onCreatePost={() => setIsCreateModalOpen(true)} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex flex-col items-center bg-black">
        <div className="w-full max-w-[450px] h-full snap-y snap-mandatory overflow-y-scroll no-scrollbar">
          {[1, 2, 3, 4, 5].map((i) => (
            <section key={i} className="w-full h-full snap-start relative flex flex-col">
              <div className="flex-1 bg-black relative">
                <img 
                  src={`https://picsum.photos/seed/reel${i}/1080/1920`} 
                  className="w-full h-full object-cover opacity-90" 
                  alt="Reel content"
                />
                
                {/* Interaction Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 pb-24 bg-gradient-to-t from-black/80 via-transparent to-transparent">
                  <div className="space-y-6 max-w-[85%]">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-12 h-12 ring-2 ring-primary">
                        <AvatarImage src={`https://picsum.photos/seed/user${i}/100/100`} />
                        <AvatarFallback>U</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm font-black uppercase tracking-widest">Vision_Node_{i}</p>
                        <p className="text-[10px] text-zinc-400 font-black uppercase mt-1">Registry Protocol v2</p>
                      </div>
                      <Button variant="outline" size="sm" className="rounded-xl border-primary/50 text-primary h-8 text-[9px] font-black uppercase tracking-widest">
                        Sync
                      </Button>
                    </div>
                    <p className="text-sm line-clamp-2 leading-relaxed">Exploring the boundaries of elite professional synchronization. #Visionary #Elite #Registry</p>
                    <div className="flex items-center gap-3">
                      <Music className="w-4 h-4 text-primary animate-pulse" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Elite Frequency - Node Original</span>
                    </div>
                  </div>
                </div>

                {/* Vertical Controls */}
                <div className="absolute right-4 bottom-24 flex flex-col gap-8 items-center z-10">
                  <div className="flex flex-col items-center gap-2">
                    <Button variant="ghost" size="icon" className="w-12 h-12 bg-white/5 backdrop-blur-md rounded-2xl hover:bg-red-500/20 group">
                      <Heart className="w-7 h-7 group-hover:fill-red-500 transition-all" />
                    </Button>
                    <span className="text-[10px] font-black">2.4M</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <Button variant="ghost" size="icon" className="w-12 h-12 bg-white/5 backdrop-blur-md rounded-2xl">
                      <MessageCircle className="w-7 h-7" />
                    </Button>
                    <span className="text-[10px] font-black">128K</span>
                  </div>
                  <Button variant="ghost" size="icon" className="w-12 h-12 bg-white/5 backdrop-blur-md rounded-2xl">
                    <Send className="w-7 h-7" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setIsMuted(!isMuted)}
                    className="w-12 h-12 bg-white/5 backdrop-blur-md rounded-2xl"
                  >
                    {isMuted ? <VolumeX className="w-7 h-7 text-zinc-500" /> : <Volume2 className="w-7 h-7 text-primary" />}
                  </Button>
                  <MoreVertical className="w-6 h-6 text-zinc-500 cursor-pointer" />
                </div>
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}

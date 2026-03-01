"use client";

import { Navigation } from '@/components/layout/Navigation';
import { Search, TrendingUp, Hash, CheckCircle2, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const TRENDING_HASHTAGS = [
  { tag: 'BharatVision', count: '1.2M' },
  { tag: 'EliteIdentity', count: '850K' },
  { tag: 'ModernArchitecture', count: '420K' },
  { tag: 'FutureTech', count: '2.1M' },
  { tag: 'VisionaryMindset', count: '125K' },
];

const ELITE_CREATORS = [
  { id: '1', name: 'Bharat Kumar Sah', handle: 'bharat_ceo', isFounder: true, avatar: 'https://picsum.photos/seed/founder/100/100' },
  { id: '2', name: 'Architecture Elite', handle: 'arch_elite', isVerified: true, avatar: 'https://picsum.photos/seed/arch/100/100' },
  { id: '3', name: 'Visionary Node 04', handle: 'node_04', isVerified: true, avatar: 'https://picsum.photos/seed/node/100/100' },
];

export default function ExplorePage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white flex">
      <Navigation onCreatePost={() => setIsCreateModalOpen(true)} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex flex-col items-center pb-20 md:pb-0">
        <header className="sticky top-0 w-full glass-card border-x-0 border-t-0 border-white/5 h-24 px-6 md:px-12 flex items-center justify-center z-40">
          <div className="flex items-center gap-2 bg-white/5 border border-white/5 px-6 py-3 rounded-2xl w-full max-w-2xl group focus-within:border-primary/50 transition-all">
            <Search className="w-5 h-5 text-zinc-600 group-focus-within:text-primary" />
            <input 
              type="text" 
              placeholder="Query the global registry..." 
              className="bg-transparent text-[10px] focus:outline-none w-full font-black uppercase tracking-widest text-zinc-300" 
            />
          </div>
        </header>

        <div className="w-full max-w-4xl px-4 md:px-12 py-10 space-y-16">
          <section className="space-y-8">
            <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500 flex items-center gap-3">
              <TrendingUp className="w-4 h-4 text-primary" />
              Pulse Trends
            </h3>
            <div className="flex flex-wrap gap-4">
              {TRENDING_HASHTAGS.map((t) => (
                <Badge 
                  key={t.tag} 
                  variant="outline" 
                  className="h-12 px-6 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 transition-all flex items-center gap-3 cursor-pointer group"
                >
                  <Hash className="w-3 h-3 text-primary group-hover:scale-110 transition-transform" />
                  <span className="text-[11px] font-black uppercase tracking-widest">{t.tag}</span>
                  <span className="text-[9px] text-zinc-600 font-bold ml-2">{t.count}</span>
                </Badge>
              ))}
            </div>
          </section>

          <section className="space-y-8">
            <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500 flex items-center gap-3">
              <Star className="w-4 h-4 text-accent" />
              Elite Registry
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ELITE_CREATORS.map((user) => (
                <div key={user.id} className="glass-card p-6 rounded-3xl flex flex-col items-center text-center gap-4 hover:bg-white/5 transition-all cursor-pointer group">
                  <div className="relative">
                    <Avatar className={cn("w-20 h-20", user.isFounder ? "ring-2 ring-accent" : "ring-1 ring-white/10")}>
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>{user.handle[0]}</AvatarFallback>
                    </Avatar>
                    {user.isFounder && (
                      <div className="absolute -top-1 -right-1 bg-accent rounded-full p-1 shadow-xl">
                        <Star className="w-3 h-3 text-black fill-black" />
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1.5">
                      <p className="font-black text-sm uppercase tracking-tight">{user.name}</p>
                      {user.isVerified && <CheckCircle2 className="w-3.5 h-3.5 text-primary fill-primary" />}
                    </div>
                    <p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest mt-1">@{user.handle}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-2 md:grid-cols-3 gap-1">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="aspect-square relative overflow-hidden group cursor-pointer bg-zinc-900">
                <img 
                  src={`https://picsum.photos/seed/explore${i}/600/600`} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-60 group-hover:opacity-100" 
                  alt="Explore content"
                />
              </div>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}

"use client";

import { Navigation } from '@/components/layout/Navigation';
import { Search, TrendingUp, Hash } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

const TRENDING_HASHTAGS = [
  { tag: 'BharatVision', count: '1.2M' },
  { tag: 'EliteIdentity', count: '850K' },
  { tag: 'ModernArchitecture', count: '420K' },
  { tag: 'FutureTech', count: '2.1M' },
  { tag: 'VisionaryMindset', count: '125K' },
];

export default function ExplorePage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white flex">
      <Navigation onCreatePost={() => setIsCreateModalOpen(true)} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex flex-col items-center pb-20 md:pb-0">
        <header className="sticky top-0 w-full glass-card border-x-0 border-t-0 border-white/5 h-24 px-6 md:px-12 flex items-center justify-center z-40">
          <div className="flex items-center gap-2 bg-white/5 border border-white/5 px-6 py-3 rounded-2xl w-full max-w-2xl group focus-within:border-primary/50 transition-all">
            <Search className="w-5 h-5 text-zinc-600 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Query the global registry..." 
              className="bg-transparent text-sm focus:outline-none w-full font-bold uppercase tracking-widest text-[10px]" 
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

          <section className="grid grid-cols-2 md:grid-cols-3 gap-1">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="aspect-square relative overflow-hidden group cursor-pointer">
                <img 
                  src={`https://picsum.photos/seed/explore${i}/600/600`} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                  alt="Explore content"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-white drop-shadow-lg">View Vision</span>
                </div>
              </div>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}
"use client";

import { Navigation } from '@/components/layout/Navigation';
import { Search, TrendingUp, Hash, CheckCircle2, Star, MapPin, User, Globe, Music, Play, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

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

const TRENDING_MUSIC = [
  { id: '1', title: 'Elite Pulse', artist: 'Visionary Beats', uses: '425K' },
  { id: '2', title: 'Cyber Sync', artist: 'Node Wave', uses: '120K' },
  { id: '3', title: 'Golden Protocol', artist: 'Haptic Pro', uses: '85K' },
];

export default function ExplorePage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-black text-white flex">
      <Navigation onCreatePost={() => setIsCreateModalOpen(true)} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex flex-col items-center pb-20 md:pb-0">
        <header className="sticky top-0 w-full glass-card border-x-0 border-t-0 border-white/5 h-32 px-6 md:px-12 flex flex-col justify-center gap-4 z-40">
          <div className="flex items-center gap-2 bg-white/5 border border-white/5 px-6 py-3 rounded-2xl w-full max-w-4xl group focus-within:border-primary/50 transition-all mx-auto">
            <Search className="w-5 h-5 text-zinc-600 group-focus-within:text-primary" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Query the global visionary protocol..." 
              className="bg-transparent text-xs focus:outline-none w-full font-black uppercase tracking-widest text-zinc-300 placeholder:text-zinc-700" 
            />
          </div>
        </header>

        <div className="w-full max-w-5xl px-4 md:px-12 py-10 space-y-12">
          <Tabs defaultValue="pulse" className="w-full">
            <TabsList className="grid w-full grid-cols-5 bg-transparent border-b border-white/5 h-16 p-0 rounded-none mb-12 overflow-x-auto no-scrollbar">
              <TabsTrigger value="pulse" className="data-[state=active]:bg-transparent data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none uppercase text-[10px] font-black tracking-widest gap-2 min-w-[120px]">
                <TrendingUp className="w-3.5 h-3.5" /> Pulse
              </TabsTrigger>
              <TabsTrigger value="registry" className="data-[state=active]:bg-transparent data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none uppercase text-[10px] font-black tracking-widest gap-2 min-w-[120px]">
                <User className="w-3.5 h-3.5" /> Registry
              </TabsTrigger>
              <TabsTrigger value="music" className="data-[state=active]:bg-transparent data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none uppercase text-[10px] font-black tracking-widest gap-2 min-w-[120px]">
                <Music className="w-3.5 h-3.5" /> Audio
              </TabsTrigger>
              <TabsTrigger value="spatial" className="data-[state=active]:bg-transparent data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none uppercase text-[10px] font-black tracking-widest gap-2 min-w-[120px]">
                <MapPin className="w-3.5 h-3.5" /> Spatial
              </TabsTrigger>
              <TabsTrigger value="discovery" className="data-[state=active]:bg-transparent data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none uppercase text-[10px] font-black tracking-widest gap-2 min-w-[120px]">
                <Globe className="w-3.5 h-3.5" /> Discovery
              </TabsTrigger>
            </TabsList>

            <TabsContent value="pulse" className="space-y-12 mt-0">
              <section className="space-y-8">
                <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500 flex items-center gap-3">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  Trending Pulse Nodes
                </h3>
                <div className="flex flex-wrap gap-4">
                  {TRENDING_HASHTAGS.map((t) => (
                    <Badge 
                      key={t.tag} 
                      variant="outline" 
                      className="h-14 px-8 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 transition-all flex items-center gap-4 cursor-pointer group"
                    >
                      <Hash className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-black uppercase tracking-widest">{t.tag}</span>
                      <span className="text-[10px] text-zinc-600 font-bold ml-3">{t.count} Pulse</span>
                    </Badge>
                  ))}
                </div>
              </section>

              <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="aspect-square relative overflow-hidden group cursor-pointer bg-zinc-900 rounded-lg">
                    <img 
                      src={`https://picsum.photos/seed/explore${i}/600/600`} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-60 group-hover:opacity-100" 
                      alt="Explore content"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                      <p className="text-[9px] font-black uppercase tracking-widest text-center">Vision Node {i+102}</p>
                    </div>
                  </div>
                ))}
              </section>
            </TabsContent>

            <TabsContent value="registry" className="space-y-12 mt-0">
              <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {ELITE_CREATORS.map((user) => (
                  <div key={user.id} className="glass-card p-10 rounded-[3rem] flex flex-col items-center text-center gap-6 hover:bg-white/5 transition-all cursor-pointer group border-white/5">
                    <div className="relative">
                      <Avatar className={cn("w-28 h-28", user.isFounder ? "ring-4 ring-accent ring-offset-4 ring-offset-black" : "ring-1 ring-white/10")}>
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.handle[0]}</AvatarFallback>
                      </Avatar>
                      {user.isFounder && (
                        <div className="absolute -top-2 -right-2 bg-accent rounded-full p-2 shadow-2xl founder-glow">
                          <Star className="w-5 h-5 text-black fill-black" />
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center justify-center gap-2">
                        <p className="font-black text-lg uppercase tracking-tight">{user.name}</p>
                        {user.isVerified && <CheckCircle2 className="w-4 h-4 text-primary fill-primary" />}
                      </div>
                      <p className="text-[10px] text-zinc-600 font-black uppercase tracking-[0.4em] mt-2">@{user.handle}</p>
                    </div>
                    <Button variant="outline" className="w-full h-12 rounded-2xl border-white/10 text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-black transition-all">Synchronize Node</Button>
                  </div>
                ))}
              </section>
            </TabsContent>

            <TabsContent value="music" className="space-y-8 mt-0">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {TRENDING_MUSIC.map(track => (
                    <div key={track.id} className="glass-card p-8 rounded-[2.5rem] flex items-center justify-between group hover:bg-white/5 transition-all cursor-pointer">
                      <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-2xl bg-zinc-900 flex items-center justify-center relative overflow-hidden">
                           <Play className="w-6 h-6 text-primary fill-primary" />
                           <div className="absolute inset-0 bg-primary/10 animate-pulse" />
                        </div>
                        <div>
                           <p className="text-sm font-black uppercase tracking-tight">{track.title}</p>
                           <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{track.artist}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black text-primary uppercase">{track.uses} Vision</p>
                        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl bg-white/5 mt-2">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
               </div>
            </TabsContent>

            <TabsContent value="spatial" className="mt-0">
               <div className="h-[500px] w-full bg-zinc-950 rounded-[3rem] border border-white/5 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 grayscale opacity-20 pointer-events-none">
                     <img src="https://picsum.photos/seed/map/1200/800" className="w-full h-full object-cover" alt="Spatial Map" />
                  </div>
                  <div className="text-center space-y-6 z-10 px-8 bg-black/60 backdrop-blur-xl p-12 rounded-[3rem] border border-white/10 shadow-2xl">
                    <MapPin className="w-12 h-12 text-primary mx-auto animate-bounce" />
                    <h2 className="text-2xl font-black uppercase tracking-tighter">Spatial Registry Active</h2>
                    <p className="text-sm text-zinc-500 font-medium max-w-sm mx-auto">Proximity search and location-based visionary nodes are currently synchronizing with your current coordinates.</p>
                    <Button className="btn-primary-gradient h-14 rounded-2xl px-12 uppercase font-black tracking-widest text-[10px] shadow-xl shadow-primary/20">Sync Coordinates</Button>
                  </div>
               </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
"use client";

import { Navigation } from '@/components/layout/Navigation';
import { Search, TrendingUp, Hash, CheckCircle2, Star, MapPin, User, Globe, Music, Play, ExternalLink, ArrowUpRight, Zap, Bookmark, ListMusic, Headphones } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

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

const SEARCH_SUGGESTIONS = [
  { type: 'profile', label: 'Bharat Kumar Sah', sub: '@bharat_ceo', verified: true },
  { type: 'hashtag', label: '#FutureTech', sub: '2.1M Pulse' },
  { type: 'location', label: 'New Delhi, India', sub: 'Elite Hub' },
];

const VISION_AUDIO_LIBRARY = [
  { id: '1', title: 'Elite Pulse', artist: 'Visionary Beats', uses: '425K', genre: 'Cyberpunk' },
  { id: '2', title: 'Cyber Sync', artist: 'Node Wave', uses: '120K', genre: 'Ambient' },
  { id: '3', title: 'Golden Protocol', artist: 'Haptic Pro', uses: '85K', genre: 'Industrial' },
  { id: '4', title: 'Deep Registry', artist: 'System Arch', uses: '210K', genre: 'Electronic' },
];

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { toast } = useToast();

  const handleSaveAudio = (title: string) => {
    toast({ title: "Audio Synchronized", description: `${title} added to your visionary library.` });
  };

  return (
    <div className="min-h-screen bg-black text-white flex">
      <Navigation onCreatePost={() => {}} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex flex-col items-center pb-20 md:pb-0">
        <header className="sticky top-0 w-full glass-card border-x-0 border-t-0 border-white/5 h-32 px-6 md:px-12 flex flex-col justify-center gap-4 z-40 bg-black/60 backdrop-blur-3xl">
          <div className="relative w-full max-w-4xl mx-auto">
            <div className="flex items-center gap-4 bg-white/5 border border-white/5 px-6 py-4 rounded-3xl group focus-within:border-primary/50 transition-all shadow-2xl">
              <Search className="w-5 h-5 text-zinc-600 group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                value={searchQuery}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Query the global visionary protocol..." 
                className="bg-transparent text-[11px] focus:outline-none w-full font-black uppercase tracking-[0.2em] text-zinc-300 placeholder:text-zinc-700" 
              />
            </div>

            {showSuggestions && (
              <div className="absolute top-20 left-0 right-0 bg-black/90 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-6 shadow-2xl animate-in fade-in zoom-in-95">
                <div className="space-y-6">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-600 px-2 flex items-center gap-3">
                    <Zap className="w-3 h-3 text-primary fill-primary" /> Registry Recommendations
                  </h3>
                  <div className="space-y-2">
                    {SEARCH_SUGGESTIONS.map((s, i) => (
                      <div key={i} className="flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-all cursor-pointer group">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center">
                            {s.type === 'profile' ? <User className="w-4 h-4 text-zinc-500" /> : s.type === 'hashtag' ? <Hash className="w-4 h-4 text-zinc-500" /> : <MapPin className="w-4 h-4 text-zinc-500" />}
                          </div>
                          <div>
                            <p className="text-xs font-black uppercase group-hover:text-primary transition-colors">{s.label}</p>
                            <p className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest">{s.sub}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </header>

        <div className="w-full max-w-5xl px-4 md:px-12 py-10 space-y-12">
          <Tabs defaultValue="pulse" className="w-full">
            <TabsList className="grid w-full grid-cols-5 bg-transparent border-b border-white/5 h-16 p-0 rounded-none mb-12 overflow-x-auto no-scrollbar">
              <TabsTrigger value="pulse" className="data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none uppercase text-[10px] font-black tracking-widest gap-2 min-w-[120px]">
                <TrendingUp className="w-3.5 h-3.5" /> Pulse
              </TabsTrigger>
              <TabsTrigger value="registry" className="data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none uppercase text-[10px] font-black tracking-widest gap-2 min-w-[120px]">
                <User className="w-3.5 h-3.5" /> Registry
              </TabsTrigger>
              <TabsTrigger value="audio" className="data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none uppercase text-[10px] font-black tracking-widest gap-2 min-w-[120px]">
                <Headphones className="w-3.5 h-3.5" /> Audio Library
              </TabsTrigger>
              <TabsTrigger value="spatial" className="data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none uppercase text-[10px] font-black tracking-widest gap-2 min-w-[120px]">
                <MapPin className="w-3.5 h-3.5" /> Spatial
              </TabsTrigger>
              <TabsTrigger value="discovery" className="data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none uppercase text-[10px] font-black tracking-widest gap-2 min-w-[120px]">
                <Globe className="w-3.5 h-3.5" /> Discovery
              </TabsTrigger>
            </TabsList>

            <TabsContent value="pulse" className="space-y-12 mt-0">
              <section className="space-y-8">
                <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500 flex items-center gap-3">
                  <TrendingUp className="w-4 h-4 text-primary" /> Trending Pulse Nodes
                </h3>
                <div className="flex flex-wrap gap-4">
                  {TRENDING_HASHTAGS.map((t) => (
                    <Badge key={t.tag} variant="outline" className="h-14 px-8 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 transition-all flex items-center gap-4 cursor-pointer group">
                      <Hash className="w-4 h-4 text-primary group-hover:scale-110" />
                      <span className="text-xs font-black uppercase tracking-widest">{t.tag}</span>
                    </Badge>
                  ))}
                </div>
              </section>
            </TabsContent>

            <TabsContent value="audio" className="space-y-10 mt-0">
               <div className="flex items-center justify-between mb-8">
                  <h2 className="text-xl font-black uppercase tracking-tighter flex items-center gap-3">
                    <ListMusic className="w-6 h-6 text-primary" /> Vision Audio Library
                  </h2>
                  <Button variant="ghost" className="text-[9px] font-black uppercase tracking-widest text-primary border border-primary/20 rounded-xl px-6 h-10">My Saved Tracks</Button>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {VISION_AUDIO_LIBRARY.map(track => (
                    <div key={track.id} className="glass-card p-8 rounded-[2.5rem] flex items-center justify-between group hover:bg-white/5 transition-all cursor-pointer border-white/5">
                      <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-2xl bg-zinc-900 flex items-center justify-center relative group-hover:bg-primary/20 transition-all">
                           <Play className="w-6 h-6 text-zinc-700 group-hover:text-primary group-hover:fill-primary" />
                        </div>
                        <div>
                           <p className="text-sm font-black uppercase tracking-tight">{track.title}</p>
                           <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{track.artist} • {track.genre}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="text-[9px] font-black text-primary uppercase tracking-widest">{track.uses} Vision</span>
                        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl bg-white/5 hover:bg-primary/20" onClick={() => handleSaveAudio(track.title)}>
                          <Bookmark className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
               </div>
            </TabsContent>

            <TabsContent value="spatial" className="mt-0">
               <div className="h-[500px] w-full bg-zinc-950 rounded-[3rem] border border-white/5 flex items-center justify-center relative overflow-hidden">
                  <div className="text-center space-y-6 z-10 px-8 bg-black/60 backdrop-blur-xl p-12 rounded-[3rem] border border-white/10">
                    <MapPin className="w-12 h-12 text-primary mx-auto animate-bounce" />
                    <h2 className="text-2xl font-black uppercase tracking-tighter">Spatial Registry Active</h2>
                    <p className="text-sm text-zinc-500 font-medium max-w-sm mx-auto">Proximity search and location-based visionary nodes are synchronizing.</p>
                  </div>
               </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}

"use client";

import { Navigation } from '@/components/layout/Navigation';
import { Search, TrendingUp, Hash, CheckCircle2, Star, MapPin, User, Globe, Music, Play, ExternalLink, ArrowUpRight, Zap, Bookmark, ListMusic, Headphones, Mic, Heart, Eye, Trophy, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { VisionAIAssistant } from '@/components/ai/VisionAIAssistant';

const TRENDING_HASHTAGS = [
  { tag: 'BharatVision', count: '1.2M' },
  { tag: 'EliteIdentity', count: '850K' },
  { tag: 'ModernArchitecture', count: '420K' },
  { tag: 'FutureTech', count: '2.1M' },
  { tag: 'VisionaryMindset', count: '125K' },
];

const EXPLORE_CHANNELS = [
  { id: 'devotional', name: 'Devotional', icon: Star, color: 'text-amber-500' },
  { id: 'tech', name: 'Tech Node', icon: Zap, color: 'text-primary' },
  { id: 'music', name: 'Sonic Pulse', icon: Music, color: 'text-rose-500' },
  { id: 'sports', name: 'Athletic Node', icon: TrendingUp, color: 'text-emerald-500' },
  { id: 'design', name: 'Architect', icon: Globe, color: 'text-indigo-500' },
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
  const [isListening, setIsListening] = useState(false);
  const [followedCategories, setFollowedCategories] = useState<string[]>([]);
  const { toast } = useToast();

  const handleVoiceCommand = () => {
    setIsListening(true);
    toast({ title: "Voice Protocol Initializing", description: "Query the global registry via speech..." });
    setTimeout(() => {
      setIsListening(false);
      toast({ title: "Voice Node Acknowledged", description: "Searching for Krishna Bhajans..." });
      setSearchQuery("Krishna Bhajans");
    }, 2000);
  };

  const handleSaveAudio = (title: string) => {
    toast({ title: "Audio Synchronized", description: `${title} added to your visionary library.` });
  };

  const toggleFollowCategory = (id: string) => {
    setFollowedCategories(prev => {
      const isFollowing = prev.includes(id);
      if (isFollowing) {
        toast({ title: "Category De-synchronized", description: `You are no longer prioritizing ${id} nodes.` });
        return prev.filter(c => c !== id);
      } else {
        toast({ title: "Category Synchronized", description: `Feed algorithm now prioritizing ${id} content.` });
        return [...prev, id];
      }
    });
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
              <Button onClick={handleVoiceCommand} variant="ghost" size="icon" className={cn("w-10 h-10 rounded-xl hover:bg-primary/20", isListening && "bg-primary/20 animate-pulse")}>
                <Mic className={cn("w-5 h-5", isListening ? "text-primary" : "text-zinc-600")} />
              </Button>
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

        <div className="w-full max-w-6xl px-4 md:px-12 py-10 space-y-12">
          
          {/* Weekly Challenge Banner */}
          <section className="w-full">
             <div className="glass-card p-10 rounded-[3rem] bg-gradient-to-br from-primary/10 via-accent/5 to-purple-500/10 border-white/10 flex flex-col md:flex-row items-center justify-between gap-8 challenge-banner-glow">
                <div className="space-y-4 text-center md:text-left">
                   <div className="flex items-center justify-center md:justify-start gap-3">
                      <Trophy className="w-6 h-6 text-amber-500 animate-bounce" />
                      <Badge className="bg-amber-500/10 text-amber-500 border-none text-[8px] font-black uppercase tracking-widest px-3">Weekly Challenge</Badge>
                   </div>
                   <h2 className="text-3xl font-black uppercase tracking-tighter">Visionary Architecture</h2>
                   <p className="text-sm text-zinc-400 font-medium max-w-md mx-auto md:mx-0">Design the future of New Delhi node and win the Elite Architect badge + 5000 Coins.</p>
                </div>
                <Button className="btn-primary-gradient h-16 rounded-[2rem] px-10 uppercase font-black text-[11px] tracking-widest shadow-2xl shadow-primary/20">
                   Enter Protocol
                </Button>
             </div>
          </section>

          {/* Explore 2.0 Channels */}
          <section className="space-y-8">
            <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500 flex items-center gap-3 px-2">
              <Zap className="w-4 h-4 text-primary" /> Topic Channels 2.0
            </h3>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 px-2">
              {EXPLORE_CHANNELS.map((channel) => (
                <div 
                  key={channel.id} 
                  onClick={() => toggleFollowCategory(channel.id)}
                  className="flex flex-col items-center gap-4 shrink-0 group cursor-pointer btn-haptic"
                >
                  <div className={cn(
                    "w-24 h-24 rounded-[2.5rem] border flex items-center justify-center shadow-xl transition-all",
                    followedCategories.includes(channel.id) ? "bg-primary/20 border-primary" : "bg-white/5 border-white/5 group-hover:bg-white/10"
                  )}>
                    <channel.icon className={cn("w-10 h-10 transition-transform group-hover:scale-110", channel.color)} />
                  </div>
                  <span className={cn(
                    "text-[10px] font-black uppercase tracking-widest transition-colors",
                    followedCategories.includes(channel.id) ? "text-primary" : "text-zinc-500 group-hover:text-white"
                  )}>
                    {followedCategories.includes(channel.id) ? 'Following' : channel.name}
                  </span>
                </div>
              ))}
            </div>
          </section>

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

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="aspect-[4/5] rounded-[2rem] overflow-hidden bg-zinc-900 border border-white/5 relative group cursor-pointer">
                    <img src={`https://picsum.photos/seed/exp${i}/600/750`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Explore Vision" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                       <div className="flex items-center gap-3">
                          <Heart className="w-4 h-4 text-primary fill-primary" />
                          <span className="text-[10px] font-black">{(Math.random() * 10).toFixed(1)}K</span>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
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
               <div className="h-[600px] w-full bg-zinc-950 rounded-[3rem] border border-white/5 flex items-center justify-center relative overflow-hidden">
                  <div className="text-center space-y-6 z-10 px-8 bg-black/60 backdrop-blur-xl p-12 rounded-[3rem] border border-white/10">
                    <MapPin className="w-12 h-12 text-primary mx-auto animate-bounce" />
                    <h2 className="text-2xl font-black uppercase tracking-tighter">Spatial Registry Active</h2>
                    <p className="text-sm text-zinc-500 font-medium max-w-sm mx-auto">Proximity search and location-based visionary nodes are synchronizing in New Delhi.</p>
                  </div>
               </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <VisionAIAssistant />
    </div>
  );
}

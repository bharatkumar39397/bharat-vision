
"use client";

import { Navigation } from '@/components/layout/Navigation';
import { useState } from 'react';
import { 
  Users, Shield, MessageSquare, Mic, Image as ImageIcon, 
  MoreVertical, Search, Zap, Star, ShieldCheck, Folder, Plus,
  ArrowRight, Globe, Lock, Settings, BarChart, CheckCircle2, Share2
} from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const ELITE_GROUPS = [
  { id: 'g1', name: 'Global Arch Node', members: '12.4K', type: 'Professional', verified: true, avatar: 'https://picsum.photos/seed/g1/200/200' },
  { id: 'g2', name: 'Visionary Founders', members: '850', type: 'Exclusive', verified: true, avatar: 'https://picsum.photos/seed/g2/200/200' },
  { id: 'g3', name: 'UI/UX Consensus', members: '45K', type: 'Design', verified: false, avatar: 'https://picsum.photos/seed/g3/200/200' },
];

export default function CommunitiesPage() {
  const [activeGroup, setActiveGroup] = useState<any>(ELITE_GROUPS[0]);
  const { toast } = useToast();

  const handleJoinGroup = (name: string) => {
    toast({ title: "Synchronization Initialized", description: `You are now a member of ${name}.` });
  };

  return (
    <div className="min-h-screen bg-black text-white flex">
      <Navigation onCreatePost={() => {}} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex flex-col items-center pb-20 md:pb-0">
        <header className="sticky top-0 w-full glass-card border-x-0 border-t-0 border-white/5 h-24 px-6 md:px-12 flex items-center justify-between z-40 bg-black/80 backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-2xl font-black tracking-tighter uppercase">Communities</h1>
          </div>
          <Button className="btn-primary-gradient rounded-2xl h-12 px-8 uppercase font-black text-[10px] tracking-widest gap-2 btn-haptic">
            <Plus className="w-4 h-4" /> Create Node
          </Button>
        </header>

        <div className="w-full max-w-6xl px-4 md:px-12 py-10 grid grid-cols-1 xl:grid-cols-12 gap-12">
           {/* Groups Sidebar */}
           <div className="xl:col-span-4 space-y-8">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-primary transition-colors" />
                <input type="text" placeholder="Search Registries..." className="w-full h-14 bg-white/5 border border-white/5 rounded-2xl pl-12 pr-6 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-primary/50 transition-all" />
              </div>

              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500 ml-2">Active Consensuses</h3>
                 <div className="space-y-2">
                    {ELITE_GROUPS.map(group => (
                      <div 
                        key={group.id} 
                        onClick={() => setActiveGroup(group)}
                        className={cn(
                          "p-6 rounded-[2.5rem] flex items-center gap-5 cursor-pointer transition-all border group",
                          activeGroup.id === group.id ? "bg-primary/10 border-primary/20" : "bg-white/5 border-transparent hover:bg-white/10"
                        )}
                      >
                         <Avatar className="w-14 h-14 ring-1 ring-white/10">
                            <AvatarImage src={group.avatar} />
                         </Avatar>
                         <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                               <p className="text-sm font-black uppercase tracking-tight truncate">{group.name}</p>
                               {group.verified && <CheckCircle2 className="w-3.5 h-3.5 text-primary fill-primary" />}
                            </div>
                            <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mt-1">{group.members} Nodes • {group.type}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
           </div>

           {/* Group Dashboard */}
           <div className="xl:col-span-8">
              {activeGroup ? (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-8 duration-700">
                   <div className="glass-card p-10 rounded-[3rem] border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                         <Users className="w-64 h-64 text-white" />
                      </div>
                      
                      <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                         <Avatar className="w-32 h-32 ring-4 ring-primary ring-offset-8 ring-offset-black">
                            <AvatarImage src={activeGroup.avatar} />
                         </Avatar>
                         <div className="flex-1 text-center md:text-left space-y-4">
                            <div className="flex items-center justify-center md:justify-start gap-3">
                               <h2 className="text-3xl font-black uppercase tracking-tighter">{activeGroup.name}</h2>
                               {activeGroup.verified && <CheckCircle2 className="w-6 h-6 text-primary fill-primary" />}
                            </div>
                            <p className="text-sm text-zinc-400 font-medium max-w-xl">Global hub for professional architectural synchronization and visionary node expansion.</p>
                            <div className="flex flex-wrap justify-center md:justify-start gap-4">
                               <Button onClick={() => handleJoinGroup(activeGroup.name)} className="btn-primary-gradient h-12 rounded-2xl px-8 uppercase font-black text-[10px] tracking-widest btn-haptic">Join Consensus</Button>
                               <Button variant="ghost" className="h-12 rounded-2xl px-8 bg-white/5 border border-white/5 uppercase font-black text-[10px] tracking-widest hover:bg-white/10 gap-2">
                                  <Share2 className="w-4 h-4" /> Share Registry
                               </Button>
                            </div>
                         </div>
                      </div>
                   </div>

                   <Tabs defaultValue="feed" className="w-full">
                      <TabsList className="bg-transparent h-16 border-b border-white/5 w-full flex justify-start gap-12 p-0 mb-8">
                         <TabsTrigger value="feed" className="h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-widest gap-2">
                            <Zap className="w-4 h-4" /> Pulse
                         </TabsTrigger>
                         <TabsTrigger value="vault" className="h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-widest gap-2">
                            <Folder className="w-4 h-4" /> Media Vault
                         </TabsTrigger>
                         <TabsTrigger value="voice" className="h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-widest gap-2">
                            <Mic className="w-4 h-4" /> Voice Room
                         </TabsTrigger>
                         <TabsTrigger value="admin" className="h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-widest gap-2">
                            <Shield className="w-4 h-4" /> Admin Hub
                         </TabsTrigger>
                      </TabsList>

                      <TabsContent value="feed" className="space-y-6">
                         {[...Array(2)].map((_, i) => (
                           <div key={i} className="glass-card p-8 rounded-[2.5rem] border-white/5 space-y-6">
                              <div className="flex items-center gap-4">
                                 <Avatar className="w-10 h-10"><AvatarImage src={`https://picsum.photos/seed/u${i}/40`} /></Avatar>
                                 <div>
                                    <p className="text-xs font-black uppercase tracking-tight">Node_Member_{i+102}</p>
                                    <p className="text-[9px] text-zinc-500 font-bold uppercase">2h ago</p>
                                 </div>
                              </div>
                              <p className="text-sm text-zinc-300 leading-relaxed">Proposed architectural node for the New Delhi sector. Synchronizing data now.</p>
                              <div className="aspect-video rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all cursor-pointer">
                                 <img src={`https://picsum.photos/seed/arch${i}/800/450`} className="w-full h-full object-cover" />
                              </div>
                           </div>
                         ))}
                      </TabsContent>

                      <TabsContent value="voice" className="h-[400px] flex flex-col items-center justify-center space-y-8 glass-card rounded-[3rem] border-white/5 relative overflow-hidden">
                         <div className="absolute inset-0 bg-primary/5 vision-pulse pointer-events-none" />
                         <div className="flex items-end gap-2 h-20">
                            {[...Array(12)].map((_, i) => <div key={i} className="waveform-bar h-12" style={{ animationDelay: `${i * 0.1}s` }} />)}
                         </div>
                         <div className="text-center space-y-4 relative z-10">
                            <h3 className="text-xl font-black uppercase tracking-tighter">Live Voice Node Active</h3>
                            <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">4 Visionaries Synchronizing...</p>
                         </div>
                         <Button className="btn-primary-gradient h-16 rounded-[2.5rem] px-12 uppercase font-black tracking-widest text-[11px] btn-haptic gap-3">
                            <Mic className="w-5 h-5" /> Join Audio Stream
                         </Button>
                      </TabsContent>

                      <TabsContent value="admin" className="space-y-8">
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="glass-card p-8 rounded-[2.5rem] border-white/5 space-y-4">
                               <BarChart className="w-8 h-8 text-primary" />
                               <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Node Growth</h4>
                               <p className="text-3xl font-black">+145</p>
                               <p className="text-[10px] text-emerald-500 font-bold uppercase">Weekly Pulse Growth</p>
                            </div>
                            <div className="glass-card p-8 rounded-[2.5rem] border-white/5 space-y-4">
                               <Shield className="w-8 h-8 text-emerald-500" />
                               <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Security Index</h4>
                               <p className="text-3xl font-black">Elite</p>
                               <p className="text-[10px] text-zinc-500 font-bold uppercase">All Nodes Verified</p>
                            </div>
                         </div>
                         <div className="glass-card p-8 rounded-[2.5rem] border-white/5 space-y-6">
                            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500">Moderation Registry</h3>
                            <div className="space-y-4">
                               {[1, 2].map(i => (
                                 <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
                                    <div className="flex items-center gap-3">
                                       <Avatar className="w-8 h-8"><AvatarImage src={`https://picsum.photos/seed/mod${i}/40`} /></Avatar>
                                       <span className="text-[10px] font-black uppercase">Standard_Node_{i}</span>
                                    </div>
                                    <div className="flex gap-2">
                                       <Button variant="ghost" className="h-8 text-[8px] font-black uppercase text-red-500 hover:bg-red-500/10">Restrict</Button>
                                       <Button variant="ghost" className="h-8 text-[8px] font-black uppercase text-primary hover:bg-primary/10">Promote</Button>
                                    </div>
                                 </div>
                               ))}
                            </div>
                         </div>
                      </TabsContent>
                   </Tabs>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-8 py-24 glass-card rounded-[3rem] border-white/5">
                   <div className="w-24 h-24 rounded-[2.5rem] bg-white/5 flex items-center justify-center border border-white/5 shadow-2xl">
                      <Users className="w-12 h-12 text-zinc-800" />
                   </div>
                   <div className="space-y-4">
                      <h3 className="text-2xl font-black uppercase tracking-tighter text-zinc-500">Select Community Node</h3>
                      <p className="text-sm text-zinc-700 font-medium max-w-sm mx-auto">Query the professional registry to synchronize with elite community consensuses.</p>
                   </div>
                </div>
              )}
           </div>
        </div>
      </main>
    </div>
  );
}

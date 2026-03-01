"use client";

import { Navigation } from '@/components/layout/Navigation';
import { useState } from 'react';
import { 
  Settings, Grid, Star, CheckCircle2, Hexagon, Camera, X, Save, Loader2, 
  BarChart3, TrendingUp, Users, Zap, ShieldAlert, UserMinus, ShieldCheck, 
  Pin, Menu, Lock, Eye, EyeOff, Palette, LogOut, Plus, ChevronRight,
  Shield, Bell, Smartphone, Globe, Info
} from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, CartesianGrid } from 'recharts';
import Link from 'next/link';

const INSIGHTS_DATA = [
  { name: 'Mon', reach: 4200, engage: 2400 },
  { name: 'Tue', reach: 3800, engage: 1398 },
  { name: 'Wed', reach: 2000, engage: 9800 },
  { name: 'Thu', reach: 2780, engage: 3908 },
  { name: 'Fri', reach: 1890, engage: 4800 },
  { name: 'Sat', reach: 2390, engage: 3800 },
  { name: 'Sun', reach: 3490, engage: 4300 },
];

const MOCK_ACCOUNTS = [
  { id: '1', name: 'Bharat Kumar Sah', handle: 'bharat_ceo', avatar: 'https://picsum.photos/seed/founder/100/100', active: true },
  { id: '2', name: 'Visionary Lab', handle: 'vision_lab', avatar: 'https://picsum.photos/seed/lab/100/100', active: false },
  { id: '3', name: 'Tech Architect', handle: 'arch_tech', avatar: 'https://picsum.photos/seed/tech/100/100', active: false },
];

export default function ProfilePage() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isPrivate, setIsPrivate] = useState(false);
  const [activeTheme, setActiveTheme] = useState('neon-blue');
  const { toast } = useToast();

  const [profile, setProfile] = useState({
    name: 'Bharat Kumar Sah',
    username: 'bharat_ceo',
    bio: 'Engineering the next generation of professional identity. Building the global visionary protocol. #Founder #Visionary #Architect',
    avatar: 'https://picsum.photos/seed/founder/400/400',
    followers: 42500000,
    following: 10,
    posts: 1200
  });

  const handleSaveProfile = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setIsEditModalOpen(false);
      toast({ title: "Protocol Updated", description: "Identity synchronized." });
    }, 1500);
  };

  const handleLogout = () => {
    toast({ title: "Session Terminated", description: "Securely clearing visionary nodes..." });
    setTimeout(() => {
      window.location.href = '/login';
    }, 1000);
  };

  const formatCount = (count: number) => {
    if (count >= 1000000) return (count / 1000000).toFixed(1) + 'M';
    if (count >= 1000) return (count / 1000).toFixed(1) + 'K';
    return count;
  };

  return (
    <div className="min-h-screen bg-black text-white flex">
      <Navigation onCreatePost={() => {}} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex flex-col items-center pb-20 md:pb-0">
        <header className="w-full max-w-5xl px-6 md:px-12 py-16 space-y-12">
          {/* Top Bar with 3-Line Menu */}
          <div className="flex justify-end mb-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 btn-haptic">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-black border-l border-white/10 w-full md:max-w-md p-0 overflow-hidden hardware-accelerated">
                <SheetHeader className="p-8 border-b border-white/5 bg-secondary/20">
                  <SheetTitle className="text-xl font-black uppercase tracking-tighter flex items-center gap-3">
                    <Settings className="w-5 h-5 text-primary" /> Settings & Privacy
                  </SheetTitle>
                </SheetHeader>
                
                <div className="flex-1 overflow-y-auto no-scrollbar h-[calc(100vh-100px)] p-6 space-y-8">
                  {/* Account Switcher Section */}
                  <section className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 ml-2">Active Protocols</h4>
                    <div className="space-y-2">
                      {MOCK_ACCOUNTS.map(acc => (
                        <div key={acc.id} className={cn(
                          "p-4 rounded-[2rem] flex items-center justify-between border transition-all cursor-pointer group",
                          acc.active ? "bg-primary/10 border-primary/30" : "bg-white/5 border-white/5 hover:bg-white/10"
                        )}>
                          <div className="flex items-center gap-4">
                            <Avatar className="w-10 h-10 ring-1 ring-white/10">
                              <AvatarImage src={acc.avatar} />
                            </Avatar>
                            <div>
                              <p className="text-xs font-black uppercase tracking-tight">{acc.name}</p>
                              <p className="text-[9px] text-zinc-500 font-bold uppercase">@{acc.handle}</p>
                            </div>
                          </div>
                          {acc.active ? (
                            <div className="w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_10px_rgba(102,172,255,1)]" />
                          ) : (
                            <Button variant="ghost" size="sm" className="text-[9px] font-black uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100">Switch</Button>
                          )}
                        </div>
                      ))}
                      <Button variant="outline" className="w-full h-14 rounded-[2rem] border-dashed border-white/10 hover:border-primary/50 text-zinc-500 hover:text-primary transition-all gap-3 uppercase text-[10px] font-black tracking-widest">
                        <Plus className="w-4 h-4" /> Add Registry Node
                      </Button>
                    </div>
                  </section>

                  {/* Privacy & Security */}
                  <section className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 ml-2">Security Hub</h4>
                    <div className="glass-card rounded-[2.5rem] p-4 space-y-2 border-white/5">
                      <div className="flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-all cursor-pointer">
                        <div className="flex items-center gap-4">
                          <Lock className="w-5 h-5 text-zinc-500" />
                          <span className="text-xs font-bold uppercase tracking-widest">Account Privacy</span>
                        </div>
                        <Switch checked={isPrivate} onCheckedChange={setIsPrivate} />
                      </div>
                      <div className="flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-all cursor-pointer">
                        <div className="flex items-center gap-4">
                          <Shield className="w-5 h-5 text-zinc-500" />
                          <span className="text-xs font-bold uppercase tracking-widest">Two-Factor Auth</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-zinc-800" />
                      </div>
                      <div className="flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-all cursor-pointer">
                        <div className="flex items-center gap-4">
                          <Bell className="w-5 h-5 text-zinc-500" />
                          <span className="text-xs font-bold uppercase tracking-widest">Notification Nodes</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-zinc-800" />
                      </div>
                    </div>
                  </section>

                  {/* Personalization (Theme Store Placeholder) */}
                  <section className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 ml-2">Personalization</h4>
                    <div className="glass-card rounded-[2.5rem] p-6 space-y-6 border-white/5">
                      <div className="flex items-center gap-4">
                        <Palette className="w-5 h-5 text-accent" />
                        <span className="text-xs font-bold uppercase tracking-widest">Pro Dark Accents</span>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        {[
                          { id: 'neon-blue', color: 'bg-primary', label: 'Neon Blue' },
                          { id: 'gold', color: 'bg-accent', label: 'Vision Gold' },
                          { id: 'emerald', color: 'bg-emerald-500', label: 'Emerald' }
                        ].map(t => (
                          <button 
                            key={t.id} 
                            onClick={() => setActiveTheme(t.id)}
                            className={cn(
                              "flex flex-col items-center gap-3 p-4 rounded-2xl border transition-all",
                              activeTheme === t.id ? "bg-white/10 border-white/20" : "bg-white/5 border-transparent hover:bg-white/10"
                            )}
                          >
                            <div className={cn("w-8 h-8 rounded-full shadow-lg", t.color)} />
                            <span className="text-[7px] font-black uppercase tracking-widest">{t.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* Global Actions */}
                  <section className="pt-6 space-y-4">
                    <Button 
                      variant="ghost" 
                      onClick={handleLogout}
                      className="w-full h-16 rounded-[2.5rem] bg-red-500/5 hover:bg-red-500/10 text-red-500 border border-red-500/10 gap-3 uppercase text-[11px] font-black tracking-[0.3em]"
                    >
                      <LogOut className="w-5 h-5" /> Terminate Session
                    </Button>
                    <div className="flex flex-col items-center gap-2 opacity-30 mt-8">
                       <Hexagon className="w-6 h-6 text-zinc-500" />
                       <p className="text-[8px] font-black uppercase tracking-[0.6em]">Bharat Vision System v3.5.2</p>
                    </div>
                  </section>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="relative group">
              <div className="absolute inset-0 bg-primary/20 rounded-[3.5rem] blur-2xl animate-pulse" />
              <Avatar className="w-48 h-48 ring-[6px] ring-amber-500 ring-offset-[10px] ring-offset-black transition-all group-hover:scale-105">
                <AvatarImage src={profile.avatar} alt={profile.name} />
              </Avatar>
              <div className="absolute -top-4 -right-4 bg-amber-500 rounded-full p-3 founder-glow animate-float shadow-2xl">
                <Star className="w-8 h-8 text-black fill-black" />
              </div>
              <button className="absolute bottom-2 right-2 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 hover:bg-white/20 transition-all"><Camera className="w-6 h-6" /></button>
            </div>

            <div className="flex-1 text-center md:text-left space-y-8">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <h1 className="text-3xl font-black tracking-tighter uppercase">{profile.name}</h1>
                  <CheckCircle2 className="w-6 h-6 text-primary fill-primary" />
                </div>
                <div className="flex items-center justify-center gap-4">
                  <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
                    <DialogTrigger asChild><Button variant="outline" className="h-12 rounded-2xl bg-white/5 border-white/5 uppercase font-black text-[10px] tracking-widest px-8 hover:bg-white/10">Edit Protocol</Button></DialogTrigger>
                    <DialogContent className="max-w-md bg-black border-white/10 p-0 rounded-[3rem] overflow-hidden shadow-2xl">
                      <DialogHeader className="p-8 border-b border-white/5 bg-secondary/20 flex flex-row items-center justify-between">
                        <DialogTitle className="text-xl font-black uppercase tracking-tighter">Edit Identity</DialogTitle>
                        <Button variant="ghost" size="icon" onClick={() => setIsEditModalOpen(false)}><X className="w-5 h-5" /></Button>
                      </DialogHeader>
                      <div className="p-8 space-y-6">
                        <Input value={profile.name} onChange={(e) => setProfile({...profile, name: e.target.value})} className="bg-white/5 border-white/5 h-14 rounded-2xl font-bold px-6" />
                        <Textarea value={profile.bio} onChange={(e) => setProfile({...profile, bio: e.target.value})} className="bg-white/5 border-white/5 rounded-2xl min-h-[120px] p-6 font-medium" />
                        <Button onClick={handleSaveProfile} disabled={isSaving} className="w-full btn-primary-gradient h-16 rounded-2xl font-black uppercase tracking-widest text-[11px]">
                          {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5 mr-3" />} Commit Changes
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              <div className="flex justify-center md:justify-start gap-12">
                <div className="text-center md:text-left"><p className="text-2xl font-black">{formatCount(profile.posts)}</p><p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">Visions</p></div>
                <div className="text-center md:text-left"><p className="text-2xl font-black">{formatCount(profile.followers)}</p><p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">Syncs</p></div>
                <div className="text-center md:text-left"><p className="text-2xl font-black">{formatCount(profile.following)}</p><p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">Registry</p></div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3"><Hexagon className="w-5 h-5 text-amber-500 fill-amber-500" /><p className="text-sm font-black text-amber-500 uppercase tracking-tight">Golden Founder System Architect</p></div>
                <p className="text-sm text-zinc-400 font-medium leading-relaxed max-w-xl">{profile.bio}</p>
              </div>
            </div>
          </div>

          <Tabs defaultValue="grid" className="w-full">
            <div className="flex items-center justify-between border-t border-white/5 h-16 px-4">
              <TabsList className="bg-transparent h-full flex gap-12">
                <TabsTrigger value="grid" className="h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-widest transition-all">
                  <Grid className="w-4 h-4 mr-2" /> Stream
                </TabsTrigger>
                <TabsTrigger value="insights" className="h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-widest transition-all">
                  <BarChart3 className="w-4 h-4 mr-2" /> Insights
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="grid" className="py-12 px-6">
              {/* Pinned Section */}
              <div className="mb-12 space-y-6">
                 <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-600 flex items-center gap-3">
                    <Pin className="w-4 h-4 text-primary rotate-45" /> Pinned Registry
                 </h3>
                 <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
                    {[...Array(2)].map((_, i) => (
                      <div key={i} className="aspect-square relative overflow-hidden group rounded-[3rem] bg-zinc-900 border-2 border-primary/20 shadow-2xl">
                        <img src={`https://picsum.photos/seed/pinned${i}/800/800`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" alt="Pinned Vision" />
                        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md p-2 rounded-xl border border-white/10">
                          <Pin className="w-4 h-4 text-primary rotate-45" />
                        </div>
                      </div>
                    ))}
                 </div>
              </div>

              <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-600 mb-8 ml-2">Global Stream</h3>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="aspect-square relative overflow-hidden group rounded-[3rem] bg-zinc-900 border border-white/5 shadow-2xl">
                    <img src={`https://picsum.photos/seed/profile${i}/800/800`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" alt="Stream content" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                      <Star className="w-8 h-8 text-white fill-white" />
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="insights" className="py-12 space-y-12 px-6">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="glass-card p-10 rounded-[2.5rem] flex flex-col gap-4 hover:bg-white/5 transition-all">
                     <TrendingUp className="w-8 h-8 text-primary" />
                     <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Global Reach</p>
                     <p className="text-4xl font-black">1.4M</p>
                     <p className="text-[10px] text-emerald-500 font-bold">+12% Pulse Growth</p>
                  </div>
                  <div className="glass-card p-10 rounded-[2.5rem] flex flex-col gap-4 hover:bg-white/5 transition-all">
                     <Users className="w-8 h-8 text-accent" />
                     <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Registry Depth</p>
                     <p className="text-4xl font-black">8.2%</p>
                     <p className="text-[10px] text-emerald-500 font-bold">Consensus Verified</p>
                  </div>
                  <div className="glass-card p-10 rounded-[2.5rem] flex flex-col gap-4 hover:bg-white/5 transition-all">
                     <Zap className="w-8 h-8 text-primary" />
                     <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Pulse Actions</p>
                     <p className="text-4xl font-black">12.8K</p>
                     <p className="text-[10px] text-emerald-500 font-bold">Real-time Stream</p>
                  </div>
               </div>

               <div className="glass-card p-10 rounded-[3rem] border-white/5 h-[400px] shadow-2xl">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={INSIGHTS_DATA}>
                      <defs>
                        <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#66ACFF" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#66ACFF" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                      <XAxis dataKey="name" stroke="#666" fontSize={10} axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#000', border: '1px solid #ffffff10', borderRadius: '1.5rem', fontSize: '10px', textTransform: 'uppercase', fontWeight: 'bold' }} 
                        itemStyle={{ color: '#66ACFF' }}
                      />
                      <Area type="monotone" dataKey="reach" stroke="#66ACFF" fillOpacity={1} fill="url(#colorReach)" strokeWidth={4} />
                    </AreaChart>
                  </ResponsiveContainer>
               </div>
            </TabsContent>
          </Tabs>
        </header>
      </main>
    </div>
  );
}
"use client";

import { Navigation } from '@/components/layout/Navigation';
import { useState, useMemo, useEffect } from 'react';
import { 
  Settings, Grid, Star, CheckCircle2, Hexagon, Camera, X, Save, Loader2, 
  BarChart3, TrendingUp, Users, Zap, ShieldAlert, UserMinus, ShieldCheck, 
  Pin, Menu, Lock, Eye, EyeOff, Palette, LogOut, Plus, ChevronRight,
  Shield, Bell, Smartphone, Globe, Info, DollarSign, Wallet, ArrowUpRight,
  FileText, Download, Database, Cloud, FolderLock, Fingerprint, Unlock,
  ShoppingBag, Tag, CreditCard, Box, EyeClosed, Accessibility, ScanFace, 
  History, Laptop, Smartphone as MobileIcon, MapPin, KeyRound, AlertCircle,
  Share2, MessageSquare, Headphones, Languages, UserCheck, ShieldQuestion,
  MessageCircle, ShieldEllipsis, LifeBuoy, QrCode, Music, Gift, Trophy,
  Clock, BarChart, Calendar, Cake, Smile, Play, Pause, HardDrive
} from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, CartesianGrid } from 'recharts';
import Link from 'next/link';

export default function ProfilePage() {
  const [isSaving, setIsSaving] = useState(false);
  const [coins, setCoins] = useState(1250);
  const [rank, setRank] = useState('Platinum Elite');
  const [isBirthday, setIsBirthday] = useState(true);
  const [mood, setMood] = useState('Visionary');
  const [isPlayingTheme, setIsPlayingTheme] = useState(false);
  const [dataSaver, setDataSaver] = useState(false);
  const { toast } = useToast();

  const profile = {
    name: 'Bharat Kumar Sah',
    username: 'bharat_ceo',
    bio: 'Engineering the next generation of professional identity. Building the global visionary protocol. #Founder #Visionary #Architect',
    avatar: 'https://picsum.photos/seed/founder/400/400',
    followers: 42500000,
    following: 10,
    posts: 1200,
    type: 'founder'
  };

  const MOODS = [
    { label: 'Visionary', icon: Zap, color: 'text-primary' },
    { label: 'Focused', icon: Lock, color: 'text-emerald-500' },
    { label: 'Creative', icon: Palette, color: 'text-amber-500' },
    { label: 'Busy', icon: Clock, color: 'text-rose-500' },
  ];

  const HIGHLIGHTS = [
    { id: 'h1', title: 'Launch', cover: 'https://picsum.photos/seed/h1/200/200' },
    { id: 'h2', title: 'Global', cover: 'https://picsum.photos/seed/h2/200/200' },
    { id: 'h3', title: 'Nodes', cover: 'https://picsum.photos/seed/h3/200/200' },
    { id: 'h4', title: 'Elite', cover: 'https://picsum.photos/seed/h4/200/200' },
  ];

  const bestTimeInfo = useMemo(() => {
    const hours = new Date().getHours();
    if (hours < 12) return { time: '09:45 PM', status: 'Optimal Pulse' };
    if (hours < 18) return { time: '11:15 PM', status: 'Peak Registry' };
    return { time: '08:30 AM', status: 'Morning Sync' };
  }, []);

  const handleClaimReward = () => {
    toast({ title: "Synchronization Acknowledged", description: "Referral Coins added to your vault." });
  };

  const copyInviteLink = () => {
    navigator.clipboard.writeText("https://bharatvision.app/join/BHARAT-GOLD-2024");
    toast({ title: "Signal Exported", description: "Invite link copied to your local clipboard." });
  };

  const handleToggleTheme = () => {
    setIsPlayingTheme(!isPlayingTheme);
    toast({
      title: isPlayingTheme ? "Soundtrack Paused" : "Soundtrack Synchronized",
      description: isPlayingTheme ? "Ambient identity node inactive." : "Broadcasting Eternal Pulse theme."
    });
  };

  const handleDataSaverToggle = (val: boolean) => {
    setDataSaver(val);
    toast({
      title: val ? "Data Saver Active" : "High Fidelity Active",
      description: val ? "Media protocol optimized for low bandwidth." : "All nodes returning to full 4K resolution."
    });
  };

  return (
    <div className="min-h-screen bg-black text-white flex hardware-accelerated">
      <Navigation onCreatePost={() => {}} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex flex-col items-center pb-20 md:pb-0">
        <header className="w-full max-w-5xl px-6 md:px-12 py-16 space-y-12">
          
          {/* Top Settings Bar */}
          <div className="flex justify-between items-center px-2">
             <div className="flex items-center gap-4">
                <Dialog>
                   <DialogTrigger asChild>
                      <Button variant="ghost" className="h-10 rounded-xl bg-white/5 gap-2 px-4 border border-white/5 hover:bg-white/10">
                        <Smile className="w-4 h-4 text-primary" />
                        <span className="text-[10px] font-black uppercase tracking-widest">{mood}</span>
                      </Button>
                   </DialogTrigger>
                   <DialogContent className="bg-black border-white/10 rounded-[3rem] p-8 max-w-xs shadow-2xl">
                      <DialogHeader><DialogTitle className="text-lg font-black uppercase text-center">Identity Mood</DialogTitle></DialogHeader>
                      <div className="grid grid-cols-2 gap-4 mt-6">
                        {MOODS.map(m => (
                          <Button 
                            key={m.label} 
                            onClick={() => { setMood(m.label); toast({ title: "Mood Synced", description: `Protocol status set to ${m.label}.` }); }} 
                            variant="outline" 
                            className={cn(
                              "h-16 rounded-2xl text-[10px] font-black uppercase border-white/5 transition-all flex flex-col gap-2", 
                              mood === m.label ? "bg-primary text-black border-primary" : "hover:bg-white/5"
                            )}
                          >
                            <m.icon className={cn("w-5 h-5", mood === m.label ? "text-black" : m.color)} />
                            {m.label}
                          </Button>
                        ))}
                      </div>
                   </DialogContent>
                </Dialog>
             </div>
             
             <Sheet>
                <SheetTrigger asChild>
                   <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10">
                      <Settings className="w-6 h-6 text-zinc-400" />
                   </Button>
                </SheetTrigger>
                <SheetContent className="bg-black border-l border-white/10 w-full sm:max-w-md p-0 overflow-y-auto no-scrollbar">
                   <div className="p-8 space-y-12">
                      <header className="space-y-2">
                         <h2 className="text-2xl font-black uppercase tracking-tighter">Sovereign Settings</h2>
                         <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.3em]">Configure Elite Registry Node</p>
                      </header>
                      
                      <div className="space-y-8">
                         <section className="space-y-6">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-600 flex items-center gap-3">
                               <Zap className="w-4 h-4 text-primary" /> Performance Protocols
                            </h3>
                            <div className="space-y-4">
                               <div className="flex items-center justify-between p-6 bg-white/5 rounded-[2rem] border border-white/5">
                                  <div className="flex items-center gap-4">
                                     <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                        <HardDrive className="w-5 h-5 text-primary" />
                                     </div>
                                     <div>
                                        <p className="text-xs font-black uppercase">Data Saver Mode</p>
                                        <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest mt-1">Optimize media bitrate</p>
                                     </div>
                                  </div>
                                  <Switch checked={dataSaver} onCheckedChange={handleDataSaverToggle} />
                               </div>
                               <div className="flex items-center justify-between p-6 bg-white/5 rounded-[2rem] border border-white/5">
                                  <div className="flex items-center gap-4">
                                     <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                                        <Zap className="w-5 h-5 text-emerald-500" />
                                     </div>
                                     <div>
                                        <p className="text-xs font-black uppercase">Preload Next Node</p>
                                        <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest mt-1">20% Buffer for zero-lag</p>
                                     </div>
                                  </div>
                                  <Switch defaultChecked />
                               </div>
                            </div>
                         </section>

                         <section className="space-y-6">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-600 flex items-center gap-3">
                               <ShieldCheck className="w-4 h-4 text-emerald-500" /> Privacy Shield
                            </h3>
                            <div className="space-y-4">
                               <div className="flex items-center justify-between p-6 bg-white/5 rounded-[2rem] border border-white/5">
                                  <div className="flex items-center gap-4">
                                     <EyeOff className="w-5 h-5 text-zinc-500" />
                                     <p className="text-xs font-black uppercase">Hide Online Signature</p>
                                  </div>
                                  <Switch />
                               </div>
                               <div className="flex items-center justify-between p-6 bg-white/5 rounded-[2rem] border border-white/5">
                                  <div className="flex items-center gap-4">
                                     <Lock className="w-5 h-5 text-zinc-500" />
                                     <p className="text-xs font-black uppercase">Encrypted Vault Gate</p>
                                  </div>
                                  <Switch defaultChecked />
                               </div>
                            </div>
                         </section>
                      </div>
                      
                      <Button onClick={() => window.location.href = '/login'} variant="destructive" className="w-full h-16 rounded-[2rem] font-black uppercase tracking-widest text-[11px] mt-12 gap-3">
                        <LogOut className="w-5 h-5" /> Terminate Session
                      </Button>
                   </div>
                </SheetContent>
             </Sheet>
          </div>

          {/* Elite Creator Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
             <div className="glass-card p-6 rounded-[2rem] border-white/5 flex flex-col items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <p className="text-[10px] font-black uppercase text-zinc-500">Creator Rank</p>
                <p className="text-sm font-black text-white">{rank}</p>
             </div>
             <div className="glass-card p-6 rounded-[2rem] border-white/5 flex flex-col items-center gap-2">
                <Gift className="w-5 h-5 text-primary" />
                <p className="text-[10px] font-black uppercase text-zinc-500">Referral Coins</p>
                <p className="text-sm font-black text-white">{coins.toLocaleString()}</p>
             </div>
             <div className="glass-card p-6 rounded-[2rem] border-white/5 flex flex-col items-center gap-2">
                <Eye className="w-5 h-5 text-emerald-500" />
                <p className="text-[10px] font-black uppercase text-zinc-500">Visitor Nodes</p>
                <p className="text-sm font-black text-white">124.5K</p>
             </div>
             <div className="glass-card p-6 rounded-[2rem] border-white/5 flex flex-col items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                <p className="text-[10px] font-black uppercase text-zinc-500">Daily Streak</p>
                <p className="text-sm font-black text-white">45 Days</p>
             </div>
          </div>

          {/* Profile Identity */}
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="relative group">
              {isBirthday && (
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-primary rounded-[3.5rem] blur-3xl animate-pulse opacity-40" />
              )}
              <div className={cn("profile-border-elite w-52 h-52 flex items-center justify-center", isBirthday && "scale-105")}>
                <div className="profile-border-inner flex items-center justify-center">
                  <Avatar className="w-48 h-48 ring-offset-8 ring-offset-black">
                    <AvatarImage src={profile.avatar} alt={profile.name} />
                  </Avatar>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-amber-500 rounded-full p-3 founder-glow founder-star-glow shadow-2xl z-20">
                <Star className="w-8 h-8 text-black fill-black" />
              </div>
              {isBirthday && (
                <div className="absolute -bottom-2 -left-2 bg-pink-500 rounded-full p-2.5 shadow-2xl animate-bounce">
                  <Cake className="w-5 h-5 text-white" />
                </div>
              )}
            </div>

            <div className="flex-1 text-center md:text-left space-y-8">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="space-y-1">
                  <h1 className="text-3xl font-black tracking-tighter uppercase flex items-center justify-center md:justify-start gap-3">
                    {profile.name}
                    <Badge variant="outline" className="border-amber-500/50 text-amber-500 text-[8px] font-black uppercase tracking-widest px-3 h-6">
                      1 Year Member
                    </Badge>
                  </h1>
                  <div className="flex items-center justify-center md:justify-start gap-3 mt-1">
                     {isBirthday && <p className="text-[10px] font-black text-pink-500 uppercase tracking-[0.3em]">Visionary Birthday Active 🎂</p>}
                     <Badge className="bg-white/5 text-zinc-400 border-none text-[8px] font-black uppercase px-2">{mood} Mode</Badge>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-4">
                  <Button variant="outline" className="h-12 rounded-2xl bg-white/5 border-white/5 uppercase font-black text-[10px] tracking-widest px-8 hover:bg-white/10">Edit Protocol</Button>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10"><QrCode className="w-5 h-5" /></Button>
                    </DialogTrigger>
                    <DialogContent className="bg-black border-white/10 rounded-[3rem] p-10 max-w-sm flex flex-col items-center gap-8">
                       <DialogHeader><DialogTitle className="text-xl font-black uppercase text-center">Vision Identity Card</DialogTitle></DialogHeader>
                       <div className="bg-white p-6 rounded-[2rem] shadow-[0_0_50px_rgba(255,255,255,0.1)]">
                          <QrCode className="w-48 h-48 text-black" />
                       </div>
                       <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest text-center">Scan to synchronize with {profile.username}</p>
                       <Button onClick={() => toast({ title: "Identity Exported", description: "QR Node saved to gallery." })} className="w-full btn-primary-gradient h-14 rounded-2xl font-black uppercase tracking-widest text-[10px]">Save Identity Card</Button>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              <div className="flex justify-center md:justify-start gap-12">
                <div><p className="text-2xl font-black">1.2K</p><p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">Visions</p></div>
                <div><p className="text-2xl font-black">42.5M</p><p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">Syncs</p></div>
                <div><p className="text-2xl font-black">10</p><p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">Registry</p></div>
              </div>

              <div className="bg-white/5 p-4 rounded-2xl border border-white/5 flex items-center gap-4 max-w-md mx-auto md:mx-0">
                 <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Music className={cn("w-5 h-5 text-primary", isPlayingTheme && "animate-pulse")} />
                 </div>
                 <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-black uppercase text-zinc-500">Identity Theme</p>
                    <p className="text-xs font-bold text-white truncate">Eternal Pulse - Visionary Mix</p>
                 </div>
                 <Button onClick={handleToggleTheme} variant="ghost" size="icon" className="w-10 h-10 hover:bg-white/5 transition-all">
                    {isPlayingTheme ? <Pause className="w-4 h-4 text-primary" /> : <Play className="w-4 h-4" />}
                 </Button>
              </div>
            </div>
          </div>

          {/* Highlights Section */}
          <div className="flex gap-8 px-2 overflow-x-auto no-scrollbar py-4">
             {HIGHLIGHTS.map(h => (
               <div key={h.id} className="flex flex-col items-center gap-3 shrink-0 group cursor-pointer">
                  <div className="w-20 h-20 rounded-[2rem] border-2 border-white/5 p-1 transition-all group-hover:border-primary">
                     <div className="w-full h-full rounded-[1.7rem] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                        <img src={h.cover} className="w-full h-full object-cover" alt={h.title} />
                     </div>
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-widest text-zinc-500 group-hover:text-white">{h.title}</span>
               </div>
             ))}
             <div className="flex flex-col items-center gap-3 shrink-0 group cursor-pointer">
                <div className="w-20 h-20 rounded-[2rem] border-2 border-dashed border-white/10 flex items-center justify-center hover:border-primary/50 transition-all">
                   <Plus className="w-6 h-6 text-zinc-700 group-hover:text-primary" />
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest text-zinc-500">New Vault</span>
             </div>
          </div>

          <Tabs defaultValue="grid" className="w-full">
            <TabsList className="bg-transparent h-16 border-t border-white/5 w-full flex justify-around p-0 mb-12 overflow-x-auto no-scrollbar">
              <TabsTrigger value="grid" className="h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary uppercase text-[10px] font-black tracking-widest gap-2 min-w-[120px]">
                <Grid className="w-4 h-4" /> Stream
              </TabsTrigger>
              <TabsTrigger value="dashboard" className="h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary uppercase text-[10px] font-black tracking-widest gap-2 min-w-[120px]">
                <BarChart3 className="w-4 h-4" /> Elite Hub
              </TabsTrigger>
              <TabsTrigger value="wallet" className="h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary uppercase text-[10px] font-black tracking-widest gap-2 min-w-[120px]">
                <Wallet className="w-4 h-4" /> Vision Wallet
              </TabsTrigger>
              <TabsTrigger value="referral" className="h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary uppercase text-[10px] font-black tracking-widest gap-2 min-w-[120px]">
                <Users className="w-4 h-4" /> Referrals
              </TabsTrigger>
            </TabsList>

            <TabsContent value="grid" className="py-12">
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="aspect-square relative overflow-hidden group rounded-[3rem] bg-zinc-900 border border-white/5">
                    <img src={`https://picsum.photos/seed/profile${i}/800/800`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Stream content" />
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="dashboard" className="py-12 space-y-12">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="glass-card p-10 rounded-[3rem] space-y-4">
                     <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Best Time to Post</p>
                     <p className="text-3xl font-black text-primary">{bestTimeInfo.time}</p>
                     <p className="text-[10px] text-emerald-500 font-bold uppercase">{bestTimeInfo.status}</p>
                  </div>
                  <div className="glass-card p-10 rounded-[3rem] space-y-4">
                     <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Avg. Retention</p>
                     <p className="text-3xl font-black text-white">82%</p>
                     <p className="text-[10px] text-zinc-500 font-bold uppercase">Top 1% Creator</p>
                  </div>
                  <div className="glass-card p-10 rounded-[3rem] space-y-4">
                     <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Profile Visitors</p>
                     <p className="text-3xl font-black text-amber-500">+12,450</p>
                     <p className="text-[10px] text-amber-500/50 font-bold uppercase">Weekly Growth Node</p>
                  </div>
               </div>
               
               <div className="glass-card p-10 rounded-[3rem] border-white/5 space-y-10">
                  <div className="flex items-center justify-between">
                     <h3 className="text-xl font-black uppercase tracking-tighter flex items-center gap-3">
                        <BarChart className="w-6 h-6 text-primary" /> Registry Analytics
                     </h3>
                     <Button variant="ghost" className="text-[10px] font-black uppercase text-zinc-500 hover:text-white">Full Report <ArrowUpRight className="ml-2 w-4 h-4" /></Button>
                  </div>
                  <div className="h-64 w-full">
                     <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={[
                          { name: 'Mon', value: 400 },
                          { name: 'Tue', value: 300 },
                          { name: 'Wed', value: 600 },
                          { name: 'Thu', value: 800 },
                          { name: 'Fri', value: 500 },
                          { name: 'Sat', value: 900 },
                          { name: 'Sun', value: 1000 },
                        ]}>
                           <defs>
                              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                 <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                                 <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                              </linearGradient>
                           </defs>
                           <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                           <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={10} axisLine={false} tickLine={false} />
                           <Tooltip 
                              contentStyle={{ backgroundColor: 'black', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1rem' }}
                              itemStyle={{ fontSize: '10px', fontWeight: 'bold', color: 'white', textTransform: 'uppercase' }}
                           />
                           <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                        </AreaChart>
                     </ResponsiveContainer>
                  </div>
               </div>
            </TabsContent>

            <TabsContent value="wallet" className="py-12 space-y-8">
               <div className="glass-card p-12 rounded-[3.5rem] bg-gradient-to-br from-primary/10 to-accent/10 border-white/10 flex flex-col md:flex-row items-center justify-between gap-10">
                  <div className="space-y-4 text-center md:text-left">
                     <p className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500">Consolidated Balance</p>
                     <h3 className="text-6xl font-black tracking-tighter flex items-center justify-center md:justify-start gap-4">
                        {coins.toLocaleString()}
                        <Gift className="w-10 h-10 text-primary animate-bounce" />
                     </h3>
                     <p className="text-[11px] text-zinc-500 font-bold uppercase tracking-widest">≈ $ {(coins * 0.05).toFixed(2)} Valuation</p>
                  </div>
                  <div className="flex flex-col gap-4 w-full md:w-64">
                     <Button className="btn-primary-gradient h-16 rounded-[2rem] font-black uppercase tracking-widest text-xs">Convert to Pulse</Button>
                     <Button variant="ghost" className="h-16 rounded-[2rem] border border-white/10 bg-white/5 uppercase font-black tracking-widest text-[9px] hover:bg-white/10">Withdraw History</Button>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glass-card p-8 rounded-[2.5rem] border-white/5 space-y-4">
                     <History className="w-6 h-6 text-zinc-500" />
                     <h4 className="text-[10px] font-black uppercase tracking-widest">Recent Conversions</h4>
                     <div className="space-y-3 mt-4">
                        {[1, 2].map(i => (
                          <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded-xl">
                            <span className="text-[10px] font-black uppercase">Daily Sync Reward</span>
                            <span className="text-[10px] font-black text-emerald-500">+50</span>
                          </div>
                        ))}
                     </div>
                  </div>
                  <div className="glass-card p-8 rounded-[2.5rem] border-white/5 space-y-4">
                     <CreditCard className="w-6 h-6 text-zinc-500" />
                     <h4 className="text-[10px] font-black uppercase tracking-widest">Elite Tiers</h4>
                     <div className="space-y-3 mt-4">
                        <div className="flex justify-between items-center p-3 bg-primary/10 rounded-xl border border-primary/20">
                           <span className="text-[10px] font-black uppercase text-primary">Platinum Status</span>
                           <CheckCircle2 className="w-4 h-4 text-primary" />
                        </div>
                     </div>
                  </div>
               </div>
            </TabsContent>

            <TabsContent value="referral" className="py-12 flex flex-col items-center gap-10">
               <div className="w-24 h-24 rounded-[2.5rem] bg-primary/10 flex items-center justify-center border border-primary/20 shadow-2xl">
                  <Users className="w-12 h-12 text-primary" />
               </div>
               <div className="text-center space-y-4">
                  <h3 className="text-3xl font-black uppercase tracking-tighter">Expand the Registry</h3>
                  <p className="text-zinc-500 text-sm max-w-md font-medium">Earn 500 Referral Coins for every visionary you bring into the protocol.</p>
               </div>
               <div className="bg-white/5 border border-white/10 p-8 rounded-[3rem] w-full max-w-md flex flex-col items-center gap-6">
                  <p className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-600">Your Invite Signal</p>
                  <p className="text-2xl font-black tracking-[0.2em] text-primary">BHARAT-GOLD-2024</p>
                  <div className="grid grid-cols-2 gap-4 w-full">
                    <Button onClick={copyInviteLink} className="btn-primary-gradient h-16 rounded-2xl uppercase font-black tracking-widest text-[9px] shadow-xl shadow-primary/20">Copy Signal</Button>
                    <Button variant="ghost" className="h-16 rounded-2xl bg-white/5 border border-white/5 uppercase font-black tracking-widest text-[9px] hover:bg-white/10 gap-2">
                       <Share2 className="w-4 h-4" /> Export
                    </Button>
                  </div>
               </div>
            </TabsContent>
          </Tabs>
        </header>
      </main>
    </div>
  );
}
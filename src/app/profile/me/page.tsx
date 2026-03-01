"use client";

import { Navigation } from '@/components/layout/Navigation';
import { useState } from 'react';
import { Settings, Grid, Bookmark, User, Star, CheckCircle2, Hexagon, LogOut, Camera, Edit3, X, Save, Loader2, List, UserPlus, UserMinus, BarChart3, TrendingUp, Users, Zap } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const INSIGHTS_DATA = [
  { name: 'Mon', reach: 4200, engage: 2400 },
  { name: 'Tue', reach: 3800, engage: 1398 },
  { name: 'Wed', reach: 2000, engage: 9800 },
  { name: 'Thu', reach: 2780, engage: 3908 },
  { name: 'Fri', reach: 1890, engage: 4800 },
  { name: 'Sat', reach: 2390, engage: 3800 },
  { name: 'Sun', reach: 3490, engage: 4300 },
];

export default function ProfilePage() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'insights'>('grid');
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
      toast({ title: "Protocol Updated", description: "Your visionary identity has been successfully synchronized." });
    }, 1500);
  };

  const toggleFollow = () => {
    setIsFollowing(!isFollowing);
    setProfile(prev => ({
      ...prev,
      followers: isFollowing ? prev.followers - 1 : prev.followers + 1
    }));
    toast({
      title: isFollowing ? "Node Desynchronized" : "Node Synchronized",
      description: isFollowing ? "You have desynchronized from this protocol." : "You are now following this visionary node.",
    });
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
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-[3.5rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity animate-pulse" />
              <Avatar className="w-48 h-48 ring-[6px] ring-amber-500 ring-offset-[10px] ring-offset-black transition-transform duration-700 group-hover:scale-105">
                <AvatarImage src={profile.avatar} />
                <AvatarFallback>BK</AvatarFallback>
              </Avatar>
              <div className="absolute -top-4 -right-4 bg-amber-500 rounded-full p-3 founder-glow shadow-2xl animate-float">
                <Star className="w-8 h-8 text-black fill-black" />
              </div>
              <button className="absolute bottom-2 right-2 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 hover:bg-primary hover:text-black transition-all group/cam">
                <Camera className="w-6 h-6 group-hover/cam:scale-110 transition-transform" />
              </button>
            </div>

            <div className="flex-1 text-center md:text-left space-y-8">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <h1 className="text-3xl font-black tracking-tighter uppercase">{profile.name}</h1>
                  <CheckCircle2 className="w-6 h-6 text-primary fill-primary drop-shadow-[0_0_10px_rgba(102,172,255,0.5)]" />
                </div>
                <div className="flex items-center justify-center gap-4">
                  <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="h-12 rounded-2xl border-white/5 bg-white/5 hover:bg-white/10 text-[10px] font-black uppercase tracking-widest px-8 transition-all active:scale-95">Edit Protocol</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md bg-black border-white/10 p-0 rounded-[3rem] overflow-hidden shadow-2xl">
                      <DialogHeader className="p-8 border-b border-white/5 bg-secondary/20 flex flex-row items-center justify-between">
                        <DialogTitle className="text-xl font-black uppercase tracking-tighter">Edit Visionary Profile</DialogTitle>
                        <Button variant="ghost" size="icon" onClick={() => setIsEditModalOpen(false)} className="rounded-full hover:bg-white/5"><X className="w-5 h-5" /></Button>
                      </DialogHeader>
                      <div className="p-8 space-y-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 ml-1">Identity Name</label>
                          <Input 
                            value={profile.name} 
                            onChange={(e) => setProfile({...profile, name: e.target.value})}
                            className="bg-white/5 border-white/5 h-14 rounded-2xl font-bold px-6"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 ml-1">Visionary Bio</label>
                          <Textarea 
                            value={profile.bio} 
                            onChange={(e) => setProfile({...profile, bio: e.target.value})}
                            className="bg-white/5 border-white/5 rounded-2xl min-h-[120px] p-6 font-medium text-sm leading-relaxed"
                          />
                        </div>
                        <Button 
                          onClick={handleSaveProfile} 
                          disabled={isSaving}
                          className="w-full btn-primary-gradient h-16 rounded-2xl uppercase font-black tracking-widest text-xs gap-3 shadow-xl shadow-primary/20"
                        >
                          {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                          {isSaving ? "Syncing..." : "Commit Protocol Changes"}
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl bg-white/5 hover:bg-white/10">
                    <Settings className="w-6 h-6" />
                  </Button>
                </div>
              </div>

              <div className="flex justify-center md:justify-start gap-12">
                <div className="text-center md:text-left">
                  <p className="text-2xl font-black">{formatCount(profile.posts)}</p>
                  <p className="text-[10px] text-zinc-600 font-black uppercase tracking-[0.3em]">Visions</p>
                </div>
                <div className="text-center md:text-left">
                  <p className="text-2xl font-black">{formatCount(profile.followers)}</p>
                  <p className="text-[10px] text-zinc-600 font-black uppercase tracking-[0.3em]">Syncs</p>
                </div>
                <div className="text-center md:text-left">
                  <p className="text-2xl font-black">{formatCount(profile.following)}</p>
                  <p className="text-[10px] text-zinc-600 font-black uppercase tracking-[0.3em]">Registry</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <Hexagon className="w-5 h-5 text-amber-500 fill-amber-500 founder-glow" />
                  <p className="text-sm font-black text-amber-500 uppercase tracking-widest">Golden Founder System Architect</p>
                </div>
                <p className="text-sm text-zinc-400 font-medium leading-relaxed max-w-xl mx-auto md:mx-0">
                  {profile.bio}
                </p>
              </div>
            </div>
          </div>

          <Tabs defaultValue="grid" className="w-full">
            <div className="flex items-center justify-between border-t border-white/5 h-16 px-4">
              <TabsList className="bg-transparent rounded-none p-0 h-full flex gap-12 overflow-x-auto no-scrollbar">
                <TabsTrigger value="grid" className="flex items-center gap-3 h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-[0.2em] transition-all">
                  <Grid className="w-4 h-4" /> Stream
                </TabsTrigger>
                <TabsTrigger value="insights" className="flex items-center gap-3 h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-[0.2em] transition-all">
                  <BarChart3 className="w-4 h-4" /> Insights
                </TabsTrigger>
                <TabsTrigger value="list" className="flex items-center gap-3 h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-[0.2em] transition-all">
                  <List className="w-4 h-4" /> Analysis
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="grid" className="py-12 grid grid-cols-2 lg:grid-cols-3 gap-1 md:gap-8">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="aspect-square relative overflow-hidden group cursor-pointer rounded-2xl lg:rounded-[3rem] bg-zinc-900 border border-white/5 shadow-2xl">
                  <img 
                    src={`https://picsum.photos/seed/profile${i}/800/800`} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                    alt="Profile vision"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-6 backdrop-blur-sm">
                    <div className="flex items-center gap-12">
                      <div className="flex flex-col items-center gap-2">
                        <Star className="w-7 h-7 text-white fill-white" />
                        <span className="font-black text-xs uppercase tracking-widest">42K</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="insights" className="py-12 space-y-12">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="glass-card p-10 rounded-[2.5rem] border-white/5 flex flex-col gap-4">
                     <TrendingUp className="w-8 h-8 text-primary" />
                     <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Reach Last 7 Days</p>
                     <p className="text-4xl font-black">1.4M</p>
                     <p className="text-[10px] text-emerald-500 font-bold">+12.5% vs last week</p>
                  </div>
                  <div className="glass-card p-10 rounded-[2.5rem] border-white/5 flex flex-col gap-4">
                     <Users className="w-8 h-8 text-accent" />
                     <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Engagement Rate</p>
                     <p className="text-4xl font-black">8.2%</p>
                     <p className="text-[10px] text-emerald-500 font-bold">+2.1% vs last week</p>
                  </div>
                  <div className="glass-card p-10 rounded-[2.5rem] border-white/5 flex flex-col gap-4">
                     <Zap className="w-8 h-8 text-primary" />
                     <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Profile Actions</p>
                     <p className="text-4xl font-black">12.8K</p>
                     <p className="text-[10px] text-red-500 font-bold">-0.4% vs last week</p>
                  </div>
               </div>

               <div className="glass-card p-10 rounded-[3rem] border-white/5 h-[400px]">
                  <h3 className="text-xs font-black uppercase tracking-[0.5em] text-zinc-500 mb-10">Engagement Protocol Pulse</h3>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={INSIGHTS_DATA}>
                      <defs>
                        <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#66ACFF" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#66ACFF" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                      <XAxis dataKey="name" stroke="#666" fontSize={10} axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#000', border: '1px solid #ffffff10', borderRadius: '1rem' }}
                        itemStyle={{ color: '#66ACFF', fontSize: '10px', fontWeight: 'bold' }}
                      />
                      <Area type="monotone" dataKey="reach" stroke="#66ACFF" fillOpacity={1} fill="url(#colorReach)" strokeWidth={3} />
                    </AreaChart>
                  </ResponsiveContainer>
               </div>
            </TabsContent>

            <TabsContent value="list" className="py-12 space-y-8 max-w-2xl mx-auto">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="glass-card p-8 rounded-[2.5rem] space-y-4 border-white/5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Protocol Analysis v{i+1}.0</span>
                    <span className="text-[10px] text-zinc-600 font-black uppercase">2 days ago</span>
                  </div>
                  <div className="aspect-video rounded-2xl overflow-hidden bg-zinc-900">
                    <img src={`https://picsum.photos/seed/list${i}/1200/800`} className="w-full h-full object-cover grayscale opacity-50" />
                  </div>
                  <p className="text-sm font-medium leading-relaxed text-zinc-400">Deep structural analysis of the visionary node architecture revealed significant synchronization improvements in the latest deployment phase.</p>
                </div>
              ))}
            </TabsContent>
          </Tabs>
        </header>
      </main>
    </div>
  );
}
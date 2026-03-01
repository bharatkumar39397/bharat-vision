"use client";

import { Navigation } from '@/components/layout/Navigation';
import { useState } from 'react';
import { 
  Settings, Grid, Star, CheckCircle2, Hexagon, Camera, X, Save, Loader2, 
  BarChart3, TrendingUp, Users, Zap, ShieldAlert, UserMinus, ShieldCheck, 
  Pin, Menu, Lock, Eye, EyeOff, Palette, LogOut, Plus, ChevronRight,
  Shield, Bell, Smartphone, Globe, Info, DollarSign, Wallet, ArrowUpRight,
  FileText, Download, Database, Cloud, FolderLock, Fingerprint, Unlock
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
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, CartesianGrid, BarChart, Bar } from 'recharts';
import Link from 'next/link';

const INSIGHTS_DATA = [
  { name: 'Mon', reach: 4200, engage: 2400, earnings: 120 },
  { name: 'Tue', reach: 3800, engage: 1398, earnings: 110 },
  { name: 'Wed', reach: 2000, engage: 9800, earnings: 450 },
  { name: 'Thu', reach: 2780, engage: 3908, earnings: 180 },
  { name: 'Fri', reach: 1890, engage: 4800, earnings: 220 },
  { name: 'Sat', reach: 2390, engage: 3800, earnings: 310 },
  { name: 'Sun', reach: 3490, engage: 4300, earnings: 290 },
];

const MOCK_ACCOUNTS = [
  { id: '1', name: 'Bharat Kumar Sah', handle: 'bharat_ceo', avatar: 'https://picsum.photos/seed/founder/100/100', active: true },
  { id: '2', name: 'Visionary Lab', handle: 'vision_lab', avatar: 'https://picsum.photos/seed/lab/100/100', active: false },
  { id: '3', name: 'Tech Architect', handle: 'arch_tech', avatar: 'https://picsum.photos/seed/tech/100/100', active: false },
];

export default function ProfilePage() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isVerificationOpen, setIsVerificationOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isPrivate, setIsPrivate] = useState(false);
  const [activeTheme, setActiveTheme] = useState('neon-blue');
  const [vaultUnlocked, setVaultUnlocked] = useState(false);
  const [vaultPIN, setVaultPIN] = useState('');
  const [isVaultModalOpen, setIsVaultModalOpen] = useState(false);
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

  const handleVaultUnlock = () => {
    if (vaultPIN === '1234') {
      setVaultUnlocked(true);
      setIsVaultModalOpen(false);
      toast({ title: "Vault Decrypted", description: "Access to hidden registry granted." });
    } else {
      toast({ variant: 'destructive', title: "Security Violation", description: "Invalid node access code." });
    }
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
          <div className="flex justify-between items-center mb-4">
             <div className="flex items-center gap-4 bg-white/5 border border-white/5 px-6 py-2 rounded-2xl">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Node Secure</span>
             </div>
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
                    </div>
                  </section>

                  {/* Vault & Privacy */}
                  <section className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 ml-2">Sovereign Privacy</h4>
                    <div className="glass-card rounded-[2.5rem] p-4 space-y-2 border-white/5">
                      <div 
                        onClick={() => setIsVaultModalOpen(true)}
                        className="flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-all cursor-pointer group"
                      >
                        <div className="flex items-center gap-4">
                          <FolderLock className="w-5 h-5 text-zinc-500 group-hover:text-primary" />
                          <span className="text-xs font-bold uppercase tracking-widest">Secret Vault</span>
                        </div>
                        {vaultUnlocked ? <Unlock className="w-4 h-4 text-emerald-500" /> : <Lock className="w-4 h-4 text-zinc-800" />}
                      </div>
                      <div className="flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-all cursor-pointer">
                        <div className="flex items-center gap-4">
                          <Fingerprint className="w-5 h-5 text-zinc-500" />
                          <span className="text-xs font-bold uppercase tracking-widest">Biometric Protocol</span>
                        </div>
                        <Switch />
                      </div>
                    </div>
                  </section>

                  {/* Data & Portability */}
                  <section className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 ml-2">Data & Portability</h4>
                    <div className="glass-card rounded-[2.5rem] p-4 space-y-2 border-white/5">
                      <div 
                        onClick={() => toast({ title: "Data Export Initiated", description: "Encrypted archive is being prepared." })}
                        className="flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-all cursor-pointer group"
                      >
                        <div className="flex items-center gap-4">
                          <Download className="w-5 h-5 text-zinc-500 group-hover:text-primary" />
                          <span className="text-xs font-bold uppercase tracking-widest">Download Archive</span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-zinc-800" />
                      </div>
                      <div 
                        onClick={() => toast({ title: "Cloud Backup", description: "All chat streams synchronized to vault." })}
                        className="flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-all cursor-pointer group"
                      >
                        <div className="flex items-center gap-4">
                          <Cloud className="w-5 h-5 text-zinc-500 group-hover:text-primary" />
                          <span className="text-xs font-bold uppercase tracking-widest">Vault Backup</span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-zinc-800" />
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
              <TabsList className="bg-transparent h-full flex gap-10 overflow-x-auto no-scrollbar">
                <TabsTrigger value="grid" className="h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-widest transition-all min-w-[100px]">
                  <Grid className="w-4 h-4 mr-2" /> Stream
                </TabsTrigger>
                <TabsTrigger value="vault" className="h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-widest transition-all min-w-[100px]">
                  <FolderLock className="w-4 h-4 mr-2" /> Vault
                </TabsTrigger>
                <TabsTrigger value="insights" className="h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-widest transition-all min-w-[100px]">
                  <BarChart3 className="w-4 h-4 mr-2" /> Insights
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="grid" className="py-12 px-6">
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

            <TabsContent value="vault" className="py-12 px-6">
              {!vaultUnlocked ? (
                <div className="flex flex-col items-center justify-center py-20 gap-8 text-center animate-in fade-in zoom-in duration-500">
                   <div className="w-24 h-24 rounded-[2.5rem] bg-primary/10 flex items-center justify-center border border-primary/20 shadow-2xl">
                      <Lock className="w-12 h-12 text-primary" />
                   </div>
                   <div className="space-y-4">
                      <h3 className="text-2xl font-black uppercase tracking-tighter">Vault Protocol Locked</h3>
                      <p className="text-sm text-zinc-600 font-medium max-w-xs mx-auto">Access to the hidden registry requires specialized node authorization.</p>
                   </div>
                   <Button onClick={() => setIsVaultModalOpen(true)} className="btn-primary-gradient h-14 rounded-2xl px-12 uppercase font-black text-[10px] tracking-widest">Decrypt Vault</Button>
                </div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 animate-in slide-in-from-bottom-8 duration-700">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="aspect-square relative overflow-hidden group rounded-[3rem] bg-zinc-900 border-2 border-emerald-500/20 shadow-2xl">
                      <img src={`https://picsum.photos/seed/vault${i}/800/800`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" alt="Vault content" />
                      <div className="absolute top-4 right-4 bg-emerald-500 rounded-full p-2 shadow-xl">
                        <ShieldCheck className="w-4 h-4 text-black" />
                      </div>
                    </div>
                  ))}
                  <div className="aspect-square rounded-[3rem] border-2 border-dashed border-white/5 flex flex-col items-center justify-center gap-4 hover:bg-white/5 transition-all cursor-pointer group">
                     <Plus className="w-10 h-10 text-zinc-800 group-hover:text-primary group-hover:scale-110 transition-all" />
                     <span className="text-[10px] font-black uppercase tracking-widest text-zinc-700">Hide Asset</span>
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="insights" className="py-12 space-y-12 px-6">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="glass-card p-10 rounded-[2.5rem] flex flex-col gap-4 hover:bg-white/5 transition-all">
                     <TrendingUp className="w-8 h-8 text-primary" />
                     <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Global Reach</p>
                     <p className="text-4xl font-black">1.4M</p>
                     <p className="text-[10px] text-emerald-500 font-bold">+12% Pulse Growth</p>
                  </div>
               </div>
            </TabsContent>
          </Tabs>
        </header>

        {/* Vault Unlock Modal */}
        <Dialog open={isVaultModalOpen} onOpenChange={setIsVaultModalOpen}>
          <DialogContent className="max-w-sm bg-black border-white/10 p-0 rounded-[3rem] overflow-hidden shadow-2xl">
            <DialogHeader className="p-8 border-b border-white/5 bg-secondary/20 flex flex-row items-center justify-between">
              <DialogTitle className="text-xl font-black uppercase tracking-tighter flex items-center gap-3">
                <Lock className="w-5 h-5 text-primary" /> Secure Access
              </DialogTitle>
            </DialogHeader>
            <div className="p-10 space-y-8 text-center">
              <div className="space-y-4">
                 <label className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">Enter Access PIN</label>
                 <Input 
                   type="password" 
                   maxLength={4} 
                   value={vaultPIN}
                   onChange={(e) => setVaultPIN(e.target.value)}
                   placeholder="• • • •" 
                   className="h-20 text-center text-4xl font-black tracking-[1em] bg-white/5 border-white/10 rounded-2xl focus:border-primary/50 transition-all placeholder:text-zinc-800"
                 />
                 <p className="text-[9px] text-zinc-600 font-black uppercase tracking-widest mt-4">Hint: Default Protocol 1234</p>
              </div>
              <Button onClick={handleVaultUnlock} className="w-full btn-primary-gradient h-16 rounded-2xl font-black uppercase tracking-widest text-xs">Authorize Unlock</Button>
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}

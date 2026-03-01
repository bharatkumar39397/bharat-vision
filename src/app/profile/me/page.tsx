
"use client";

import { Navigation } from '@/components/layout/Navigation';
import { useState } from 'react';
import { 
  Settings, Grid, Star, CheckCircle2, Hexagon, Camera, X, Save, Loader2, 
  BarChart3, TrendingUp, Users, Zap, ShieldAlert, UserMinus, ShieldCheck, 
  Pin, Menu, Lock, Eye, EyeOff, Palette, LogOut, Plus, ChevronRight,
  Shield, Bell, Smartphone, Globe, Info, DollarSign, Wallet, ArrowUpRight,
  FileText, Download, Database, Cloud, FolderLock, Fingerprint, Unlock,
  ShoppingBag, Tag, CreditCard, Box, EyeClosed, Accessibility, ScanFace, 
  History, Laptop, Smartphone as MobileIcon, MapPin, KeyRound, AlertCircle,
  Share2, MessageSquare, Headphones, Languages, UserCheck, ShieldQuestion,
  MessageCircle, ShieldEllipsis, LifeBuoy
} from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, CartesianGrid } from 'recharts';
import Link from 'next/link';

const LOGIN_HISTORY = [
  { id: 'l1', device: 'Vision Pro Max (Current)', location: 'New Delhi, IN', time: 'Active Now', icon: Laptop, isCurrent: true },
  { id: 'l2', device: 'Mobile Node 04', location: 'Mumbai, IN', time: '2h ago', icon: MobileIcon },
  { id: 'l3', device: 'System Gateway 12', location: 'San Francisco, US', time: '1d ago', icon: Globe },
];

const MARKETPLACE_PRODUCTS = [
  { id: 'p1', name: 'Elite Vision Hood', price: '4,999', image: 'https://picsum.photos/seed/hood/400/400', tag: 'Limited' },
  { id: 'p2', name: 'Node Arch Desk', price: '12,450', image: 'https://picsum.photos/seed/desk/400/400', tag: 'Elite' },
  { id: 'p3', name: 'Golden Pulse NFT', price: '99,000', image: 'https://picsum.photos/seed/nft/400/400', tag: 'Rare' },
];

export default function ProfilePage() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [vaultUnlocked, setVaultUnlocked] = useState(false);
  const [vaultPIN, setVaultPIN] = useState('');
  const [isVaultModalOpen, setIsVaultModalOpen] = useState(false);
  const [isSecurityAuditOpen, setIsSecurityAuditOpen] = useState(false);
  const { toast } = useToast();

  // Stealth & Privacy States
  const [stealthVision, setStealthVision] = useState(false);
  const [hideOnlineStatus, setHideOnlineStatus] = useState(false);
  const [hideLastSeen, setHideLastSeen] = useState(false);
  const [disableReadReceipts, setDisableReadReceipts] = useState(false);
  const [blockScreenshots, setBlockScreenshots] = useState(true);
  const [mfaEnabled, setMfaEnabled] = useState(false);

  const [profile, setProfile] = useState({
    name: 'Bharat Kumar Sah',
    username: 'bharat_ceo',
    bio: 'Engineering the next generation of professional identity. Building the global visionary protocol. #Founder #Visionary #Architect',
    avatar: 'https://picsum.photos/seed/founder/400/400',
    followers: 42500000,
    following: 10,
    posts: 1200,
    type: 'founder'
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

  const handleRemoteLogout = () => {
    toast({ title: "Network Purge Initiated", description: "All other device sessions have been terminated." });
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
          <div className="flex justify-between items-center mb-4">
             <div className="flex items-center gap-4 bg-white/5 border border-white/5 px-6 py-2 rounded-2xl">
                <ShieldCheck className={cn("w-4 h-4 vision-shield-glow", stealthVision ? "text-primary" : "text-zinc-600")} />
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                  {stealthVision ? "Stealth Protocol Active" : "Vision Shield Active"}
                </span>
             </div>
             <div className="flex items-center gap-3">
               <Link href="/messages">
                  <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-primary/20 hover:text-primary border border-white/5">
                    <MessageCircle className="w-6 h-6" />
                  </Button>
               </Link>
               <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 btn-haptic">
                    <Menu className="w-6 h-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="bg-black border-l border-white/10 w-full md:max-w-md p-0 overflow-hidden hardware-accelerated">
                  <SheetHeader className="p-8 border-b border-white/5 bg-secondary/20">
                    <SheetTitle className="text-xl font-black uppercase tracking-tighter flex items-center gap-3">
                      <Settings className="w-5 h-5 text-primary" /> Advanced Registry
                    </SheetTitle>
                  </SheetHeader>
                  
                  <div className="flex-1 overflow-y-auto no-scrollbar h-[calc(100vh-100px)] p-6 space-y-10 pb-24">
                    {/* Part 21: Security Checkup Node */}
                    <section className="space-y-6">
                      <Button onClick={() => setIsSecurityAuditOpen(true)} className="w-full h-20 rounded-[2.5rem] bg-gradient-to-r from-emerald-500/20 to-emerald-500/5 border border-emerald-500/20 flex items-center justify-between px-8 group btn-haptic">
                         <div className="flex items-center gap-4 text-left">
                            <ShieldEllipsis className="w-8 h-8 text-emerald-500" />
                            <div>
                               <p className="text-xs font-black uppercase text-white">Security Audit</p>
                               <p className="text-[9px] text-zinc-500 uppercase font-bold">Seal your visionary node</p>
                            </div>
                         </div>
                         <ArrowUpRight className="w-5 h-5 text-emerald-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </Button>
                    </section>

                    <section className="space-y-6">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary ml-2 flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4" /> Sovereign Firewall
                      </h4>
                      <div className="space-y-4 bg-white/5 p-6 rounded-[2.5rem] border border-white/10">
                        <div className="flex items-center justify-between">
                            <div className="space-y-1">
                              <p className="text-xs font-black uppercase tracking-tight text-primary">Stealth Vision</p>
                              <p className="text-[9px] text-zinc-500 uppercase font-bold">Anonymous views & offline status</p>
                            </div>
                            <Switch checked={stealthVision} onCheckedChange={setStealthVision} />
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="space-y-1">
                              <p className="text-xs font-black uppercase tracking-tight">Hide Online Status</p>
                              <p className="text-[9px] text-zinc-500 uppercase font-bold">Cloak your active presence</p>
                            </div>
                            <Switch checked={hideOnlineStatus} onCheckedChange={setHideOnlineStatus} />
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="space-y-1">
                              <p className="text-xs font-black uppercase tracking-tight">Disable Read Receipts</p>
                              <p className="text-[9px] text-zinc-500 uppercase font-bold">Suppress acknowledge signal</p>
                            </div>
                            <Switch checked={disableReadReceipts} onCheckedChange={setDisableReadReceipts} />
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="space-y-1">
                              <p className="text-xs font-black uppercase tracking-tight">Block Screenshots</p>
                              <p className="text-[9px] text-zinc-500 uppercase font-bold">Protocol-level capture denial</p>
                            </div>
                            <Switch checked={blockScreenshots} onCheckedChange={setBlockScreenshots} />
                        </div>
                      </div>
                    </section>

                    <section className="space-y-6">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 ml-2">Ultimate Settings Vault</h4>
                      <div className="space-y-3">
                        <Button variant="ghost" className="w-full h-14 rounded-2xl justify-between px-6 bg-white/5 hover:bg-white/10 text-[10px] font-black uppercase tracking-widest border border-white/5">
                            <div className="flex items-center gap-4">
                              <Eye className="w-4 h-4 text-zinc-500" /> Content Preferences
                            </div>
                            <ChevronRight className="w-4 h-4 text-zinc-800" />
                        </Button>
                        <Button variant="ghost" className="w-full h-14 rounded-2xl justify-between px-6 bg-white/5 hover:bg-white/10 text-[10px] font-black uppercase tracking-widest border border-white/5">
                            <div className="flex items-center gap-4">
                              <Share2 className="w-4 h-4 text-zinc-500" /> Sharing & Remixing
                            </div>
                            <ChevronRight className="w-4 h-4 text-zinc-800" />
                        </Button>
                        <Button variant="ghost" className="w-full h-14 rounded-2xl justify-between px-6 bg-white/5 hover:bg-white/10 text-[10px] font-black uppercase tracking-widest border border-white/5">
                            <div className="flex items-center gap-4">
                              <LifeBuoy className="w-4 h-4 text-zinc-500" /> Help & Support Hub
                            </div>
                            <ChevronRight className="w-4 h-4 text-zinc-800" />
                        </Button>
                        <Button variant="ghost" className="w-full h-14 rounded-2xl justify-between px-6 bg-white/5 hover:bg-white/10 text-[10px] font-black uppercase tracking-widest border border-white/5">
                            <div className="flex items-center gap-4">
                              <Accessibility className="w-4 h-4 text-zinc-500" /> Accessibility
                            </div>
                            <ChevronRight className="w-4 h-4 text-zinc-800" />
                        </Button>
                      </div>
                    </section>

                    <section className="space-y-6">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary ml-2 flex items-center gap-2">
                        <History className="w-4 h-4" /> Login History
                      </h4>
                      <div className="space-y-3">
                        {LOGIN_HISTORY.map(login => (
                          <div key={login.id} className="p-5 bg-white/5 rounded-[2rem] border border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center">
                                <login.icon className={cn("w-5 h-5", login.isCurrent ? "text-primary" : "text-zinc-600")} />
                              </div>
                              <div>
                                <p className="text-xs font-black uppercase tracking-tight">{login.device}</p>
                                <p className="text-[9px] text-zinc-500 font-bold uppercase">{login.location} • {login.time}</p>
                              </div>
                            </div>
                            {login.isCurrent ? (
                              <Badge className="bg-primary/20 text-primary border-none text-[8px] font-black uppercase px-3">Primary</Badge>
                            ) : (
                              <Button variant="ghost" size="icon" className="w-8 h-8 text-zinc-700 hover:text-red-500"><X className="w-4 h-4" /></Button>
                            )}
                          </div>
                        ))}
                        <Button onClick={handleRemoteLogout} variant="outline" className="w-full h-14 rounded-2xl border-primary/20 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest hover:bg-primary/10">
                          Remote Purge All Nodes
                        </Button>
                      </div>
                    </section>

                    <section className="space-y-4 pt-4">
                      <Button variant="ghost" className="w-full h-14 rounded-2xl justify-between px-6 text-xs font-black uppercase tracking-widest text-red-500 hover:bg-red-500/10">
                        Terminate Protocol <LogOut className="w-4 h-4" />
                      </Button>
                    </section>
                  </div>
                </SheetContent>
              </Sheet>
             </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="relative group">
              <div className="absolute inset-0 bg-primary/20 rounded-[3.5rem] blur-2xl animate-pulse" />
              <Avatar className={cn(
                "w-48 h-48 ring-[6px] ring-offset-[10px] ring-offset-black transition-all group-hover:scale-105",
                profile.type === 'founder' ? "ring-amber-500" : profile.type === 'business' ? "ring-zinc-400" : "ring-primary"
              )}>
                <AvatarImage src={profile.avatar} alt={profile.name} />
              </Avatar>
              <div className={cn(
                "absolute -top-4 -right-4 rounded-full p-3 animate-float shadow-2xl",
                profile.type === 'founder' ? "bg-amber-500 founder-glow founder-star-glow" : "bg-zinc-400 business-glow"
              )}>
                {profile.type === 'founder' ? <Star className="w-8 h-8 text-black fill-black" /> : <Hexagon className="w-8 h-8 text-black fill-black" />}
              </div>
              <button className="absolute bottom-2 right-2 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 hover:bg-white/20 transition-all"><Camera className="w-6 h-6" /></button>
            </div>

            <div className="flex-1 text-center md:text-left space-y-8">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <h1 className="text-3xl font-black tracking-tighter uppercase">{profile.name}</h1>
                  {profile.type === 'founder' ? <Star className="w-6 h-6 text-amber-500 fill-amber-500 founder-star-glow" /> : <CheckCircle2 className="w-6 h-6 text-primary fill-primary" />}
                </div>
                <div className="flex items-center justify-center gap-4">
                  <Button variant="outline" onClick={() => setIsEditModalOpen(true)} className="h-12 rounded-2xl bg-white/5 border-white/5 uppercase font-black text-[10px] tracking-widest px-8 hover:bg-white/10">Edit Protocol</Button>
                </div>
              </div>

              <div className="flex justify-center md:justify-start gap-12">
                <div className="text-center md:text-left"><p className="text-2xl font-black">{formatCount(profile.posts)}</p><p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">Visions</p></div>
                <div className="text-center md:text-left"><p className="text-2xl font-black">{formatCount(profile.followers)}</p><p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">Syncs</p></div>
                <div className="text-center md:text-left"><p className="text-2xl font-black">{formatCount(profile.following)}</p><p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">Registry</p></div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Hexagon className={cn("w-5 h-5", profile.type === 'founder' ? "text-amber-500 fill-amber-500" : "text-zinc-400 fill-zinc-400")} />
                  <p className={cn("text-sm font-black uppercase tracking-tight", profile.type === 'founder' ? "text-amber-500" : "text-zinc-400")}>
                    {profile.type === 'founder' ? 'Golden Founder System Architect' : 'Elite Business Identity'}
                  </p>
                </div>
                <p className="text-sm text-zinc-400 font-medium leading-relaxed max-w-xl">{profile.bio}</p>
              </div>
            </div>
          </div>

          <Tabs defaultValue="grid" className="w-full">
            <div className="flex items-center justify-between border-t border-white/5 h-16 px-4 overflow-x-auto no-scrollbar">
              <TabsList className="bg-transparent h-full flex gap-10 min-w-max">
                <TabsTrigger value="grid" className="h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-widest transition-all min-w-[100px] gap-2">
                  <Grid className="w-4 h-4" /> Stream
                </TabsTrigger>
                <TabsTrigger value="marketplace" className="h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-widest transition-all min-w-[100px] gap-2">
                  <ShoppingBag className="w-4 h-4" /> Market
                </TabsTrigger>
                <TabsTrigger value="vault" className="h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-widest transition-all min-w-[100px] gap-2">
                  <FolderLock className="w-4 h-4" /> Vault
                </TabsTrigger>
                <TabsTrigger value="analytics" className="h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-widest transition-all min-w-[100px] gap-2">
                  <BarChart3 className="w-4 h-4" /> Insights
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

            <TabsContent value="marketplace" className="py-12 px-6">
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {MARKETPLACE_PRODUCTS.map(product => (
                    <div key={product.id} className="glass-card rounded-[3rem] overflow-hidden border-white/5 group hover:bg-white/5 transition-all">
                       <div className="aspect-square relative overflow-hidden">
                          <img src={product.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                          <div className="absolute top-6 left-6 bg-primary/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-primary/30">
                             <span className="text-[10px] font-black text-primary uppercase tracking-widest">{product.tag}</span>
                          </div>
                       </div>
                       <div className="p-8 space-y-6">
                          <div className="flex justify-between items-center">
                             <h3 className="text-sm font-black uppercase tracking-tight">{product.name}</h3>
                             <p className="text-xs font-black text-primary">₹{product.price}</p>
                          </div>
                          <Button className="w-full btn-primary-gradient rounded-2xl h-14 uppercase font-black tracking-widest text-[10px] btn-haptic gap-2">
                             <CreditCard className="w-4 h-4" /> Acquisition Node
                          </Button>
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
                </div>
              )}
            </TabsContent>

            <TabsContent value="analytics" className="py-12 px-6">
               <div className="space-y-12 animate-in fade-in duration-1000">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="glass-card p-8 rounded-[2.5rem] space-y-4">
                       <TrendingUp className="w-8 h-8 text-primary" />
                       <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Viral Velocity</h4>
                       <p className="text-3xl font-black">42.5X</p>
                       <p className="text-[10px] text-emerald-500 font-bold uppercase">Exponential Growth Node</p>
                    </div>
                    <div className="glass-card p-8 rounded-[2.5rem] space-y-4">
                       <Users className="w-8 h-8 text-primary" />
                       <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Global reach</h4>
                       <p className="text-3xl font-black">8.4M</p>
                       <p className="text-[10px] text-zinc-500 font-bold uppercase">Registry Expansion Active</p>
                    </div>
                    <div className="glass-card p-8 rounded-[2.5rem] space-y-4">
                       <Zap className="w-8 h-8 text-amber-500" />
                       <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Pulse Impact</h4>
                       <p className="text-3xl font-black">Elite</p>
                       <p className="text-[10px] text-amber-500 font-bold uppercase">Top 1% Creator Status</p>
                    </div>
                  </div>

                  <div className="glass-card p-10 rounded-[3rem] space-y-8">
                     <div className="flex items-center justify-between">
                        <h3 className="text-sm font-black uppercase tracking-[0.2em]">Registry Engagement Matrix</h3>
                        <Badge variant="outline" className="text-[9px] font-black uppercase tracking-widest">Vision Insights 2.0</Badge>
                     </div>
                     <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                           <AreaChart data={[
                              { name: '0s', val: 100 },
                              { name: '10s', val: 95 },
                              { name: '20s', val: 82 },
                              { name: '30s', val: 88 },
                              { name: '40s', val: 75 },
                              { name: '50s', val: 80 },
                              { name: '60s', val: 70 },
                           ]}>
                              <defs>
                                 <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                 </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                              <XAxis dataKey="name" stroke="#555" fontSize={10} axisLine={false} tickLine={false} />
                              <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #222', borderRadius: '12px' }} />
                              <Area type="monotone" dataKey="val" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
                           </AreaChart>
                        </ResponsiveContainer>
                     </div>
                     <p className="text-[10px] text-center font-black uppercase tracking-widest text-zinc-600">Audience Retention Node Analysis</p>
                  </div>
               </div>
            </TabsContent>
          </Tabs>
        </header>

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
              <Button onClick={handleVaultUnlock} className="w-full btn-primary-gradient h-16 rounded-2xl font-black uppercase tracking-widest text-xs btn-haptic">Authorize Unlock</Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Part 21: Security Audit Dialog */}
        <Dialog open={isSecurityAuditOpen} onOpenChange={setIsSecurityAuditOpen}>
          <DialogContent className="max-w-md bg-black border-white/10 p-0 rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(102,172,255,0.1)]">
            <DialogHeader className="p-8 border-b border-white/5 bg-emerald-500/10 flex flex-row items-center justify-between">
              <DialogTitle className="text-xl font-black uppercase tracking-tighter flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-emerald-500" /> Security Sealing
              </DialogTitle>
            </DialogHeader>
            <div className="p-10 space-y-8">
               <div className="space-y-6">
                  {[
                    { label: 'Two-Factor Authentication', status: 'Secured', icon: Fingerprint, color: 'text-emerald-500' },
                    { label: 'Login Protection', status: 'Active', icon: Smartphone, color: 'text-emerald-500' },
                    { label: 'Privacy Vault Status', status: 'Encrypted', icon: Lock, color: 'text-emerald-500' },
                    { label: 'Data Portability Log', status: 'Pending Review', icon: Database, color: 'text-amber-500' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                       <div className="flex items-center gap-4">
                          <item.icon className={cn("w-5 h-5", item.color)} />
                          <span className="text-[10px] font-black uppercase text-zinc-300">{item.label}</span>
                       </div>
                       <span className={cn("text-[8px] font-black uppercase px-3 py-1 rounded-full", item.status === 'Secured' || item.status === 'Active' || item.status === 'Encrypted' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-amber-500/20 text-amber-500')}>
                          {item.status}
                       </span>
                    </div>
                  ))}
               </div>
               <Button onClick={() => setIsSecurityAuditOpen(false)} className="w-full btn-primary-gradient h-16 rounded-2xl uppercase font-black text-xs tracking-widest">Confirm Synchronization</Button>
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}

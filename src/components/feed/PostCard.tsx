
"use client";

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Heart, MessageCircle, Send, Bookmark, MoreHorizontal, CheckCircle2, 
  Star, Play, Pause, Volume2, VolumeX, Share2, ShieldCheck, 
  ShieldOff, Flag, PinIcon, Zap, TrendingUp, Loader2, BarChart3, 
  ArrowUpRight, AlertCircle, Download, Copy, Link as LinkIcon, Facebook, Languages, Hexagon
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, CartesianGrid } from 'recharts';

interface PostCardProps {
  id: string;
  username: string;
  userAvatar: string;
  mediaUrl: string;
  mediaType?: 'image' | 'video';
  caption: string;
  altText?: string;
  likes: number;
  comments: number;
  shares?: number;
  saves?: number;
  timestamp: string;
  isVerified?: boolean;
  isFounder?: boolean;
  isBusiness?: boolean;
  isPinned?: boolean;
  isSparkBoosted?: boolean;
}

const INITIAL_COMMENTS = [
  { id: 'c1', user: 'Vision_Node_102', avatar: 'https://picsum.photos/seed/comm1/100/100', text: 'Exceptional synchronization on this node. 🌐', time: '2h ago', likes: 12, isPinned: true },
  { id: 'c2', user: 'Tech_Elite', avatar: 'https://picsum.photos/seed/comm2/100/100', text: 'Consensus reached on the visionary path.', time: '1h ago', likes: 4, isPinned: false },
];

const INSIGHTS_DATA = [
  { time: '0s', retention: 100, velocity: 10 },
  { time: '5s', retention: 92, velocity: 15 },
  { time: '10s', retention: 85, velocity: 22 },
  { time: '15s', retention: 78, velocity: 35 },
  { time: '20s', retention: 82, velocity: 45 },
  { time: '25s', retention: 75, velocity: 60 },
  { time: '30s', retention: 68, velocity: 55 },
];

const FREQUENT_CONTACTS = [
  { name: 'Bharat Kumar Sah', handle: 'bharat_ceo', avatar: 'https://picsum.photos/seed/founder/100/100' },
  { name: 'Ananya Iyer', handle: 'ananya_i', avatar: 'https://picsum.photos/seed/sug2/100/100' },
  { name: 'Node Operator 04', handle: 'node_04', avatar: 'https://picsum.photos/seed/node/100/100' },
];

export function PostCard({ 
  id,
  username, 
  userAvatar, 
  mediaUrl, 
  mediaType = 'image',
  caption, 
  altText = "Visionary social content",
  likes, 
  comments: initialCommentsCount, 
  shares = 0,
  saves = 0,
  timestamp,
  isVerified = true,
  isFounder = false,
  isBusiness = false,
  isPinned = false,
  isSparkBoosted = false
}: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);
  const [shareCount, setShareCount] = useState(shares);
  const [saveCount, setSaveCount] = useState(saves);
  const [comments, setComments] = useState(INITIAL_COMMENTS);
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isTranslated, setIsTranslated] = useState(false);
  
  const lastTap = useRef<number>(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleTranslate = () => {
    setIsTranslated(!isTranslated);
    toast({ title: "Universal Node Translation", description: isTranslated ? "Restored original signal." : "Synchronizing global insights to Hindi..." });
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    setSaveCount(prev => isSaved ? prev - 1 : prev + 1);
    toast({ title: isSaved ? "Node Unsaved" : "Node Archived", description: "Priority signal updated in algorithm." });
  };

  const handleDownload = () => {
    toast({ title: "Media Synchronization Initialized", description: "Saving high-fidelity vision to gallery..." });
    setTimeout(() => {
      toast({ title: "Gallery Updated", description: "Vision saved in HD quality." });
    }, 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://vision.bharat/p/${id}`);
    toast({ title: "Link Encrypted", description: "Registry URL copied to clipboard." });
  };

  const handleDoubleTap = () => {
    const now = Date.now();
    if (now - lastTap.current < 300) {
      if (!isLiked) handleLike();
      setShowHeartOverlay(true);
      setTimeout(() => setShowHeartOverlay(false), 800);
    }
    lastTap.current = now;
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play().catch(() => {});
      setIsPlaying(!isPlaying);
    }
  };

  const viralScore = Math.floor(((likeCount * 1) + (comments.length * 2) + (shareCount * 10) + (saveCount * 15)) * (isSparkBoosted ? 1.2 : 1));

  return (
    <article className="glass-card rounded-[3rem] overflow-hidden mb-16 animate-fade-in group/card w-full max-w-2xl mx-auto smooth-transition bg-black border-white/5 shadow-2xl hardware-accelerated">
      <div className="flex items-center justify-between p-6">
        <Link href="/profile/me" className="flex items-center gap-4 group">
          <div className="relative">
            <Avatar className={cn(
              "w-14 h-14 transition-transform duration-500 group-hover:scale-110", 
              isFounder ? "ring-2 ring-amber-500" : isBusiness ? "ring-2 ring-zinc-400" : "ring-1 ring-white/10"
            )}>
              <AvatarImage src={userAvatar} alt={username} />
              <AvatarFallback>{username[0]}</AvatarFallback>
            </Avatar>
            {isFounder && <Star className="absolute -top-1 -right-1 w-3.5 h-3.5 text-amber-500 fill-amber-500 founder-glow founder-star-glow" />}
            {isBusiness && <Hexagon className="absolute -top-1 -right-1 w-3.5 h-3.5 text-zinc-400 fill-zinc-400 business-glow" />}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <p className="font-black text-[13px] tracking-tight text-white uppercase">{username}</p>
              {isVerified && !isFounder && <CheckCircle2 className="w-4 h-4 text-primary fill-primary" />}
              {isFounder && <Star className="w-4 h-4 text-amber-500 fill-amber-500 founder-star-glow" />}
              {isPinned && <PinIcon className="w-3 h-3 text-primary rotate-45" />}
            </div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-[0.3em] font-black">{timestamp}</p>
          </div>
        </Link>
        
        <div className="flex items-center gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl bg-white/5 hover:bg-primary/20 hover:text-primary">
                <BarChart3 className="w-5 h-5" />
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-black border-white/10 rounded-[3rem] max-w-md p-8 shadow-2xl">
              <DialogHeader>
                <DialogTitle className="text-xl font-black uppercase tracking-tighter flex items-center justify-between">
                  Vision Insights 2.0
                  <Badge className="bg-primary/10 text-primary border-none">Sub-100ms sync</Badge>
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-8 mt-6">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                       <p className="text-[9px] text-zinc-500 font-black uppercase mb-1">Viral Velocity</p>
                       <p className="text-xl font-black text-emerald-500">42.5X <TrendingUp className="inline w-4 h-4" /></p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                       <p className="text-[9px] text-zinc-500 font-black uppercase mb-1">Engagement Node</p>
                       <p className="text-xl font-black text-primary">8.4K</p>
                    </div>
                 </div>
                 <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                       <AreaChart data={INSIGHTS_DATA}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                          <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #222', borderRadius: '12px', fontSize: '10px' }} />
                          <Area type="monotone" dataKey="velocity" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.1} strokeWidth={2} />
                       </AreaChart>
                    </ResponsiveContainer>
                    <p className="text-[8px] text-center font-black uppercase text-zinc-600 mt-2">Temporal Velocity Matrix</p>
                 </div>
                 <Button variant="outline" className="w-full h-12 rounded-xl border-white/5 text-[10px] font-black uppercase tracking-widest gap-2">
                    Advanced Hub <ArrowUpRight className="w-4 h-4" />
                 </Button>
              </div>
            </DialogContent>
          </Dialog>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-white/5 rounded-full w-10 h-10">
                <MoreHorizontal className="w-6 h-6 text-zinc-600" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-black/90 border-white/10 rounded-[2rem] min-w-[200px] p-2">
              <DropdownMenuItem className="gap-3 text-[10px] font-black uppercase tracking-widest text-zinc-400">
                <PinIcon className="w-4 h-4" /> Pin Vision
              </DropdownMenuItem>
              <Dialog>
                 <DialogTrigger asChild>
                    <DropdownMenuItem className="gap-3 text-[10px] font-black uppercase tracking-widest text-red-500 focus:text-red-500" onSelect={(e) => e.preventDefault()}>
                      <AlertCircle className="w-4 h-4" /> Smart Report
                    </DropdownMenuItem>
                 </DialogTrigger>
                 <DialogContent className="bg-black border-white/10 rounded-[3rem] p-8 max-w-sm">
                    <DialogHeader>
                       <DialogTitle className="text-xl font-black uppercase tracking-tighter">AI Protocol Review</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6 mt-6">
                       <p className="text-xs text-zinc-500 font-medium">Select protocol violation node for AI-assisted review:</p>
                       <div className="space-y-2">
                          {['Hate Speech', 'Dangerous Content', 'Spam', 'Identity Spoofing'].map(opt => (
                            <Button key={opt} variant="ghost" className="w-full justify-start h-12 rounded-xl bg-white/5 text-[10px] font-black uppercase tracking-widest hover:text-primary transition-all">
                               {opt}
                            </Button>
                          ))}
                       </div>
                    </div>
                 </DialogContent>
              </Dialog>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="relative w-full overflow-hidden bg-zinc-950 aspect-[4/5] cursor-pointer" onClick={handleDoubleTap}>
        {mediaType === 'video' ? (
          <div className="relative w-full h-full group/video" onClick={togglePlay}>
            <video 
              ref={videoRef}
              src={mediaUrl} 
              className="w-full h-full object-cover"
              loop
              muted={isMuted}
              playsInline
              onWaiting={() => setIsBuffering(true)}
              onPlaying={() => setIsBuffering(false)}
            />
            {isBuffering && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 z-10">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
              </div>
            )}
            {!isPlaying && !isBuffering && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <Play className="w-16 h-16 text-white/50" />
              </div>
            )}
            <button 
              onClick={(e) => { e.stopPropagation(); setIsMuted(!isMuted); }}
              className="absolute bottom-6 right-6 p-4 rounded-full bg-black/40 backdrop-blur-md border border-white/10 z-10"
            >
              {isMuted ? <VolumeX className="w-5 h-5 text-white" /> : <Volume2 className="w-5 h-5 text-white" />}
            </button>
          </div>
        ) : (
          <Image 
            src={mediaUrl} 
            alt={altText} 
            fill
            priority={id === '1'}
            className="object-cover transition-transform duration-[2s] group-hover/card:scale-105"
            sizes="(max-width: 768px) 100vw, 800px"
          />
        )}
        
        <div className="absolute top-6 right-6 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 vision-shield-glow">
           <ShieldCheck className="w-3.5 h-3.5 text-primary" />
           <span className="text-[8px] font-black text-primary uppercase tracking-widest">Shield Encrypted</span>
        </div>

        {showHeartOverlay && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none heart-pop z-20">
            <Heart className="w-32 h-32 text-white fill-white drop-shadow-[0_0_50px_rgba(255,255,255,0.8)]" />
          </div>
        )}

        {isSparkBoosted && (
          <div className="absolute top-6 left-6 bg-primary/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-primary/30 flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-primary fill-primary" />
            <span className="text-[9px] font-black uppercase text-primary tracking-widest">Spark Boost Active</span>
          </div>
        )}
      </div>

      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-10">
            <button onClick={handleLike} className="btn-haptic transition-transform">
              <Heart className={cn("w-9 h-9 transition-all duration-300", isLiked ? "fill-destructive text-destructive scale-110" : "text-white")} />
            </button>
            <Dialog>
              <DialogTrigger asChild>
                <button className="text-white hover:text-primary transition-all transform hover:scale-110">
                  <MessageCircle className="w-9 h-9" />
                </button>
              </DialogTrigger>
              <DialogContent className="bg-black/95 border-white/10 rounded-[3rem] max-w-lg h-[80vh] flex flex-col p-0 overflow-hidden">
                <DialogHeader className="p-8 border-b border-white/5 bg-secondary/20 flex flex-row items-center justify-between">
                  <DialogTitle className="text-xs font-black uppercase tracking-[0.5em] text-zinc-500">Registry Discussions</DialogTitle>
                </DialogHeader>
                <div className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar">
                  {comments.map((comment) => (
                    <div key={comment.id} className="animate-in fade-in slide-in-from-bottom-2">
                      <div className="flex gap-5">
                        <Link href="/profile/me">
                          <Avatar className="w-10 h-10 ring-1 ring-white/10 shrink-0">
                            <AvatarImage src={comment.avatar} />
                          </Avatar>
                        </Link>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-3">
                            <p className="text-xs font-black uppercase text-white">{comment.user}</p>
                            <span className="text-[9px] text-zinc-600 font-bold uppercase">{comment.time}</span>
                          </div>
                          <p className="text-sm text-zinc-300">{comment.text}</p>
                          <Button variant="ghost" className="h-6 px-0 text-[8px] font-black uppercase tracking-widest text-primary gap-1">
                             <Languages className="w-3 h-3" /> See Translation
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
            
            <Dialog>
              <DialogTrigger asChild>
                <button className="text-white hover:text-primary transition-all transform hover:scale-110" onClick={() => setShareCount(prev => prev + 1)}>
                  <Share2 className="w-9 h-9" />
                </button>
              </DialogTrigger>
              <DialogContent className="bg-black border-white/10 rounded-[3rem] max-w-md p-0 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,1)]">
                <div className="p-8 space-y-10">
                  <div className="space-y-4">
                    <h3 className="text-xl font-black uppercase tracking-tighter">Universal Share Registry</h3>
                    <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
                      {FREQUENT_CONTACTS.map((contact, i) => (
                        <div key={i} className="flex flex-col items-center gap-3 shrink-0 cursor-pointer group btn-haptic">
                          <Avatar className="w-16 h-16 ring-1 ring-white/10 group-hover:ring-primary transition-all">
                            <AvatarImage src={contact.avatar} />
                          </Avatar>
                          <span className="text-[9px] font-black uppercase text-zinc-500 group-hover:text-primary">{contact.handle}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Button onClick={handleCopyLink} variant="ghost" className="h-16 rounded-2xl bg-white/5 border border-white/5 uppercase font-black text-[10px] tracking-widest gap-3 hover:bg-white/10">
                      <LinkIcon className="w-5 h-5 text-primary" /> Copy Registry
                    </Button>
                    <Button onClick={handleDownload} variant="ghost" className="h-16 rounded-2xl bg-white/5 border border-white/5 uppercase font-black text-[10px] tracking-widest gap-3 hover:bg-white/10">
                      <Download className="w-5 h-5 text-emerald-500" /> Download HD
                    </Button>
                  </div>

                  <div className="flex justify-between items-center gap-4">
                    <Button variant="ghost" size="icon" className="w-16 h-16 rounded-2xl bg-white/5 border border-white/5 hover:text-[#25D366] hover:bg-[#25D366]/10">
                      <Zap className="w-7 h-7" />
                    </Button>
                    <Button variant="ghost" size="icon" className="w-16 h-16 rounded-2xl bg-white/5 border border-white/5 hover:text-[#1877F2] hover:bg-[#1877F2]/10">
                      <Facebook className="w-7 h-7" />
                    </Button>
                    <Button variant="ghost" size="icon" className="w-16 h-16 rounded-2xl bg-white/5 border border-white/5">
                      <Send className="w-7 h-7" />
                    </Button>
                    <Button variant="ghost" size="icon" className="w-16 h-16 rounded-2xl bg-white/5 border border-white/5" onClick={handleSave}>
                      <Bookmark className={cn("w-7 h-7", isSaved && "fill-accent text-accent")} />
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <button onClick={handleSave} className="btn-haptic">
            <Bookmark className={cn("w-9 h-9 transition-all", isSaved ? "fill-accent text-accent scale-110" : "text-white")} />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="font-black text-[13px] tracking-tight text-zinc-100">
              {likeCount.toLocaleString()} <span className="text-zinc-500 uppercase font-bold text-[9px] ml-1 tracking-[0.2em]">Visions Verified</span>
            </p>
            <div className="flex items-center gap-2 opacity-30">
              <TrendingUp className="w-3 h-3 text-emerald-500" />
              <span className="text-[8px] font-black text-emerald-500 uppercase">Viral Score: {viralScore}</span>
            </div>
          </div>
          <div className="text-[13px] leading-[1.8] font-medium">
            <span className="font-black mr-3 uppercase tracking-tighter text-primary">{username}</span>
            <span className="text-zinc-300 text-sm leading-relaxed">
              {isTranslated ? "भारत विजन के साथ सोशल मीडिया का भविष्य बनाना। कुलीन समुदाय में शामिल हों। 🚀 #BharatVision #EliteIdentity" : caption}
            </span>
          </div>
          <Button onClick={handleTranslate} variant="ghost" className="h-8 px-0 text-[10px] font-black uppercase tracking-widest text-primary gap-2 hover:bg-transparent">
             <Languages className="w-4 h-4" /> {isTranslated ? "See Original" : "See Translation"}
          </Button>
        </div>
      </div>
    </article>
  );
}

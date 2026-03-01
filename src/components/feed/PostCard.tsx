
"use client";

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { 
  Heart, MessageCircle, Send, Bookmark, MoreHorizontal, CheckCircle2, 
  Star, Play, Pause, Volume2, VolumeX, Share2, Copy, Link as LinkIcon, 
  UserPlus, Pin, ShieldOff, Flag, Reply, Trash2, PinIcon, ShieldCheck, Zap
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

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
  const [newComment, setNewComment] = useState('');
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [watchTime, setWatchTime] = useState(0);
  
  const lastTap = useRef<number>(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const startTime = useRef<number | null>(null);
  const { toast } = useToast();

  // Vision Smart Algorithm: Watch Time Tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startTime.current = Date.now();
          } else if (startTime.current) {
            const duration = Date.now() - startTime.current;
            setWatchTime(prev => prev + duration);
            startTime.current = null;
          }
        });
      },
      { threshold: 0.5 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
    // Algorithm signal sent
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    setSaveCount(prev => isSaved ? prev - 1 : prev + 1);
    toast({ title: isSaved ? "Node Unsaved" : "Node Archived", description: "Priority signal updated in algorithm." });
  };

  const handleShare = () => {
    setShareCount(prev => prev + 1);
    toast({ title: "Insight Forwarded", description: "Viral velocity increased by 5x." });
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

  // Viral Score Calculation (Hidden Metric)
  const viralScore = Math.floor(((likeCount * 1) + (comments.length * 2) + (shareCount * 5) + (saveCount * 5)) * (isSparkBoosted ? 1.2 : 1));

  return (
    <article 
      ref={cardRef}
      className="glass-card rounded-[3rem] overflow-hidden mb-16 animate-fade-in group/card w-full max-w-2xl mx-auto smooth-transition bg-black border-white/5 shadow-2xl hardware-accelerated"
    >
      <div className="flex items-center justify-between p-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar className={cn(
              "w-14 h-14 transition-transform duration-500 group-hover/card:scale-110", 
              isFounder ? "ring-2 ring-amber-500" : isBusiness ? "ring-2 ring-zinc-400" : "ring-1 ring-white/10"
            )}>
              <AvatarImage src={userAvatar} alt={username} />
              <AvatarFallback>{username[0]}</AvatarFallback>
            </Avatar>
            {isFounder && <Star className="absolute -top-1 -right-1 w-3.5 h-3.5 text-amber-500 fill-amber-500 founder-glow" />}
            {isSparkBoosted && (
              <div className="absolute -bottom-1 -right-1 bg-primary rounded-full p-1.5 shadow-xl vision-pulse">
                <Zap className="w-3 h-3 text-black fill-black" />
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <p className="font-black text-[13px] tracking-tight text-white uppercase">{username}</p>
              {isVerified && <CheckCircle2 className="w-4 h-4 text-primary fill-primary" />}
              {isPinned && <PinIcon className="w-3 h-3 text-primary rotate-45" />}
            </div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-[0.3em] font-black">{timestamp}</p>
          </div>
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="hover:bg-white/5 rounded-full w-12 h-12">
              <MoreHorizontal className="w-6 h-6 text-zinc-600" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-black/90 border-white/10 rounded-[2rem] min-w-[200px] p-2">
            <DropdownMenuItem className="gap-3 text-[10px] font-black uppercase tracking-widest text-zinc-400">
              <PinIcon className="w-4 h-4" /> Pin Vision
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-3 text-[10px] font-black uppercase tracking-widest text-zinc-400">
              <ShieldOff className="w-4 h-4" /> Restrict Node
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div 
        className="relative w-full overflow-hidden bg-zinc-950 aspect-[4/5] cursor-pointer"
        onClick={handleDoubleTap}
      >
        {mediaType === 'video' ? (
          <div className="relative w-full h-full group/video" onClick={togglePlay}>
            <video 
              ref={videoRef}
              src={mediaUrl} 
              className="w-full h-full object-cover"
              loop
              muted={isMuted}
              playsInline
            />
            {!isPlaying && (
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
            className="object-cover transition-transform duration-[2s] group-hover/card:scale-105"
            sizes="(max-width: 768px) 100vw, 800px"
          />
        )}
        {showHeartOverlay && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none heart-pop z-20">
            <Heart className="w-32 h-32 text-white fill-white drop-shadow-[0_0_50px_rgba(255,255,255,0.8)]" />
          </div>
        )}

        {/* Vision Smart Algorithm: Spark Label */}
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
                        <Avatar className="w-10 h-10 ring-1 ring-white/10 shrink-0">
                          <AvatarImage src={comment.avatar} />
                        </Avatar>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-3">
                            <p className="text-xs font-black uppercase text-white">{comment.user}</p>
                            <span className="text-[9px] text-zinc-600 font-bold uppercase">{comment.time}</span>
                          </div>
                          <p className="text-sm text-zinc-300">{comment.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
            <button onClick={handleShare} className="text-white hover:text-primary transition-all transform hover:scale-110">
              <Share2 className="w-9 h-9" />
            </button>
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
            {/* Hidden Viral Metric UI (Small indicator) */}
            <div className="flex items-center gap-2 opacity-30">
              <TrendingUp className="w-3 h-3 text-emerald-500" />
              <span className="text-[8px] font-black text-emerald-500 uppercase">Viral Score: {viralScore}</span>
            </div>
          </div>
          <div className="text-[13px] leading-[1.8] font-medium">
            <span className="font-black mr-3 uppercase tracking-tighter text-primary">{username}</span>
            <span className="text-zinc-300 text-sm leading-relaxed">{caption}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

function TrendingUp({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

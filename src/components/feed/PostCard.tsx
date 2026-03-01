
"use client";

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Heart, MessageCircle, Send, Bookmark, MoreHorizontal, CheckCircle2, 
  Star, Play, Pause, Volume2, VolumeX, Share2, ShieldCheck, 
  ShieldOff, Flag, PinIcon, Zap, TrendingUp, Loader2, BarChart3, 
  ArrowUpRight, AlertCircle, Download, Copy, Link as LinkIcon, Facebook, Languages, Hexagon, Repeat, BarChart,
  EyeOff, UserMinus, UserCheck, Palette, BellOff
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface PostCardProps {
  id: string;
  username: string;
  userAvatar: string;
  mediaUrl: string;
  mediaType?: 'image' | 'video';
  caption: string;
  likes: number;
  comments: number;
  shares?: number;
  saves?: number;
  timestamp: string;
  isVerified?: boolean;
  isFounder?: boolean;
  isPoll?: boolean;
}

export function PostCard({ 
  id,
  username, 
  userAvatar, 
  mediaUrl, 
  mediaType = 'image',
  caption, 
  likes, 
  comments: initialCommentsCount, 
  shares = 0,
  saves = 0,
  timestamp,
  isVerified = true,
  isFounder = false,
  isPoll = false
}: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);
  const [pollVoted, setPollVoted] = useState(false);
  const [votePercentages, setVotePercentages] = useState({ a: 0, b: 0 });
  const { toast } = useToast();

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleRepost = () => {
    toast({ title: "Protocol Reposted", description: "This vision has been synced to your profile registry." });
  };

  const handlePollVote = (option: 'a' | 'b') => {
    setPollVoted(true);
    // Simulated smooth consensus transition
    const baseA = Math.floor(Math.random() * 20) + 40;
    setVotePercentages({ a: baseA, b: 100 - baseA });
    toast({ title: "Vote Synchronized", description: `Participated in the community consensus. Option ${option.toUpperCase()} selected.` });
  };

  const handleNotInterested = () => {
    setIsHidden(true);
    toast({ title: "Signal Filtered", description: "The algorithm will suppress similar visionary nodes." });
  };

  const handleFavorite = () => {
    setIsFavorited(!isFavorited);
    toast({ title: isFavorited ? "Node Removed" : "Node Prioritized", description: isFavorited ? `${username} removed from favorites.` : `${username} added to your favorite creators.` });
  };

  if (isHidden) return null;

  return (
    <article className="glass-card rounded-[3rem] overflow-hidden mb-16 animate-fade-in group/card w-full max-w-2xl mx-auto bg-black border-white/5 shadow-2xl hardware-accelerated">
      {/* Post Header */}
      <div className="flex items-center justify-between p-6">
        <Link href="/profile/me" className="flex items-center gap-4 group">
          <Avatar className={cn("w-14 h-14", isFounder ? "ring-2 ring-amber-500" : "ring-1 ring-white/10")}>
            <AvatarImage src={userAvatar} alt={username} />
            <AvatarFallback>{username[0]}</AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-1.5">
              <p className="font-black text-[13px] tracking-tight text-white uppercase">{username}</p>
              {isFounder && <Star className="w-4 h-4 text-amber-500 fill-amber-500 founder-star-glow" />}
              <Badge className="bg-primary/10 text-primary border-none text-[8px] font-black uppercase px-2 ml-2">Top Fan</Badge>
            </div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-[0.3em] font-black">{timestamp}</p>
          </div>
        </Link>
        <div className="flex items-center gap-2">
           <button onClick={handleFavorite} className="p-2 btn-haptic">
              <Star className={cn("w-5 h-5 transition-all", isFavorited ? "fill-amber-500 text-amber-500" : "text-zinc-700")} />
           </button>
           <DropdownMenu>
              <DropdownMenuTrigger asChild>
                 <Button variant="ghost" size="icon" className="hover:bg-white/5 rounded-full w-10 h-10">
                    <MoreHorizontal className="w-6 h-6 text-zinc-600" />
                 </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-black/95 backdrop-blur-2xl border-white/10 rounded-3xl p-3 shadow-2xl">
                 <DropdownMenuItem onClick={handleNotInterested} className="rounded-xl flex items-center gap-3 p-3 text-red-400 hover:bg-red-500/10 focus:bg-red-500/10 cursor-pointer">
                    <EyeOff className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase">Not Interested</span>
                 </DropdownMenuItem>
                 <DropdownMenuItem className="rounded-xl flex items-center gap-3 p-3 hover:bg-white/5 focus:bg-white/5 cursor-pointer">
                    <UserMinus className="w-4 h-4 text-zinc-500" />
                    <span className="text-[10px] font-black uppercase">Unfollow Protocol</span>
                 </DropdownMenuItem>
                 <DropdownMenuSeparator className="bg-white/5 my-2" />
                 <DropdownMenuItem className="rounded-xl flex items-center gap-3 p-3 hover:bg-white/5 focus:bg-white/5 cursor-pointer">
                    <Flag className="w-4 h-4 text-zinc-500" />
                    <span className="text-[10px] font-black uppercase">Report Registry</span>
                 </DropdownMenuItem>
              </DropdownMenuContent>
           </DropdownMenu>
        </div>
      </div>

      {/* Post Content */}
      <div className="relative w-full overflow-hidden bg-zinc-950 aspect-[4/5] cursor-pointer" onDoubleClick={() => { handleLike(); setShowHeartOverlay(true); setTimeout(() => setShowHeartOverlay(false), 800); }}>
        {mediaType === 'video' ? (
          <video 
            src={mediaUrl} 
            className="w-full h-full object-cover transition-transform duration-[2s] group-hover/card:scale-105" 
            autoPlay 
            loop 
            muted 
            playsInline 
          />
        ) : (
          <Image src={mediaUrl} alt="Vision content" fill className="object-cover transition-transform duration-[2s] group-hover/card:scale-105" />
        )}
        
        {isPoll && !pollVoted && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-black/40 backdrop-blur-sm z-30">
             <h3 className="text-xl font-black uppercase tracking-tighter mb-8">Community Consensus</h3>
             <div className="w-full space-y-4 max-w-xs">
                <Button onClick={() => handlePollVote('a')} className="w-full h-14 rounded-2xl bg-white/10 border border-white/20 uppercase font-black tracking-widest text-[10px] hover:bg-primary hover:text-black transition-all btn-haptic">Protocol A</Button>
                <Button onClick={() => handlePollVote('b')} className="w-full h-14 rounded-2xl bg-white/10 border border-white/20 uppercase font-black tracking-widest text-[10px] hover:bg-primary hover:text-black transition-all btn-haptic">Protocol B</Button>
             </div>
          </div>
        )}

        {isPoll && pollVoted && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-black/60 backdrop-blur-md z-30 animate-in fade-in zoom-in duration-500">
             <BarChart className="w-12 h-12 text-primary mb-6" />
             <div className="w-full space-y-6">
                <div className="space-y-2">
                   <div className="flex justify-between text-[10px] font-black uppercase"><span className="text-zinc-400">Protocol A</span><span>{votePercentages.a}%</span></div>
                   <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-primary transition-all duration-1000 ease-out" style={{ width: `${votePercentages.a}%` }} />
                   </div>
                </div>
                <div className="space-y-2">
                   <div className="flex justify-between text-[10px] font-black uppercase"><span className="text-zinc-400">Protocol B</span><span>{votePercentages.b}%</span></div>
                   <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-white/20 transition-all duration-1000 ease-out" style={{ width: `${votePercentages.b}%` }} />
                   </div>
                </div>
             </div>
             <Button variant="ghost" onClick={() => setPollVoted(false)} className="mt-8 text-[9px] font-black uppercase tracking-widest text-zinc-500 hover:text-white">Vote Again</Button>
          </div>
        )}

        {showHeartOverlay && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none heart-pop z-20">
            <Heart className="w-32 h-32 text-white fill-white drop-shadow-[0_0_50px_rgba(255,255,255,0.8)]" />
          </div>
        )}
      </div>

      {/* Post Actions */}
      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-10">
            <button onClick={handleLike} className="btn-haptic transform hover:scale-110"><Heart className={cn("w-9 h-9 transition-all", isLiked ? "fill-destructive text-destructive scale-110" : "text-white")} /></button>
            <button className="text-white transform hover:scale-110"><MessageCircle className="w-9 h-9" /></button>
            <button onClick={handleRepost} className="text-white transform hover:scale-110"><Repeat className="w-9 h-9" /></button>
            <button className="text-white transform hover:scale-110"><Send className="w-9 h-9" /></button>
          </div>
          <button onClick={() => setIsSaved(!isSaved)} className="btn-haptic transform hover:scale-110"><Bookmark className={cn("w-9 h-9 transition-all", isSaved ? "fill-accent text-accent scale-110" : "text-white")} /></button>
        </div>

        <div className="space-y-2">
          <p className="font-black text-[13px] tracking-tight text-zinc-100">{likeCount.toLocaleString()} <span className="text-zinc-500 uppercase font-bold text-[9px] ml-1 tracking-[0.2em]">Verified</span></p>
          <div className="text-[13px] leading-[1.8] font-medium">
            <span className="font-black mr-3 uppercase tracking-tighter text-primary">{username}</span>
            <span className="text-zinc-300 text-sm leading-relaxed">{caption}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

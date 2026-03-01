"use client";

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, CheckCircle2, Star, X } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface PostCardProps {
  username: string;
  userAvatar: string;
  mediaUrl: string;
  caption: string;
  likes: number;
  comments: number;
  timestamp: string;
  isVerified?: boolean;
  isFounder?: boolean;
}

export function PostCard({ 
  username, 
  userAvatar, 
  mediaUrl, 
  caption, 
  likes, 
  comments, 
  timestamp,
  isVerified = true,
  isFounder = false
}: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);
  const lastTap = useRef<number>(0);
  const { toast } = useToast();

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleDoubleTap = () => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;
    if (now - lastTap.current < DOUBLE_TAP_DELAY) {
      if (!isLiked) {
        handleLike();
      }
      setShowHeartOverlay(true);
      setTimeout(() => setShowHeartOverlay(false), 1000);
    }
    lastTap.current = now;
  };

  const handleShare = () => {
    toast({
      title: "Vision Shared",
      description: "Post link copied to professional clipboard.",
    });
  };

  const displayFounderBadge = isFounder || username === 'bharat_ceo';

  return (
    <article className="glass-card rounded-[2.5rem] overflow-hidden mb-16 animate-fade-in group/card max-w-full smooth-transition">
      <div className="flex items-center justify-between p-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar className={cn("w-14 h-14 transition-transform duration-500 group-hover/card:scale-110", displayFounderBadge ? "ring-2 ring-amber-500" : "ring-1 ring-white/10")}>
              <AvatarImage src={userAvatar} />
              <AvatarFallback>{username[0]}</AvatarFallback>
            </Avatar>
            {displayFounderBadge && (
              <div className="absolute -top-1 -right-1 bg-amber-500 rounded-full p-1 founder-glow shadow-xl animate-pulse">
                <Star className="w-3.5 h-3.5 text-black fill-black" />
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <p className="font-black text-[13px] tracking-tight text-white hover:underline cursor-pointer uppercase">
                {username}
              </p>
              {isVerified && <CheckCircle2 className="w-4 h-4 text-[#0095F6] fill-[#0095F6]" />}
              {displayFounderBadge && <Star className="w-3 h-3 text-amber-500 fill-amber-500 founder-glow" />}
            </div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-[0.3em] font-black">{timestamp}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="hover:bg-white/5 rounded-full w-12 h-12 btn-haptic">
          <MoreHorizontal className="w-6 h-6 text-zinc-600" />
        </Button>
      </div>

      <div 
        className="relative w-full overflow-hidden bg-zinc-950 aspect-[4/5] cursor-pointer"
        onClick={handleDoubleTap}
      >
        <Image 
          src={mediaUrl} 
          alt="Visionary Content" 
          fill
          className="object-cover transition-transform duration-[2s] group-hover/card:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={false}
        />
        {showHeartOverlay && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none animate-in zoom-in duration-300">
            <Heart className="w-32 h-32 text-white fill-white drop-shadow-[0_0_30px_rgba(255,255,255,0.8)]" />
          </div>
        )}
      </div>

      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button onClick={handleLike} className="group/action transition-all active:scale-150 btn-haptic">
              <Heart className={cn("w-9 h-9 transition-all duration-300", isLiked ? "fill-red-500 text-red-500 scale-110 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]" : "text-white hover:text-red-500")} />
            </button>
            
            <Dialog>
              <DialogTrigger asChild>
                <button className="text-white hover:text-primary transition-all duration-300 transform hover:scale-110 btn-haptic">
                  <MessageCircle className="w-9 h-9" />
                </button>
              </DialogTrigger>
              <DialogContent className="bg-black/95 border-white/10 rounded-[3rem] max-w-lg p-0 overflow-hidden">
                <DialogHeader className="p-6 border-b border-white/5">
                  <DialogTitle className="text-sm font-black uppercase tracking-widest text-zinc-500">Protocol Discussion</DialogTitle>
                </DialogHeader>
                <div className="h-[400px] overflow-y-auto p-6 space-y-6 no-scrollbar">
                  {[1, 2].map((i) => (
                    <div key={i} className="flex gap-4">
                      <Avatar className="w-8 h-8 ring-1 ring-white/10">
                        <AvatarImage src={`https://picsum.photos/seed/comm${i}/100/100`} />
                      </Avatar>
                      <div className="space-y-1">
                        <p className="text-xs font-black uppercase tracking-tight">Visionary_Node_{i}</p>
                        <p className="text-sm text-zinc-400">Exceptional insight into the elite registry protocol. 🌐</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-6 border-t border-white/5 bg-secondary/20">
                  <div className="flex gap-4">
                    <Input placeholder="Append to discussion..." className="bg-white/5 border-none h-12 rounded-2xl" />
                    <Button variant="ghost" className="text-primary font-black uppercase text-[10px] tracking-widest">Send</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <button onClick={handleShare} className="text-white hover:text-accent transition-all duration-300 transform hover:scale-110 btn-haptic">
              <Send className="w-9 h-9" />
            </button>
          </div>
          <button className="text-white hover:text-amber-500 transition-all duration-300 transform hover:scale-110 btn-haptic">
            <Bookmark className="w-9 h-9" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {[1,2,3].map(i => (
                <div key={i} className="w-5 h-5 rounded-full border-2 border-black overflow-hidden bg-zinc-800 ring-1 ring-white/10">
                  <img src={`https://picsum.photos/seed/face${i}/50/50`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p className="font-black text-[13px] tracking-tight text-zinc-100">
              {likeCount.toLocaleString()} <span className="text-zinc-500 uppercase font-bold text-[9px] ml-1 tracking-[0.2em]">Visions Verified</span>
            </p>
          </div>
          
          <div className="text-[13px] leading-[1.8] font-medium">
            <span className="font-black mr-3 uppercase tracking-tighter text-primary">{username}</span>
            <span className="text-zinc-300 text-sm">{caption}</span>
          </div>
          
          <button className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.3em] hover:text-white transition-colors py-2 border-b border-white/5 inline-block btn-haptic">
            View Protocol Discussion ({comments})
          </button>
        </div>

        <div className="pt-4">
          <div className="flex items-center gap-4">
            <Avatar className="w-8 h-8 opacity-50">
              <AvatarImage src="https://picsum.photos/seed/founder/100/100" />
            </Avatar>
            <input 
              type="text" 
              placeholder="Append to vision stream..." 
              className="flex-1 bg-transparent text-sm focus:outline-none text-zinc-400 placeholder:text-zinc-700 font-bold uppercase tracking-widest text-[10px]"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
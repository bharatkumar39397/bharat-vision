"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, CheckCircle2, Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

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

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const displayFounderBadge = isFounder || username === 'bharat_ceo';

  return (
    <article className="glass-card rounded-[2.5rem] overflow-hidden mb-16 animate-fade-in group/card max-w-full">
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
        <Button variant="ghost" size="icon" className="hover:bg-white/5 rounded-full w-12 h-12">
          <MoreHorizontal className="w-6 h-6 text-zinc-600" />
        </Button>
      </div>

      {/* Responsive Aspect Ratio Wrapper */}
      <div className="relative w-full overflow-hidden bg-zinc-950 aspect-[4/5]">
        <Image 
          src={mediaUrl} 
          alt="Visionary Content" 
          fill
          className="object-cover transition-transform duration-[2s] group-hover/card:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={false}
        />
      </div>

      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button onClick={handleLike} className="group/action transition-all active:scale-150">
              <Heart className={cn("w-9 h-9 transition-all duration-300", isLiked ? "fill-red-500 text-red-500 scale-110 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]" : "text-white hover:text-red-500")} />
            </button>
            <button className="text-white hover:text-primary transition-all duration-300 transform hover:scale-110">
              <MessageCircle className="w-9 h-9" />
            </button>
            <button className="text-white hover:text-accent transition-all duration-300 transform hover:scale-110">
              <Send className="w-9 h-9" />
            </button>
          </div>
          <button className="text-white hover:text-amber-500 transition-all duration-300 transform hover:scale-110">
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
          
          <button className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.3em] hover:text-white transition-colors py-2 border-b border-white/5 inline-block">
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
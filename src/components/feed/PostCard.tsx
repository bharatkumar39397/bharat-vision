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
  isVerified = true, // Default to true for "Elite" feel
  isFounder = false
}: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  // Hardcoded rule for Founder recognition
  const displayFounderBadge = isFounder || username === 'bharat_ceo';

  return (
    <article className="glass-card rounded-[2rem] overflow-hidden mb-12 animate-fade-in">
      <div className="flex items-center justify-between p-5">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar className={cn("w-12 h-12", displayFounderBadge ? "ring-2 ring-amber-500" : "ring-1 ring-white/10")}>
              <AvatarImage src={userAvatar} />
              <AvatarFallback>{username[0]}</AvatarFallback>
            </Avatar>
            {displayFounderBadge && (
              <div className="absolute -top-1 -right-1 bg-amber-500 rounded-full p-1 founder-glow shadow-lg">
                <Star className="w-3 h-3 text-black fill-black" />
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <p className="font-black text-sm tracking-tight text-white hover:underline cursor-pointer uppercase">
                {username}
              </p>
              {isVerified && <CheckCircle2 className="w-4 h-4 text-[#0095F6] fill-[#0095F6]" />}
              {displayFounderBadge && <Star className="w-3 h-3 text-amber-500 fill-amber-500 founder-glow" />}
            </div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-bold">{timestamp}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="hover:bg-white/5 rounded-full">
          <MoreHorizontal className="w-6 h-6 text-zinc-500" />
        </Button>
      </div>

      <div className="relative aspect-[4/5] bg-zinc-950">
        <Image 
          src={mediaUrl} 
          alt="Post content" 
          fill 
          className="object-cover transition-transform duration-1000 hover:scale-110"
          priority={false}
        />
      </div>

      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button onClick={handleLike} className="group transition-transform active:scale-150">
              <Heart className={cn("w-8 h-8 transition-all", isLiked ? "fill-red-500 text-red-500 scale-110" : "text-white hover:text-red-500")} />
            </button>
            <button className="text-white hover:text-primary transition-colors">
              <MessageCircle className="w-8 h-8" />
            </button>
            <button className="text-white hover:text-accent transition-colors">
              <Send className="w-8 h-8" />
            </button>
          </div>
          <button className="text-white hover:text-amber-500 transition-colors">
            <Bookmark className="w-8 h-8" />
          </button>
        </div>

        <div className="space-y-2">
          <p className="font-black text-sm tracking-tight">{likeCount.toLocaleString()} <span className="text-zinc-500 uppercase font-bold text-[10px] ml-1">Visions</span></p>
          <div className="text-sm leading-relaxed">
            <span className="font-black mr-2 uppercase tracking-tighter text-primary">{username}</span>
            <span className="text-zinc-200">{caption}</span>
          </div>
          <button className="text-zinc-500 text-[11px] font-bold uppercase tracking-widest hover:text-white transition-colors py-1">
            View all {comments} comments
          </button>
        </div>

        <div className="pt-4 border-t border-white/5">
          <input 
            type="text" 
            placeholder="Share your perspective..." 
            className="w-full bg-transparent text-sm focus:outline-none text-zinc-400 placeholder:text-zinc-600 font-medium"
          />
        </div>
      </div>
    </article>
  );
}
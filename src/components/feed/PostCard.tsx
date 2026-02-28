
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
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
}

export function PostCard({ username, userAvatar, mediaUrl, caption, likes, comments, timestamp }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  return (
    <article className="glass-card rounded-2xl overflow-hidden mb-8 animate-fade-in shadow-xl">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10 ring-2 ring-primary/20">
            <AvatarImage src={userAvatar} />
            <AvatarFallback>{username[0]}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-sm hover:underline cursor-pointer">{username}</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">{timestamp}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="hover:bg-secondary rounded-full">
          <MoreHorizontal className="w-5 h-5" />
        </Button>
      </div>

      <div className="relative aspect-[4/5] bg-muted/20">
        <Image 
          src={mediaUrl} 
          alt="Post content" 
          fill 
          className="object-cover transition-transform duration-700 hover:scale-105"
        />
      </div>

      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={handleLike} className="group transition-transform active:scale-125">
              <Heart className={cn("w-7 h-7 transition-colors", isLiked ? "fill-destructive text-destructive" : "hover:text-destructive")} />
            </button>
            <button className="hover:text-primary transition-colors">
              <MessageCircle className="w-7 h-7" />
            </button>
            <button className="hover:text-accent transition-colors">
              <Send className="w-7 h-7" />
            </button>
          </div>
          <button className="hover:text-primary transition-colors">
            <Bookmark className="w-7 h-7" />
          </button>
        </div>

        <div className="space-y-1">
          <p className="font-bold text-sm">{likeCount.toLocaleString()} likes</p>
          <p className="text-sm leading-relaxed">
            <span className="font-bold mr-2">{username}</span>
            {caption}
          </p>
          <button className="text-muted-foreground text-sm hover:text-foreground transition-colors">
            View all {comments} comments
          </button>
        </div>

        <div className="pt-2 border-t border-border/50">
          <input 
            type="text" 
            placeholder="Add a comment..." 
            className="w-full bg-transparent text-sm focus:outline-none text-muted-foreground placeholder:text-muted-foreground/50"
          />
        </div>
      </div>
    </article>
  );
}

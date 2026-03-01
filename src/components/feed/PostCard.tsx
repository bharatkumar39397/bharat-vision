"use client";

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, CheckCircle2, Star, Play, Pause, Volume2, VolumeX, Share2, Copy, Link as LinkIcon, UserPlus } from 'lucide-react';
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
  mediaType?: 'image' | 'video';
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
  mediaType = 'image',
  caption, 
  likes, 
  comments: initialComments, 
  timestamp,
  isVerified = true,
  isFounder = false
}: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);
  const [commentCount, setCommentCount] = useState(initialComments);
  const [newComment, setNewComment] = useState('');
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const lastTap = useRef<number>(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  const handleLike = () => {
    // Optimistic Update
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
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

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setCommentCount(prev => prev + 1);
    setNewComment('');
    toast({
      title: "Comment Appended",
      description: "Your insight has been synchronized with the vision stream.",
    });
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleShare = (method: string) => {
    toast({
      title: "Vision Distributed",
      description: `Post shared via ${method} protocol.`,
    });
  };

  const displayFounderBadge = isFounder || username === 'bharat_ceo';

  return (
    <article className="glass-card rounded-[2.5rem] overflow-hidden mb-16 animate-fade-in group/card w-full max-w-2xl mx-auto smooth-transition bg-black border-white/5 shadow-2xl hardware-accelerated">
      <div className="flex items-center justify-between p-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar className={cn("w-14 h-14 transition-transform duration-500 group-hover/card:scale-110", displayFounderBadge ? "ring-2 ring-accent" : "ring-1 ring-white/10")}>
              <AvatarImage src={userAvatar} alt={username} />
              <AvatarFallback>{username[0]}</AvatarFallback>
            </Avatar>
            {displayFounderBadge && (
              <div className="absolute -top-1 -right-1 bg-accent rounded-full p-1 founder-glow shadow-xl animate-pulse">
                <Star className="w-3.5 h-3.5 text-black fill-black" />
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <p className="font-black text-[13px] tracking-tight text-white hover:underline cursor-pointer uppercase">
                {username}
              </p>
              {isVerified && <CheckCircle2 className="w-4 h-4 text-primary fill-primary" />}
              {displayFounderBadge && <Star className="w-3 h-3 text-accent fill-accent" />}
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
        {mediaType === 'video' ? (
          <div className="relative w-full h-full group/video" onClick={togglePlay}>
            <video 
              ref={videoRef}
              src={mediaUrl} 
              className="w-full h-full object-cover"
              loop
              muted={isMuted}
              playsInline
              preload="metadata"
              loading="lazy"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover/video:opacity-100 transition-opacity duration-300">
              {isPlaying ? <Pause className="w-16 h-16 text-white/50" /> : <Play className="w-16 h-16 text-white/50" />}
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); setIsMuted(!isMuted); }}
              className="absolute bottom-6 right-6 p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:bg-black/60 transition-all z-10 btn-haptic"
            >
              {isMuted ? <VolumeX className="w-5 h-5 text-white" /> : <Volume2 className="w-5 h-5 text-white" />}
            </button>
          </div>
        ) : (
          <Image 
            src={mediaUrl} 
            alt="Visionary Content" 
            fill
            className="object-cover transition-transform duration-[2s] group-hover/card:scale-105"
            sizes="(max-width: 768px) 100vw, 800px"
            loading="lazy"
            quality={60} // Part 6: Lower quality for ultra-low data speed
          />
        )}
        {showHeartOverlay && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none heart-pop z-20">
            <Heart className="w-32 h-32 text-white fill-white drop-shadow-[0_0_30px_rgba(255,255,255,0.8)]" />
          </div>
        )}
      </div>

      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button onClick={handleLike} className="btn-haptic transition-transform">
              <Heart className={cn("w-9 h-9 transition-all duration-300", isLiked ? "fill-destructive text-destructive scale-110 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]" : "text-white hover:text-destructive")} />
            </button>
            
            <Dialog>
              <DialogTrigger asChild>
                <button className="text-white hover:text-primary transition-all duration-300 transform hover:scale-110 btn-haptic">
                  <MessageCircle className="w-9 h-9" />
                </button>
              </DialogTrigger>
              <DialogContent className="bg-black/95 border-white/10 rounded-[3rem] max-w-lg p-0 overflow-hidden shadow-2xl">
                <DialogHeader className="p-6 border-b border-white/5 bg-secondary/20">
                  <DialogTitle className="text-sm font-black uppercase tracking-widest text-zinc-400">Protocol Discussion</DialogTitle>
                </DialogHeader>
                <div className="h-[400px] overflow-y-auto p-6 space-y-6 no-scrollbar">
                  <div className="flex gap-4">
                    <Avatar className="w-8 h-8 ring-1 ring-white/10">
                      <AvatarImage src={`https://picsum.photos/seed/comm1/100/100`} />
                    </Avatar>
                    <div className="space-y-1">
                      <p className="text-xs font-black uppercase tracking-tight">Visionary_Node_77</p>
                      <p className="text-sm text-zinc-400">The synchronization of the elite registry is impressive. 🌐</p>
                    </div>
                  </div>
                  {commentCount > initialComments && (
                    <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-2">
                      <Avatar className="w-8 h-8 ring-1 ring-white/10">
                        <AvatarImage src={`https://picsum.photos/seed/founder/100/100`} />
                      </Avatar>
                      <div className="space-y-1">
                        <p className="text-xs font-black uppercase tracking-tight">You</p>
                        <p className="text-sm text-primary font-medium">Protocol appended successfully.</p>
                      </div>
                    </div>
                  )}
                </div>
                <form onSubmit={handleAddComment} className="p-6 border-t border-white/5 bg-secondary/10">
                  <div className="flex gap-4">
                    <Input 
                      placeholder="Append to discussion..." 
                      className="bg-white/5 border-none h-12 rounded-2xl"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                    />
                    <Button type="submit" variant="ghost" className="text-primary font-black uppercase text-[10px] tracking-widest btn-haptic">Send</Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger asChild>
                <button className="text-white hover:text-primary transition-all duration-300 transform hover:scale-110 btn-haptic">
                  <Share2 className="w-9 h-9" />
                </button>
              </DialogTrigger>
              <DialogContent className="bg-black/95 border-white/10 rounded-[3rem] max-w-sm p-8 shadow-2xl">
                <DialogHeader className="mb-8">
                  <DialogTitle className="text-xl font-black uppercase tracking-tighter text-center">Distribute Vision</DialogTitle>
                </DialogHeader>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" onClick={() => handleShare('Registry')} className="h-16 rounded-2xl border-white/5 bg-white/5 flex flex-col gap-2 btn-haptic">
                    <UserPlus className="w-5 h-5 text-primary" />
                    <span className="text-[9px] font-black uppercase tracking-widest">Registry</span>
                  </Button>
                  <Button variant="outline" onClick={() => handleShare('Direct')} className="h-16 rounded-2xl border-white/5 bg-white/5 flex flex-col gap-2 btn-haptic">
                    <Send className="w-5 h-5 text-accent" />
                    <span className="text-[9px] font-black uppercase tracking-widest">Direct</span>
                  </Button>
                  <Button variant="outline" onClick={() => handleShare('Link')} className="h-16 rounded-2xl border-white/5 bg-white/5 flex flex-col gap-2 btn-haptic">
                    <LinkIcon className="w-5 h-5 text-emerald-500" />
                    <span className="text-[9px] font-black uppercase tracking-widest">Copy Link</span>
                  </Button>
                  <Button variant="outline" onClick={() => handleShare('External')} className="h-16 rounded-2xl border-white/5 bg-white/5 flex flex-col gap-2 btn-haptic">
                    <Copy className="w-5 h-5 text-zinc-500" />
                    <span className="text-[9px] font-black uppercase tracking-widest">More</span>
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <button className="text-white hover:text-accent transition-all duration-300 transform hover:scale-110 btn-haptic">
            <Bookmark className="w-9 h-9" />
          </button>
        </div>

        <div className="space-y-4">
          <p className="font-black text-[13px] tracking-tight text-zinc-100">
            {likeCount.toLocaleString()} <span className="text-zinc-500 uppercase font-bold text-[9px] ml-1 tracking-[0.2em]">Visions Verified</span>
          </p>
          
          <div className="text-[13px] leading-[1.8] font-medium">
            <span className="font-black mr-3 uppercase tracking-tighter text-primary">{username}</span>
            <span className="text-zinc-300 text-sm">{caption}</span>
          </div>
          
          <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.3em] cursor-pointer hover:text-white transition-colors">
            View Protocol Discussion ({commentCount})
          </p>
        </div>
      </div>
    </article>
  );
}

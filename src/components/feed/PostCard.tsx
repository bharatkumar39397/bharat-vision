
"use client";

import { useState, useRef } from 'react';
import Image from 'next/image';
import { 
  Heart, MessageCircle, Send, Bookmark, MoreHorizontal, CheckCircle2, 
  Star, Play, Pause, Volume2, VolumeX, Share2, Copy, Link as LinkIcon, 
  UserPlus, Pin, ShieldOff, Flag, Reply, Trash2, PinIcon, ShieldCheck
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
  timestamp: string;
  isVerified?: boolean;
  isFounder?: boolean;
  isBusiness?: boolean;
  isPinned?: boolean;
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
  timestamp,
  isVerified = true,
  isFounder = false,
  isBusiness = false,
  isPinned = false
}: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);
  const [comments, setComments] = useState(INITIAL_COMMENTS);
  const [newComment, setNewComment] = useState('');
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const lastTap = useRef<number>(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  const handleLike = () => {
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
    
    const comment = {
      id: Date.now().toString(),
      user: 'Bharat_Founder',
      avatar: 'https://picsum.photos/seed/founder/100/100',
      text: newComment,
      time: 'Just now',
      likes: 0,
      isPinned: false
    };

    setComments([comment, ...comments]);
    setNewComment('');
    setReplyTo(null);
    toast({
      title: replyTo ? "Reply Synchronized" : "Comment Appended",
      description: "Your insight has been recorded in the visionary stream.",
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

  return (
    <article className="glass-card rounded-[3rem] overflow-hidden mb-16 animate-fade-in group/card w-full max-w-2xl mx-auto smooth-transition bg-black border-white/5 shadow-2xl hardware-accelerated">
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
            {isFounder && (
              <div className="absolute -top-1 -right-1 bg-amber-500 rounded-full p-1 founder-glow shadow-xl">
                <Star className="w-3.5 h-3.5 text-black fill-black" />
              </div>
            )}
            {isBusiness && (
              <div className="absolute -top-1 -right-1 bg-zinc-400 rounded-full p-1 business-glow shadow-xl">
                <ShieldCheck className="w-3.5 h-3.5 text-black" />
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <p className="font-black text-[13px] tracking-tight text-white hover:underline cursor-pointer uppercase">
                {username}
              </p>
              {isVerified && !isFounder && !isBusiness && <CheckCircle2 className="w-4 h-4 text-primary fill-primary" />}
              {isFounder && <Star className="w-4 h-4 text-amber-500 fill-amber-500" />}
              {isBusiness && <ShieldCheck className="w-4 h-4 text-zinc-400" />}
              {isPinned && <PinIcon className="w-3 h-3 text-primary rotate-45" />}
            </div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-[0.3em] font-black">{timestamp}</p>
          </div>
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="hover:bg-white/5 rounded-full w-12 h-12 btn-haptic">
              <MoreHorizontal className="w-6 h-6 text-zinc-600" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-black/90 border-white/10 rounded-[2rem] min-w-[200px] p-2 backdrop-blur-3xl">
            <DropdownMenuItem className="gap-3 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-primary focus:text-primary cursor-pointer h-12 rounded-xl">
              <PinIcon className="w-4 h-4" /> Pin Vision
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-3 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-primary focus:text-primary cursor-pointer h-12 rounded-xl">
              <Bookmark className="w-4 h-4" /> Save Node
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
              aria-label={altText}
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover/video:opacity-100 transition-opacity duration-300">
              {isPlaying ? <Pause className="w-16 h-16 text-white/50" /> : <Play className="w-16 h-16 text-white/50" />}
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); setIsMuted(!isMuted); }}
              className="absolute bottom-6 right-6 p-4 rounded-full bg-black/40 backdrop-blur-md border border-white/10 z-10 btn-haptic shadow-2xl"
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
      </div>

      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-10">
            <button onClick={handleLike} className="btn-haptic transition-transform group/btn">
              <Heart className={cn("w-9 h-9 transition-all duration-300", isLiked ? "fill-destructive text-destructive scale-110 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]" : "text-white hover:text-destructive")} />
            </button>
            <Dialog>
              <DialogTrigger asChild>
                <button className="text-white hover:text-primary transition-all duration-300 transform hover:scale-110 btn-haptic">
                  <MessageCircle className="w-9 h-9" />
                </button>
              </DialogTrigger>
              <DialogContent className="bg-black/95 border-white/10 rounded-[3rem] max-w-lg p-0 overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,1)] h-[80vh] flex flex-col">
                <DialogHeader className="p-8 border-b border-white/5 bg-secondary/20 flex flex-row items-center justify-between">
                  <DialogTitle className="text-xs font-black uppercase tracking-[0.5em] text-zinc-500">Registry Discussions</DialogTitle>
                </DialogHeader>
                <div className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar scroll-smooth">
                  {comments.map((comment) => (
                    <div key={comment.id} className="group/comm animate-in fade-in slide-in-from-bottom-2 duration-500">
                      <div className="flex gap-5">
                        <Avatar className="w-10 h-10 ring-1 ring-white/10 shrink-0">
                          <AvatarImage src={comment.avatar} />
                        </Avatar>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <p className="text-xs font-black uppercase tracking-tight text-white">{comment.user}</p>
                              <span className="text-[9px] text-zinc-600 font-bold uppercase">{comment.time}</span>
                            </div>
                          </div>
                          <p className="text-sm text-zinc-300 leading-relaxed">{comment.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
            <button className="text-white hover:text-primary transition-all duration-300 transform hover:scale-110 btn-haptic">
              <Share2 className="w-9 h-9" />
            </button>
          </div>
          <button className="text-white hover:text-accent transition-all duration-300 transform hover:scale-110 btn-haptic">
            <Bookmark className="w-9 h-9" />
          </button>
        </div>

        <div className="space-y-4">
          <p className="font-black text-[13px] tracking-tight text-zinc-100 animate-in zoom-in-95">
            {likeCount.toLocaleString()} <span className="text-zinc-500 uppercase font-bold text-[9px] ml-1 tracking-[0.2em]">Visions Verified</span>
          </p>
          <div className="text-[13px] leading-[1.8] font-medium">
            <span className="font-black mr-3 uppercase tracking-tighter text-primary">{username}</span>
            <span className="text-zinc-300 text-sm leading-relaxed">{caption}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

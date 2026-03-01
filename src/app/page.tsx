"use client";

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Navigation } from '@/components/layout/Navigation';
import { PostCard } from '@/components/feed/PostCard';
import { CreatePostModal } from '@/components/post/CreatePostModal';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { MessageSquareText, Plus, Bell, Star, CheckCircle2, Search, Zap, Crown, TrendingUp, MessageCircle, Mic } from 'lucide-react';
import { cn } from '@/lib/utils';
import { VisionAIAssistant } from '@/components/ai/VisionAIAssistant';

const MOCK_POSTS = [
  {
    id: '1',
    username: 'bharat_ceo',
    userAvatar: 'https://picsum.photos/seed/user1/200/200',
    mediaUrl: 'https://picsum.photos/seed/post1/1200/1500',
    mediaType: 'image' as const,
    caption: 'Building the future of social media with Bharat Vision. Join the elite community. 🚀 #BharatVision #EliteIdentity',
    likes: 12540,
    comments: 48,
    shares: 1200,
    saves: 850,
    timestamp: '2 hours ago',
    isFounder: true,
    isSparkBoosted: false,
    category: 'Tech'
  },
  {
    id: '2',
    username: 'tech_node_01',
    userAvatar: 'https://picsum.photos/seed/user2/200/200',
    mediaUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', 
    mediaType: 'video' as const,
    caption: 'Long-form professional insight on neural architecture synchronization. #FutureTech #Visionary',
    likes: 3420,
    comments: 89,
    shares: 450,
    saves: 300,
    timestamp: '4 hours ago',
    isVerified: true,
    isSparkBoosted: true,
    category: 'Tech'
  },
  {
    id: '3',
    username: 'architecture_elite',
    userAvatar: 'https://picsum.photos/seed/user3/200/200',
    mediaUrl: 'https://picsum.photos/seed/post2/1200/1200',
    mediaType: 'image' as const,
    caption: 'Redefining horizons. Minimalism is the ultimate sophistication. 🏛️ #ModernArchitecture #Design',
    likes: 850,
    comments: 12,
    shares: 10,
    saves: 50,
    timestamp: '5 hours ago',
    category: 'Design'
  },
  {
    id: '4',
    username: 'new_visionary_node',
    userAvatar: 'https://picsum.photos/seed/user4/200/200',
    mediaUrl: 'https://www.w3schools.com/html/movie.mp4',
    mediaType: 'video' as const,
    caption: 'Quick pulse check on the latest visionary assets. #Pulse #VisionStudio',
    likes: 1205,
    comments: 44,
    shares: 200,
    saves: 150,
    timestamp: '12 hours ago',
    isSparkBoosted: true,
    category: 'Media'
  }
];

const SUGGESTED_USERS = [
  { name: 'Bharat Kumar Sah', handle: 'bharat_ceo', avatar: 'https://picsum.photos/seed/founder/100/100', isFounder: true },
  { name: 'Rohan Sharma', handle: 'rohan_s', avatar: 'https://picsum.photos/seed/sug1/100/100', isVerified: true },
  { name: 'Ananya Iyer', handle: 'ananya_i', avatar: 'https://picsum.photos/seed/sug2/100/100', isVerified: true },
];

const STORIES = [
  { id: 'me', name: 'Capture', avatar: 'https://picsum.photos/seed/founder/200/200', isMe: true },
  { id: '1', name: 'EliteNode', avatar: 'https://picsum.photos/seed/s1/200/200', isElite: true },
  { id: '2', name: 'ArchElite', avatar: 'https://picsum.photos/seed/s2/200/200' },
  { id: '3', name: 'Visionary', avatar: 'https://picsum.photos/seed/s3/200/200' },
  { id: '4', name: 'TechHub', avatar: 'https://picsum.photos/seed/s4/200/200' },
  { id: '5', name: 'FutureNode', avatar: 'https://picsum.photos/seed/s5/200/200' },
];

export default function Home() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const userInterests = ['Tech', 'Design']; 

  const algorithmFeed = useMemo(() => {
    return [...MOCK_POSTS].sort((a, b) => {
      const calculateScore = (post: any) => {
        const engagementScore = (post.likes * 1) + (post.comments * 2) + ((post.shares || 0) * 10) + ((post.saves || 0) * 15);
        const sparkMultiplier = post.isSparkBoosted ? 1.2 : 1.0;
        const interestBonus = userInterests.includes(post.category) ? 1.5 : 1.0;
        return engagementScore * sparkMultiplier * interestBonus;
      };
      return calculateScore(b) - calculateScore(a);
    });
  }, [userInterests]);

  return (
    <div className="min-h-screen bg-black text-white flex overflow-x-hidden smooth-transition">
      <Navigation onCreatePost={() => setIsCreateModalOpen(true)} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex flex-col items-center pb-20 md:pb-0">
        <header className="sticky top-0 w-full glass-card border-x-0 border-t-0 border-white/5 h-24 px-6 md:px-12 flex items-center justify-between z-40 bg-black/80 backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <span className="text-3xl font-black tracking-tighter bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent md:hidden">
              VISION
            </span>
            <Link href="/explore" className="hidden md:flex items-center gap-4 bg-white/5 border border-white/5 px-6 py-3 rounded-2xl w-96 group focus-within:border-primary/50 transition-all cursor-pointer">
              <Search className="w-5 h-5 text-zinc-600 group-focus-within:text-primary transition-colors" />
              <span className="text-sm font-bold uppercase tracking-widest text-[10px] text-zinc-500">Query the elite registry...</span>
              <Mic className="w-4 h-4 text-zinc-600 ml-auto" />
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 bg-white/5 border border-white/10 px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
              <TrendingUp className="w-4 h-4" />
              Smart Alg Active
            </div>
            <Link href="/messages">
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-white/5 w-12 h-12 rounded-2xl btn-haptic relative">
                <MessageCircle className="w-7 h-7" />
                <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-primary rounded-full animate-pulse shadow-[0_0_10px_rgba(102,172,255,0.8)]" />
              </Button>
            </Link>
            <Link href="/notifications">
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-white/5 w-12 h-12 rounded-2xl btn-haptic relative">
                <Bell className="w-7 h-7" />
                <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-accent rounded-full animate-pulse shadow-[0_0_10px_rgba(255,215,0,0.8)]" />
              </Button>
            </Link>
          </div>
        </header>

        <div className="w-full max-w-4xl px-4 md:px-8 py-10">
          <div className="flex gap-6 mb-16 overflow-x-auto pb-8 no-scrollbar scroll-smooth hardware-accelerated">
            {STORIES.map((story) => (
              <div 
                key={story.id} 
                className="flex flex-col items-center gap-4 shrink-0 cursor-pointer group btn-haptic"
                onClick={story.isMe ? () => setIsCreateModalOpen(true) : undefined}
              >
                <div className={cn(
                  "w-24 h-24 rounded-[2.2rem] p-[3px] transition-all duration-500 transform group-hover:scale-105",
                  story.isMe ? "bg-zinc-800" : story.isElite ? "bg-gradient-to-tr from-accent to-amber-300" : "bg-gradient-to-tr from-primary to-[#84EDFF]"
                )}>
                  <div className="w-full h-full rounded-[2rem] border-[4px] border-black overflow-hidden relative">
                    <img src={story.avatar} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={story.name} />
                    {story.isMe && (
                      <div className="absolute bottom-1 right-1 bg-primary rounded-full p-1.5 border-[3px] border-black shadow-xl">
                        <Plus className="w-3.5 h-3.5 text-black" />
                      </div>
                    )}
                    {story.isElite && (
                      <div className="absolute -top-1 -right-1 bg-accent rounded-full p-1.5 border-[3px] border-black shadow-xl">
                        <Crown className="w-3 h-3 text-black fill-black" />
                      </div>
                    )}
                  </div>
                </div>
                <span className={cn(
                  "text-[10px] font-black uppercase tracking-[0.3em] transition-colors",
                  story.isMe ? "text-primary" : "text-zinc-500 group-hover:text-white"
                )}>
                  {story.name}
                </span>
              </div>
            ))}
          </div>

          <section className="space-y-4 flex flex-col items-center">
            {algorithmFeed.map(post => (
              <PostCard key={post.id} {...post} />
            ))}
          </section>
        </div>

        <aside className="hidden 2xl:block w-[400px] ml-16 space-y-12 sticky top-28 h-fit p-8">
          <div className="glass-card p-10 rounded-[3rem] border-white/5 shadow-2xl">
            <h3 className="text-xs font-black mb-10 flex items-center gap-4 text-zinc-500 uppercase tracking-[0.5em]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
              Pulse Algorithm
            </h3>
            <div className="space-y-8">
              {SUGGESTED_USERS.map(user => (
                <div key={user.handle} className="flex items-center justify-between group cursor-pointer btn-haptic">
                  <Link href="/profile/me" className="flex items-center gap-5">
                    <div className="relative">
                      <Avatar className={cn("w-14 h-14 transition-all duration-500 group-hover:scale-110", user.isFounder ? "ring-2 ring-amber-500" : "ring-1 ring-white/10")}>
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                      </Avatar>
                      {user.isFounder && (
                        <div className="absolute -top-1 -right-1 bg-amber-500 rounded-full p-1 founder-glow shadow-xl">
                          <Star className="w-3 h-3 text-black fill-black" />
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-black uppercase tracking-tight text-white group-hover:text-primary transition-colors">{user.name}</p>
                        {user.isVerified && <CheckCircle2 className="w-4 h-4 text-[#0095F6] fill-[#0095F6]" />}
                      </div>
                      <p className="text-[10px] text-zinc-600 font-black uppercase tracking-[0.3em] mt-1">@{user.handle}</p>
                    </div>
                  </Link>
                  <Button variant="ghost" size="sm" className="text-primary text-[10px] font-black uppercase tracking-widest hover:bg-primary/10 rounded-xl px-4 h-10 btn-haptic">Sync</Button>
                </div>
              ))}
            </div>
            <Link href="/explore">
              <Button variant="ghost" className="w-full mt-10 text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 hover:text-white hover:bg-white/5 rounded-2xl h-14 border border-white/5 btn-haptic">Registry Pulse</Button>
            </Link>
          </div>
        </aside>
      </main>

      <VisionAIAssistant />
      <CreatePostModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  );
}

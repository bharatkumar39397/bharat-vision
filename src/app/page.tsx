
"use client";

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Navigation } from '@/components/layout/Navigation';
import { PostCard } from '@/components/feed/PostCard';
import { CreatePostModal } from '@/components/post/CreatePostModal';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { 
  MessageSquareText, Plus, Bell, Star, CheckCircle2, Search, Zap, Crown, 
  TrendingUp, MessageCircle, Mic, Gift, Flame, Heart, HeartOff,
  Music, Sparkles, Filter, Palette
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { VisionAIAssistant } from '@/components/ai/VisionAIAssistant';
import { useToast } from '@/hooks/use-toast';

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
    category: 'Tech'
  },
  {
    id: '2',
    username: 'tech_node_01',
    userAvatar: 'https://picsum.photos/seed/user2/200/200',
    mediaUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', 
    mediaType: 'video' as const,
    caption: 'Neural architecture synchronization demo. #FutureTech #Visionary',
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
    id: 'poll_1',
    username: 'architecture_elite',
    userAvatar: 'https://picsum.photos/seed/user3/200/200',
    mediaUrl: 'https://picsum.photos/seed/post2/1200/1200',
    mediaType: 'image' as const,
    caption: 'Which design protocol do you prefer for New Delhi? #ModernArchitecture',
    likes: 850,
    comments: 12,
    timestamp: '5 hours ago',
    isPoll: true,
    category: 'Design'
  }
];

const INTERESTS = [
  { id: 'tech', name: 'Tech', icon: Zap },
  { id: 'design', name: 'Design', icon: Palette },
  { id: 'devotional', name: 'Devotional', icon: Star },
  { id: 'music', name: 'Music', icon: Music },
  { id: 'sports', name: 'Sports', icon: TrendingUp },
  { id: 'business', name: 'Business', icon: Crown },
];

const STORIES = [
  { id: 'me', name: 'Capture', avatar: 'https://picsum.photos/seed/founder/200/200', isMe: true },
  { id: '1', name: 'EliteNode', avatar: 'https://picsum.photos/seed/s1/200/200', isElite: true },
  { id: '2', name: 'ArchElite', avatar: 'https://picsum.photos/seed/s2/200/200' },
  { id: '3', name: 'Visionary', avatar: 'https://picsum.photos/seed/s3/200/200' },
];

export default function Home() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [activeFeed, setActiveFeed] = useState('for-you');
  const [showInterestSelection, setShowInterestSelection] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const hasSeenSplash = sessionStorage.getItem('vision_splash_seen');
    const interestsSet = localStorage.getItem('vision_interests_set');
    
    if (hasSeenSplash && !interestsSet) {
      setTimeout(() => setShowInterestSelection(true), 1500);
    }

    const hasClaimed = sessionStorage.getItem('vision_daily_reward');
    if (hasSeenSplash && !hasClaimed) {
      setTimeout(() => {
        toast({
          title: "Daily Login Protocol Active",
          description: "Received 50 Referral Coins + Top Fan progress. 💎",
          action: <Button variant="outline" size="sm" className="bg-primary/20 text-primary border-primary/20">Claim</Button>
        });
        sessionStorage.setItem('vision_daily_reward', 'true');
      }, 3000);
    }
  }, [toast]);

  const handleInterestComplete = () => {
    if (selectedInterests.length < 2) {
      toast({ variant: 'destructive', title: 'Selection Required', description: 'Please synchronize at least 2 interests.' });
      return;
    }
    localStorage.setItem('vision_interests_set', JSON.stringify(selectedInterests));
    setShowInterestSelection(false);
    toast({ title: 'Algorithm Optimized', description: 'Your feed nodes have been synchronized.' });
  };

  const algorithmFeed = useMemo(() => {
    let base = [...MOCK_POSTS];
    if (activeFeed === 'trending') {
      return base.sort((a, b) => (b.likes + (b.shares || 0)) - (a.likes + (a.shares || 0)));
    }
    if (activeFeed === 'favorites') {
      return base.filter(p => p.isFounder || p.username === 'bharat_ceo');
    }
    return base;
  }, [activeFeed]);

  return (
    <div className="min-h-screen bg-black text-white flex overflow-x-hidden smooth-transition">
      <Navigation onCreatePost={() => setIsCreateModalOpen(true)} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex flex-col items-center pb-20 md:pb-0">
        <header className="sticky top-0 w-full glass-card border-x-0 border-t-0 border-white/5 h-24 px-6 md:px-12 flex items-center justify-between z-40 bg-black/80 backdrop-blur-xl">
          <Tabs value={activeFeed} onValueChange={setActiveFeed} className="w-fit">
            <TabsList className="bg-transparent gap-8 h-full p-0">
              <TabsTrigger value="for-you" className="bg-transparent data-[state=active]:bg-transparent data-[state=active]:text-primary border-none text-[11px] font-black uppercase tracking-[0.3em] transition-all p-0">For You</TabsTrigger>
              <TabsTrigger value="trending" className="bg-transparent data-[state=active]:bg-transparent data-[state=active]:text-primary border-none text-[11px] font-black uppercase tracking-[0.3em] transition-all p-0 flex items-center gap-2">
                <Flame className="w-3.5 h-3.5" /> Trending
              </TabsTrigger>
              <TabsTrigger value="favorites" className="bg-transparent data-[state=active]:bg-transparent data-[state=active]:text-primary border-none text-[11px] font-black uppercase tracking-[0.3em] transition-all p-0 flex items-center gap-2">
                <Heart className="w-3.5 h-3.5" /> Favorites
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 bg-white/5 border border-white/10 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.1)] transition-all hover:bg-white/10 cursor-pointer">
              <Gift className="w-4 h-4 animate-bounce" />
              Claim Daily Coins
            </div>
            <Link href="/messages">
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-white/5 w-12 h-12 rounded-2xl relative">
                <MessageCircle className="w-7 h-7" />
                <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-primary rounded-full animate-pulse" />
              </Button>
            </Link>
          </div>
        </header>

        <div className="w-full max-w-4xl px-4 md:px-8 py-10">
          {/* Stories Node */}
          <div className="flex gap-6 mb-16 overflow-x-auto pb-8 no-scrollbar hardware-accelerated">
            {STORIES.map((story) => (
              <div 
                key={story.id} 
                className="flex flex-col items-center gap-4 shrink-0 cursor-pointer group btn-haptic"
                onClick={story.isMe ? () => setIsCreateModalOpen(true) : undefined}
              >
                <div className={cn(
                  "w-24 h-24 rounded-[2.2rem] p-[3px] transition-all duration-500",
                  story.isMe ? "bg-zinc-800" : story.isElite ? "bg-gradient-to-tr from-accent to-amber-300" : "bg-gradient-to-tr from-primary to-[#84EDFF]"
                )}>
                  <div className="w-full h-full rounded-[2rem] border-[4px] border-black overflow-hidden relative">
                    <img src={story.avatar} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={story.name} />
                    {story.isMe && (
                      <div className="absolute bottom-1 right-1 bg-primary rounded-full p-1.5 border-[3px] border-black shadow-xl">
                        <Plus className="w-3.5 h-3.5 text-black" />
                      </div>
                    )}
                  </div>
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">{story.name}</span>
              </div>
            ))}
          </div>

          {/* Algorithm Feed */}
          <section className="space-y-4 flex flex-col items-center">
            {algorithmFeed.map(post => (
              <PostCard key={post.id} {...post} />
            ))}
          </section>
        </div>
      </main>

      {/* Interest Selection Modal */}
      <Dialog open={showInterestSelection} onOpenChange={setShowInterestSelection}>
         <DialogContent className="bg-black border-white/10 rounded-[3rem] p-10 max-w-xl shadow-[0_0_100px_rgba(0,0,0,1)]">
            <DialogHeader className="text-center space-y-6">
               <div className="w-20 h-20 rounded-[2rem] bg-primary/20 flex items-center justify-center mx-auto vision-shield-glow">
                  <Sparkles className="w-10 h-10 text-primary" />
               </div>
               <DialogTitle className="text-3xl font-black uppercase tracking-tighter">Customize Protocol</DialogTitle>
               <DialogDescription className="text-zinc-500 font-medium uppercase tracking-widest text-[10px]">Select nodes to synchronize your personal visionary stream.</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 mt-10">
               {INTERESTS.map(interest => (
                 <Button 
                    key={interest.id}
                    variant="outline"
                    onClick={() => {
                      setSelectedInterests(prev => 
                        prev.includes(interest.id) ? prev.filter(i => i !== interest.id) : [...prev, interest.id]
                      );
                    }}
                    className={cn(
                      "h-16 rounded-2xl border-white/5 uppercase text-[10px] font-black tracking-widest gap-3 transition-all",
                      selectedInterests.includes(interest.id) ? "bg-primary text-black border-primary" : "bg-white/5 hover:bg-white/10"
                    )}
                 >
                    <interest.icon className="w-4 h-4" /> {interest.name}
                 </Button>
               ))}
            </div>
            <Button 
               onClick={handleInterestComplete}
               className="w-full btn-primary-gradient h-16 rounded-[2rem] mt-10 uppercase font-black tracking-widest text-[11px] shadow-2xl shadow-primary/20"
            >
               Synchronize Node Feed
            </Button>
         </DialogContent>
      </Dialog>

      <VisionAIAssistant />
      <CreatePostModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  );
}

"use client";

import { useState } from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { PostCard } from '@/components/feed/PostCard';
import { CreatePostModal } from '@/components/post/CreatePostModal';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { MessageSquareText, Search, Plus, Bell, Star, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const MOCK_POSTS = [
  {
    id: '1',
    username: 'bharat_ceo',
    userAvatar: 'https://picsum.photos/seed/user1/200/200',
    mediaUrl: 'https://picsum.photos/seed/post1/800/1000',
    caption: 'Building the future of social media with Bharat Vision. Join the elite community. 🚀 #BharatVision #EliteIdentity',
    likes: 12540,
    comments: 48,
    timestamp: '2 hours ago',
    isFounder: true
  },
  {
    id: '2',
    username: 'architecture_elite',
    userAvatar: 'https://picsum.photos/seed/user2/200/200',
    mediaUrl: 'https://picsum.photos/seed/post2/800/800',
    caption: 'Redefining horizons. Minimalism is the ultimate sophistication. 🏛️ #ModernArchitecture #Design',
    likes: 850,
    comments: 12,
    timestamp: '5 hours ago'
  },
  {
    id: '3',
    username: 'tech_visionary',
    userAvatar: 'https://picsum.photos/seed/user3/200/200',
    mediaUrl: 'https://picsum.photos/seed/post3/800/600',
    caption: 'AI neural networks are the new frontier. We are just getting started. 🤖 #FutureTech #Vision',
    likes: 2100,
    comments: 156,
    timestamp: '12 hours ago'
  }
];

const SUGGESTED_USERS = [
  { name: 'Bharat Kumar Sah', handle: 'bharat_ceo', avatar: 'https://picsum.photos/seed/founder/100/100', isFounder: true },
  { name: 'Rohan Sharma', handle: 'rohan_s', avatar: 'https://picsum.photos/seed/sug1/100/100', isVerified: true },
  { name: 'Ananya Iyer', handle: 'ananya_i', avatar: 'https://picsum.photos/seed/sug2/100/100', isVerified: true },
];

export default function Home() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white flex">
      <Navigation onCreatePost={() => setIsCreateModalOpen(true)} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex flex-col items-center">
        {/* Elite Top Header */}
        <header className="sticky top-0 w-full glass-card border-x-0 border-t-0 border-white/5 h-20 px-6 flex items-center justify-between z-40">
          <div className="flex items-center gap-2 md:hidden">
            <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              VISION
            </span>
          </div>
          
          <div className="hidden md:block">
            <h2 className="text-xl font-black tracking-tighter text-white uppercase">Vision Feed</h2>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-white/5">
              <Bell className="w-6 h-6" />
            </Button>
            <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-white/5 relative group">
              <MessageSquareText className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full animate-pulse" />
            </Button>
          </div>
        </header>

        <div className="w-full max-w-xl px-4 py-8">
          {/* Stories Bar */}
          <div className="flex gap-5 mb-12 overflow-x-auto pb-6 no-scrollbar">
            <div className="flex flex-col items-center gap-2 shrink-0 cursor-pointer group">
              <div className="w-20 h-20 rounded-[1.5rem] p-[3px] bg-gradient-to-tr from-primary to-accent group-hover:scale-105 transition-all duration-500 shadow-xl shadow-primary/10">
                <div className="w-full h-full rounded-[1.4rem] border-4 border-black overflow-hidden relative">
                  <img src="https://picsum.photos/seed/founder/200/200" className="w-full h-full object-cover" />
                  <div className="absolute bottom-1 right-1 bg-primary rounded-full p-1 border-2 border-black">
                    <Plus className="w-3 h-3 text-black" />
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-primary">Your Vision</span>
            </div>
            
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="flex flex-col items-center gap-2 shrink-0 cursor-pointer group">
                <div className="w-20 h-20 rounded-[1.5rem] p-[2px] bg-zinc-800 group-hover:bg-primary transition-colors duration-500">
                  <div className="w-full h-full rounded-[1.4rem] border-4 border-black overflow-hidden">
                    <img src={`https://picsum.photos/seed/story${i}/200/200`} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">User_{i}</span>
              </div>
            ))}
          </div>

          <section className="space-y-4">
            {MOCK_POSTS.map(post => (
              <PostCard key={post.id} {...post} />
            ))}
          </section>
        </div>

        <aside className="hidden 2xl:block w-96 ml-12 space-y-10 sticky top-24 h-fit p-6">
          <div className="glass-card p-8 rounded-[2rem]">
            <h3 className="text-xs font-black mb-6 flex items-center gap-3 text-zinc-500 uppercase tracking-[0.3em]">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Visionaries for you
            </h3>
            <div className="space-y-6">
              {SUGGESTED_USERS.map(user => (
                <div key={user.handle} className="flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Avatar className={cn("w-12 h-12", user.isFounder ? "ring-2 ring-amber-500" : "ring-1 ring-white/10")}>
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                      </Avatar>
                      {user.isFounder && (
                        <div className="absolute -top-1 -right-1 bg-amber-500 rounded-full p-1 founder-glow shadow-lg">
                          <Star className="w-3 h-3 text-black fill-black" />
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <p className="text-sm font-black uppercase tracking-tighter text-white">{user.name}</p>
                        {user.isVerified && <CheckCircle2 className="w-3.5 h-3.5 text-[#0095F6] fill-[#0095F6]" />}
                        {user.isFounder && <Star className="w-3 h-3 text-amber-500 fill-amber-500" />}
                      </div>
                      <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">@{user.handle}</p>
                    </div>
                  </div>
                  <Button variant="link" size="sm" className="text-primary text-[10px] font-black uppercase tracking-widest no-underline hover:text-white p-0 h-auto">Connect</Button>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-8 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 hover:text-white hover:bg-white/5 rounded-xl">View Elite Registry</Button>
          </div>

          <div className="px-8 text-[9px] text-zinc-700 flex flex-wrap gap-x-4 gap-y-2 font-bold uppercase tracking-widest">
            <span className="hover:text-zinc-400 cursor-pointer">Protocol</span>
            <span className="hover:text-zinc-400 cursor-pointer">Encryption</span>
            <span className="hover:text-zinc-400 cursor-pointer">Authority</span>
            <span className="hover:text-zinc-400 cursor-pointer">Intelligence</span>
          </div>
          <p className="px-8 text-[9px] text-zinc-800 font-black uppercase tracking-[0.4em]">
            © 2024 BHARAT VISION SYSTEM v1.0
          </p>
        </aside>
      </main>

      <CreatePostModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  );
}
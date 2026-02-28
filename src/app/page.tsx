
"use client";

import { useState } from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { PostCard } from '@/components/feed/PostCard';
import { CreatePostModal } from '@/components/post/CreatePostModal';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plus } from 'lucide-react';

const MOCK_POSTS = [
  {
    id: '1',
    username: 'bharat_ceo',
    userAvatar: 'https://picsum.photos/seed/user1/200/200',
    mediaUrl: 'https://picsum.photos/seed/post1/800/1000',
    caption: 'Building the future of social media with Bharat Vision. Join the elite community. 🚀 #BharatVision #NextGen',
    likes: 1240,
    comments: 48,
    timestamp: '2 hours ago'
  },
  {
    id: '2',
    username: 'architecture_daily',
    userAvatar: 'https://picsum.photos/seed/user2/200/200',
    mediaUrl: 'https://picsum.photos/seed/post2/800/800',
    caption: 'Modern minimalism in the heart of Mumbai. Design is not just what it looks like and feels like. Design is how it works.',
    likes: 850,
    comments: 12,
    timestamp: '5 hours ago'
  },
  {
    id: '3',
    username: 'tech_explorer',
    userAvatar: 'https://picsum.photos/seed/user3/200/200',
    mediaUrl: 'https://picsum.photos/seed/post3/800/600',
    caption: 'AI is changing the world, one line of code at a time. Excited for what is coming next! 🤖💻',
    likes: 2100,
    comments: 156,
    timestamp: '12 hours ago'
  }
];

const SUGGESTED_USERS = [
  { name: 'Rohan Sharma', handle: '@rohan_s', avatar: 'https://picsum.photos/seed/sug1/100/100' },
  { name: 'Ananya Iyer', handle: '@ananya_i', avatar: 'https://picsum.photos/seed/sug2/100/100' },
  { name: 'Vikram Singh', handle: '@vik_singh', avatar: 'https://picsum.photos/seed/sug3/100/100' },
];

export default function Home() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Navigation onCreatePost={() => setIsCreateModalOpen(true)} />
      
      <main className="flex-1 ml-20 xl:ml-64 flex justify-center p-4 xl:p-8">
        <div className="w-full max-w-xl">
          <header className="flex items-center justify-between mb-8 xl:hidden">
             <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Bharat Vision
            </span>
            <Button size="icon" variant="ghost" onClick={() => setIsCreateModalOpen(true)}>
              <Plus className="w-6 h-6" />
            </Button>
          </header>

          <div className="flex gap-4 mb-8 overflow-x-auto pb-4 no-scrollbar">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="flex flex-col items-center gap-1 shrink-0 cursor-pointer group">
                <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-primary to-accent group-hover:scale-105 transition-transform">
                  <div className="w-full h-full rounded-full border-2 border-background overflow-hidden">
                    <img src={`https://picsum.photos/seed/story${i}/200/200`} className="w-full h-full object-cover" />
                  </div>
                </div>
                <span className="text-[10px] text-muted-foreground group-hover:text-foreground transition-colors">User_{i}</span>
              </div>
            ))}
          </div>

          <section className="space-y-8">
            {MOCK_POSTS.map(post => (
              <PostCard key={post.id} {...post} />
            ))}
          </section>
        </div>

        <aside className="hidden 2xl:block w-80 ml-12 space-y-8 sticky top-8 h-fit">
          <div className="glass-card p-6 rounded-2xl shadow-lg">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Suggested for you
            </h3>
            <div className="space-y-4">
              {SUGGESTED_USERS.map(user => (
                <div key={user.handle} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10 border border-primary/10">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>{user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-xs font-bold">{user.name}</p>
                      <p className="text-[10px] text-muted-foreground">{user.handle}</p>
                    </div>
                  </div>
                  <Button variant="link" size="sm" className="text-primary text-xs font-bold no-underline hover:text-accent p-0 h-auto">Follow</Button>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-6 text-xs text-muted-foreground hover:bg-secondary">See All Suggestions</Button>
          </div>

          <div className="px-6 text-[10px] text-muted-foreground flex flex-wrap gap-2 uppercase tracking-tighter">
            <span>About</span>
            <span>Help</span>
            <span>Press</span>
            <span>API</span>
            <span>Jobs</span>
            <span>Privacy</span>
            <span>Terms</span>
          </div>
          <p className="px-6 text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
            © 2024 BHARAT VISION FROM BHARAT KUMAR SAH
          </p>
        </aside>
      </main>

      <CreatePostModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  );
}

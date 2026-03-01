"use client";

import { Navigation } from '@/components/layout/Navigation';
import { Bell, Heart, MessageSquare, UserPlus, Star, CheckCircle2, ChevronRight } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const NOTIFICATIONS = [
  { id: '1', type: 'like', user: 'architecture_elite', content: 'liked your visionary post.', time: '2m', image: 'https://picsum.photos/seed/post2/100/100' },
  { id: '2', type: 'follow', user: 'tech_visionary', content: 'initiated a follow protocol.', time: '15m', isVerified: true },
  { id: '3', type: 'comment', user: 'ananya_i', content: 'commented: "This is the future of the registry!"', time: '1h', isVerified: true },
  { id: '4', type: 'founder', user: 'bharat_ceo', content: 'endorsed your Golden Founder status.', time: '3h', isFounder: true },
  { id: '5', type: 'like', user: 'rohan_s', content: 'liked your story "Vision_4".', time: '5h' },
];

export default function NotificationsPage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white flex">
      <Navigation onCreatePost={() => setIsCreateModalOpen(true)} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex flex-col items-center pb-20 md:pb-0">
        <header className="sticky top-0 w-full glass-card border-x-0 border-t-0 border-white/5 h-24 px-6 md:px-12 flex items-center justify-between z-40">
          <h1 className="text-2xl font-black tracking-tighter uppercase">Activity Stream</h1>
          <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-white/5 w-12 h-12 rounded-2xl">
            <Bell className="w-7 h-7" />
          </Button>
        </header>

        <div className="w-full max-w-2xl px-4 md:px-8 py-10 space-y-2">
          {NOTIFICATIONS.map((notif) => (
            <div key={notif.id} className="glass-card bg-zinc-950/30 border-white/5 p-6 rounded-3xl flex items-center gap-5 group hover:bg-white/5 transition-all cursor-pointer">
              <div className="relative">
                <Avatar className={cn("w-14 h-14", notif.isFounder ? "ring-2 ring-amber-500" : "ring-1 ring-white/10")}>
                  <AvatarImage src={`https://picsum.photos/seed/${notif.user}/100/100`} />
                  <AvatarFallback>{notif.user[0]}</AvatarFallback>
                </Avatar>
                <div className={cn(
                  "absolute -bottom-1 -right-1 p-1.5 rounded-full border-2 border-black",
                  notif.type === 'like' ? "bg-red-500" : 
                  notif.type === 'comment' ? "bg-primary" : 
                  notif.type === 'follow' ? "bg-emerald-500" : "bg-amber-500"
                )}>
                  {notif.type === 'like' && <Heart className="w-3 h-3 text-white fill-white" />}
                  {notif.type === 'comment' && <MessageSquare className="w-3 h-3 text-black fill-black" />}
                  {notif.type === 'follow' && <UserPlus className="w-3 h-3 text-black" />}
                  {notif.type === 'founder' && <Star className="w-3 h-3 text-black fill-black" />}
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-black text-sm uppercase tracking-tighter">{notif.user}</span>
                  {notif.isVerified && <CheckCircle2 className="w-3.5 h-3.5 text-[#0095F6] fill-[#0095F6]" />}
                  {notif.isFounder && <Star className="w-3 h-3 text-amber-500 fill-amber-500" />}
                  <span className="text-sm text-zinc-400 font-medium">{notif.content}</span>
                </div>
                <span className="text-[10px] text-zinc-600 font-black uppercase tracking-widest mt-1 block">{notif.time}</span>
              </div>

              {notif.image ? (
                <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10 grayscale group-hover:grayscale-0 transition-all">
                  <img src={notif.image} className="w-full h-full object-cover" />
                </div>
              ) : (
                <ChevronRight className="w-5 h-5 text-zinc-800 group-hover:text-primary transition-colors" />
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
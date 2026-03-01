
"use client";

import { Navigation } from '@/components/layout/Navigation';
import { Bell, Heart, MessageSquare, UserPlus, Star, CheckCircle2, ChevronRight, Zap, MessageCircle } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const NOTIFICATIONS = [
  { id: '1', type: 'like', user: 'architecture_elite', content: 'liked your visionary post.', time: '2m', image: 'https://picsum.photos/seed/post2/100/100' },
  { id: '2', type: 'message', user: 'Elite Council', content: 'sent an encrypted pulse message.', time: '10m', isNew: true },
  { id: '3', type: 'follow', user: 'tech_visionary', content: 'initiated a follow protocol.', time: '15m', isVerified: true },
  { id: '4', type: 'comment', user: 'ananya_i', content: 'commented: "This is the future of the registry!"', time: '1h', isVerified: true },
  { id: '5', type: 'founder', user: 'bharat_ceo', content: 'endorsed your Golden Founder status.', time: '3h', isFounder: true },
  { id: '6', type: 'like', user: 'rohan_s', content: 'liked your story "Vision_4".', time: '5h' },
];

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-black text-white flex">
      <Navigation onCreatePost={() => {}} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex flex-col items-center pb-20 md:pb-0">
        <header className="sticky top-0 w-full glass-card border-x-0 border-t-0 border-white/5 h-24 px-6 md:px-12 flex items-center justify-between z-40 bg-black/80 backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary fill-primary" />
            </div>
            <h1 className="text-2xl font-black tracking-tighter uppercase">Activity Stream</h1>
          </div>
          <div className="flex items-center gap-4">
             <Link href="/messages">
              <Button variant="ghost" className="rounded-2xl bg-white/5 border border-white/5 h-12 px-6 text-[10px] font-black uppercase tracking-widest gap-2 hover:bg-white/10">
                <MessageCircle className="w-4 h-4" /> Messages
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              </Button>
             </Link>
          </div>
        </header>

        <div className="w-full max-w-2xl px-4 md:px-8 py-10 space-y-4">
          <div className="flex items-center justify-between px-4 mb-6">
            <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500">New Encounters</h2>
            <Button variant="ghost" className="text-[9px] font-black uppercase tracking-widest text-primary hover:bg-primary/10">Clear All</Button>
          </div>

          {NOTIFICATIONS.map((notif) => (
            <div 
              key={notif.id} 
              className={cn(
                "glass-card border-white/5 p-6 rounded-[2.5rem] flex items-center gap-5 group hover:bg-white/5 transition-all cursor-pointer relative",
                notif.isNew ? "bg-primary/5 border-primary/20" : "bg-zinc-950/30"
              )}
            >
              {notif.isNew && (
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-full" />
              )}
              
              <div className="relative">
                <Avatar className={cn("w-14 h-14", notif.isFounder ? "ring-2 ring-amber-500" : "ring-1 ring-white/10")}>
                  <AvatarImage src={`https://picsum.photos/seed/${notif.user}/100/100`} />
                  <AvatarFallback>{notif.user[0]}</AvatarFallback>
                </Avatar>
                <div className={cn(
                  "absolute -bottom-1 -right-1 p-1.5 rounded-full border-2 border-black",
                  notif.type === 'like' ? "bg-red-500" : 
                  notif.type === 'comment' ? "bg-primary" : 
                  notif.type === 'follow' ? "bg-emerald-500" : 
                  notif.type === 'message' ? "bg-accent" : "bg-amber-500"
                )}>
                  {notif.type === 'like' && <Heart className="w-3 h-3 text-white fill-white" />}
                  {notif.type === 'comment' && <MessageSquare className="w-3 h-3 text-black fill-black" />}
                  {notif.type === 'follow' && <UserPlus className="w-3 h-3 text-black" />}
                  {notif.type === 'message' && <MessageCircle className="w-3 h-3 text-black fill-black" />}
                  {notif.type === 'founder' && <Star className="w-3 h-3 text-black fill-black" />}
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-black text-sm uppercase tracking-tighter truncate max-w-[120px]">{notif.user}</span>
                  {notif.isVerified && <CheckCircle2 className="w-3.5 h-3.5 text-[#0095F6] fill-[#0095F6]" />}
                  {notif.isFounder && <Star className="w-3 h-3 text-amber-500 fill-amber-500" />}
                  <span className="text-sm text-zinc-400 font-medium line-clamp-1">{notif.content}</span>
                </div>
                <span className="text-[10px] text-zinc-600 font-black uppercase tracking-widest mt-1 block">{notif.time}</span>
              </div>

              {notif.image ? (
                <div className="w-14 h-14 rounded-2xl overflow-hidden border border-white/10 grayscale group-hover:grayscale-0 transition-all">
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

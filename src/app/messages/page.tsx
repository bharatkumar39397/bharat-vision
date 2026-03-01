"use client";

import { Navigation } from '@/components/layout/Navigation';
import { useState } from 'react';
import { Search, Edit3, Circle, Send, MoreVertical, Image as ImageIcon, Smile } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const CHATS = [
  { id: '1', name: 'Elite Council', lastMsg: 'Protocol verification successful.', time: '2m', active: true, unread: 2 },
  { id: '2', name: 'Visionary Architecture', lastMsg: 'New design node submitted.', time: '1h', active: false },
  { id: '3', name: 'Bharat Kumar Sah', lastMsg: 'The Golden Protocol is live.', time: '3h', active: true, isFounder: true },
  { id: '4', name: 'Node Operator 04', lastMsg: 'Encrypted channel active.', time: '1d', active: false },
];

export default function MessagesPage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedChat, setSelectedChat] = useState(CHATS[0]);

  return (
    <div className="min-h-screen bg-black text-white flex h-screen overflow-hidden">
      <Navigation onCreatePost={() => setIsCreateModalOpen(true)} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex bg-zinc-950">
        {/* Chat List */}
        <div className="w-full md:w-96 border-r border-white/5 flex flex-col glass-card md:glass-card-none bg-black">
          <header className="p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-black tracking-tighter uppercase">Direct Messages</h1>
              <Button variant="ghost" size="icon" className="rounded-2xl bg-white/5 w-12 h-12">
                <Edit3 className="w-6 h-6" />
              </Button>
            </div>
            <div className="relative bg-white/5 rounded-2xl p-4 flex items-center gap-3 border border-white/5 group focus-within:border-primary/50 transition-all">
              <Search className="w-5 h-5 text-zinc-600 group-focus-within:text-primary" />
              <input type="text" placeholder="Search Channels..." className="bg-transparent text-xs w-full focus:outline-none uppercase font-black tracking-widest" />
            </div>
          </header>

          <div className="flex-1 overflow-y-auto no-scrollbar py-4">
            {CHATS.map((chat) => (
              <div 
                key={chat.id} 
                onClick={() => setSelectedChat(chat)}
                className={cn(
                  "p-6 flex items-center gap-4 cursor-pointer transition-all hover:bg-white/5 border-l-4",
                  selectedChat.id === chat.id ? "bg-white/5 border-primary" : "border-transparent"
                )}
              >
                <div className="relative">
                  <Avatar className="w-14 h-14 ring-1 ring-white/10">
                    <AvatarImage src={`https://picsum.photos/seed/chat${chat.id}/100/100`} />
                    <AvatarFallback>{chat.name[0]}</AvatarFallback>
                  </Avatar>
                  {chat.active && (
                    <div className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 rounded-full border-4 border-black shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm font-black uppercase tracking-tight truncate">{chat.name}</p>
                    <span className="text-[10px] text-zinc-600 font-bold">{chat.time}</span>
                  </div>
                  <p className="text-xs text-zinc-500 truncate font-medium">{chat.lastMsg}</p>
                </div>
                {chat.unread && (
                  <div className="w-5 h-5 bg-primary text-black text-[10px] font-black rounded-full flex items-center justify-center animate-pulse">
                    {chat.unread}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="hidden md:flex flex-1 flex-col bg-zinc-950/50">
          <header className="p-6 border-b border-white/5 flex items-center justify-between glass-card border-x-0 border-t-0">
            <div className="flex items-center gap-4">
              <Avatar className="w-12 h-12">
                <AvatarImage src={`https://picsum.photos/seed/chat${selectedChat.id}/100/100`} />
              </Avatar>
              <div>
                <p className="text-sm font-black uppercase tracking-tight">{selectedChat.name}</p>
                <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Active Protocol</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="rounded-2xl bg-white/5 w-12 h-12">
              <MoreVertical className="w-6 h-6" />
            </Button>
          </header>

          <div className="flex-1 p-8 overflow-y-auto space-y-8 no-scrollbar">
            <div className="flex flex-col items-center gap-4 mb-12">
              <Avatar className="w-24 h-24 ring-4 ring-primary/20">
                <AvatarImage src={`https://picsum.photos/seed/chat${selectedChat.id}/100/100`} />
              </Avatar>
              <div className="text-center">
                <h2 className="text-xl font-black uppercase tracking-tight">{selectedChat.name}</h2>
                <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mt-2">Elite Node since 2024</p>
                <Button variant="outline" className="mt-6 rounded-2xl h-12 border-white/5 text-[10px] font-black uppercase tracking-widest">The Registry Profile</Button>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="self-start max-w-[70%] bg-white/5 p-5 rounded-[2rem] rounded-tl-none border border-white/5">
                <p className="text-sm leading-relaxed">The visionary protocol is scaling rapidly. Are your nodes synchronized?</p>
              </div>
              <div className="self-end max-w-[70%] bg-primary text-black p-5 rounded-[2rem] rounded-tr-none font-medium shadow-2xl shadow-primary/20">
                <p className="text-sm leading-relaxed">System synchronization is complete. Golden Founder access confirmed.</p>
              </div>
            </div>
          </div>

          <footer className="p-8 border-t border-white/5 bg-black/40 backdrop-blur-md">
            <div className="bg-white/5 rounded-[2.5rem] border border-white/5 p-3 flex items-center gap-4 group focus-within:border-primary/50 transition-all">
              <Button variant="ghost" size="icon" className="rounded-full w-12 h-12 hover:bg-white/10">
                <ImageIcon className="w-6 h-6 text-zinc-400" />
              </Button>
              <Input 
                placeholder="Append to encrypted stream..." 
                className="bg-transparent border-none h-14 text-sm font-bold uppercase tracking-widest placeholder:text-zinc-700 focus-visible:ring-0" 
              />
              <Button variant="ghost" size="icon" className="rounded-full w-12 h-12 hover:bg-white/10">
                <Smile className="w-6 h-6 text-zinc-400" />
              </Button>
              <Button className="btn-primary-gradient rounded-full w-14 h-14 shadow-xl">
                <Send className="w-6 h-6" />
              </Button>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
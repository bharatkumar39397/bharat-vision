
"use client";

import { Navigation } from '@/components/layout/Navigation';
import { useState, useRef, useEffect } from 'react';
import { 
  Search, Send, MoreVertical, Image as ImageIcon, 
  ArrowLeft, Check, CheckCheck, Phone, Video, Mic, Plus, 
  Paperclip, Loader2, ShieldCheck, Users, Camera, 
  MicOff, VideoOff, PhoneOff, UserMinus, UserPlus, Trash2, X,
  Reply, Forward, Monitor, History, UserPlus2, Volume2, Share2,
  Sparkles, FileText, Download, Trash, Shield, Eye, EyeOff, MessageCircle, Palette, Smile,
  Bot
} from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

const CHATS = [
  { id: '1', name: 'Elite Council', lastMsg: 'Protocol verification successful.', time: '2m', active: true, unread: 2, mood: 'Focused' },
  { id: '2', name: 'Visionary Architecture', lastMsg: 'New design node submitted.', time: '1h', active: false, mood: 'Creative' },
  { id: '3', name: 'Bharat Kumar Sah', lastMsg: 'The Golden Protocol is live.', time: '3h', active: true, isFounder: true, mood: 'Visionary' },
];

const SMART_REPLIES = [
  "Synchronized. 👍",
  "Visionary move! 🚀",
  "Proceed with consensus.",
  "Check the registry node.",
  "Deep dark sync active."
];

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState<any>(CHATS[0]);
  const [newMessage, setNewMessage] = useState('');
  const [mood, setMood] = useState('Visionary');
  const [chatBg, setChatBg] = useState('bg-black');
  const { toast } = useToast();

  const handleSendMessage = (textOverride?: string) => {
    const text = textOverride || newMessage;
    if (!text.trim()) return;
    setNewMessage('');
    toast({ title: "Insight Dispatched", description: "Signal synchronized via vision shield." });
  };

  return (
    <div className="min-h-screen bg-black text-white flex h-screen overflow-hidden">
      <Navigation onCreatePost={() => {}} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex bg-black relative h-full hardware-accelerated">
        {/* Chats Sidebar */}
        <div className="w-full md:w-96 border-r border-white/5 flex flex-col bg-black">
          <header className="p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-black tracking-tighter uppercase">Messenger</h1>
              <div className="flex gap-2">
                 <Dialog>
                    <DialogTrigger asChild>
                       <Button variant="ghost" size="icon" className="rounded-2xl bg-white/5 w-12 h-12 hover:bg-white/10"><Smile className="w-6 h-6 text-zinc-500" /></Button>
                    </DialogTrigger>
                    <DialogContent className="bg-black border-white/10 rounded-[3rem] p-8 max-w-xs shadow-2xl">
                       <DialogHeader><DialogTitle className="text-lg font-black uppercase text-center">Identity Mood</DialogTitle></DialogHeader>
                       <div className="grid grid-cols-2 gap-4 mt-6">
                          {['Visionary', 'Busy', 'Focused', 'Creative'].map(m => (
                            <Button key={m} onClick={() => { setMood(m); toast({ title: "Mood Synced", description: `You are now ${m}.` }); }} variant="outline" className={cn("h-12 rounded-xl text-[10px] font-black uppercase border-white/5 transition-all", mood === m ? "bg-primary text-black border-primary" : "hover:bg-white/5")}>{m}</Button>
                          ))}
                       </div>
                    </DialogContent>
                 </Dialog>
              </div>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl flex items-center gap-3 border border-white/5 focus-within:border-primary/30 transition-all">
              <Search className="w-5 h-5 text-zinc-600" />
              <input type="text" placeholder="Query Registry..." className="bg-transparent text-[10px] w-full outline-none uppercase font-black tracking-widest placeholder:text-zinc-700" />
            </div>
          </header>

          <div className="flex-1 overflow-y-auto no-scrollbar">
            {CHATS.map((chat) => (
              <div key={chat.id} onClick={() => setSelectedChat(chat)} className={cn("p-6 flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-all border-l-4", selectedChat?.id === chat.id ? "bg-white/5 border-primary" : "border-transparent")}>
                <div className="relative">
                  <Avatar className="w-14 h-14 ring-1 ring-white/10"><AvatarImage src={`https://picsum.photos/seed/chat${chat.id}/100/100`} /></Avatar>
                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 rounded-full border-4 border-black" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm font-black uppercase tracking-tight truncate">{chat.name}</p>
                    <span className="text-[9px] text-zinc-600 font-black uppercase">{chat.time}</span>
                  </div>
                  <p className="text-[10px] text-primary uppercase font-black">{chat.mood}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className={cn("flex flex-1 flex-col transition-all", chatBg)}>
          {selectedChat ? (
            <>
              <header className="p-6 border-b border-white/5 flex items-center justify-between bg-black/50 backdrop-blur-3xl">
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12 ring-2 ring-white/5"><AvatarImage src={`https://picsum.photos/seed/chat${selectedChat.id}/100/100`} /></Avatar>
                  <div>
                    <div className="flex items-center gap-1.5">
                       <p className="text-sm font-black uppercase tracking-tight">{selectedChat.name}</p>
                       <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <p className="text-[9px] text-primary font-black uppercase tracking-widest">{selectedChat.mood}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Button onClick={() => { setChatBg(prev => prev === 'bg-black' ? 'bg-zinc-900' : 'bg-black'); toast({ title: "Skin Synced", description: "Discussion background node updated." }); }} variant="ghost" size="icon" className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10"><Palette className="w-5 h-5 text-zinc-400" /></Button>
                  <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10"><Phone className="w-5 h-5 text-zinc-400" /></Button>
                  <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10"><Video className="w-5 h-5 text-zinc-400" /></Button>
                </div>
              </header>

              <div className="flex-1 p-8 overflow-y-auto space-y-8 no-scrollbar flex flex-col justify-end">
                 <div className="flex flex-col items-center gap-4 mb-8">
                    <ShieldCheck className="w-8 h-8 text-primary vision-shield-glow" />
                    <span className="text-[9px] font-black uppercase tracking-[0.4em] text-zinc-700">RSA-4096 Secure Node</span>
                 </div>
                 <div className="bg-primary text-black p-6 rounded-[2.5rem] rounded-tr-none self-end max-w-[75%] font-bold text-sm shadow-xl">
                    Sovereign communication channel established. Awaiting consensus.
                 </div>
              </div>

              <footer className="p-8 bg-black/80 backdrop-blur-xl border-t border-white/5 space-y-6">
                {/* AI Smart Replies */}
                <ScrollArea className="w-full whitespace-nowrap">
                   <div className="flex gap-3 pb-2 px-1">
                      <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                         <Bot className="w-4 h-4 text-primary" />
                      </div>
                      {SMART_REPLIES.map((reply, i) => (
                        <Button 
                          key={i} 
                          onClick={() => handleSendMessage(reply)}
                          variant="ghost" 
                          className="h-9 rounded-xl bg-white/5 border border-white/5 text-[9px] font-black uppercase tracking-widest px-6 hover:bg-primary hover:text-black transition-all"
                        >
                          {reply}
                        </Button>
                      ))}
                   </div>
                   <ScrollBar orientation="horizontal" />
                </ScrollArea>

                <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="bg-white/5 rounded-[3rem] p-3 flex items-center gap-4 border border-white/5 focus-within:border-primary/30 transition-all">
                  <Button type="button" variant="ghost" className="h-12 w-12 rounded-full bg-white/5 hover:bg-white/10"><Plus className="w-6 h-6" /></Button>
                  <Input value={newMessage} onChange={(e) => setNewMessage(e.target.value)} placeholder="Append Insight..." className="bg-transparent border-none h-14 text-sm font-bold tracking-widest focus-visible:ring-0 placeholder:text-zinc-700" />
                  <Button type="submit" className="btn-primary-gradient rounded-full w-14 h-14 shadow-xl shadow-primary/20 hover:scale-105 transition-transform"><Send className="w-6 h-6" /></Button>
                </form>
              </footer>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center space-y-8">
              <div className="w-24 h-24 rounded-[2.5rem] bg-white/5 flex items-center justify-center">
                 <MessageCircle className="w-12 h-12 text-zinc-800" />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tighter">Registry Messenger</h3>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

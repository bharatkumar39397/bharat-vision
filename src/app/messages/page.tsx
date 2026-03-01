"use client";

import { Navigation } from '@/components/layout/Navigation';
import { useState, useRef, useEffect } from 'react';
import { Search, Edit3, Send, MoreVertical, Image as ImageIcon, Smile, ArrowLeft } from 'lucide-react';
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

const INITIAL_MESSAGES = [
  { id: 1, sender: 'other', text: 'The visionary protocol is scaling rapidly. Are your nodes synchronized?', time: '09:41' },
  { id: 2, sender: 'me', text: 'System synchronization is complete. Golden Founder access confirmed.', time: '09:42' },
];

export default function MessagesPage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedChat, setSelectedChat] = useState(CHATS[0]);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [newMessage, setNewMessage] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msg = {
      id: Date.now(),
      sender: 'me',
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
    };

    setMessages([...messages, msg]);
    setNewMessage('');

    // Simulate elite response
    setTimeout(() => {
      const response = {
        id: Date.now() + 1,
        sender: 'other',
        text: 'Node response acknowledged. Data stream encrypted.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
      };
      setMessages(prev => [...prev, response]);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black text-white flex h-screen overflow-hidden">
      <Navigation onCreatePost={() => setIsCreateModalOpen(true)} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex bg-zinc-950 relative">
        {/* Chat List */}
        <div className={cn(
          "w-full md:w-96 border-r border-white/5 flex flex-col bg-black transition-all duration-300",
          selectedChat && "hidden md:flex"
        )}>
          <header className="p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-black tracking-tighter uppercase">Messages</h1>
              <Button variant="ghost" size="icon" className="rounded-2xl bg-white/5 w-12 h-12 hover:bg-white/10">
                <Edit3 className="w-6 h-6" />
              </Button>
            </div>
            <div className="relative bg-white/5 rounded-2xl p-4 flex items-center gap-3 border border-white/5 group focus-within:border-primary/50 transition-all">
              <Search className="w-5 h-5 text-zinc-600 group-focus-within:text-primary" />
              <input type="text" placeholder="Search Channels..." className="bg-transparent text-[10px] w-full focus:outline-none uppercase font-black tracking-widest placeholder:text-zinc-700" />
            </div>
          </header>

          <div className="flex-1 overflow-y-auto no-scrollbar py-2">
            {CHATS.map((chat) => (
              <div 
                key={chat.id} 
                onClick={() => setSelectedChat(chat)}
                className={cn(
                  "p-6 flex items-center gap-4 cursor-pointer transition-all hover:bg-white/5 border-l-4",
                  selectedChat?.id === chat.id ? "bg-white/5 border-primary" : "border-transparent"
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
                    <span className="text-[9px] text-zinc-600 font-black uppercase">{chat.time}</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 truncate font-bold">{chat.lastMsg}</p>
                </div>
                {chat.unread && (
                  <div className="w-5 h-5 bg-primary text-black text-[10px] font-black rounded-full flex items-center justify-center">
                    {chat.unread}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className={cn(
          "flex flex-1 flex-col bg-zinc-950/50 transition-all duration-300",
          !selectedChat && "hidden md:flex"
        )}>
          {selectedChat ? (
            <>
              <header className="p-6 border-b border-white/5 flex items-center justify-between glass-card border-x-0 border-t-0 backdrop-blur-3xl">
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="icon" className="md:hidden rounded-full" onClick={() => (setSelectedChat as any)(null)}>
                    <ArrowLeft className="w-6 h-6" />
                  </Button>
                  <div className="relative">
                    <Avatar className="w-12 h-12 ring-2 ring-white/5">
                      <AvatarImage src={`https://picsum.photos/seed/chat${selectedChat.id}/100/100`} />
                    </Avatar>
                    {selectedChat.active && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-black" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-black uppercase tracking-tight">{selectedChat.name}</p>
                    <p className="text-[9px] text-emerald-500 font-black uppercase tracking-widest animate-pulse">Node Online</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="rounded-2xl bg-white/5 w-12 h-12">
                  <MoreVertical className="w-6 h-6" />
                </Button>
              </header>

              <div 
                ref={scrollRef}
                className="flex-1 p-8 overflow-y-auto space-y-6 no-scrollbar bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"
              >
                <div className="flex flex-col items-center gap-4 mb-12">
                  <Avatar className="w-24 h-24 ring-4 ring-primary/20 transition-transform hover:scale-105 duration-500">
                    <AvatarImage src={`https://picsum.photos/seed/chat${selectedChat.id}/100/100`} />
                  </Avatar>
                  <div className="text-center">
                    <h2 className="text-xl font-black uppercase tracking-tight">{selectedChat.name}</h2>
                    <p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest mt-2">Elite Node Verified Node-ID: 7722</p>
                    <Button variant="outline" className="mt-6 rounded-2xl h-10 border-white/5 text-[10px] font-black uppercase tracking-widest hover:bg-white/5">View Registry Profile</Button>
                  </div>
                </div>

                {messages.map((msg) => (
                  <div 
                    key={msg.id} 
                    className={cn(
                      "flex flex-col max-w-[80%] animate-in fade-in slide-in-from-bottom-2 duration-300",
                      msg.sender === 'me' ? "self-end items-end" : "self-start items-start"
                    )}
                  >
                    <div className={cn(
                      "p-5 rounded-[2.5rem] text-sm leading-relaxed shadow-xl",
                      msg.sender === 'me' 
                        ? "bg-primary text-black rounded-tr-none font-bold shadow-primary/10" 
                        : "bg-white/5 text-white rounded-tl-none border border-white/5 backdrop-blur-md"
                    )}>
                      <p>{msg.text}</p>
                    </div>
                    <span className="text-[9px] text-zinc-600 font-black mt-2 px-2">{msg.time}</span>
                  </div>
                ))}
              </div>

              <footer className="p-8 border-t border-white/5 bg-black/40 backdrop-blur-md">
                <form onSubmit={handleSendMessage} className="bg-white/5 rounded-[2.5rem] border border-white/5 p-3 flex items-center gap-4 group focus-within:border-primary/50 transition-all">
                  <Button type="button" variant="ghost" size="icon" className="rounded-full w-12 h-12 hover:bg-white/10">
                    <ImageIcon className="w-6 h-6 text-zinc-500" />
                  </Button>
                  <Input 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Append to encrypted stream..." 
                    className="bg-transparent border-none h-14 text-sm font-bold uppercase tracking-widest placeholder:text-zinc-800 focus-visible:ring-0" 
                  />
                  <Button type="button" variant="ghost" size="icon" className="rounded-full w-12 h-12 hover:bg-white/10">
                    <Smile className="w-6 h-6 text-zinc-500" />
                  </Button>
                  <Button type="submit" disabled={!newMessage.trim()} className="btn-primary-gradient rounded-full w-14 h-14 shadow-2xl shadow-primary/20 transition-all active:scale-90">
                    <Send className="w-6 h-6" />
                  </Button>
                </form>
              </footer>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-8">
              <div className="w-32 h-32 rounded-[3rem] bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center animate-pulse">
                <Send className="w-14 h-14 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-black uppercase tracking-tighter">Encrypted Messaging Gateway</h3>
                <p className="text-sm text-zinc-500 font-medium mt-3 max-w-sm mx-auto">Select an authorized node from the global registry to initiate a secure visionary stream.</p>
              </div>
              <Button className="btn-primary-gradient rounded-full h-14 px-10 uppercase text-xs font-black tracking-widest">Open Registry</Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
"use client";

import { Navigation } from '@/components/layout/Navigation';
import { useState, useRef, useEffect } from 'react';
import { Search, Edit3, Send, MoreVertical, Image as ImageIcon, Smile, ArrowLeft, Check, CheckCheck } from 'lucide-react';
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
  { id: 1, sender: 'other', text: 'The visionary protocol is scaling rapidly. Are your nodes synchronized?', time: '09:41', status: 'read' },
  { id: 2, sender: 'me', text: 'System synchronization is complete. Golden Founder access confirmed.', time: '09:42', status: 'read' },
];

export default function MessagesPage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedChat, setSelectedChat] = useState(CHATS[0]);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msg = {
      id: Date.now(),
      sender: 'me',
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
      status: 'sent'
    };

    setMessages([...messages, msg]);
    setNewMessage('');

    // Simulate elite response with typing state
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const response = {
          id: Date.now() + 1,
          sender: 'other',
          text: 'Node response acknowledged. Data stream encrypted.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
          status: 'read'
        };
        setMessages(prev => {
          const updated = [...prev];
          const lastMe = updated.findLast(m => m.sender === 'me');
          if (lastMe) lastMe.status = 'read';
          return [...updated, response];
        });
      }, 2000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-black text-white flex h-screen overflow-hidden">
      <Navigation onCreatePost={() => setIsCreateModalOpen(true)} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex bg-black relative">
        {/* Chat List */}
        <div className={cn(
          "w-full md:w-96 border-r border-white/5 flex flex-col bg-black transition-all duration-300",
          selectedChat && "hidden md:flex"
        )}>
          <header className="p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-black tracking-tighter uppercase">Messages</h1>
              <Button variant="ghost" size="icon" className="rounded-2xl bg-white/5 w-12 h-12">
                <Edit3 className="w-6 h-6" />
              </Button>
            </div>
            <div className="relative bg-white/5 rounded-2xl p-4 flex items-center gap-3 border border-white/5">
              <Search className="w-5 h-5 text-zinc-600" />
              <input type="text" placeholder="Search Channels..." className="bg-transparent text-[10px] w-full focus:outline-none uppercase font-black tracking-widest" />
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
                    <div className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 rounded-full border-4 border-black" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm font-black uppercase tracking-tight truncate">{chat.name}</p>
                    <span className="text-[9px] text-zinc-600 font-black uppercase">{chat.time}</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 truncate font-bold">{chat.lastMsg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className={cn(
          "flex flex-1 flex-col bg-black transition-all duration-300",
          !selectedChat && "hidden md:flex"
        )}>
          {selectedChat ? (
            <>
              <header className="p-6 border-b border-white/5 flex items-center justify-between bg-black/50 backdrop-blur-3xl">
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="icon" className="md:hidden" onClick={() => (setSelectedChat as any)(null)}>
                    <ArrowLeft className="w-6 h-6" />
                  </Button>
                  <Avatar className="w-12 h-12 ring-2 ring-white/5">
                    <AvatarImage src={`https://picsum.photos/seed/chat${selectedChat.id}/100/100`} />
                  </Avatar>
                  <div>
                    <p className="text-sm font-black uppercase tracking-tight">{selectedChat.name}</p>
                    <p className="text-[9px] text-emerald-500 font-black uppercase tracking-widest">Node Online</p>
                  </div>
                </div>
                <MoreVertical className="w-6 h-6 text-zinc-600 cursor-pointer" />
              </header>

              <div 
                ref={scrollRef}
                className="flex-1 p-8 overflow-y-auto space-y-6 no-scrollbar"
              >
                {messages.map((msg) => (
                  <div 
                    key={msg.id} 
                    className={cn(
                      "flex flex-col max-w-[80%] animate-in fade-in slide-in-from-bottom-2",
                      msg.sender === 'me' ? "self-end items-end" : "self-start items-start"
                    )}
                  >
                    <div className={cn(
                      "p-5 rounded-[2.5rem] text-sm leading-relaxed",
                      msg.sender === 'me' 
                        ? "bg-primary text-black rounded-tr-none font-bold" 
                        : "bg-white/5 text-white rounded-tl-none border border-white/5"
                    )}>
                      <p>{msg.text}</p>
                    </div>
                    <div className="flex items-center gap-2 mt-2 px-2">
                      <span className="text-[9px] text-zinc-600 font-black">{msg.time}</span>
                      {msg.sender === 'me' && (
                        msg.status === 'read' ? <CheckCheck className="w-3 h-3 text-primary" /> : <Check className="w-3 h-3 text-zinc-600" />
                      )}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="self-start items-start animate-pulse">
                    <div className="bg-white/5 p-4 rounded-full flex gap-1">
                      <div className="w-1 h-1 bg-zinc-500 rounded-full animate-bounce" />
                      <div className="w-1 h-1 bg-zinc-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1 h-1 bg-zinc-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
              </div>

              <footer className="p-8 border-t border-white/5">
                <form onSubmit={handleSendMessage} className="bg-white/5 rounded-[2.5rem] p-3 flex items-center gap-4 border border-white/5 group focus-within:border-primary/50 transition-all">
                  <ImageIcon className="w-6 h-6 text-zinc-500 ml-3" />
                  <Input 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Append to stream..." 
                    className="bg-transparent border-none h-14 text-sm font-bold tracking-widest focus-visible:ring-0" 
                  />
                  <Button type="submit" disabled={!newMessage.trim()} className="btn-primary-gradient rounded-full w-14 h-14">
                    <Send className="w-6 h-6" />
                  </Button>
                </form>
              </footer>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-8">
              <Send className="w-14 h-14 text-zinc-800" />
              <h3 className="text-2xl font-black uppercase tracking-tighter">Gateway Idle</h3>
              <p className="text-sm text-zinc-600 font-medium">Select a node from the registry to initiate a secure stream.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

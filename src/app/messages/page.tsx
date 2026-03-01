
"use client";

import { Navigation } from '@/components/layout/Navigation';
import { useState, useRef, useEffect } from 'react';
import { 
  Search, Send, MoreVertical, Image as ImageIcon, 
  ArrowLeft, Check, CheckCheck, Phone, Video, Mic, Plus, 
  Paperclip, Loader2, ShieldCheck, Users, Camera, 
  MicOff, VideoOff, PhoneOff, UserMinus, UserPlus, Trash2, X,
  Reply, Forward, Monitor, History, UserPlus2, Volume2, Share2,
  Sparkles, FileText, Download, Trash, Shield, Eye, EyeOff, MessageCircle
} from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

const CHATS = [
  { id: '1', name: 'Elite Council', lastMsg: 'Protocol verification successful.', time: '2m', active: true, unread: 2, isGroup: true },
  { id: '2', name: 'Visionary Architecture', lastMsg: 'New design node submitted.', time: '1h', active: false },
  { id: '3', name: 'Bharat Kumar Sah', lastMsg: 'The Golden Protocol is live.', time: '3h', active: true, isFounder: true },
  { id: '4', name: 'Node Operator 04', lastMsg: 'Encrypted channel active.', time: '1d', active: false },
];

const INITIAL_MESSAGES = [
  { id: 1, sender: 'other', text: 'The visionary protocol is scaling rapidly. Are your nodes synchronized?', time: '09:41', status: 'read', reactions: ['🔥'] },
  { id: 2, sender: 'me', text: 'System synchronization is complete. Golden Founder access confirmed.', time: '09:42', status: 'read', reactions: [] },
  { id: 3, sender: 'other', text: '🎤 Voice Insight (0:12)', time: '09:45', status: 'read', isVoice: true, reactions: [] },
];

const AI_SUGGESTIONS = [
  "Acknowledged.",
  "Let's sync.",
  "Registry updated.",
  "Access granted.",
  "Node active."
];

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState<any>(CHATS[0]);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [callType, setCallType] = useState<'voice' | 'video' | null>(null);
  const [callStatus, setCallStatus] = useState<'connecting' | 'ringing' | 'active'>('connecting');
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [replyTo, setReplyTo] = useState<any>(null);
  const [stealthActive, setStealthActive] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = (e?: React.FormEvent, textOverride?: string) => {
    if (e) e.preventDefault();
    const text = textOverride || newMessage;
    if (!text.trim()) return;

    const msg = {
      id: Date.now(),
      sender: 'me',
      text: text,
      replyTo: replyTo ? { text: replyTo.text, sender: replyTo.sender } : null,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
      status: 'sent',
      reactions: []
    };

    setMessages([...messages, msg]);
    setNewMessage('');
    setReplyTo(null);

    // Part 18: Double-Tick Protocol Simulation
    setTimeout(() => {
      // Step 2: Delivered (Double Gray)
      setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, status: 'delivered' } : m));
      
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        // Step 3: Read (Blue Glow) - Only if recipient doesn't have stealth vision
        setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, status: stealthActive ? 'delivered' : 'read' } : m));
        
        const response = {
          id: Date.now() + 1,
          sender: 'other',
          text: 'Node response acknowledged. Data stream encrypted.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
          status: 'read',
          reactions: []
        };
        setMessages(prev => [...prev, response]);
      }, 2500);
    }, 800);
  };

  const toggleReaction = (msgId: number) => {
    setMessages(prev => prev.map(m => {
      if (m.id === msgId) {
        const hasReaction = m.reactions.includes('❤️');
        return {
          ...m,
          reactions: hasReaction ? m.reactions.filter(r => r !== '❤️') : [...m.reactions, '❤️']
        };
      }
      return m;
    }));
  };

  const initiateCall = (type: 'voice' | 'video') => {
    setCallType(type);
    setCallStatus('connecting');
    setIsMuted(false);
    setIsCameraOff(false);
    setIsScreenSharing(false);
    
    setTimeout(() => setCallStatus('ringing'), 2000);
    setTimeout(() => setCallStatus('active'), 4000);
  };

  const endCall = () => {
    setCallType(null);
    toast({ title: "Call Terminated", description: "Secure stream closed safely." });
  };

  const togglePlaybackSpeed = () => {
    setPlaybackSpeed(prev => prev === 1 ? 1.5 : prev === 1.5 ? 2 : 1);
  };

  const handleForwardMessage = (msg: any) => {
    toast({ title: "Forwarded", description: `Insight forwarded to registry.` });
  };

  return (
    <div className="min-h-screen bg-black text-white flex h-screen overflow-hidden">
      <Navigation onCreatePost={() => {}} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex bg-black relative h-full hardware-accelerated">
        {/* Chat List */}
        <div className={cn(
          "w-full md:w-96 border-r border-white/5 flex flex-col bg-black transition-all duration-300",
          selectedChat && "hidden md:flex"
        )}>
          <header className="p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-black tracking-tighter uppercase">Messenger</h1>
              <div className="flex gap-2">
                <Button 
                  onClick={() => {
                    setStealthActive(!stealthActive);
                    toast({ title: !stealthActive ? "Stealth Protocol ON" : "Stealth Protocol OFF", description: !stealthActive ? "Read receipts & status cloaked." : "Standard tracking enabled." });
                  }}
                  variant="ghost" 
                  size="icon" 
                  className={cn("rounded-2xl w-12 h-12 transition-all", stealthActive ? "bg-primary/20 text-primary border border-primary/30" : "bg-white/5")}
                >
                  {stealthActive ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6 text-zinc-600" />}
                </Button>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-2xl bg-white/5 w-12 h-12 hover:bg-white/10">
                      <History className="w-6 h-6 text-zinc-500" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-black border-white/10 rounded-[3rem] p-8 max-w-sm shadow-2xl">
                    <DialogHeader>
                      <DialogTitle className="text-xl font-black uppercase tracking-tighter">Stream History</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 mt-6">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                           <div className="flex items-center gap-3">
                              <Avatar className="h-10 w-10"><AvatarImage src={`https://picsum.photos/seed/${i}/40`} /></Avatar>
                              <div>
                                <p className="text-xs font-black uppercase">Vision Node {i}</p>
                                <p className="text-[9px] text-zinc-500 uppercase">Incoming • {i}h ago</p>
                              </div>
                           </div>
                           <Phone className="w-4 h-4 text-primary" />
                        </div>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            <div className="relative bg-white/5 rounded-2xl p-4 flex items-center gap-3 border border-white/5 group focus-within:border-primary/50 transition-all">
              <Search className="w-5 h-5 text-zinc-600 group-focus-within:text-primary transition-colors" />
              <input type="text" placeholder="Query Registry..." className="bg-transparent text-[10px] w-full focus:outline-none uppercase font-black tracking-widest placeholder:text-zinc-700" />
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
                  </Avatar>
                  {(chat.active && !stealthActive) && <div className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 rounded-full border-4 border-black" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm font-black uppercase tracking-tight truncate">{chat.name}</p>
                    <span className="text-[9px] text-zinc-600 font-black uppercase">{chat.time}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-[11px] text-zinc-500 truncate font-bold">{chat.lastMsg}</p>
                    {chat.unread && <span className="bg-primary text-black text-[9px] font-black px-1.5 py-0.5 rounded-full">{chat.unread}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className={cn(
          "flex flex-1 flex-col bg-black transition-all duration-300 relative",
          !selectedChat && "hidden md:flex"
        )}>
          {selectedChat ? (
            <>
              <header className="p-6 border-b border-white/5 flex items-center justify-between bg-black/50 backdrop-blur-3xl sticky top-0 z-20">
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSelectedChat(null)}>
                    <ArrowLeft className="w-6 h-6" />
                  </Button>
                  <Link href="/profile/me">
                    <Avatar className="w-12 h-12 ring-2 ring-white/5">
                      <AvatarImage src={`https://picsum.photos/seed/chat${selectedChat.id}/100/100`} />
                    </Avatar>
                  </Link>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-black uppercase tracking-tight">{selectedChat.name}</p>
                      {selectedChat.isGroup && <Users className="w-3 h-3 text-zinc-500" />}
                    </div>
                    <div className="flex items-center gap-2">
                       <ShieldCheck className="w-3 h-3 text-primary vision-shield-glow" />
                       <p className="text-[9px] text-emerald-500 font-black uppercase tracking-widest">RSA-4096 Secure</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10" onClick={() => initiateCall('voice')}>
                    <Phone className="w-5 h-5 text-zinc-400" />
                  </Button>
                  <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10" onClick={() => initiateCall('video')}>
                    <Video className="w-5 h-5 text-zinc-400" />
                  </Button>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl">
                        <MoreVertical className="w-6 h-6 text-zinc-600" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-black border-white/10 rounded-[3rem] p-4 max-w-[220px]">
                       <div className="flex flex-col gap-2">
                          <Button variant="ghost" className="justify-start gap-3 h-12 text-xs font-black uppercase tracking-widest hover:text-primary hover:bg-white/5 rounded-2xl">
                            <Trash2 className="w-4 h-4" /> Clear Discussion
                          </Button>
                          <Button variant="ghost" className="justify-start gap-3 h-12 text-xs font-black uppercase tracking-widest hover:text-red-500 hover:bg-red-500/10 rounded-2xl">
                            <UserMinus className="w-4 h-4" /> Restrict Node
                          </Button>
                       </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </header>

              <div ref={scrollRef} className="flex-1 p-8 overflow-y-auto space-y-8 no-scrollbar scroll-smooth hardware-accelerated">
                <div className="flex flex-col items-center justify-center gap-4 mb-12 py-8">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5 vision-shield-glow">
                    <ShieldCheck className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-[0.4em] text-zinc-700 bg-white/5 px-6 py-2 rounded-full border border-white/5">
                    RSA-4096 End-to-End Encryption
                  </span>
                </div>

                {messages.map((msg) => (
                  <div 
                    key={msg.id} 
                    onDoubleClick={() => toggleReaction(msg.id)}
                    className={cn("flex flex-col max-w-[75%] animate-in fade-in slide-in-from-bottom-2", msg.sender === 'me' ? "self-end items-end" : "self-start items-start")}
                  >
                    <div className={cn(
                      "p-6 rounded-[2.5rem] text-sm leading-relaxed shadow-xl relative group transition-all",
                      msg.sender === 'me' ? "bg-primary text-black rounded-tr-none font-bold" : "bg-white/5 text-white rounded-tl-none border border-white/5"
                    )}>
                      {msg.replyTo && (
                        <div className="bg-black/10 p-3 rounded-2xl mb-3 border-l-4 border-black/20 opacity-60">
                           <p className="text-[9px] font-black uppercase mb-1">{msg.replyTo.sender === 'me' ? 'You' : 'Node'}</p>
                           <p className="text-[10px] truncate">{msg.replyTo.text}</p>
                        </div>
                      )}
                      {msg.isVoice ? (
                        <div className="flex items-center gap-4">
                           <div className="flex items-end gap-1 h-8">
                              {[...Array(8)].map((_, i) => <div key={i} className="waveform-bar" />)}
                           </div>
                           <p className="font-black text-xs">{msg.text}</p>
                           <Button onClick={togglePlaybackSpeed} variant="ghost" size="sm" className="h-8 w-12 bg-black/10 text-[9px] font-black rounded-xl">
                              {playbackSpeed}x
                           </Button>
                        </div>
                      ) : (
                        <p>{msg.text}</p>
                      )}
                      
                      {/* Reactions */}
                      {msg.reactions.length > 0 && (
                        <div className="absolute -bottom-2 -left-2 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10 flex gap-1 shadow-lg">
                           {msg.reactions.map((r, i) => <span key={i} className="text-[10px]">{r}</span>)}
                        </div>
                      )}

                      <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button onClick={() => handleForwardMessage(msg)} className="p-1.5 bg-black/20 rounded-lg hover:bg-black/40"><Forward className="w-3 h-3" /></button>
                         <button onClick={() => setReplyTo(msg)} className="p-1.5 bg-black/20 rounded-lg hover:bg-black/40"><Reply className="w-3 h-3" /></button>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3 px-3">
                      <span className="text-[9px] text-zinc-600 font-black">{msg.time}</span>
                      {msg.sender === 'me' && (
                        <div className="flex items-center">
                           {msg.status === 'sent' && <Check className="w-3 h-3 text-zinc-600" />}
                           {msg.status === 'delivered' && <CheckCheck className="w-3 h-3 text-zinc-600" />}
                           {msg.status === 'read' && <CheckCheck className="w-3 h-3 text-primary vision-shield-glow" />}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex items-center gap-3 animate-in fade-in duration-300">
                    <Avatar className="w-8 h-8"><AvatarImage src={`https://picsum.photos/seed/chat${selectedChat.id}/40`} /></Avatar>
                    <div className="bg-white/5 p-4 rounded-3xl flex gap-1">
                      <span className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
              </div>

              <footer className="p-8 bg-black/80 backdrop-blur-xl border-t border-white/5 space-y-4">
                {replyTo && (
                  <div className="bg-white/5 p-4 rounded-2xl flex items-center justify-between border border-white/5 animate-in slide-in-from-bottom-2">
                     <div className="flex items-center gap-4">
                        <Reply className="w-4 h-4 text-primary" />
                        <div className="min-w-0">
                           <p className="text-[10px] font-black uppercase text-zinc-500">Replying to {replyTo.sender === 'me' ? 'Yourself' : 'Node'}</p>
                           <p className="text-xs text-zinc-300 truncate max-w-sm">{replyTo.text}</p>
                        </div>
                     </div>
                     <Button variant="ghost" size="icon" onClick={() => setReplyTo(null)} className="h-8 w-8 rounded-full">
                        <X className="w-4 h-4" />
                     </Button>
                  </div>
                )}

                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                   {AI_SUGGESTIONS.map((suggestion, i) => (
                      <Button 
                        key={i} 
                        variant="outline" 
                        size="sm" 
                        onClick={() => handleSendMessage(undefined, suggestion)}
                        className="rounded-full bg-white/5 border-white/10 text-[9px] font-black uppercase tracking-widest px-4 h-9 hover:bg-primary/20 hover:text-primary transition-all gap-2"
                      >
                         <Sparkles className="w-3 h-3" /> {suggestion}
                      </Button>
                   ))}
                </div>

                <form onSubmit={handleSendMessage} className="bg-white/5 rounded-[3rem] p-3 flex items-center gap-4 border border-white/5 group focus-within:border-primary/50 transition-all">
                  <div className="flex items-center gap-1">
                     <Button type="button" variant="ghost" className="h-12 w-12 rounded-full bg-white/5"><Plus className="w-6 h-6" /></Button>
                     <Button type="button" variant="ghost" className="h-12 w-12 rounded-full bg-white/5"><ImageIcon className="w-6 h-6" /></Button>
                  </div>
                  <Input 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Append Insight..." 
                    className="bg-transparent border-none h-14 text-sm font-bold tracking-widest focus-visible:ring-0 placeholder:text-zinc-700" 
                  />
                  <div className="flex items-center gap-3 pr-2">
                    {newMessage.trim() ? (
                      <Button type="submit" className="btn-primary-gradient rounded-full w-14 h-14 shadow-xl shadow-primary/20"><Send className="w-6 h-6" /></Button>
                    ) : (
                      <Button onMouseDown={() => setIsRecording(true)} onMouseUp={() => setIsRecording(false)} className={cn("rounded-full w-14 h-14 transition-all", isRecording ? "bg-red-500 scale-125" : "bg-white/10")}>
                        <Mic className="w-6 h-6" />
                      </Button>
                    )}
                  </div>
                </form>
              </footer>

              {callType && (
                <div className="absolute inset-0 z-50 bg-black/95 backdrop-blur-2xl animate-in zoom-in duration-500 flex flex-col items-center justify-between py-24 hardware-accelerated">
                  <div className="text-center space-y-8">
                    <div className="relative inline-block">
                      <div className={cn("absolute inset-0 bg-primary/20 rounded-[3rem] blur-3xl", callStatus !== 'active' && "calling-pulse")} />
                      <Avatar className="w-48 h-48 ring-[8px] ring-white/5 ring-offset-[12px] ring-offset-black">
                        <AvatarImage src={`https://picsum.photos/seed/chat${selectedChat.id}/400/400`} />
                      </Avatar>
                      <div className="absolute bottom-4 right-4 bg-primary rounded-full p-2 vision-shield-glow">
                         <ShieldCheck className="w-6 h-6 text-black" />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h2 className="text-4xl font-black uppercase tracking-tighter">{selectedChat.name}</h2>
                      <div className="flex items-center justify-center gap-2">
                        <span className={cn("w-2.5 h-2.5 rounded-full animate-pulse", callStatus === 'active' ? "bg-emerald-500" : "bg-primary")} />
                        <p className="text-xs font-black uppercase tracking-[0.5em] text-zinc-400">
                          {callStatus === 'active' ? (isScreenSharing ? 'Protocol Stream Active' : 'Registry Sync Active') : 'Locating Vision Node...'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {callStatus === 'active' && callType === 'video' && (
                    <div className="grid grid-cols-2 gap-4 w-full max-w-2xl px-8">
                       {[...Array(selectedChat.isGroup ? 4 : 1)].map((_, i) => (
                         <div key={i} className="aspect-video bg-zinc-900 rounded-[2rem] border border-white/10 overflow-hidden relative group">
                           <img src={`https://picsum.photos/seed/call${i}/400/225`} className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-100 transition-all" />
                           <div className="absolute bottom-4 left-4 text-[9px] font-black uppercase bg-black/50 px-3 py-1 rounded-full border border-white/5">Node {i+1}</div>
                         </div>
                       ))}
                    </div>
                  )}

                  <div className="flex items-center gap-12">
                    <Button variant="ghost" onClick={() => setIsMuted(!isMuted)} className={cn("w-20 h-20 rounded-[2rem] border transition-all", isMuted ? "bg-red-500/20 text-red-500 border-red-500" : "bg-white/5 border-white/10")}>
                      {isMuted ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
                    </Button>
                    <Button variant="ghost" onClick={() => setIsScreenSharing(!isScreenSharing)} className={cn("w-20 h-20 rounded-[2rem] border transition-all", isScreenSharing ? "bg-primary/20 text-primary border-primary" : "bg-white/5 border-white/10")}>
                      <Monitor className="w-8 h-8" />
                    </Button>
                    <Button onClick={endCall} className="w-24 h-24 rounded-[2.5rem] bg-red-500 hover:bg-red-600 shadow-[0_0_50px_rgba(239,68,68,0.4)] transition-transform active:scale-90">
                      <PhoneOff className="w-10 h-10" />
                    </Button>
                    <Button variant="ghost" className="w-20 h-20 rounded-[2rem] bg-white/5 border border-white/10">
                      <UserPlus2 className="w-8 h-8" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-8 animate-in fade-in zoom-in duration-700">
              <div className="w-32 h-32 rounded-[3rem] bg-white/5 flex items-center justify-center border border-white/5 shadow-2xl">
                <Send className="w-12 h-12 text-zinc-800" />
              </div>
              <h3 className="text-3xl font-black uppercase tracking-tighter">Registry Messenger</h3>
              <p className="text-sm text-zinc-600 font-medium max-w-sm">Select a verified vision node to synchronize an encrypted insight stream.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

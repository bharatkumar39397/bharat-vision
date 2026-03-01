"use client";

import { useState, useEffect, useRef } from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { 
  Users, Heart, MessageSquare, X, Shield, Zap, Mic, Video, 
  MoreVertical, Share2, UserPlus, Star, CheckCircle2, 
  Settings, Volume2, Camera, Repeat
} from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const LIVE_COMMENTS = [
  { id: 1, user: 'node_04', text: 'Synchronization is perfect! 🔥', avatar: 'https://picsum.photos/seed/1/40' },
  { id: 2, user: 'arch_elite', text: 'The Golden Protocol is truly visionary.', avatar: 'https://picsum.photos/seed/2/40' },
  { id: 3, user: 'tech_visionary', text: 'Joint live soon? 🚀', avatar: 'https://picsum.photos/seed/3/40' },
];

export default function LivePage() {
  const [comments, setComments] = useState(LIVE_COMMENTS);
  const [newComment, setNewComment] = useState('');
  const [hearts, setHearts] = useState<{ id: number; left: number }[]>([]);
  const [viewerCount, setViewerCount] = useState(12400);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount(prev => prev + Math.floor(Math.random() * 10) - 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const addHeart = () => {
    const id = Date.now();
    const left = Math.random() * 80 + 10; // Random position between 10% and 90%
    setHearts(prev => [...prev, { id, left }]);
    setTimeout(() => {
      setHearts(prev => prev.filter(h => h.id !== id));
    }, 2000);
  };

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    const msg = {
      id: Date.now(),
      user: 'Bharat_Founder',
      text: newComment,
      avatar: 'https://picsum.photos/seed/founder/40'
    };
    setComments([...comments, msg]);
    setNewComment('');
  };

  return (
    <div className="min-h-screen bg-black text-white flex h-screen overflow-hidden">
      <Navigation onCreatePost={() => {}} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex flex-col items-center bg-black relative hardware-accelerated">
        {/* Live Feed Container */}
        <div className="w-full max-w-[480px] h-full relative overflow-hidden bg-zinc-950">
          <video 
            src="https://www.w3schools.com/html/mov_bbb.mp4" 
            className="w-full h-full object-cover grayscale opacity-50"
            autoPlay
            loop
            muted
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />

          {/* Top Overlay */}
          <header className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between z-20">
            <div className="flex items-center gap-3">
              <div className="bg-red-600 px-3 py-1 rounded-lg flex items-center gap-2 shadow-2xl animate-pulse">
                <div className="w-2 h-2 bg-white rounded-full" />
                <span className="text-[10px] font-black uppercase tracking-widest">Live</span>
              </div>
              <div className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-lg flex items-center gap-2 border border-white/10">
                <Users className="w-3.5 h-3.5 text-zinc-400" />
                <span className="text-[10px] font-black">{viewerCount.toLocaleString()}</span>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl bg-black/20 hover:bg-black/40" onClick={() => window.history.back()}>
              <X className="w-6 h-6" />
            </Button>
          </header>

          {/* Host Info */}
          <div className="absolute top-20 left-6 flex items-center gap-3 z-20 bg-black/20 backdrop-blur-sm p-3 rounded-2xl border border-white/5">
             <Avatar className="w-10 h-10 ring-2 ring-primary">
                <AvatarImage src="https://picsum.photos/seed/founder/100/100" />
             </Avatar>
             <div>
                <div className="flex items-center gap-1.5">
                   <p className="text-xs font-black uppercase tracking-tight">Bharat Kumar Sah</p>
                   <CheckCircle2 className="w-3 h-3 text-primary fill-primary" />
                </div>
                <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">Founder Protocol</p>
             </div>
             <Button size="sm" className="h-8 rounded-xl bg-primary text-black font-black uppercase text-[9px] px-4 ml-2">Follow</Button>
          </div>

          {/* Flying Hearts Container */}
          <div className="absolute bottom-32 right-6 w-24 h-64 pointer-events-none z-30">
            {hearts.map(heart => (
              <div 
                key={heart.id}
                className="absolute bottom-0 animate-float-heart"
                style={{ left: `${heart.left}%` }}
              >
                <Heart className="w-8 h-8 text-red-500 fill-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
              </div>
            ))}
          </div>

          {/* Interaction Section */}
          <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col gap-6 z-20">
            {/* Live Comments */}
            <div ref={scrollRef} className="h-48 overflow-y-auto no-scrollbar flex flex-col gap-3 mask-gradient-top">
              {comments.map(c => (
                <div key={c.id} className="flex items-start gap-3 animate-in fade-in slide-in-from-left-4">
                  <Avatar className="w-8 h-8 shrink-0 border border-white/10">
                    <AvatarImage src={c.avatar} />
                  </Avatar>
                  <div className="bg-black/30 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/5">
                    <span className="text-[10px] font-black uppercase tracking-tight text-zinc-400 mr-2">{c.user}</span>
                    <span className="text-xs font-medium text-white">{c.text}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Bar */}
            <div className="flex items-center gap-3">
              <form onSubmit={handleSendComment} className="flex-1 bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 flex items-center px-4 h-12">
                <input 
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Join the visionary consensus..." 
                  className="bg-transparent border-none text-xs font-bold w-full focus:outline-none placeholder:text-zinc-600" 
                />
              </form>
              <Button onClick={addHeart} variant="ghost" size="icon" className="w-12 h-12 rounded-2xl bg-black/40 border border-white/10 text-white hover:bg-red-500/20 hover:text-red-500 transition-all">
                <Heart className="w-6 h-6" />
              </Button>
              <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl bg-black/40 border border-white/10 text-white">
                <Share2 className="w-6 h-6" />
              </Button>
              <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20">
                <MoreVertical className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>
      </main>

      <style jsx global>{`
        .mask-gradient-top {
          mask-image: linear-gradient(to top, black 80%, transparent 100%);
        }
        @keyframes float-heart {
          0% { transform: translateY(0) scale(1) rotate(0); opacity: 1; }
          100% { transform: translateY(-300px) scale(1.5) rotate(20deg); opacity: 0; }
        }
        .animate-float-heart {
          animation: float-heart 2s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
      `}</style>
    </div>
  );
}

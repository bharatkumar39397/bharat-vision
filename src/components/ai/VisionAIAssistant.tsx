'use client';

import { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, Zap, MessageSquare, ChevronRight, Loader2, Mic } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { visionAssistant, type VisionAssistantOutput } from '@/ai/flows/ai-vision-assistant-flow';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export function VisionAIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string; suggestions?: string[] }[]>([
    { role: 'ai', text: 'Welcome, Visionary. How can I assist your node today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (e?: React.FormEvent, textOverride?: string) => {
    if (e) e.preventDefault();
    const text = textOverride || query;
    if (!text.trim() || isLoading) return;

    setMessages(prev => [...prev, { role: 'user', text }]);
    setQuery('');
    setIsLoading(true);

    try {
      const result = await visionAssistant({ query: text });
      
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: result.response, 
        suggestions: result.suggestions 
      }]);

      if (result.action === 'navigate' && result.targetPath) {
        toast({ title: "Navigation Synchronized", description: `Redirecting to ${result.targetPath}...` });
        setTimeout(() => router.push(result.targetPath!), 1000);
      }
    } catch (error) {
      toast({ variant: 'destructive', title: "Signal Lost", description: "AI consensus failed. Please retry." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger */}
      <Button
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-24 right-6 md:bottom-8 md:right-8 w-16 h-16 rounded-[2rem] bg-gradient-to-br from-primary to-accent shadow-2xl shadow-primary/40 z-[60] btn-haptic p-0 flex items-center justify-center border-4 border-black group overflow-hidden",
          isOpen && "scale-0 opacity-0"
        )}
      >
        <Sparkles className="w-8 h-8 text-black fill-black group-hover:scale-125 transition-transform" />
      </Button>

      {/* AI Panel */}
      <div className={cn(
        "fixed inset-0 md:inset-auto md:bottom-8 md:right-8 md:w-[400px] md:h-[600px] bg-black/95 backdrop-blur-3xl z-[70] border border-white/10 rounded-none md:rounded-[3rem] shadow-2xl transition-all duration-500 flex flex-col hardware-accelerated",
        !isOpen && "scale-90 opacity-0 pointer-events-none translate-y-20"
      )}>
        <header className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center vision-shield-glow">
              <Bot className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-tighter">Vision AI Assistant</h3>
              <p className="text-[9px] text-emerald-500 font-black uppercase tracking-widest">Sovereign Node Active</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="rounded-full hover:bg-white/10">
            <X className="w-6 h-6" />
          </Button>
        </header>

        <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto space-y-6 no-scrollbar">
          {messages.map((msg, i) => (
            <div key={i} className={cn("flex flex-col gap-2", msg.role === 'user' ? "items-end" : "items-start")}>
              <div className={cn(
                "p-4 rounded-2xl text-xs font-medium leading-relaxed max-w-[85%]",
                msg.role === 'user' ? "bg-primary text-black font-black" : "bg-white/5 text-zinc-300 border border-white/5"
              )}>
                {msg.text}
              </div>
              {msg.suggestions && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {msg.suggestions.map((s, j) => (
                    <Button key={j} variant="outline" size="sm" onClick={() => handleSend(undefined, s)} className="rounded-full bg-white/5 border-white/10 text-[8px] font-black uppercase h-7 px-3">
                      {s}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center animate-pulse">
                <Bot className="w-4 h-4 text-primary" />
              </div>
              <div className="bg-white/5 p-4 rounded-2xl flex gap-1">
                <span className="w-1 h-1 bg-primary rounded-full animate-bounce" />
                <span className="w-1 h-1 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1 h-1 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}
        </div>

        <footer className="p-6 border-t border-white/5 bg-black/50 space-y-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {['Write a caption', 'How to get verified?', 'Stealth Mode', 'Trending Tags'].map((hint) => (
              <Button key={hint} variant="ghost" size="sm" onClick={() => setQuery(hint)} className="rounded-full bg-white/5 text-[8px] font-black uppercase whitespace-nowrap px-4 border border-white/5">
                {hint}
              </Button>
            ))}
          </div>
          <form onSubmit={handleSend} className="flex items-center gap-3 bg-white/5 rounded-2xl p-2 border border-white/10 focus-within:border-primary/50 transition-all">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Command the AI..."
              className="bg-transparent border-none text-xs font-bold focus-visible:ring-0 placeholder:text-zinc-700"
            />
            <Button type="submit" disabled={isLoading} className="btn-primary-gradient rounded-xl w-10 h-10 p-0 shadow-lg shadow-primary/20">
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </Button>
          </form>
        </footer>
      </div>
    </>
  );
}

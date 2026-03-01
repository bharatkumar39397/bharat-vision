"use client";

import { useState } from 'react';
import { X, Image as ImageIcon, Sparkles, Loader2, MapPin, Send, Plus } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { suggestCaptions } from '@/ai/flows/ai-caption-assistant-flow';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export function CreatePostModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<any>(null);
  const { toast } = useToast();

  const handleAiAssist = async () => {
    if (!caption && !image) {
      toast({ title: "Content Required", description: "Append vision text or upload media first.", variant: "destructive" });
      return;
    }

    setIsGenerating(true);
    try {
      const result = await suggestCaptions({ postText: caption, mediaDataUri: image || undefined });
      setAiSuggestions(result);
      toast({ title: "AI Synchronized", description: "Creative vectors generated successfully." });
    } catch (error) {
      toast({ title: "Error", description: "AI consensus failure. Try again.", variant: "destructive" });
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePost = () => {
    if (!image && !caption) return;
    setIsPosting(true);
    setTimeout(() => {
      setIsPosting(false);
      toast({ title: "Vision Broadcasted", description: "Your post is now live in the global stream." });
      setCaption('');
      setImage(null);
      setLocation('');
      setAiSuggestions(null);
      onClose();
    }, 1500);
  };

  const selectSuggestion = (text: string) => {
    setCaption(text);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl bg-black border-white/10 p-0 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,1)] rounded-[3rem]">
        <DialogHeader className="p-8 border-b border-white/5 bg-secondary/20 flex flex-row items-center justify-between">
          <DialogTitle className="text-2xl font-black tracking-tighter uppercase">New Visionary Node</DialogTitle>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full hover:bg-white/5">
            <X className="w-5 h-5" />
          </Button>
        </DialogHeader>

        <div className="grid md:grid-cols-2 h-[600px]">
          <div className="bg-zinc-950 flex flex-col items-center justify-center p-10 border-r border-white/5 relative">
            {image ? (
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden group shadow-2xl">
                <img src={image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button 
                    variant="destructive" 
                    className="rounded-full h-14 px-8 font-black uppercase tracking-widest text-xs"
                    onClick={() => setImage(null)}
                  >
                    Discard Media
                  </Button>
                </div>
              </div>
            ) : (
              <label className="w-full h-full border-2 border-dashed border-white/10 rounded-[2.5rem] flex flex-col items-center justify-center gap-6 cursor-pointer hover:bg-white/5 transition-all group">
                <div className="w-24 h-24 rounded-[2rem] bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl shadow-primary/10">
                  <ImageIcon className="w-10 h-10 text-primary" />
                </div>
                <div className="text-center">
                  <p className="text-lg font-black uppercase tracking-tight">Sync Visual Assets</p>
                  <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.4em] mt-2">Support: 4K UHD | HEVC | RAW</p>
                </div>
                <input 
                  type="file" 
                  className="hidden" 
                  accept="image/*,video/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (e) => setImage(e.target?.result as string);
                      reader.readAsDataURL(file);
                    }
                  }}
                />
              </label>
            )}
          </div>

          <div className="flex flex-col p-8 space-y-8 bg-zinc-950/50">
            <div className="flex-1 space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 ml-1">Vision Script</label>
                <Textarea 
                  placeholder="Architect your message..." 
                  className="min-h-[150px] resize-none bg-white/5 border-white/5 rounded-2xl focus-visible:ring-1 focus-visible:ring-primary/50 text-base font-medium p-6"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 ml-1">Spatial Registry (Location)</label>
                <div className="relative group">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-primary transition-colors" />
                  <Input 
                    placeholder="New Delhi, Global Hub" 
                    className="h-14 pl-12 bg-white/5 border-white/5 rounded-2xl focus:border-primary/50 transition-all text-xs font-black uppercase tracking-widest"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <Button 
                onClick={handleAiAssist} 
                disabled={isGenerating || isPosting}
                variant="outline" 
                className="w-full justify-center gap-3 border-primary/20 hover:border-primary group h-14 rounded-2xl bg-primary/5 transition-all"
              >
                {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5 text-accent group-hover:animate-pulse" />}
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">Visionary AI Assistant</span>
              </Button>

              {aiSuggestions && (
                <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2">
                  <div className="flex flex-wrap gap-2">
                    {aiSuggestions.hashtags.map((h: string) => (
                      <Badge key={h} variant="secondary" className="text-[9px] bg-primary/10 text-primary border-none font-black px-3 py-1.5">{h}</Badge>
                    ))}
                    <div className="flex gap-2 ml-auto">
                      {aiSuggestions.emojis.map((e: string) => (
                        <span key={e} className="text-xl drop-shadow-lg">{e}</span>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2 max-h-[120px] overflow-y-auto no-scrollbar pr-2">
                    {aiSuggestions.suggestedCaptions.map((s: string, idx: number) => (
                      <button 
                        key={idx}
                        onClick={() => selectSuggestion(s)}
                        className="w-full text-left p-4 text-[11px] rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all truncate font-medium"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Button 
              disabled={isPosting || (!image && !caption)}
              onClick={handlePost}
              className="w-full btn-primary-gradient rounded-2xl h-16 shadow-2xl shadow-primary/20 group uppercase text-[12px] font-black tracking-[0.3em]"
            >
              {isPosting ? <Loader2 className="w-6 h-6 animate-spin" /> : "Initiate Broadcast"}
              {!isPosting && <Plus className="w-5 h-5 ml-2 group-hover:rotate-90 transition-transform" />}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
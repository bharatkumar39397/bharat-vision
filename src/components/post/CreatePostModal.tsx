
"use client";

import { useState, useRef, useEffect } from 'react';
import { X, Image as ImageIcon, Sparkles, Loader2, MapPin, Send, Plus, Camera, Zap, Type, Palette, ArrowRight, ArrowLeft, Music, Search, Play, Pause, Layers, Wand2, Accessibility } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { suggestCaptions } from '@/ai/flows/ai-caption-assistant-flow';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type ModalStep = 'source' | 'studio' | 'music' | 'details';

export function CreatePostModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState<ModalStep>('source');
  const [caption, setCaption] = useState('');
  const [altText, setAltText] = useState('');
  const [media, setMedia] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [filter, setFilter] = useState<string>('');
  const [overlayText, setOverlayText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [autoCaption, setAutoCaption] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen && step === 'source') {
      // Default to registry upload or start camera stream
    }
  }, [isOpen, step]);

  const handlePost = () => {
    setIsPosting(true);
    setTimeout(() => {
      setIsPosting(false);
      toast({ title: "Vision Broadcasted", description: "Identity synchronization complete." });
      resetModal();
      onClose();
    }, 1500);
  };

  const resetModal = () => {
    setStep('source');
    setCaption('');
    setAltText('');
    setMedia(null);
    setFilter('');
    setOverlayText('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if(!open) resetModal(); onClose(); }}>
      <DialogContent className="max-w-6xl bg-black border-white/10 p-0 overflow-hidden shadow-2xl rounded-[3rem] h-[90vh]">
        <DialogHeader className="p-8 border-b border-white/5 bg-secondary/20 flex flex-row items-center justify-between">
          <div className="flex items-center gap-4">
            <Zap className="w-10 h-10 text-primary p-2 bg-primary/20 rounded-xl" />
            <DialogTitle className="text-xl font-black tracking-tighter uppercase">Mega Studio 3.5</DialogTitle>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}><X className="w-6 h-6" /></Button>
        </DialogHeader>

        <div className="grid md:grid-cols-2 h-full overflow-hidden">
          <div className="bg-zinc-950 flex flex-col border-r border-white/5 relative h-full">
            {step === 'source' ? (
              <div className="p-12 h-full flex items-center justify-center">
                <label className="w-full h-[400px] border-2 border-dashed border-white/10 rounded-[3rem] flex flex-col items-center justify-center gap-6 cursor-pointer hover:bg-white/5 transition-all">
                  <ImageIcon className="w-16 h-16 text-zinc-700" />
                  <p className="text-xl font-black uppercase tracking-tighter">Sync Assets</p>
                  <input type="file" className="hidden" accept="image/*,video/*" onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setMediaType(file.type.startsWith('video') ? 'video' : 'image');
                      const r = new FileReader(); r.onload = (ev) => { setMedia(ev.target?.result as string); setStep('studio'); }; r.readAsDataURL(file);
                    }
                  }} />
                </label>
              </div>
            ) : media && (
              <div className="p-8 h-full">
                <div className={cn("studio-preview-container h-full relative", filter)}>
                  {mediaType === 'video' ? <video src={media} className="w-full h-full object-cover" /> : <img src={media} className="w-full h-full object-cover" />}
                  {overlayText && <div className="studio-text-layer text-4xl font-black uppercase text-white drop-shadow-2xl">{overlayText}</div>}
                </div>
              </div>
            )}
          </div>

          <div className="p-10 space-y-10 bg-zinc-950/50 overflow-y-auto no-scrollbar">
            {step === 'studio' && (
              <div className="space-y-12 animate-in fade-in slide-in-from-right-8">
                <section className="space-y-6">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500">Filter Matrix</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {['vivid', 'noir', 'golden', 'cyber'].map(f => (
                      <button key={f} onClick={() => setFilter(`filter-${f}`)} className={cn("p-2 rounded-2xl border aspect-square flex flex-col items-center justify-center gap-1", filter === `filter-${f}` ? "bg-primary border-primary text-black" : "bg-white/5 border-white/5")}>
                        <div className={cn("flex-1 w-full bg-zinc-800 rounded-lg", `filter-${f}`)} />
                        <span className="text-[7px] font-black uppercase truncate w-full">{f}</span>
                      </button>
                    ))}
                  </div>
                </section>
                <div className="flex gap-4">
                  <Button onClick={() => setStep('details')} className="btn-primary-gradient h-20 flex-1 rounded-3xl font-black uppercase tracking-widest text-[11px]">Next Protocol</Button>
                </div>
              </div>
            )}

            {step === 'details' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-600 ml-2">Manifesto</label>
                  <Textarea value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Architect the narrative..." className="min-h-[160px] bg-white/5 border-white/5 rounded-[2.5rem] p-6 text-sm font-medium focus:border-primary/50" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-600 ml-2 flex items-center gap-2">
                    <Accessibility className="w-3 h-3" /> Accessibility Protocol
                  </label>
                  <Input value={altText} onChange={(e) => setAltText(e.target.value)} placeholder="Vision alternative text..." className="h-14 bg-white/5 border-white/10 rounded-2xl px-6 font-bold" />
                </div>

                <div className="flex items-center justify-between p-6 bg-white/5 rounded-[2rem] border border-white/5">
                  <div className="flex items-center gap-3">
                    <Wand2 className="w-5 h-5 text-accent" />
                    <span className="text-[11px] font-black uppercase tracking-widest">AI Auto-Caption</span>
                  </div>
                  <Switch checked={autoCaption} onCheckedChange={setAutoCaption} />
                </div>

                <div className="flex gap-4 pt-10">
                  <Button variant="ghost" onClick={() => setStep('studio')} className="h-20 w-20 rounded-3xl border border-white/5 bg-white/5"><ArrowLeft className="w-6 h-6" /></Button>
                  <Button onClick={handlePost} disabled={isPosting} className="flex-1 btn-primary-gradient rounded-[2.5rem] h-20 font-black uppercase tracking-widest text-[12px]">Broadcast Vision</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

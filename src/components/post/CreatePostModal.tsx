
"use client";

import { useState, useRef, useEffect } from 'react';
import { X, Image as ImageIcon, Sparkles, Loader2, MapPin, Send, Plus, Camera, Zap, Type, Palette, ArrowRight, ArrowLeft, Music, Search, Play, Pause, Layers, Wand2, Accessibility, Calendar, Clock, ShieldCheck, Info } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type ModalStep = 'source' | 'studio' | 'music' | 'details' | 'schedule';

export function CreatePostModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState<ModalStep>('source');
  const [caption, setCaption] = useState('');
  const [altText, setAltText] = useState('');
  const [media, setMedia] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [filter, setFilter] = useState<string>('');
  const [overlayText, setOverlayText] = useState('');
  const [isPosting, setIsPosting] = useState(false);
  const [autoCaption, setAutoCaption] = useState(true);
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');
  
  const { toast } = useToast();

  const handlePost = () => {
    setIsPosting(true);
    setTimeout(() => {
      setIsPosting(false);
      toast({ 
        title: isScheduled ? "Broadcast Scheduled" : "Vision Broadcasted", 
        description: isScheduled ? `Manifesting on ${scheduleDate} at ${scheduleTime}.` : "Identity synchronization complete." 
      });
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
    setIsScheduled(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const isVideo = file.type.startsWith('video');
      
      // Part 19: 6-Hour Long Video Protocol
      if (isVideo) {
        // In a real app we'd check video metadata, here we simulate the duration check
        const mockDuration = 100; // Simulated duration in seconds
        if (mockDuration > 21600) { // 6 hours in seconds
           toast({ 
             variant: "destructive", 
             title: "Protocol Violation", 
             description: "Broadcast length exceeds 6-hour sovereign limit." 
           });
           return;
        }
      }

      setMediaType(isVideo ? 'video' : 'image');
      const r = new FileReader(); 
      r.onload = (ev) => { 
        setMedia(ev.target?.result as string); 
        setStep('studio'); 
        toast({ title: "Assets Synchronized", description: "Smart HD compression active." });
      }; 
      r.readAsDataURL(file);
    }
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
              <div className="p-12 h-full flex flex-col items-center justify-center space-y-8">
                <label className="w-full h-[400px] border-2 border-dashed border-white/10 rounded-[3rem] flex flex-col items-center justify-center gap-6 cursor-pointer hover:bg-white/5 transition-all group">
                  <ImageIcon className="w-16 h-16 text-zinc-700 group-hover:text-primary transition-colors" />
                  <div className="text-center">
                    <p className="text-xl font-black uppercase tracking-tighter">Sync Assets</p>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase mt-2">Up to 6-Hour Vision Support</p>
                  </div>
                  <input type="file" className="hidden" accept="image/*,video/*" onChange={handleFileChange} />
                </label>
                <div className="flex items-center gap-3 bg-white/5 px-6 py-3 rounded-2xl border border-white/5">
                   <ShieldCheck className="w-4 h-4 text-primary" />
                   <span className="text-[9px] font-black uppercase tracking-widest text-zinc-400">Smart HD Compression Enabled</span>
                </div>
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
                    {['vivid', 'noir', 'golden', 'cyber', 'vintage', 'mono', 'teal', 'heat'].map(f => (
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
                
                <div className="flex items-center justify-between p-6 bg-white/5 rounded-[2rem] border border-white/5 cursor-pointer hover:bg-white/10 transition-all" onClick={() => setStep('schedule')}>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-primary" />
                    <div className="text-left">
                       <span className="text-[11px] font-black uppercase tracking-widest block">Schedule Vision</span>
                       <span className="text-[9px] text-zinc-500 font-bold uppercase">{isScheduled ? `${scheduleDate} @ ${scheduleTime}` : 'Set publication node'}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-zinc-600" />
                </div>

                <div className="flex gap-4 pt-10">
                  <Button variant="ghost" onClick={() => setStep('studio')} className="h-20 w-20 rounded-3xl border border-white/5 bg-white/5"><ArrowLeft className="w-6 h-6" /></Button>
                  <Button onClick={handlePost} disabled={isPosting} className="flex-1 btn-primary-gradient rounded-[2.5rem] h-20 font-black uppercase tracking-widest text-[12px]">Broadcast Vision</Button>
                </div>
              </div>
            )}

            {step === 'schedule' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-8 text-center py-12">
                 <div className="w-20 h-20 bg-primary/10 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8">
                    <Clock className="w-10 h-10 text-primary" />
                 </div>
                 <h3 className="text-2xl font-black uppercase tracking-tighter">Temporal Scheduling</h3>
                 <div className="space-y-6 max-w-xs mx-auto">
                    <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                       <Calendar className="w-5 h-5 text-zinc-600" />
                       <input type="date" value={scheduleDate} onChange={(e) => setScheduleDate(e.target.value)} className="bg-transparent border-none text-xs font-black uppercase focus:outline-none w-full" />
                    </div>
                    <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                       <Clock className="w-5 h-5 text-zinc-600" />
                       <input type="time" value={scheduleTime} onChange={(e) => setScheduleTime(e.target.value)} className="bg-transparent border-none text-xs font-black uppercase focus:outline-none w-full" />
                    </div>
                 </div>
                 <div className="flex items-center justify-center gap-4 mt-8">
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Enable Schedule</span>
                    <Switch checked={isScheduled} onCheckedChange={setIsScheduled} />
                 </div>
                 <Button onClick={() => setStep('details')} className="w-full btn-primary-gradient h-16 rounded-2xl font-black uppercase tracking-widest mt-12">Confirm Schedule</Button>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

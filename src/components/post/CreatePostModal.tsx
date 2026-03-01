
"use client";

import { useState, useRef, useEffect } from 'react';
import {
  X, Image as ImageIcon, Sparkles, Loader2, MapPin, Send, Plus, Camera, Zap,
  Type, Palette, ArrowRight, ArrowLeft, Music, Search, Play, Pause, Layers,
  Wand2, Accessibility, Calendar, Clock, ShieldCheck, Info, FileText, Save,
  Mic, MicOff, ImagePlus, CheckCircle2, History
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type ModalStep = 'source' | 'studio' | 'details' | 'ai-studio' | 'thumbnail';

export function CreatePostModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState<ModalStep>('source');
  const [caption, setCaption] = useState('');
  const [media, setMedia] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [isPosting, setIsPosting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [selectedThumbnail, setSelectedThumbnail] = useState(0);

  const { toast } = useToast();
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result: any) => result.transcript)
          .join('');
        setCaption(transcript);
      };

      recognitionRef.current.onend = () => setIsListening(false);
      recognitionRef.current.onerror = () => setIsListening(false);
    }
  }, []);

  const toggleVoiceToText = () => {
    if (!recognitionRef.current) {
      toast({ variant: 'destructive', title: 'System Limited', description: 'Voice protocol not supported in this environment.' });
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
        toast({ title: 'Voice Node Active', description: 'Dictating vision to text registry...' });
      } catch (e) {
        console.error("Recognition start failed", e);
      }
    }
  };

  const handlePost = () => {
    setIsPosting(true);
    setTimeout(() => {
      setIsPosting(false);
      toast({ title: "Vision Broadcasted", description: "Identity synchronization complete." });
      resetModal();
      onClose();
    }, 1500);
  };

  const handleSaveDraft = () => {
    const draft = { media, mediaType, caption, timestamp: new Date().toISOString() };
    localStorage.setItem('vision_last_draft', JSON.stringify(draft));
    toast({ title: "Draft Synchronized", description: "Asset saved to your private creation vault." });
    resetModal();
    onClose();
  };

  const handleRestoreDraft = () => {
    const draftStr = localStorage.getItem('vision_last_draft');
    if (draftStr) {
      const draft = JSON.parse(draftStr);
      setMedia(draft.media);
      setMediaType(draft.mediaType);
      setCaption(draft.caption);
      setStep('studio');
      toast({ title: "Draft Restored", description: "Re-indexing previous visionary asset." });
    } else {
      toast({ variant: 'destructive', title: "No Draft Found", description: "Registry search yielded zero assets." });
    }
  };

  const handleGenerateAI = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setCaption("Architecting the future of social identity within the Bharat Vision protocol. #Visionary #EliteNode #Growth");
      toast({ title: "AI Consensus Reached", description: "Caption generated via sovereign AI Studio." });
    }, 2000);
  };

  const resetModal = () => {
    setStep('source');
    setCaption('');
    setMedia(null);
    setIsListening(false);
    if (recognitionRef.current) recognitionRef.current.stop();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const type = file.type.startsWith('video') ? 'video' : 'image';
      setMediaType(type as any);
      const r = new FileReader();
      r.onload = (ev) => {
        setMedia(ev.target?.result as string);
        setStep('studio');
      };
      r.readAsDataURL(file);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if(!open) resetModal(); onClose(); }}>
      <DialogContent className="max-w-6xl bg-black border-white/10 p-0 overflow-hidden shadow-2xl rounded-[3rem] h-[90vh]">
        <DialogHeader className="p-8 border-b border-white/5 bg-secondary/20 flex flex-row items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <DialogTitle className="text-xl font-black tracking-tighter uppercase">AI Creator Studio 5.0</DialogTitle>
          </div>
          <div className="flex items-center gap-4">
             <Button variant="ghost" className="text-[10px] font-black uppercase text-zinc-500 hover:text-white gap-2" onClick={handleSaveDraft}>
                <Save className="w-4 h-4" /> Save Draft
             </Button>
             <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full hover:bg-white/10"><X className="w-6 h-6" /></Button>
          </div>
        </DialogHeader>

        <div className="grid md:grid-cols-2 h-full overflow-hidden">
          <div className="bg-zinc-950 flex flex-col border-r border-white/5 relative h-full">
            {step === 'source' ? (
              <div className="p-12 h-full flex flex-col items-center justify-center space-y-8">
                <label className="w-full h-[400px] border-2 border-dashed border-white/10 rounded-[3rem] flex flex-col items-center justify-center gap-6 cursor-pointer hover:bg-white/5 transition-all group btn-haptic">
                  <ImagePlus className="w-16 h-16 text-zinc-700 group-hover:text-primary transition-colors" />
                  <div className="text-center">
                    <p className="text-xl font-black uppercase tracking-tighter">Capture Vision</p>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase mt-2">Zero-Buffer HD Upload</p>
                  </div>
                  <input type="file" className="hidden" accept="image/*,video/*" onChange={handleFileChange} />
                </label>
                <div className="flex gap-4">
                   <Button onClick={handleRestoreDraft} variant="ghost" className="rounded-2xl bg-white/5 h-14 px-8 text-[10px] font-black uppercase tracking-widest gap-3">
                      <History className="w-4 h-4" /> Restore Last
                   </Button>
                </div>
              </div>
            ) : media && (
              <div className="p-8 h-full flex flex-col gap-6">
                <div className="studio-preview-container flex-1 relative">
                  {mediaType === 'video' ? (
                    <video src={media} className="w-full h-full object-cover" autoPlay loop muted />
                  ) : (
                    <img src={media} className="w-full h-full object-cover" alt="Preview" />
                  )}
                  {isListening && (
                    <div className="absolute top-6 right-6 px-4 py-2 bg-primary text-black rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-2 shadow-2xl animate-pulse">
                      <Mic className="w-3 h-3" /> Listening...
                    </div>
                  )}
                </div>
                {mediaType === 'video' && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                     <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 px-2">Select Thumbnail Frame</p>
                     <ScrollArea className="w-full whitespace-nowrap">
                        <div className="flex gap-4 pb-4">
                           {[...Array(6)].map((_, i) => (
                             <div
                               key={i}
                               onClick={() => setSelectedThumbnail(i)}
                               className={cn(
                                 "w-32 h-20 rounded-xl bg-zinc-900 border-2 overflow-hidden cursor-pointer shrink-0 transition-all",
                                 selectedThumbnail === i ? "border-primary scale-105" : "border-transparent opacity-50"
                               )}
                             >
                                <img src={`https://picsum.photos/seed/thumb${i}/128/80`} className="w-full h-full object-cover" alt="Thumbnail" />
                             </div>
                           ))}
                        </div>
                        <ScrollBar orientation="horizontal" />
                     </ScrollArea>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="p-10 space-y-10 bg-zinc-950/50 overflow-y-auto no-scrollbar">
            {step === 'studio' && (
              <div className="space-y-12 animate-in fade-in slide-in-from-right-8">
                <section className="space-y-6">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500">Elite Tools</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <Button onClick={() => setStep('ai-studio')} variant="outline" className="h-32 rounded-[2.5rem] border-primary/20 bg-primary/5 text-primary flex flex-col gap-3 hover:bg-primary/10 btn-haptic">
                       <Sparkles className="w-8 h-8" />
                       <span className="text-[10px] font-black uppercase tracking-widest">AI Studio</span>
                    </Button>
                    <Button onClick={() => setStep('thumbnail')} variant="outline" className="h-32 rounded-[2.5rem] border-white/5 bg-white/5 flex flex-col gap-3 hover:bg-white/10 btn-haptic">
                       <ImageIcon className="w-8 h-8 text-zinc-500" />
                       <span className="text-[10px] font-black uppercase tracking-widest">Cover Node</span>
                    </Button>
                  </div>
                </section>
                <Button onClick={() => setStep('details')} className="btn-primary-gradient h-20 w-full rounded-[2.5rem] font-black uppercase tracking-widest text-[11px] shadow-2xl shadow-primary/20">
                  Configure Narrative
                </Button>
              </div>
            )}

            {step === 'thumbnail' && (
              <div className="space-y-12 animate-in fade-in slide-in-from-right-8">
                <div className="glass-card p-10 rounded-[3rem] space-y-8">
                  <h3 className="text-xl font-black uppercase tracking-tighter">Media Protocol</h3>
                  <div className="space-y-4">
                     <p className="text-sm text-zinc-400 font-medium">Customize how your vision is indexed in the global registry.</p>
                     <Button variant="outline" className="w-full h-14 rounded-2xl border-white/5 uppercase font-black text-[10px] tracking-widest">Upload Custom Frame</Button>
                  </div>
                </div>
                <Button onClick={() => setStep('studio')} className="w-full h-20 rounded-[2.5rem] bg-white/5 uppercase font-black text-[11px] tracking-widest">Return to Studio</Button>
              </div>
            )}

            {step === 'ai-studio' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-8">
                 <div className="glass-card p-10 rounded-[3rem] space-y-8 border-primary/20">
                    <h3 className="text-xl font-black uppercase tracking-tighter flex items-center gap-3">
                       <Wand2 className="w-8 h-8 text-primary" /> AI Manifest Engine
                    </h3>
                    <div className="space-y-4">
                       <Button onClick={handleGenerateAI} disabled={isGenerating} className="w-full h-16 bg-primary text-black font-black uppercase text-[11px] rounded-[2rem] hover:opacity-90 shadow-xl shadow-primary/10">
                          {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : "Generate Viral Narrative"}
                       </Button>
                       <Button variant="outline" className="w-full h-16 border-white/10 rounded-[2rem] uppercase font-black text-[11px] tracking-widest">Syndicate Hashtags</Button>
                    </div>
                 </div>
                 <Button onClick={() => setStep('studio')} className="w-full h-16 rounded-[2rem] bg-white/5 uppercase font-black text-[10px] tracking-widest">Back to Studio</Button>
              </div>
            )}

            {step === 'details' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-8">
                <div className="relative group">
                  <Textarea
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Dictate or type your narrative protocol..."
                    className="min-h-[250px] bg-white/5 border-white/5 rounded-[2.5rem] p-8 text-sm focus:border-primary/50 transition-all"
                  />
                  <Button
                    onClick={toggleVoiceToText}
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "absolute bottom-6 right-6 w-14 h-14 rounded-2xl transition-all",
                      isListening ? "bg-primary text-black" : "bg-black/50 text-white border border-white/10"
                    )}
                  >
                    {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                  </Button>
                </div>

                <div className="space-y-6">
                   <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500">Registry Config</h4>
                   <div className="grid grid-cols-2 gap-4">
                      <Button variant="outline" className="h-14 rounded-2xl bg-white/5 border-white/5 text-[10px] font-black uppercase tracking-widest gap-2">
                        <MapPin className="w-4 h-4" /> Add Node
                      </Button>
                      <Button variant="outline" className="h-14 rounded-2xl bg-white/5 border-white/5 text-[10px] font-black uppercase tracking-widest gap-2">
                        <Plus className="w-4 h-4" /> Tag Visionaries
                      </Button>
                   </div>
                </div>

                <Button onClick={handlePost} disabled={isPosting} className="w-full btn-primary-gradient rounded-[2.5rem] h-20 font-black uppercase tracking-widest text-[12px] shadow-2xl shadow-primary/20">
                  Broadcast Vision
                </Button>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

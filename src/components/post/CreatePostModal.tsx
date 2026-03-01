"use client";

import { useState, useRef, useEffect } from 'react';
import { X, Image as ImageIcon, Sparkles, Loader2, MapPin, Send, Plus, Camera, Zap, Type, Palette, ArrowRight, ArrowLeft, Music, Search, Play, Pause, Layers, Wand2, Accessibility, Calendar, Clock, ShieldCheck, Info, FileText, Save } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type ModalStep = 'source' | 'studio' | 'details' | 'ai-studio';

export function CreatePostModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState<ModalStep>('source');
  const [caption, setCaption] = useState('');
  const [media, setMedia] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [isPosting, setIsPosting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const { toast } = useToast();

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
    toast({ title: "Draft Synchronized", description: "Asset saved to your private creation vault." });
    resetModal();
    onClose();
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
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMediaType(file.type.startsWith('video') ? 'video' : 'image');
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
            <Zap className="w-10 h-10 text-primary p-2 bg-primary/20 rounded-xl" />
            <DialogTitle className="text-xl font-black tracking-tighter uppercase">AI Creator Studio 4.0</DialogTitle>
          </div>
          <div className="flex items-center gap-4">
             <Button variant="ghost" className="text-[10px] font-black uppercase text-zinc-500 hover:text-white gap-2" onClick={handleSaveDraft}>
                <Save className="w-4 h-4" /> Save Draft
             </Button>
             <Button variant="ghost" size="icon" onClick={onClose}><X className="w-6 h-6" /></Button>
          </div>
        </DialogHeader>

        <div className="grid md:grid-cols-2 h-full overflow-hidden">
          <div className="bg-zinc-950 flex flex-col border-r border-white/5 relative h-full">
            {step === 'source' ? (
              <div className="p-12 h-full flex flex-col items-center justify-center space-y-8">
                <label className="w-full h-[400px] border-2 border-dashed border-white/10 rounded-[3rem] flex flex-col items-center justify-center gap-6 cursor-pointer hover:bg-white/5 transition-all group">
                  <ImageIcon className="w-16 h-16 text-zinc-700 group-hover:text-primary transition-colors" />
                  <div className="text-center">
                    <p className="text-xl font-black uppercase tracking-tighter">Capture Vision</p>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase mt-2">Zero-Buffer HD Upload</p>
                  </div>
                  <input type="file" className="hidden" accept="image/*,video/*" onChange={handleFileChange} />
                </label>
              </div>
            ) : media && (
              <div className="p-8 h-full">
                <div className="studio-preview-container h-full relative">
                  {mediaType === 'video' ? <video src={media} className="w-full h-full object-cover" /> : <img src={media} className="w-full h-full object-cover" />}
                </div>
              </div>
            )}
          </div>

          <div className="p-10 space-y-10 bg-zinc-950/50 overflow-y-auto no-scrollbar">
            {step === 'studio' && (
              <div className="space-y-12 animate-in fade-in slide-in-from-right-8">
                <section className="space-y-6">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500">Elite Tools</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <Button onClick={() => setStep('ai-studio')} variant="outline" className="h-24 rounded-3xl border-primary/20 bg-primary/5 text-primary flex flex-col gap-2 hover:bg-primary/10">
                       <Sparkles className="w-6 h-6" />
                       <span className="text-[10px] font-black uppercase">AI Studio</span>
                    </Button>
                    <Button variant="outline" className="h-24 rounded-3xl border-white/5 bg-white/5 flex flex-col gap-2">
                       <Layers className="w-6 h-6 text-zinc-500" />
                       <span className="text-[10px] font-black uppercase">Layers</span>
                    </Button>
                  </div>
                </section>
                <Button onClick={() => setStep('details')} className="btn-primary-gradient h-20 w-full rounded-3xl font-black uppercase tracking-widest text-[11px]">Next Node</Button>
              </div>
            )}

            {step === 'ai-studio' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-8">
                 <div className="glass-card p-8 rounded-[3rem] space-y-6 border-primary/20">
                    <h3 className="text-xl font-black uppercase tracking-tighter flex items-center gap-3">
                       <Wand2 className="w-6 h-6 text-primary" /> AI Manifest Engine
                    </h3>
                    <div className="space-y-4">
                       <Button onClick={handleGenerateAI} disabled={isGenerating} className="w-full h-14 bg-primary text-black font-black uppercase text-[10px] rounded-2xl hover:opacity-90">
                          {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : "Generate Viral Narrative"}
                       </Button>
                       <Button variant="outline" className="w-full h-14 border-white/10 rounded-2xl uppercase font-black text-[10px] tracking-widest">Syndicate Hashtags</Button>
                    </div>
                 </div>
                 <Button onClick={() => setStep('studio')} className="w-full h-16 rounded-2xl bg-white/5 uppercase font-black text-[10px] tracking-widest">Back to Studio</Button>
              </div>
            )}

            {step === 'details' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-8">
                <Textarea value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Narrative protocol..." className="min-h-[200px] bg-white/5 border-white/5 rounded-[2.5rem] p-6 text-sm" />
                <Button onClick={handlePost} disabled={isPosting} className="w-full btn-primary-gradient rounded-[2.5rem] h-20 font-black uppercase tracking-widest text-[12px]">Broadcast Vision</Button>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
"use client";

import { useState, useRef, useEffect } from 'react';
import { X, Image as ImageIcon, Sparkles, Loader2, MapPin, Send, Plus, Camera, Zap, Type, Palette, ArrowRight, ArrowLeft, Music, Search, Play, Pause, Layers, Wand2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { suggestCaptions } from '@/ai/flows/ai-caption-assistant-flow';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type ModalStep = 'source' | 'studio' | 'music' | 'details';

const CINEMATIC_FILTERS = [
  { name: 'Native', class: '' },
  { name: 'Beauty Pro', class: 'filter-beauty' },
  { name: 'Vivid', class: 'filter-vivid' },
  { name: 'Noir', class: 'filter-noir' },
  { name: 'Golden', class: 'filter-golden' },
  { name: 'Cyber', class: 'filter-cyber' },
  { name: 'Vintage', class: 'filter-vintage' },
  { name: 'Mono', class: 'filter-mono' },
  { name: 'Teal', class: 'filter-teal' },
  { name: 'Heat', class: 'filter-heat' }
];

const MOCK_TRACKS = [
  { id: '1', title: 'Elite Protocol', artist: 'Visionary Beats', duration: '0:30' },
  { id: '2', title: 'Future Node', artist: 'Synth Wave', duration: '0:45' },
];

export function CreatePostModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState<ModalStep>('source');
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('');
  const [media, setMedia] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [filter, setFilter] = useState<string>('');
  const [overlayText, setOverlayText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [autoCaption, setAutoCaption] = useState(true);
  const [aiSuggestions, setAiSuggestions] = useState<any>(null);
  const [sourceMode, setSourceMode] = useState<'upload' | 'camera'>('upload');
  const [selectedTrack, setSelectedTrack] = useState<any>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (sourceMode === 'camera' && isOpen && step === 'source') {
      navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      }).catch(() => toast({ variant: 'destructive', title: 'Lens Inactive', description: 'Enable camera access.' }));
    }
  }, [sourceMode, isOpen, step]);

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      canvas.getContext('2d')?.drawImage(videoRef.current, 0, 0);
      setMedia(canvas.toDataURL('image/jpeg'));
      setMediaType('image');
      setStep('studio');
    }
  };

  const handleAiAssist = async () => {
    setIsGenerating(true);
    try {
      const result = await suggestCaptions({ postText: caption, mediaDataUri: media || undefined });
      setAiSuggestions(result);
      toast({ title: "AI Synchronized", description: "Manuscript vectors generated." });
    } catch {
      toast({ title: "Error", description: "AI consensus failure.", variant: "destructive" });
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePost = () => {
    setIsPosting(true);
    setTimeout(() => {
      setIsPosting(false);
      toast({ title: "Vision Broadcasted", description: "Post live in global stream." });
      resetModal();
      onClose();
    }, 1500);
  };

  const resetModal = () => {
    setStep('source');
    setCaption('');
    setMedia(null);
    setFilter('');
    setOverlayText('');
    setAiSuggestions(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if(!open) resetModal(); onClose(); }}>
      <DialogContent className="max-w-6xl bg-black border-white/10 p-0 overflow-hidden shadow-2xl rounded-[3rem] h-[90vh]">
        <DialogHeader className="p-8 border-b border-white/5 bg-secondary/20 flex flex-row items-center justify-between">
          <div className="flex items-center gap-4">
            <Zap className="w-10 h-10 text-primary p-2 bg-primary/20 rounded-xl" />
            <DialogTitle className="text-xl font-black tracking-tighter uppercase">Mega Studio 3.0</DialogTitle>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}><X className="w-6 h-6" /></Button>
        </DialogHeader>

        <div className="grid md:grid-cols-2 h-full overflow-hidden">
          <div className="bg-zinc-950 flex flex-col border-r border-white/5 relative h-full">
            {step === 'source' ? (
              <Tabs value={sourceMode} onValueChange={(v: any) => setSourceMode(v)} className="w-full h-full">
                <TabsList className="grid grid-cols-2 bg-white/5 h-14 rounded-none border-b border-white/5">
                  <TabsTrigger value="upload" className="uppercase text-[10px] font-black tracking-widest gap-2">Registry</TabsTrigger>
                  <TabsTrigger value="camera" className="uppercase text-[10px] font-black tracking-widest gap-2">Vision Lens</TabsTrigger>
                </TabsList>
                <div className="p-12 h-full">
                  <TabsContent value="upload" className="h-full mt-0">
                    <label className="w-full h-full border-2 border-dashed border-white/10 rounded-[3rem] flex flex-col items-center justify-center gap-6 cursor-pointer hover:bg-white/5 transition-all">
                      <ImageIcon className="w-16 h-16 text-zinc-700" />
                      <p className="text-xl font-black uppercase">Sync Assets</p>
                      <input type="file" className="hidden" accept="image/*,video/*" onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setMediaType(file.type.startsWith('video') ? 'video' : 'image');
                          const r = new FileReader(); r.onload = (ev) => { setMedia(ev.target?.result as string); setStep('studio'); }; r.readAsDataURL(file);
                        }
                      }} />
                    </label>
                  </TabsContent>
                  <TabsContent value="camera" className="h-full mt-0 relative">
                     <video ref={videoRef} className="w-full h-full object-cover rounded-[3rem] bg-black" autoPlay muted />
                     <Button onClick={capturePhoto} className="absolute bottom-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full border-4 border-white/20 bg-white/10">
                        <div className="w-14 h-14 rounded-full bg-white/40" />
                     </Button>
                  </TabsContent>
                </div>
              </Tabs>
            ) : media && (
              <div className="p-8 h-full">
                <div className={cn("studio-preview-container h-full", filter)}>
                  {mediaType === 'video' ? <video src={media} className="w-full h-full object-cover" controls /> : <img src={media} className="w-full h-full object-cover" />}
                  {overlayText && <div className="studio-text-layer text-4xl font-black uppercase text-white drop-shadow-2xl">{overlayText}</div>}
                </div>
              </div>
            )}
          </div>

          <div className="p-10 space-y-10 bg-zinc-950/50 overflow-y-auto no-scrollbar">
            {step === 'studio' && (
              <div className="space-y-12 animate-in fade-in slide-in-from-right-8">
                <section className="space-y-6">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500">Cinematic Vision</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {CINEMATIC_FILTERS.map(f => (
                      <button key={f.name} onClick={() => setFilter(f.class)} className={cn("p-2 rounded-2xl border aspect-square flex flex-col items-center justify-center gap-1", filter === f.class ? "bg-primary border-primary text-black" : "bg-white/5 border-white/5")}>
                        <div className={cn("flex-1 w-full bg-zinc-800 rounded-lg", f.class)} />
                        <span className="text-[7px] font-black uppercase truncate w-full">{f.name}</span>
                      </button>
                    ))}
                  </div>
                </section>
                <section className="space-y-6">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500">Layered Studio</h4>
                  <div className="flex gap-4">
                    <Input value={overlayText} onChange={(e) => setOverlayText(e.target.value)} placeholder="Headline..." className="h-16 bg-white/5 border-white/10 rounded-2xl px-6 font-bold" />
                    <Button variant="ghost" size="icon" className="h-16 w-16 bg-white/5 rounded-2xl"><Layers className="w-6 h-6" /></Button>
                  </div>
                </section>
                <div className="flex gap-4">
                  <Button variant="outline" onClick={() => setStep('music')} className="h-20 flex-1 rounded-3xl border-white/5 bg-white/5"><Music className="w-5 h-5 text-primary mb-1" /> Audio</Button>
                  <Button onClick={() => setStep('details')} className="btn-primary-gradient h-20 flex-1 rounded-3xl font-black uppercase tracking-widest">Details</Button>
                </div>
              </div>
            )}

            {step === 'details' && (
              <div className="space-y-10 animate-in fade-in slide-in-from-right-8 h-full flex flex-col">
                <Textarea value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Architect the narrative..." className="min-h-[200px] bg-white/5 border-white/5 rounded-[2.5rem] p-8 text-lg font-medium" />
                <div className="flex items-center justify-between p-6 bg-white/5 rounded-[2rem] border border-white/5">
                  <div className="flex items-center gap-3">
                    <Wand2 className="w-5 h-5 text-accent" />
                    <span className="text-[11px] font-black uppercase tracking-widest">AI Auto-Caption Protocol</span>
                  </div>
                  <Switch checked={autoCaption} onCheckedChange={setAutoCaption} />
                </div>
                <Button onClick={handleAiAssist} disabled={isGenerating} variant="outline" className="w-full h-16 rounded-2xl border-primary/20 bg-primary/5 uppercase font-black tracking-widest text-[11px]">
                   {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5 text-accent mr-3" />} AI Strategist
                </Button>
                <div className="mt-auto flex gap-4">
                  <Button variant="ghost" onClick={() => setStep('studio')} className="h-20 w-20 rounded-3xl border bg-white/5"><ArrowLeft className="w-6 h-6" /></Button>
                  <Button onClick={handlePost} disabled={isPosting} className="flex-1 btn-primary-gradient rounded-[2.5rem] h-20 font-black uppercase tracking-widest">Broadcast</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
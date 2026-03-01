"use client";

import { useState, useRef, useEffect } from 'react';
import { X, Image as ImageIcon, Sparkles, Loader2, MapPin, Send, Plus, Camera, RefreshCcw, Zap, AlertTriangle, Type, Palette, Scissors, Check, ArrowRight, ArrowLeft, Music, Search, Play, Pause } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { suggestCaptions } from '@/ai/flows/ai-caption-assistant-flow';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type ModalStep = 'source' | 'studio' | 'music' | 'details';

const CINEMATIC_FILTERS = [
  { name: 'Native', class: '' },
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
  { id: '3', title: 'Golden Founder', artist: 'Orchestral Pro', duration: '1:00' },
  { id: '4', title: 'Pulse Check', artist: 'Haptic Audio', duration: '0:15' },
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
  const [aiSuggestions, setAiSuggestions] = useState<any>(null);
  const [sourceMode, setSourceMode] = useState<'upload' | 'camera'>('upload');
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<any>(null);
  const [musicSearch, setMusicSearch] = useState('');
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (sourceMode === 'camera' && isOpen && step === 'source') {
      const getCameraPermission = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          setHasCameraPermission(true);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Camera Access Denied',
            description: 'Please enable camera permissions in your browser settings.',
          });
        }
      };
      getCameraPermission();
    } else {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
      }
    }
  }, [sourceMode, isOpen, step]);

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        setMedia(canvas.toDataURL('image/jpeg'));
        setMediaType('image');
        setStep('studio');
      }
    }
  };

  const handleAiAssist = async () => {
    if (!caption && !media) {
      toast({ title: "Content Required", description: "Append vision text or upload media first.", variant: "destructive" });
      return;
    }

    setIsGenerating(true);
    try {
      const result = await suggestCaptions({ postText: caption, mediaDataUri: media || undefined });
      setAiSuggestions(result);
      toast({ title: "AI Synchronized", description: "Creative vectors generated successfully." });
    } catch (error) {
      toast({ title: "Error", description: "AI consensus failure. Try again.", variant: "destructive" });
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePost = () => {
    if (!media && !caption) return;
    setIsPosting(true);
    setTimeout(() => {
      setIsPosting(false);
      toast({ title: "Vision Broadcasted", description: "Your post is now live in the global stream." });
      resetModal();
      onClose();
    }, 1500);
  };

  const resetModal = () => {
    setStep('source');
    setCaption('');
    setMedia(null);
    setLocation('');
    setAiSuggestions(null);
    setFilter('');
    setOverlayText('');
    setSelectedTrack(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if(!open) resetModal(); onClose(); }}>
      <DialogContent className="max-w-6xl bg-black border-white/10 p-0 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,1)] rounded-[3rem] h-[90vh]">
        <DialogHeader className="p-8 border-b border-white/5 bg-secondary/20 flex flex-row items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary fill-primary" />
            </div>
            <div>
              <DialogTitle className="text-xl font-black tracking-tighter uppercase">
                {step === 'source' ? 'Source Capture' : step === 'studio' ? 'Pro Studio 2.0' : step === 'music' ? 'Audio Synchronization' : 'Broadcast Details'}
              </DialogTitle>
              <div className="flex gap-2 mt-1">
                <div className={cn("h-1 w-6 rounded-full transition-all", step === 'source' ? "bg-primary" : "bg-white/10")} />
                <div className={cn("h-1 w-6 rounded-full transition-all", step === 'studio' ? "bg-primary" : "bg-white/10")} />
                <div className={cn("h-1 w-6 rounded-full transition-all", step === 'music' ? "bg-primary" : "bg-white/10")} />
                <div className={cn("h-1 w-6 rounded-full transition-all", step === 'details' ? "bg-primary" : "bg-white/10")} />
              </div>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full hover:bg-white/5 transition-all">
            <X className="w-6 h-6" />
          </Button>
        </DialogHeader>

        <div className="grid md:grid-cols-2 h-full overflow-hidden">
          {/* Left Side: Media Preview */}
          <div className="bg-zinc-950 flex flex-col border-r border-white/5 relative h-full">
            {step === 'source' && (
              <Tabs value={sourceMode} onValueChange={(v: any) => setSourceMode(v)} className="w-full h-full flex flex-col">
                <TabsList className="bg-white/5 p-1 rounded-none h-14 grid grid-cols-2 border-b border-white/5">
                  <TabsTrigger value="upload" className="uppercase text-[10px] font-black tracking-widest gap-2">
                    <ImageIcon className="w-4 h-4" /> Registry
                  </TabsTrigger>
                  <TabsTrigger value="camera" className="uppercase text-[10px] font-black tracking-widest gap-2">
                    <Camera className="w-4 h-4" /> Vision Lens
                  </TabsTrigger>
                </TabsList>
                <div className="flex-1 p-8 flex flex-col overflow-hidden">
                  <TabsContent value="upload" className="h-full mt-0">
                    <label className="w-full h-full border-2 border-dashed border-white/10 rounded-[3rem] flex flex-col items-center justify-center gap-8 cursor-pointer hover:bg-white/5 transition-all group p-12 text-center">
                      <div className="w-24 h-24 rounded-[2.5rem] bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-all shadow-2xl">
                        <ImageIcon className="w-10 h-10 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-xl font-black uppercase tracking-tight">Sync Visual Assets</p>
                        <p className="text-[9px] text-zinc-500 font-black uppercase tracking-[0.4em]">8K RAW | HEVC 10-BIT | ProRes</p>
                      </div>
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*,video/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setMediaType(file.type.startsWith('video') ? 'video' : 'image');
                            const reader = new FileReader();
                            reader.onload = (e) => {
                              setMedia(e.target?.result as string);
                              setStep('studio');
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </TabsContent>
                  <TabsContent value="camera" className="h-full mt-0 relative">
                    <div className="relative h-full bg-black rounded-[2.5rem] overflow-hidden border border-white/10 group">
                       <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                       {hasCameraPermission === false && (
                         <div className="absolute inset-0 flex items-center justify-center p-8 text-center bg-black/80 backdrop-blur-lg">
                            <Alert variant="destructive" className="max-w-xs bg-black border-red-500/50">
                              <AlertTriangle className="h-5 w-5" />
                              <AlertTitle className="font-black uppercase tracking-widest text-[10px] mt-1">Lens Inactive</AlertTitle>
                              <AlertDescription className="text-[9px] font-medium opacity-80 mt-2">
                                Protocol requires vision permissions. Please enable camera access.
                              </AlertDescription>
                            </Alert>
                         </div>
                       )}
                       {hasCameraPermission === true && (
                         <div className="absolute bottom-10 left-0 right-0 flex justify-center z-10">
                            <Button 
                              onClick={capturePhoto}
                              className="w-20 h-20 rounded-full border-[6px] border-white/20 bg-white/10 backdrop-blur-xl hover:bg-white hover:border-white transition-all p-0 flex items-center justify-center btn-haptic"
                            >
                              <div className="w-14 h-14 rounded-full bg-white/30 border-4 border-black" />
                            </Button>
                         </div>
                       )}
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
            )}

            {(step !== 'source') && media && (
              <div className="p-8 flex-1 flex flex-col overflow-hidden">
                <div className={cn("studio-preview-container flex-1", filter)}>
                  {mediaType === 'video' ? (
                    <video src={media} className="w-full h-full object-cover" controls />
                  ) : (
                    <img src={media} className="w-full h-full object-cover" />
                  )}
                  {overlayText && (
                    <div className="studio-text-layer">
                      <p className="text-4xl font-black uppercase tracking-tighter drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)] text-white">
                        {overlayText}
                      </p>
                    </div>
                  )}
                  {selectedTrack && (
                    <div className="absolute bottom-6 left-6 bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 flex items-center gap-3">
                      <Music className="w-4 h-4 text-primary animate-pulse" />
                      <span className="text-[9px] font-black uppercase tracking-widest text-zinc-300">{selectedTrack.title}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Side: Controls */}
          <div className="flex flex-col p-10 space-y-10 bg-zinc-950/50 overflow-y-auto no-scrollbar h-full">
            {step === 'source' && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-20 h-20 rounded-[2.5rem] bg-white/5 flex items-center justify-center border border-white/5">
                   <Plus className="w-8 h-8 text-zinc-600" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-black uppercase tracking-tight">Awaiting Media Sync</h3>
                  <p className="text-sm text-zinc-600 font-medium">Capture or upload visual assets to initiate the visionary studio protocol.</p>
                </div>
              </div>
            )}

            {step === 'studio' && (
              <div className="space-y-12 animate-in fade-in slide-in-from-right-8">
                <section className="space-y-6">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500 flex items-center gap-3">
                    <Palette className="w-4 h-4 text-primary" /> Cinematic Profiles
                  </h4>
                  <div className="grid grid-cols-3 gap-3">
                    {CINEMATIC_FILTERS.map((f) => (
                      <button
                        key={f.name}
                        onClick={() => setFilter(f.class)}
                        className={cn(
                          "aspect-square rounded-2xl border transition-all flex flex-col items-center justify-center gap-2 group p-2",
                          filter === f.class ? "bg-primary border-primary text-black" : "bg-white/5 border-white/10 text-zinc-500 hover:bg-white/10"
                        )}
                      >
                        <div className={cn("w-full flex-1 rounded-lg bg-zinc-800", f.class)} />
                        <p className="text-[8px] font-black uppercase tracking-widest">{f.name}</p>
                      </button>
                    ))}
                  </div>
                </section>

                <section className="space-y-6">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500 flex items-center gap-3">
                    <Type className="w-4 h-4 text-primary" /> Dynamic Text
                  </h4>
                  <div className="space-y-4">
                    <Input 
                      placeholder="Protocol Headline..." 
                      className="h-16 bg-white/5 border-white/10 rounded-2xl px-6 font-bold"
                      value={overlayText}
                      onChange={(e) => setOverlayText(e.target.value)}
                    />
                  </div>
                </section>

                <div className="grid grid-cols-2 gap-4 mt-8">
                  <Button 
                    variant="outline"
                    onClick={() => setStep('music')}
                    className="h-20 rounded-3xl border-white/5 bg-white/5 hover:bg-white/10 flex flex-col gap-2"
                  >
                    <Music className="w-5 h-5 text-primary" />
                    <span className="text-[9px] font-black uppercase tracking-widest">Add Audio</span>
                  </Button>
                  <Button 
                    onClick={() => setStep('details')}
                    className="btn-primary-gradient h-20 rounded-3xl uppercase font-black tracking-widest text-[10px] gap-2"
                  >
                    Details <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}

            {step === 'music' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-8 h-full flex flex-col">
                <header className="space-y-6">
                  <div className="relative group">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-primary transition-colors" />
                    <Input 
                      value={musicSearch}
                      onChange={(e) => setMusicSearch(e.target.value)}
                      placeholder="Search Music Registry..." 
                      className="h-16 pl-16 bg-white/5 border-white/5 rounded-2xl text-[11px] font-black uppercase tracking-widest"
                    />
                  </div>
                </header>

                <div className="flex-1 overflow-y-auto no-scrollbar space-y-4">
                  {MOCK_TRACKS.map(track => (
                    <div 
                      key={track.id} 
                      onClick={() => setSelectedTrack(track)}
                      className={cn(
                        "p-6 rounded-3xl flex items-center justify-between cursor-pointer transition-all border",
                        selectedTrack?.id === track.id ? "bg-primary/10 border-primary" : "bg-white/5 border-white/5 hover:bg-white/10"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-zinc-900 flex items-center justify-center">
                          {selectedTrack?.id === track.id ? <Pause className="w-5 h-5 text-primary fill-primary" /> : <Play className="w-5 h-5 text-zinc-600" />}
                        </div>
                        <div>
                          <p className="text-sm font-black uppercase tracking-tight">{track.title}</p>
                          <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest">{track.artist}</p>
                        </div>
                      </div>
                      <span className="text-[9px] font-black text-zinc-600">{track.duration}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  onClick={() => setStep('studio')}
                  className="w-full btn-primary-gradient h-20 rounded-3xl uppercase font-black tracking-widest text-[11px] mt-auto"
                >
                  Synchronize Audio
                </Button>
              </div>
            )}

            {step === 'details' && (
              <div className="space-y-10 animate-in fade-in slide-in-from-right-8 h-full flex flex-col">
                <div className="space-y-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-600 ml-1">Vision Manuscript</label>
                    <Textarea 
                      placeholder="Architect the professional narrative..." 
                      className="min-h-[180px] resize-none bg-white/5 border-white/5 rounded-3xl focus-visible:ring-1 focus-visible:ring-primary/50 text-base font-medium p-8 leading-relaxed"
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-600 ml-1">Spatial Registry</label>
                    <div className="relative group">
                      <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-primary transition-colors" />
                      <Input 
                        placeholder="Global Hub Node" 
                        className="h-16 pl-16 bg-white/5 border-white/5 rounded-2xl focus:border-primary/50 transition-all text-[11px] font-black uppercase tracking-widest"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-6 pt-6 border-t border-white/5">
                  <Button 
                    onClick={handleAiAssist} 
                    disabled={isGenerating || isPosting}
                    variant="outline" 
                    className="w-full justify-center gap-4 border-primary/20 hover:border-primary group h-16 rounded-2xl bg-primary/5 transition-all"
                  >
                    {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5 text-accent group-hover:animate-pulse" />}
                    <span className="text-[11px] font-black uppercase tracking-[0.4em]">AI Strategist</span>
                  </Button>

                  {aiSuggestions && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                      <div className="flex flex-wrap gap-2">
                        {aiSuggestions.hashtags.map((h: string) => (
                          <Badge key={h} className="text-[9px] bg-primary/10 text-primary border-none font-black px-3 py-1.5 rounded-lg">{h}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-auto pt-10 flex gap-4">
                  <Button 
                    variant="ghost" 
                    className="h-20 w-20 rounded-3xl border border-white/5 bg-white/5 hover:bg-white/10"
                    onClick={() => setStep('studio')}
                  >
                    <ArrowLeft className="w-6 h-6" />
                  </Button>
                  <Button 
                    disabled={isPosting || (!media && !caption)}
                    onClick={handlePost}
                    className="flex-1 btn-primary-gradient rounded-[2.5rem] h-20 shadow-2xl shadow-primary/20 group uppercase text-[13px] font-black tracking-[0.4em]"
                  >
                    {isPosting ? <Loader2 className="w-6 h-6 animate-spin" /> : "Broadcast"}
                    {!isPosting && <Send className="w-6 h-6 ml-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
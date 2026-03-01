"use client";

import { useState, useRef, useEffect } from 'react';
import { X, Image as ImageIcon, Sparkles, Loader2, MapPin, Send, Plus, Camera, RefreshCcw, Zap, AlertTriangle } from 'lucide-react';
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

export function CreatePostModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('');
  const [media, setMedia] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<any>(null);
  const [mode, setMode] = useState<'upload' | 'camera'>('upload');
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (mode === 'camera' && isOpen) {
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
      // Stop camera when not in use
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
      }
    }
  }, [mode, isOpen]);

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
        setMode('upload');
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
      setCaption('');
      setMedia(null);
      setLocation('');
      setAiSuggestions(null);
      onClose();
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl bg-black border-white/10 p-0 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,1)] rounded-[3rem] h-[85vh]">
        <DialogHeader className="p-8 border-b border-white/5 bg-secondary/20 flex flex-row items-center justify-between">
          <div className="flex items-center gap-4">
            <Zap className="w-6 h-6 text-primary fill-primary" />
            <DialogTitle className="text-2xl font-black tracking-tighter uppercase">Initiate Vision Capture</DialogTitle>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full hover:bg-white/5 transition-all">
            <X className="w-6 h-6" />
          </Button>
        </DialogHeader>

        <div className="grid md:grid-cols-2 h-full">
          <div className="bg-zinc-950 flex flex-col border-r border-white/5 relative">
            <Tabs value={mode} onValueChange={(v: any) => setMode(v)} className="w-full flex-1 flex flex-col">
              <TabsList className="bg-white/5 p-1 rounded-none h-14 grid grid-cols-2">
                <TabsTrigger value="upload" className="uppercase text-[10px] font-black tracking-widest gap-2">
                   <ImageIcon className="w-4 h-4" /> Gallery
                </TabsTrigger>
                <TabsTrigger value="camera" className="uppercase text-[10px] font-black tracking-widest gap-2">
                   <Camera className="w-4 h-4" /> Vision Lens
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="upload" className="flex-1 p-10 mt-0 flex flex-col items-center justify-center">
                {media ? (
                  <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden group shadow-2xl border border-white/10 bg-black">
                    {mediaType === 'video' ? (
                       <video src={media} className="w-full h-full object-cover" controls />
                    ) : (
                       <img src={media} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                      <Button 
                        variant="destructive" 
                        className="rounded-full h-14 px-10 font-black uppercase tracking-widest text-xs gap-3"
                        onClick={() => setMedia(null)}
                      >
                        <RefreshCcw className="w-5 h-5" />
                        Reset Assets
                      </Button>
                    </div>
                  </div>
                ) : (
                  <label className="w-full h-full border-2 border-dashed border-white/10 rounded-[3rem] flex flex-col items-center justify-center gap-8 cursor-pointer hover:bg-white/5 transition-all group p-12 text-center">
                    <div className="w-28 h-28 rounded-[2.5rem] bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-all shadow-[0_0_50px_rgba(102,172,255,0.1)]">
                      <ImageIcon className="w-12 h-12 text-primary" />
                    </div>
                    <div>
                      <p className="text-xl font-black uppercase tracking-tight">Sync Visual Assets</p>
                      <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.4em] mt-3">Advanced: 8K RAW | HEVC 10-BIT | ProRes</p>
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
                          reader.onload = (e) => setMedia(e.target?.result as string);
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                )}
              </TabsContent>

              <TabsContent value="camera" className="flex-1 p-10 mt-0 flex flex-col">
                <div className="relative flex-1 bg-black rounded-[2.5rem] overflow-hidden border border-white/10 group">
                   <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                   
                   {hasCameraPermission === false && (
                     <div className="absolute inset-0 flex items-center justify-center p-8 text-center bg-black/80 backdrop-blur-lg">
                        <Alert variant="destructive" className="max-w-xs bg-black border-red-500/50">
                          <AlertTriangle className="h-5 w-5" />
                          <AlertTitle className="font-black uppercase tracking-widest text-xs mt-1">Lens Inactive</AlertTitle>
                          <AlertDescription className="text-[10px] font-medium opacity-80 mt-2">
                             Protocol requires biometric vision permissions. Please enable camera access in system settings.
                          </AlertDescription>
                        </Alert>
                     </div>
                   )}

                   {hasCameraPermission === true && (
                     <div className="absolute bottom-10 left-0 right-0 flex justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button 
                          onClick={capturePhoto}
                          className="w-20 h-20 rounded-full border-[6px] border-white/20 bg-white/10 backdrop-blur-xl hover:bg-white hover:border-white transition-all p-0 flex items-center justify-center"
                        >
                          <div className="w-14 h-14 rounded-full bg-white/30 border-4 border-black" />
                        </Button>
                     </div>
                   )}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="flex flex-col p-10 space-y-10 bg-zinc-950/50 overflow-y-auto no-scrollbar">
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
                <span className="text-[11px] font-black uppercase tracking-[0.4em]">Visionary AI Strategist</span>
              </Button>

              {aiSuggestions && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                  <div className="flex flex-wrap gap-3">
                    {aiSuggestions.hashtags.map((h: string) => (
                      <Badge key={h} variant="secondary" className="text-[9px] bg-primary/10 text-primary border-none font-black px-4 py-2 rounded-xl">{h}</Badge>
                    ))}
                  </div>
                  <div className="space-y-3 max-h-[150px] overflow-y-auto no-scrollbar pr-2">
                    {aiSuggestions.suggestedCaptions.map((s: string, idx: number) => (
                      <button 
                        key={idx}
                        onClick={() => setCaption(s)}
                        className="w-full text-left p-5 text-[11px] rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all font-medium leading-relaxed"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-auto pt-6">
              <Button 
                disabled={isPosting || (!media && !caption)}
                onClick={handlePost}
                className="w-full btn-primary-gradient rounded-3xl h-20 shadow-2xl shadow-primary/20 group uppercase text-[13px] font-black tracking-[0.4em]"
              >
                {isPosting ? <Loader2 className="w-6 h-6 animate-spin" /> : "Broadcast to Stream"}
                {!isPosting && <Send className="w-6 h-6 ml-4 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
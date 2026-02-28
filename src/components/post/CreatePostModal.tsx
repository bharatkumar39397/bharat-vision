
"use client";

import { useState } from 'react';
import { X, Image as ImageIcon, Sparkles, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { suggestCaptions } from '@/ai/flows/ai-caption-assistant-flow';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

export function CreatePostModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<any>(null);
  const { toast } = useToast();

  const handleAiAssist = async () => {
    if (!caption && !image) {
      toast({ title: "Content Required", description: "Write something or upload an image first!", variant: "destructive" });
      return;
    }

    setIsGenerating(true);
    try {
      const result = await suggestCaptions({ postText: caption, mediaDataUri: image || undefined });
      setAiSuggestions(result);
    } catch (error) {
      toast({ title: "Error", description: "Could not generate captions. Try again.", variant: "destructive" });
    } finally {
      setIsGenerating(false);
    }
  };

  const selectSuggestion = (text: string) => {
    setCaption(text);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-card border-border p-0 overflow-hidden">
        <DialogHeader className="p-4 border-b border-border flex flex-row items-center justify-between">
          <DialogTitle>Create New Post</DialogTitle>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
            <X className="w-5 h-5" />
          </Button>
        </DialogHeader>

        <div className="grid md:grid-cols-2 h-[500px]">
          <div className="bg-secondary/30 flex flex-col items-center justify-center p-6 border-r border-border">
            {image ? (
              <div className="relative w-full h-full rounded-lg overflow-hidden">
                <img src={image} className="w-full h-full object-cover" />
                <Button 
                  size="icon" 
                  variant="destructive" 
                  className="absolute top-2 right-2 rounded-full h-8 w-8"
                  onClick={() => setImage(null)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
                  <ImageIcon className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Share your vision</p>
                  <p className="text-xs text-muted-foreground">Upload high-quality images</p>
                </div>
                <Button variant="secondary" className="rounded-full">Select from computer</Button>
                <input 
                  type="file" 
                  className="hidden" 
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (e) => setImage(e.target?.result as string);
                      reader.readAsDataURL(file);
                    }
                  }}
                />
              </div>
            )}
          </div>

          <div className="flex flex-col p-4 space-y-4">
            <Textarea 
              placeholder="What's on your mind?" 
              className="flex-1 resize-none bg-transparent border-none focus-visible:ring-0 p-0 text-lg"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
            />

            <div className="space-y-3">
              <Button 
                onClick={handleAiAssist} 
                disabled={isGenerating}
                variant="outline" 
                className="w-full justify-start gap-2 border-primary/20 hover:border-primary group"
              >
                {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-accent group-hover:animate-pulse" />}
                <span className="text-xs font-semibold uppercase tracking-widest">AI Caption Assistant</span>
              </Button>

              {aiSuggestions && (
                <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2">
                  <div className="flex flex-wrap gap-2">
                    {aiSuggestions.hashtags.map((h: string) => (
                      <Badge key={h} variant="secondary" className="text-[10px] bg-primary/10 text-primary border-none">{h}</Badge>
                    ))}
                    {aiSuggestions.emojis.map((e: string) => (
                      <span key={e} className="text-lg">{e}</span>
                    ))}
                  </div>
                  <div className="space-y-2 max-h-[150px] overflow-y-auto pr-2">
                    {aiSuggestions.suggestedCaptions.map((s: string, idx: number) => (
                      <button 
                        key={idx}
                        onClick={() => selectSuggestion(s)}
                        className="w-full text-left p-2 text-xs rounded-lg hover:bg-secondary border border-border transition-colors truncate"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Button className="w-full btn-primary-gradient rounded-full h-12 shadow-lg shadow-primary/20">
              Share Post
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

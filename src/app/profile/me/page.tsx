"use client";

import { Navigation } from '@/components/layout/Navigation';
import { useState } from 'react';
import { Settings, Grid, Bookmark, User, Star, CheckCircle2, Hexagon, LogOut } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

export default function ProfilePage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white flex">
      <Navigation onCreatePost={() => setIsCreateModalOpen(true)} />
      
      <main className="flex-1 md:ml-20 xl:ml-72 flex flex-col items-center pb-20 md:pb-0">
        <header className="w-full max-w-5xl px-6 md:px-12 py-16 space-y-12">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-[3.5rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity animate-pulse" />
              <Avatar className="w-48 h-48 ring-[6px] ring-amber-500 ring-offset-[10px] ring-offset-black transition-transform duration-700 group-hover:scale-105">
                <AvatarImage src="https://picsum.photos/seed/founder/400/400" />
                <AvatarFallback>BK</AvatarFallback>
              </Avatar>
              <div className="absolute -top-4 -right-4 bg-amber-500 rounded-full p-3 founder-glow shadow-2xl animate-float">
                <Star className="w-8 h-8 text-black fill-black" />
              </div>
            </div>

            <div className="flex-1 text-center md:text-left space-y-8">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <h1 className="text-3xl font-black tracking-tighter uppercase">Bharat Kumar Sah</h1>
                  <CheckCircle2 className="w-6 h-6 text-primary fill-primary drop-shadow-[0_0_10px_rgba(102,172,255,0.5)]" />
                </div>
                <div className="flex items-center justify-center gap-4">
                  <Button variant="outline" className="h-12 rounded-2xl border-white/5 bg-white/5 hover:bg-white/10 text-[10px] font-black uppercase tracking-widest px-8">Edit Protocol</Button>
                  <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl bg-white/5 hover:bg-white/10">
                    <Settings className="w-6 h-6" />
                  </Button>
                </div>
              </div>

              <div className="flex justify-center md:justify-start gap-12">
                <div className="text-center md:text-left">
                  <p className="text-2xl font-black">1.2K</p>
                  <p className="text-[10px] text-zinc-600 font-black uppercase tracking-[0.3em]">Visions</p>
                </div>
                <div className="text-center md:text-left">
                  <p className="text-2xl font-black">42.5M</p>
                  <p className="text-[10px] text-zinc-600 font-black uppercase tracking-[0.3em]">Syncs</p>
                </div>
                <div className="text-center md:text-left">
                  <p className="text-2xl font-black">10</p>
                  <p className="text-[10px] text-zinc-600 font-black uppercase tracking-[0.3em]">Registry</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <Hexagon className="w-5 h-5 text-amber-500 fill-amber-500 founder-glow" />
                  <p className="text-sm font-black text-amber-500 uppercase tracking-widest">Golden Founder System Architect</p>
                </div>
                <p className="text-sm text-zinc-400 font-medium leading-relaxed max-w-xl">
                  Engineering the next generation of professional identity. Building the global visionary protocol. #Founder #Visionary #Architect
                </p>
              </div>
            </div>
          </div>

          <Tabs defaultValue="grid" className="w-full">
            <TabsList className="w-full bg-transparent border-t border-white/5 rounded-none p-0 h-16 flex gap-12">
              <TabsTrigger value="grid" className="flex items-center gap-2 h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-widest transition-all">
                <Grid className="w-4 h-4" /> Vision Stream
              </TabsTrigger>
              <TabsTrigger value="reels" className="flex items-center gap-2 h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-widest transition-all">
                <Hexagon className="w-4 h-4" /> Nodes
              </TabsTrigger>
              <TabsTrigger value="saved" className="flex items-center gap-2 h-full rounded-none border-t-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary uppercase text-[10px] font-black tracking-widest transition-all">
                <Bookmark className="w-4 h-4" /> Protocol
              </TabsTrigger>
            </TabsList>

            <TabsContent value="grid" className="py-8 grid grid-cols-3 gap-1 md:gap-4">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="aspect-square relative overflow-hidden group cursor-pointer rounded-xl md:rounded-3xl bg-zinc-900 border border-white/5">
                  <img 
                    src={`https://picsum.photos/seed/profile${i}/800/800`} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                    alt="Profile vision"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-8">
                    <div className="flex items-center gap-2">
                      <Star className="w-5 h-5 text-white fill-white" />
                      <span className="font-black text-sm">42K</span>
                    </div>
                  </div>
                </div>
              ))}
            </TabsContent>
          </Tabs>
        </header>
      </main>
    </div>
  );
}
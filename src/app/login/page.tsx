"use client";

import { useState } from 'react';
import { Hexagon, Mail, Phone, Lock, ArrowRight, Github, Chrome, User, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { ForgotPasswordModal } from '@/components/auth/ForgotPasswordModal';
import Link from 'next/link';

export default function LoginPage() {
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulated elite protocol access
    setTimeout(() => {
      window.location.href = '/';
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 relative overflow-hidden vision-grid">
      {/* Animated Vision Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[150px] animate-float" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-accent/10 rounded-full blur-[150px] animate-float [animation-delay:2s]" />
      
      <div className="w-full max-w-md z-10 space-y-8">
        <div className="text-center space-y-3 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-[2.5rem] bg-gradient-to-br from-primary to-accent mb-4 shadow-[0_0_50px_rgba(102,172,255,0.3)] group cursor-pointer transition-transform duration-700 hover:rotate-[360deg]">
            <Hexagon className="text-background fill-background w-10 h-10" />
          </div>
          <h1 className="text-5xl font-black tracking-tighter bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
            BHARAT VISION
          </h1>
          <p className="text-muted-foreground font-bold uppercase tracking-[0.5em] text-[10px]">
            The Elite Professional Protocol
          </p>
        </div>

        <Card className="glass-card border-white/10 shadow-2xl animate-fade-in [animation-delay:200ms] overflow-hidden rounded-[3rem]">
          <CardHeader className="p-1">
            <Tabs defaultValue="username" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-secondary/30 rounded-none h-14 p-1">
                <TabsTrigger value="username" className="data-[state=active]:bg-white/10 data-[state=active]:text-white uppercase text-[10px] font-black tracking-widest rounded-2xl transition-all">
                  Username
                </TabsTrigger>
                <TabsTrigger value="email" className="data-[state=active]:bg-white/10 data-[state=active]:text-white uppercase text-[10px] font-black tracking-widest rounded-2xl transition-all">
                  Email
                </TabsTrigger>
                <TabsTrigger value="mobile" className="data-[state=active]:bg-white/10 data-[state=active]:text-white uppercase text-[10px] font-black tracking-widest rounded-2xl transition-all">
                  Mobile
                </TabsTrigger>
              </TabsList>

              <div className="p-6 pt-8">
                <TabsContent value="username" className="mt-0 space-y-4 animate-in fade-in slide-in-from-left-4">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="username" className="text-[10px] uppercase tracking-[0.2em] font-black text-zinc-500 ml-1">Vision ID</Label>
                      <div className="relative group">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-primary transition-colors" />
                        <Input id="username" placeholder="bharat_founder" className="h-14 pl-12 bg-white/5 border-white/5 focus:border-primary/50 transition-all rounded-2xl placeholder:text-zinc-700" required />
                      </div>
                    </div>
                    <LoginFormFields isLoading={isLoading} onForgot={() => setIsForgotPasswordOpen(true)} />
                  </form>
                </TabsContent>

                <TabsContent value="email" className="mt-0 space-y-4 animate-in fade-in slide-in-from-left-4">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-[10px] uppercase tracking-[0.2em] font-black text-zinc-500 ml-1">Secure Email</Label>
                      <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-primary transition-colors" />
                        <Input id="email" type="email" placeholder="visionary@bharat.com" className="h-14 pl-12 bg-white/5 border-white/5 focus:border-primary/50 transition-all rounded-2xl placeholder:text-zinc-700" required />
                      </div>
                    </div>
                    <LoginFormFields isLoading={isLoading} onForgot={() => setIsForgotPasswordOpen(true)} />
                  </form>
                </TabsContent>

                <TabsContent value="mobile" className="mt-0 space-y-4 animate-in fade-in slide-in-from-left-4">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="mobile" className="text-[10px] uppercase tracking-[0.2em] font-black text-zinc-500 ml-1">Encrypted Mobile</Label>
                      <div className="relative group">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-primary transition-colors" />
                        <Input id="mobile" type="tel" placeholder="+91 00000 00000" className="h-14 pl-12 bg-white/5 border-white/5 focus:border-primary/50 transition-all rounded-2xl placeholder:text-zinc-700" required />
                      </div>
                    </div>
                    <LoginFormFields isLoading={isLoading} onForgot={() => setIsForgotPasswordOpen(true)} />
                  </form>
                </TabsContent>
              </div>
            </Tabs>
          </CardHeader>

          <CardContent className="pt-0 pb-8 px-6">
            <div className="relative flex items-center gap-4 my-6">
              <div className="h-px bg-white/5 flex-1" />
              <span className="text-[9px] text-zinc-600 uppercase tracking-[0.4em] font-black">Elite Pass</span>
              <div className="h-px bg-white/5 flex-1" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10 rounded-2xl h-14 transition-all uppercase text-[10px] font-black tracking-widest gap-3">
                <Chrome className="w-4 h-4" /> Google
              </Button>
              <Button variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10 rounded-2xl h-14 transition-all uppercase text-[10px] font-black tracking-widest gap-3">
                <Github className="w-4 h-4" /> GitHub
              </Button>
            </div>

            <p className="text-center text-[11px] text-zinc-500 mt-8">
              New to the protocol? {" "}
              <Link href="/signup" className="text-primary font-black hover:underline hover:text-white transition-colors">INITIATE ACCOUNT</Link>
            </p>
          </CardContent>
        </Card>

        <p className="text-center text-[9px] text-zinc-700 uppercase tracking-[0.6em] font-black opacity-50">
          RSA-4096 BIT END-TO-END ENCRYPTION ACTIVE
        </p>
      </div>

      <ForgotPasswordModal isOpen={isForgotPasswordOpen} onClose={() => setIsForgotPasswordOpen(false)} />
    </div>
  );
}

function LoginFormFields({ isLoading, onForgot }: { isLoading: boolean, onForgot: () => void }) {
  return (
    <>
      <div className="space-y-2">
        <div className="flex items-center justify-between ml-1">
          <Label htmlFor="pass" className="text-[10px] uppercase tracking-[0.2em] font-black text-zinc-500">Master Password</Label>
          <button 
            type="button" 
            onClick={onForgot}
            className="text-[9px] text-primary hover:text-accent font-black uppercase tracking-widest transition-colors"
          >
            Recover Access
          </button>
        </div>
        <div className="relative group">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-primary transition-colors" />
          <Input id="pass" type="password" placeholder="••••••••" className="h-14 pl-12 bg-white/5 border-white/5 focus:border-primary/50 transition-all rounded-2xl" required />
        </div>
      </div>
      <Button type="submit" disabled={isLoading} className="w-full btn-primary-gradient rounded-2xl h-14 shadow-2xl shadow-primary/20 group uppercase text-[12px] font-black tracking-[0.2em] mt-4">
        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Access Protocol"}
        {!isLoading && <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />}
      </Button>
    </>
  );
}

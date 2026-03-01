
"use client";

import { useState } from 'react';
import { Hexagon, Mail, Phone, Lock, ArrowRight, Github, Chrome } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { ForgotPasswordModal } from '@/components/auth/ForgotPasswordModal';
import Link from 'next/link';

export default function LoginPage() {
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login delay
    setTimeout(() => setIsLoading(false), 1500);
  };

  return (
    <div className="min-h-screen bg-[#0A0C10] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px]" />

      <div className="w-full max-w-md z-10 space-y-8">
        <div className="text-center space-y-2 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent mb-4 shadow-2xl shadow-primary/20">
            <Hexagon className="text-background fill-background w-8 h-8" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tighter bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
            Welcome to Bharat Vision
          </h1>
          <p className="text-muted-foreground font-medium uppercase tracking-widest text-[10px]">
            Elite Professional Network
          </p>
        </div>

        <Card className="glass-card border-white/5 shadow-2xl animate-fade-in [animation-delay:200ms]">
          <CardHeader>
            <Tabs defaultValue="email" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-secondary/50 rounded-xl p-1">
                <TabsTrigger value="email" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  Email ID
                </TabsTrigger>
                <TabsTrigger value="mobile" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  Mobile No.
                </TabsTrigger>
              </TabsList>

              <TabsContent value="email" className="mt-6">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs uppercase tracking-wider text-muted-foreground ml-1">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Input id="email" type="email" placeholder="ceo@bharatvision.com" className="pl-10 bg-white/5 border-white/10 focus:border-primary transition-all rounded-xl h-11" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between ml-1">
                      <Label htmlFor="pass-email" className="text-xs uppercase tracking-wider text-muted-foreground">Password</Label>
                      <button 
                        type="button" 
                        onClick={() => setIsForgotPasswordOpen(true)}
                        className="text-[10px] text-primary hover:text-accent font-bold uppercase transition-colors"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Input id="pass-email" type="password" placeholder="••••••••" className="pl-10 bg-white/5 border-white/10 focus:border-primary transition-all rounded-xl h-11" required />
                    </div>
                  </div>
                  <Button type="submit" disabled={isLoading} className="w-full btn-primary-gradient rounded-xl h-12 shadow-xl shadow-primary/20 group">
                    {isLoading ? "Authenticating..." : "Sign In to Vision"}
                    {!isLoading && <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="mobile" className="mt-6">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="mobile" className="text-xs uppercase tracking-wider text-muted-foreground ml-1">Mobile Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Input id="mobile" type="tel" placeholder="+91 98765 43210" className="pl-10 bg-white/5 border-white/10 focus:border-primary transition-all rounded-xl h-11" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between ml-1">
                      <Label htmlFor="pass-mobile" className="text-xs uppercase tracking-wider text-muted-foreground">Password</Label>
                      <button 
                        type="button" 
                        onClick={() => setIsForgotPasswordOpen(true)}
                        className="text-[10px] text-primary hover:text-accent font-bold uppercase transition-colors"
                      >
                        Forgot?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Input id="pass-mobile" type="password" placeholder="••••••••" className="pl-10 bg-white/5 border-white/10 focus:border-primary transition-all rounded-xl h-11" required />
                    </div>
                  </div>
                  <Button type="submit" disabled={isLoading} className="w-full btn-primary-gradient rounded-xl h-12 shadow-xl shadow-primary/20 group">
                    {isLoading ? "Connecting..." : "Continue with Mobile"}
                    {!isLoading && <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardHeader>

          <CardContent className="pt-2">
            <div className="relative flex items-center gap-4 my-4">
              <div className="h-px bg-white/5 flex-1" />
              <span className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-bold">Or Connect With</span>
              <div className="h-px bg-white/5 flex-1" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10 rounded-xl h-11 transition-all">
                <Chrome className="w-4 h-4 mr-2" />
                Google
              </Button>
              <Button variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10 rounded-xl h-11 transition-all">
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </Button>
            </div>
          </CardContent>

          <CardFooter className="flex flex-col gap-4 border-t border-white/5 mt-4 pt-6">
            <p className="text-sm text-center text-muted-foreground">
              New to the vision? {" "}
              <Link href="/signup" className="text-primary font-bold hover:underline">Create an Elite Account</Link>
            </p>
          </CardFooter>
        </Card>

        <p className="text-center text-[10px] text-muted-foreground uppercase tracking-widest opacity-50">
          Secure biometric encryption enabled by Bharat Auth
        </p>
      </div>

      <ForgotPasswordModal isOpen={isForgotPasswordOpen} onClose={() => setIsForgotPasswordOpen(false)} />
    </div>
  );
}

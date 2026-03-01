"use client";

import { useState } from 'react';
import { X, ShieldCheck, ArrowRight, CheckCircle2, Loader2, KeyRound } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

type RecoveryStep = 'identity' | 'otp' | 'reset' | 'success';

export function ForgotPasswordModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState<RecoveryStep>('identity');
  const [identity, setIdentity] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identity) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
      toast({ title: "Secure Code Sent", description: "Identity verification initiated via private channel." });
    }, 1200);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 6) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('reset');
    }, 1000);
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('success');
    }, 1500);
  };

  const resetAll = () => {
    setStep('identity');
    setIdentity('');
    setOtp('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={resetAll}>
      <DialogContent className="max-w-md bg-black border-white/10 p-0 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,1)] rounded-[3rem]">
        <DialogHeader className="p-8 border-b border-white/5 bg-secondary/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-primary/10 shadow-[0_0_30px_rgba(102,172,255,0.1)]">
                <ShieldCheck className="w-6 h-6 text-primary" />
              </div>
              <DialogTitle className="text-2xl font-black tracking-tighter uppercase">Protocol Recovery</DialogTitle>
            </div>
            <Button variant="ghost" size="icon" onClick={resetAll} className="rounded-full hover:bg-white/5 transition-all">
              <X className="w-5 h-5" />
            </Button>
          </div>
        </DialogHeader>

        <div className="p-10">
          {step === 'identity' && (
            <form onSubmit={handleSendOtp} className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <div className="space-y-3">
                <Label className="text-[10px] uppercase tracking-[0.4em] font-black text-zinc-500 ml-1">Identity Vector (Email/Mobile/ID)</Label>
                <Input 
                  placeholder="ID-000000" 
                  value={identity}
                  onChange={(e) => setIdentity(e.target.value)}
                  className="bg-white/5 border-white/5 h-16 rounded-2xl focus:border-primary/50 text-center font-bold tracking-widest transition-all text-xl"
                  required
                />
                <p className="text-[9px] text-zinc-600 uppercase tracking-widest ml-1 font-black">
                  * Biometric or secondary verification may be required
                </p>
              </div>
              <Button type="submit" disabled={isLoading} className="w-full btn-primary-gradient rounded-2xl h-16 shadow-2xl shadow-primary/20 uppercase font-black tracking-[0.3em] text-[12px]">
                {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Initiate Verification"}
              </Button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 text-center">
              <div className="space-y-6">
                <div className="space-y-4">
                  <Label className="text-[10px] uppercase tracking-[0.4em] font-black text-zinc-500">Encrypted Pulse Code</Label>
                  <Input 
                    placeholder="0 0 0 0 0 0" 
                    value={otp}
                    maxLength={6}
                    onChange={(e) => setOtp(e.target.value)}
                    className="bg-white/5 border-white/5 h-20 text-center text-4xl font-black tracking-[1em] rounded-2xl focus:border-primary/50 transition-all placeholder:text-zinc-800"
                    required
                  />
                </div>
                <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">
                  Vector remains active for <span className="text-primary animate-pulse">01:59</span>
                </p>
              </div>
              <Button type="submit" disabled={isLoading || otp.length < 6} className="w-full btn-primary-gradient rounded-2xl h-16 shadow-2xl shadow-primary/20 uppercase font-black tracking-[0.3em] text-[12px]">
                {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Authorize Access"}
              </Button>
              <button type="button" className="text-[9px] uppercase tracking-[0.4em] font-black text-zinc-600 hover:text-white transition-colors">
                Redeliver Pulse Code?
              </button>
            </form>
          )}

          {step === 'reset' && (
            <form onSubmit={handleReset} className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <div className="space-y-3 group">
                <Label className="text-[10px] uppercase tracking-[0.4em] font-black text-zinc-500 ml-1">New Master Pass</Label>
                <div className="relative">
                  <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-primary" />
                  <Input type="password" placeholder="••••••••" className="h-16 pl-12 bg-white/5 border-white/5 rounded-2xl focus:border-primary/50" required />
                </div>
              </div>
              <div className="space-y-3 group">
                <Label className="text-[10px] uppercase tracking-[0.4em] font-black text-zinc-500 ml-1">Confirm Protocol Pass</Label>
                <div className="relative">
                  <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-primary" />
                  <Input type="password" placeholder="••••••••" className="h-16 pl-12 bg-white/5 border-white/5 rounded-2xl focus:border-primary/50" required />
                </div>
              </div>
              <Button type="submit" disabled={isLoading} className="w-full btn-primary-gradient rounded-2xl h-16 shadow-2xl shadow-primary/20 uppercase font-black tracking-[0.3em] text-[12px] mt-6">
                {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Seal Protocol"}
              </Button>
            </form>
          )}

          {step === 'success' && (
            <div className="text-center space-y-10 py-6 animate-in zoom-in-95 duration-700">
              <div className="w-28 h-28 bg-emerald-500/10 rounded-[2.5rem] flex items-center justify-center mx-auto ring-4 ring-emerald-500/20 shadow-[0_0_50px_rgba(16,185,129,0.2)]">
                <CheckCircle2 className="w-14 h-14 text-emerald-500" />
              </div>
              <div className="space-y-4">
                <h3 className="text-3xl font-black text-white tracking-tighter uppercase">Protocol Restored</h3>
                <p className="text-xs text-zinc-500 uppercase tracking-widest font-black leading-relaxed">Your elite vision credentials have been successfully updated and encrypted.</p>
              </div>
              <Button onClick={resetAll} className="w-full bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-[0.3em] rounded-2xl h-16 shadow-2xl shadow-emerald-500/20 text-[12px]">
                Return to Entry
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
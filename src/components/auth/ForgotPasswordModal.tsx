
"use client";

import { useState } from 'react';
import { X, ShieldCheck, Mail, Phone, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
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
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
      toast({ title: "OTP Sent", description: "Verification code sent to your registered contact." });
    }, 1200);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 4) return;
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
      <DialogContent className="max-w-md bg-[#0D0F14] border-white/5 p-0 overflow-hidden shadow-2xl">
        <DialogHeader className="p-6 border-b border-white/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary/10">
                <ShieldCheck className="w-5 h-5 text-primary" />
              </div>
              <DialogTitle className="text-xl font-bold tracking-tight">Account Recovery</DialogTitle>
            </div>
            <Button variant="ghost" size="icon" onClick={resetAll} className="rounded-full hover:bg-white/5">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="p-6">
          {step === 'identity' && (
            <form onSubmit={handleSendOtp} className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-widest text-muted-foreground ml-1">Email or Mobile</Label>
                <Input 
                  placeholder="Enter registered ID" 
                  value={identity}
                  onChange={(e) => setIdentity(e.target.value)}
                  className="bg-white/5 border-white/10 h-12 rounded-xl focus:border-primary transition-all"
                  required
                />
                <p className="text-[10px] text-muted-foreground ml-1 italic">
                  * System will auto-detect method for secure delivery
                </p>
              </div>
              <Button type="submit" disabled={isLoading} className="w-full btn-primary-gradient rounded-xl h-12 shadow-lg shadow-primary/20">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Send Secure OTP"}
              </Button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-6 animate-in fade-in slide-in-from-bottom-2 text-center">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-widest text-muted-foreground">Verification Code</Label>
                  <div className="flex justify-center gap-2">
                    <Input 
                      placeholder="000000" 
                      value={otp}
                      maxLength={6}
                      onChange={(e) => setOtp(e.target.value)}
                      className="bg-white/5 border-white/10 h-16 text-center text-3xl font-bold tracking-[0.5em] rounded-xl focus:border-primary transition-all"
                      required
                    />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Code expires in <span className="text-primary font-bold">02:59</span>
                </p>
              </div>
              <Button type="submit" disabled={isLoading || otp.length < 4} className="w-full btn-primary-gradient rounded-xl h-12 shadow-lg shadow-primary/20">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Verify Identity"}
              </Button>
              <button type="button" className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground hover:text-primary transition-colors">
                Didn't receive code? Resend
              </button>
            </form>
          )}

          {step === 'reset' && (
            <form onSubmit={handleReset} className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-widest text-muted-foreground ml-1">New Password</Label>
                <Input type="password" placeholder="••••••••" className="bg-white/5 border-white/10 h-12 rounded-xl" required />
              </div>
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-widest text-muted-foreground ml-1">Confirm New Password</Label>
                <Input type="password" placeholder="••••••••" className="bg-white/5 border-white/10 h-12 rounded-xl" required />
              </div>
              <Button type="submit" disabled={isLoading} className="w-full btn-primary-gradient rounded-xl h-12 shadow-lg shadow-primary/20 mt-4">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Secure My Account"}
              </Button>
            </form>
          )}

          {step === 'success' && (
            <div className="text-center space-y-6 py-4 animate-in zoom-in-95 duration-300">
              <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto ring-4 ring-emerald-500/20">
                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white tracking-tight">Access Restored</h3>
                <p className="text-sm text-muted-foreground">Your elite credentials have been successfully updated.</p>
              </div>
              <Button onClick={resetAll} className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl h-12">
                Back to Sign In
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

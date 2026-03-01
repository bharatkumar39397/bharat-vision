"use client";

import Link from 'next/link';
import { Hexagon, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 text-center vision-grid">
      <div className="space-y-8 animate-in fade-in zoom-in duration-700">
        <div className="w-24 h-24 rounded-[2.5rem] bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto shadow-2xl shadow-primary/10">
          <Hexagon className="w-12 h-12 text-primary animate-pulse" />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-7xl font-black tracking-tighter text-white">404</h1>
          <p className="text-xl font-black uppercase tracking-[0.4em] text-zinc-500">Node Not Found</p>
          <p className="text-sm text-zinc-600 max-w-sm mx-auto font-medium leading-relaxed">
            The requested registry endpoint is inactive or has been moved outside the visionary stream.
          </p>
        </div>

        <Link href="/" className="inline-block">
          <Button className="btn-primary-gradient rounded-2xl h-16 px-10 gap-3 uppercase font-black tracking-widest text-xs">
            <ArrowLeft className="w-5 h-5" />
            Restore Signal
          </Button>
        </Link>
      </div>
    </div>
  );
}


"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, Search, PlusSquare, Film, User, LogOut, Hexagon, Star, 
  ChevronDown, Settings, UserPlus, ShieldCheck, Users 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';

const navItems = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: Search, label: 'Explore', href: '/explore' },
  { icon: PlusSquare, label: 'Add Post', href: '#', isAction: true },
  { icon: Film, label: 'Reels', href: '/reels' },
  { icon: Users, label: 'Communities', href: '/communities' },
  { icon: User, label: 'Profile', href: '/profile/me' },
];

const MOCK_ACCOUNTS = [
  { id: '1', name: 'Bharat Kumar Sah', handle: 'bharat_ceo', avatar: 'https://picsum.photos/seed/founder/100/100', active: true, type: 'founder' },
  { id: '2', name: 'Visionary Lab', handle: 'vision_lab', avatar: 'https://picsum.photos/seed/lab/100/100', active: false, type: 'business' },
];

export function Navigation({ onCreatePost }: { onCreatePost: () => void }) {
  const pathname = usePathname();
  const { toast } = useToast();

  const handleLogout = () => {
    toast({ title: "Session Terminated", description: "Securely clearing visionary nodes..." });
    setTimeout(() => {
      window.location.href = '/login';
    }, 1000);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <nav className="fixed left-0 top-0 h-screen w-20 xl:w-72 border-r border-white/5 bg-black flex flex-col p-6 transition-all duration-500 z-50 hidden md:flex smooth-transition hardware-accelerated">
        <div className="flex items-center gap-3 px-2 mb-12">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl shadow-primary/20 vision-pulse">
            <Hexagon className="text-black fill-black w-7 h-7" />
          </div>
          <span className="hidden xl:block text-2xl font-black tracking-tighter bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
            VISION
          </span>
        </div>

        <div className="flex-1 flex flex-col gap-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            if (item.isAction) {
              return (
                <button
                  key={item.label}
                  onClick={onCreatePost}
                  className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all group btn-haptic text-zinc-500 hover:text-white"
                >
                  <Icon className="w-7 h-7 group-hover:scale-110 transition-transform" />
                  <span className="hidden xl:block font-bold text-lg tracking-tight">{item.label}</span>
                </button>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group btn-haptic",
                  isActive ? "bg-white/10 text-white" : "text-zinc-500 hover:text-white hover:bg-white/5"
                )}
              >
                <Icon className={cn("w-7 h-7 group-hover:scale-110 transition-transform", isActive && "text-white")} />
                <span className="hidden xl:block font-bold text-lg tracking-tight">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Multi-Account Switcher at Bottom */}
        <div className="mt-auto flex flex-col gap-4 pt-6 border-t border-white/5">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 transition-all group btn-haptic text-left w-full outline-none">
                <div className="relative shrink-0">
                  <Avatar className="w-12 h-12 ring-2 ring-amber-500/20">
                    <AvatarImage src="https://picsum.photos/seed/founder/200/200" alt="Founder" />
                    <AvatarFallback>BK</AvatarFallback>
                  </Avatar>
                  <div className="absolute -top-1 -right-1 bg-amber-500 rounded-full p-1 shadow-lg founder-glow founder-star-glow animate-pulse">
                    <Star className="w-3 h-3 text-black fill-black" />
                  </div>
                </div>
                <div className="hidden xl:flex flex-1 items-center justify-between min-w-0">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <p className="text-sm font-black truncate text-white uppercase tracking-tighter">Bharat Kumar Sah</p>
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500 founder-glow founder-star-glow" />
                    </div>
                    <p className="text-[10px] text-amber-500 font-bold uppercase tracking-widest">Golden Founder</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-zinc-600 group-hover:text-white transition-colors" />
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 bg-black/95 backdrop-blur-2xl border-white/10 rounded-[2.5rem] p-4 shadow-2xl ml-4 mb-4 hardware-accelerated">
              <DropdownMenuLabel className="text-[9px] font-black uppercase tracking-[0.4em] text-zinc-600 mb-2 px-4">Node Switcher</DropdownMenuLabel>
              {MOCK_ACCOUNTS.map(acc => (
                <DropdownMenuItem key={acc.id} className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/5 focus:bg-white/5 cursor-pointer group mb-1">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="w-8 h-8 ring-1 ring-white/10">
                        <AvatarImage src={acc.avatar} />
                      </Avatar>
                      {acc.type === 'founder' && <Star className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 text-amber-500 fill-amber-500 founder-star-glow" />}
                    </div>
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-tight">{acc.name}</p>
                      <p className="text-[9px] text-zinc-500 font-bold uppercase">@{acc.handle}</p>
                    </div>
                  </div>
                  {acc.active && <ShieldCheck className="w-4 h-4 text-primary" />}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator className="bg-white/5 my-2" />
              <DropdownMenuItem onClick={handleLogout} className="p-3 rounded-2xl hover:bg-red-500/10 focus:bg-red-500/10 cursor-pointer flex items-center gap-3 text-red-500">
                <LogOut className="w-4 h-4" />
                <span className="text-[11px] font-black uppercase tracking-widest">Terminate Protocol</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-black/80 border-t border-white/5 flex items-center justify-around md:hidden z-50 px-4 backdrop-blur-xl hardware-accelerated">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          if (item.isAction) {
            return (
              <button key={item.label} onClick={onCreatePost} className="p-3 btn-haptic bg-white/5 rounded-2xl border border-white/5">
                <Icon className="w-7 h-7 text-white" />
              </button>
            );
          }
          
          return (
            <Link key={item.label} href={item.href} className="p-3 btn-haptic group">
              <Icon className={cn("w-7 h-7 transition-all duration-300", isActive ? "text-primary scale-110" : "text-zinc-500 group-hover:text-white")} />
            </Link>
          );
        })}
      </nav>
    </>
  );
}

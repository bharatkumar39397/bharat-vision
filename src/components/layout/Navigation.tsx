
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, PlusSquare, Heart, User, LogOut, Hexagon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const navItems = [
  { icon: Home, label: 'Feed', href: '/' },
  { icon: Search, label: 'Explore', href: '/explore' },
  { icon: PlusSquare, label: 'Create', href: '#', isAction: true },
  { icon: Heart, label: 'Notifications', href: '/notifications' },
  { icon: User, label: 'Profile', href: '/profile/me' },
];

export function Navigation({ onCreatePost }: { onCreatePost: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="fixed left-0 top-0 h-screen w-20 xl:w-64 border-r border-border bg-card flex flex-col p-4 transition-all duration-300 z-50">
      <div className="flex items-center gap-3 px-2 mb-10">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
          <Hexagon className="text-background fill-background w-6 h-6" />
        </div>
        <span className="hidden xl:block text-xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Bharat Vision
        </span>
      </div>

      <div className="flex-1 flex flex-col gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          if (item.isAction) {
            return (
              <button
                key={item.label}
                onClick={onCreatePost}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-secondary transition-colors group"
              >
                <Icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span className="hidden xl:block font-medium">{item.label}</span>
              </button>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-4 p-3 rounded-xl transition-all duration-200 group",
                isActive ? "bg-primary/10 text-primary" : "hover:bg-secondary text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className={cn("w-6 h-6 group-hover:scale-110 transition-transform", isActive && "text-primary")} />
              <span className="hidden xl:block font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>

      <div className="mt-auto flex flex-col gap-4">
        <Button variant="ghost" className="justify-start gap-4 p-3 h-auto hover:bg-destructive/10 hover:text-destructive group">
          <LogOut className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
          <span className="hidden xl:block font-medium">Logout</span>
        </Button>
        <Link href="/profile/me" className="flex items-center gap-3 p-2 rounded-xl hover:bg-secondary transition-colors">
          <Avatar className="w-10 h-10 border-2 border-primary/20">
            <AvatarImage src="https://picsum.photos/seed/user1/200/200" />
            <AvatarFallback>BK</AvatarFallback>
          </Avatar>
          <div className="hidden xl:block">
            <p className="text-sm font-semibold truncate">Bharat Kumar Sah</p>
            <p className="text-xs text-muted-foreground">@bharat_ceo</p>
          </div>
        </Link>
      </div>
    </nav>
  );
}

'use client';

import Link from 'next/link';
import { Button } from './ui/button';
import { Logo } from './Logo';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/list-a-space', label: 'List Your Space' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo />
          <span className="font-headline text-xl font-bold">Espacio Disponible</span>
        </Link>

        <nav className="hidden items-center gap-4 md:flex">
          {navLinks.map((link) => (
            <Button key={link.href} variant="ghost" asChild>
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
          <div className="flex items-center gap-2">
            <Button variant="outline">Login</Button>
            <Button variant="accent">Sign Up</Button>
          </div>
        </nav>
        
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          <Menu className="h-6 w-6" />
          <span className="sr-only">Open menu</span>
        </Button>
      </div>
      {isOpen && (
        <div className="absolute top-0 w-full bg-background p-4 md:hidden">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Logo />
              <span className="font-headline text-xl font-bold">Espacio Disponible</span>
            </Link>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
              <X className="h-6 w-6" />
              <span className="sr-only">Close menu</span>
            </Button>
          </div>
          <nav className="mt-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Button key={link.href} variant="ghost" asChild className="justify-start text-lg">
                <Link href={link.href}>{link.label}</Link>
              </Button>
            ))}
            <div className="mt-4 flex flex-col gap-2">
                <Button variant="outline" size="lg">Login</Button>
                <Button variant="accent" size="lg">Sign Up</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation'; 
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { cn } from '@/utils/en';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname(); 

  const navLinks = [
    { name: 'Beranda', href: '/' },
    { name: 'Tiket & Promo', href: '/tickets' },
    // { name: 'Testimonial', href: '/testimonials' },
    { name: 'Blog', href: '/blog' },
    { name: 'Kontak', href: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-secondary/20 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-primary/20 group-hover:border-primary transition-colors shadow-sm shrink-0 bg-white">
              <Image 
                src="/logo.webp" 
                alt="Logo Wonderful Diamond Beach" 
                fill
                className="object-cover"
                sizes="44px"
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-heading font-extrabold text-xl text-primary leading-none tracking-tight mb-0.5">
                Wonderful
              </span>
              <span className="font-heading font-bold text-[9px] text-secondary tracking-[0.25em] uppercase">
                Diamond Beach
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href; // <-- Cek apakah menu ini sedang aktif
              
              return (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className={cn(
                    "text-sm font-bold transition-all",
                    isActive 
                      ? "text-primary border-b-2 border-secondary pb-1" // Style saat aktif (Warna primary + Garis bawah emas)
                      : "text-neutral-brand hover:text-primary" // Style normal
                  )}
                >
                  {link.name}
                </Link>
              )
            })}
          </div>

          {/* Call to Action (Desktop) */}
          <div className="hidden md:flex items-center gap-5">
            <Link 
              href="/login" 
              className="text-sm font-extrabold text-primary hover:text-secondary transition-colors tracking-wide"
            >
              Masuk
            </Link>
            <Link 
              href="/tickets" 
              className="bg-primary hover:bg-primary-light text-tertiary px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 border border-primary-light"
            >
              Beli Tiket
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-neutral-brand hover:text-primary focus:outline-none p-2"
            >
              {isOpen ? <XMarkIcon className="w-7 h-7" /> : <Bars3Icon className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={cn(
        "md:hidden absolute w-full bg-white border-b border-secondary/20 transition-all duration-300 ease-in-out origin-top overflow-hidden shadow-xl",
        isOpen ? "max-h-125 opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="px-4 pt-4 pb-8 space-y-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href; 
            
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-4 py-3.5 text-base font-bold rounded-xl transition-colors",
                  isActive
                    ? "text-primary bg-primary/5 border-l-4 border-secondary" 
                    : "text-neutral-brand hover:text-primary hover:bg-tertiary" 
                )}
              >
                {link.name}
              </Link>
            )
          })}
          <div className="pt-6 mt-2 border-t border-secondary/10 flex flex-col gap-3 px-3">
             <Link 
              href="/login" 
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-3.5 text-base font-bold text-primary border-2 border-primary rounded-xl hover:bg-tertiary transition-colors"
            >
              Masuk
            </Link>
            <Link 
              href="/tickets" 
              onClick={() => setIsOpen(false)}
              className="w-full text-center bg-primary text-tertiary py-3.5 rounded-xl text-base font-bold shadow-md hover:bg-primary-light transition-colors"
            >
              Beli Tiket
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
"use client";

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { 
  GiftIcon, 
  DocumentDuplicateIcon, 
  CheckCircleIcon,
  SparklesIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';
import { Button } from '@/components/elements/Button';
import { cn } from '@/utils/en';

const DUMMY_COUPONS = [
  {
    id: 1,
    title: "Hemat 20% Tiket VIP",
    desc: "Berlaku untuk Pengguna Baru.",
    minTrx: "Tanpa min. transaksi",
    code: "NEWDIAMOND",
  },
  {
    id: 2,
    title: "Diskon Rp 50.000 Rombongan",
    desc: "Min. pemesanan 5 tiket reguler.",
    minTrx: "Min. trx Rp 200rb",
    code: "GROUP50K",
  },
  {
    id: 3,
    title: "Potongan 15% WNA",
    desc: "Khusus pemegang paspor asing.",
    minTrx: "Min. trx Rp 100rb",
    code: "WNA15OFF",
  },
  {
    id: 4,
    title: "Cashback QRIS 10%",
    desc: "Berlaku untuk semua bank & e-wallet.",
    minTrx: "Min. trx Rp 150rb",
    code: "QRISHEMAT",
  }
];

export const PromoList = () => {
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = 350; 
      current.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  const handleCopy = (id: number, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000); 
  };

  return (
    <section className="py-16 bg-tertiary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative w-full min-h-70 md:min-h-60 bg-primary-dark rounded-2xl flex flex-col md:flex-row items-center justify-between shadow-2xl overflow-hidden mb-16 group cursor-pointer">
          <div className="absolute inset-0 w-full h-full">
             <Image 
                src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=1200&auto=format&fit=crop"
                alt="Mega Banner Promo"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
             />
             <div className="absolute inset-0 bg-linear-to-r from-primary-dark/95 via-primary-dark/80 to-transparent"></div>
          </div>
          
          <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left p-6 md:p-10 w-full md:w-2/3">
            <div className="flex items-center gap-2 mb-2">
              <SparklesIcon className="w-6 h-6 text-secondary animate-pulse" />
              <span className="text-secondary font-bold tracking-widest text-sm uppercase drop-shadow-md">Wonderful Deals</span>
            </div>
            <h2 className="font-heading font-extrabold text-4xl md:text-5xl text-white mb-2 leading-tight drop-shadow-lg">
              DIAMOND <span className="text-secondary">SALE</span>
            </h2>
            <p className="text-tertiary/90 text-lg max-w-md font-light drop-shadow-md hidden md:block">
              Nikmati diskon hingga 50% untuk pemesanan tiket liburan akhir tahun. Jangan sampai kehabisan!
            </p>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-4 p-6 md:p-10 w-full md:w-1/3 md:items-end">
            <div className="bg-primary border-secondary border-2 shadow-2xl rounded-xl p-4 text-center border-dashed w-full max-w-50">
              <p className="text-white text-xs uppercase tracking-widest mb-1 font-bold">Kode Spesial</p>
              <p className="font-heading font-extrabold text-2xl text-secondary tracking-widest drop-shadow-md">WONDER50</p>
            </div>
            <Button variant="secondary" className="w-full max-w-50 shadow-[0_0_15px_rgba(197,160,89,0.3)]">
              Gunakan Sekarang
            </Button>
          </div>
        </div>


        {/* =========================================
            2. DAFTAR KUPON
            ========================================= */}
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <GiftIcon className="w-7 h-7 text-primary" />
              <h3 className="font-heading font-bold text-2xl text-primary-dark">Kupon Diskon untuk Anda</h3>
            </div>
            <p className="text-neutral-brand text-sm md:text-base">
              Berlaku untuk transaksi pertama di website resmi Wonderful Diamond Beach.
            </p>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button 
              onClick={() => scroll('left')}
              className="p-2.5 rounded-full hover:cursor-pointer bg-white border border-slate-200 text-primary hover:bg-primary hover:text-white transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              aria-label="Geser ke kiri"
            >
              <ChevronLeftIcon className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-2.5 rounded-full hover:cursor-pointer bg-white border border-slate-200 text-primary hover:bg-primary hover:text-white transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              aria-label="Geser ke kanan"
            >
              <ChevronRightIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto pb-8 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 gap-5 snap-x scroll-pl-4 sm:scroll-pl-6 lg:scroll-pl-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none'] after:content-[''] after:shrink-0 after:w-1"
        >
          {DUMMY_COUPONS.map((coupon) => (
            <div 
              key={coupon.id} 
              className="relative min-w-[320px] md:min-w-87.5 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col snap-start shrink-0 transition-transform hover:-translate-y-1 hover:shadow-md"
            >
              <div className="p-6 grow">
                <h4 className="font-extrabold text-primary text-lg mb-1.5 leading-snug">
                  {coupon.title}
                </h4>
                <p className="text-sm text-neutral-brand mb-4">
                  {coupon.desc}
                </p>
                <div className="inline-block bg-tertiary text-neutral-brand px-3 py-1.5 rounded-md text-xs font-bold border border-slate-200 shadow-sm">
                  {coupon.minTrx}
                </div>
              </div>

              <div className="relative border-t-2 border-dashed border-slate-200 w-full">
                <div className="absolute -left-3 -top-3 w-6 h-6 bg-tertiary rounded-full border-r border-slate-200 shadow-inner"></div>
                <div className="absolute -right-3 -top-3 w-6 h-6 bg-tertiary rounded-full border-l border-slate-200 shadow-inner"></div>
              </div>

              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <DocumentDuplicateIcon className="w-5 h-5 text-slate-400" />
                  <span className="font-mono font-extrabold text-primary-dark tracking-wide">
                    {coupon.code}
                  </span>
                </div>
                
                <Button 
                  size="sm" 
                  variant={copiedId === coupon.id ? "primary" : "outline"} 
                  className={cn(
                    "rounded-full px-6 py-2 h-auto text-sm font-bold transition-all duration-300 border-2 hover:cursor-pointer",
                    copiedId === coupon.id ? "bg-green-600 border-green-600 hover:bg-green-700 text-white" : "border-primary text-primary hover:bg-tertiary"
                  )}
                  onClick={() => handleCopy(coupon.id, coupon.code)}
                  leftIcon={copiedId === coupon.id ? <CheckCircleIcon className="w-4 h-4 text-white" /> : undefined}
                >
                  {copiedId === coupon.id ? "Tersalin!" : "Salin"}
                </Button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
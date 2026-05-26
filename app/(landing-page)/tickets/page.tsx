"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import { 
  CheckCircleIcon, 
  TicketIcon, 
  StarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  GiftIcon,
  PhotoIcon,
  FireIcon 
} from '@heroicons/react/24/outline';
import { Button } from '@/components/elements/Button';
import Link from 'next/link';

// Dummy Data Promo
const ACTIVE_PROMOS = [
  { id: 1, code: "WONDER50", desc: "Diskon 50% Tiket Bundling", exp: "2 Hari Lagi" },
  { id: 2, code: "KTPBALI", desc: "Harga Khusus KTP Lokal", exp: "Des 2026" },
  { id: 3, code: "GROUP10", desc: "Potongan 10% Rombongan", exp: "Min. 5 Orang" },
  { id: 4, code: "WEEKEND", desc: "Promo Sabtu Minggu", exp: "Tiap Weekend" },
  { id: 5, code: "FLASHSALE", desc: "Diskon Kilat 70%", exp: "Hanya Hari Ini" },
];

// Dummy Data Tiket dengan tambahan properti 'stock'
const TICKET_PACKAGES = [
  {
    id: "reguler-non-fee",
    name: "Reguler Non Fee",
    price: 45000,
    popular: true, 
    stock: 12, // <-- Sisa tiket menipis
    totalStock: 100,
    desc: "Tiket masuk standar untuk pengunjung yang datang mengendarai sepeda motor sendiri.",
    image: "/regular-nonfee.jpg", 
    features: ["Akses area Diamond Beach", "Visitor use motorbike", "Asuransi dasar"]
  },
  {
    id: "reguler-fee",
    name: "Reguler Fee",
    price: 45000,
    popular: false,
    stock: 85, // <-- Sisa tiket masih banyak
    totalStock: 100,
    desc: "Tiket masuk khusus untuk pengunjung yang datang menggunakan mobil beserta sopir (driver).",
    image: "/regular-fee.jpg",
    features: ["Akses area Diamond Beach", "Visitors with driver", "Termasuk biaya layanan"]
  },
  {
    id: "paket-snorkeling",
    name: "Paket Snorkeling",
    price: 250000,
    popular: false,
    stock: 5, // <-- Sangat langka
    totalStock: 50,
    desc: "Akses pantai lengkap dengan peralatan snorkeling dan pemandu profesional.",
    image: "/diamond.webp", 
    features: ["Alat Snorkeling Lengkap", "Pemandu Berlisensi", "Lunch Box & Minum"]
  },
];

const formatRupiah = (angka: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
};

export default function TicketsPage() {
  const promoScrollRef = useRef<HTMLDivElement>(null);
  const ticketScrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = direction === 'left' ? -350 : 350;
      ref.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] pb-24">
      
      {/* 1. HEADER BANNER */}
      <section className="relative w-full h-80 md:h-100 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full bg-primary">
           <Image 
              src="/diamond.webp"
              alt="Diamond Beach Tickets"
              fill
              className="object-cover opacity-50 mix-blend-overlay"
              priority
           />
           <div className="absolute inset-0 bg-linear-to-b from-primary-dark/80 via-primary-dark/40 to-[#F8FAFC]"></div>
        </div>
        <div className="relative z-10 text-center px-4 mt-8 md:mt-12">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-white mb-4 drop-shadow-lg">
            Katalog <span className="text-secondary">Tiket Resmi</span>
          </h1>
          <p className="text-base md:text-lg text-white/90 max-w-2xl mx-auto font-medium drop-shadow-md">
            Pilih tiket Anda dan nikmati keindahan Diamond Beach dengan kemudahan akses digital.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 md:-mt-28 relative z-20">
        
        {/* 2. ETALASE PROMO */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl shadow-primary-dark/5 border border-white p-6 md:p-8 mb-16 overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <GiftIcon className="w-6 h-6" />
              </div>
              <h2 className="font-heading font-bold text-xl text-primary-dark">Promo Menarik</h2>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleScroll(promoScrollRef, 'left')} className="p-2 rounded-full border hover:cursor-pointer border-slate-200 hover:bg-primary hover:text-white transition-all"><ChevronLeftIcon className="w-4 h-4"/></button>
              <button onClick={() => handleScroll(promoScrollRef, 'right')} className="p-2 rounded-full border hover:cursor-pointer border-slate-200 hover:bg-primary hover:text-white transition-all"><ChevronRightIcon className="w-4 h-4"/></button>
            </div>
          </div>
          
          <div 
            ref={promoScrollRef}
            className="flex gap-5 overflow-x-auto pb-4 hide-scrollbar snap-x scroll-pl-1"
          >
            {ACTIVE_PROMOS.map((promo) => (
              <div key={promo.id} className="min-w-70 md:min-w-[320px] snap-start relative flex items-center justify-between bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#F8FAFC] rounded-full border-r border-slate-200"></div>
                <div className="pl-4">
                  <p className="font-extrabold text-primary-dark text-lg mb-0.5 tracking-wide">{promo.code}</p>
                  <p className="text-xs text-neutral-brand font-medium">{promo.desc}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="inline-block bg-secondary text-primary-dark text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider">
                    {promo.exp}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. KATALOG TIKET */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-heading font-extrabold text-3xl text-primary-dark mb-2">Pilih Tiket</h2>
            <p className="text-neutral-brand text-sm">Sesuaikan tiket dengan moda transportasi atau kebutuhan Anda.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => handleScroll(ticketScrollRef, 'left')} className="p-3 rounded-full hover:cursor-pointer bg-white shadow-md border border-slate-100 text-primary hover:bg-primary hover:text-white transition-all"><ChevronLeftIcon className="w-5 h-5"/></button>
            <button onClick={() => handleScroll(ticketScrollRef, 'right')} className="p-3 rounded-full hover:cursor-pointer bg-white shadow-md border border-slate-100 text-primary hover:bg-primary hover:text-white transition-all"><ChevronRightIcon className="w-5 h-5"/></button>
          </div>
        </div>

        {/* 🔥 PERBAIKAN SPACING MOBILE: -mx-4 dan px-4 memberikan ruang ekstra di HP */}
        <div 
          ref={ticketScrollRef}
          className="flex overflow-x-auto pb-12 pt-4 gap-6 hide-scrollbar snap-x -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 scroll-pl-4 sm:scroll-pl-6 lg:scroll-pl-8 after:content-[''] after:shrink-0 after:w-1"
        >
          {TICKET_PACKAGES.map((ticket) => {
            // Kalkulasi persentase stok untuk progress bar
            const stockPercent = Math.max(0, Math.min(100, (ticket.stock / ticket.totalStock) * 100));
            // Ubah warna jika stok menipis (di bawah 20%)
            const isLowStock = stockPercent <= 20;

            return (
              <div 
                key={ticket.id} 
                className={`relative flex flex-col min-w-77.5 md:min-w-100 snap-start bg-white rounded-4xl p-3 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                  ticket.popular ? 'border-2 border-secondary shadow-xl shadow-secondary/20' : 'border border-slate-200 shadow-lg mt-0'
                }`}
              >
                {/* GAMBAR TIKET & BADGE */}
                <div className="relative w-full aspect-2/1 bg-slate-100 rounded-3xl overflow-hidden shadow-inner shrink-0 group">

                  {ticket.popular && (
                    <div className="absolute z-30 top-3 left-3 bg-white/95 backdrop-blur-md text-primary-dark font-extrabold text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1 border border-secondary/50">
                      <StarIcon className="w-4 h-4 text-secondary" /> Popular
                    </div>
                  )}

                  {ticket.image ? (
                    <Image 
                      src={ticket.image} 
                      alt={ticket.name} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-700" 
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                      <PhotoIcon className="w-10 h-10 mb-2 opacity-50" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Preview Tiket</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent"></div>
                </div>

                {/* KONTEN */}
                <div className="px-5 md:px-8 pt-8 pb-4 flex flex-col grow">
                  <div className="text-center mb-5">
                    <h3 className="font-heading font-extrabold text-2xl text-primary-dark mb-2">{ticket.name}</h3>
                    <div className="flex justify-center items-end gap-1.5 mb-2">
                      <span className="font-extrabold text-3xl text-primary">{formatRupiah(ticket.price)}</span>
                      <span className="text-xs font-bold text-neutral-brand/60 mb-1">/ orang</span>
                    </div>
                  </div>

                  {/* 🔥 FITUR INDIKATOR STOK */}
                  <div className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-1 ${isLowStock ? 'text-orange-600' : 'text-primary'}`}>
                        {isLowStock && <FireIcon className="w-4 h-4" />}
                        {isLowStock ? 'Hampir Habis!' : 'Tersedia'}
                      </span>
                      <span className="text-xs font-bold text-neutral-brand">Sisa {ticket.stock}</span>
                    </div>
                    {/* Progress bar stok */}
                    <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${isLowStock ? 'bg-orange-500' : 'bg-primary'}`} 
                        style={{ width: `${stockPercent}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Garis Pemisah */}
                  <div className="relative w-full border-t-2 border-dashed border-slate-100 mb-6">
                    <div className="absolute -left-10 -top-3 w-6 h-6 bg-[#F8FAFC] rounded-full border-r border-slate-100"></div>
                    <div className="absolute -right-10 -top-3 w-6 h-6 bg-[#F8FAFC] rounded-full border-l border-slate-100"></div>
                  </div>

                  {/* Fitur List */}
                  <ul className="space-y-3 mb-8 grow">
                    {ticket.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircleIcon className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-sm text-primary-dark font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                <Link href={`/checkout/${ticket.id}`} className="w-full">
                  <Button 
                    variant={ticket.popular ? 'primary' : 'outline'} 
                    size="lg" 
                    className="hover:cursor-pointer w-full rounded-2xl h-14 font-bold transition-all hover:-translate-y-1"
                    leftIcon={<TicketIcon className="w-5 h-5 mr-1" />}
                  >
                    Pilih Tiket
                  </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </main>
  );
}
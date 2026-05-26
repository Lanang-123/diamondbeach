"use client";

import Image from 'next/image';
import { CalendarIcon, UserGroupIcon, TicketIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/elements/Button';
import { Input } from '@/components/elements/Input';

export const HeroSection = () => {
  return (
    <div className="relative flex flex-col w-full pb-16">
      
      {/* 1. Jumbotron / Area Background Gambar */}
      <section className="relative w-full h-162.5 flex items-center justify-center overflow-hidden">
        
        {/* Gambar Background teroptimasi dengan Next Image */}
        <div className="absolute inset-0 w-full h-full">
          <Image 
            src="/diamond.webp" 
            alt="Pemandangan Wonderful Diamond Beach" 
            fill
            priority
            className="object-cover object-center"
          />
          {/* Overlay gradient gelap agar teks putih tetap terbaca */}
          <div className="absolute inset-0 bg-linear-to-b from-primary-dark/80 via-primary-dark/50 to-primary-dark/90"></div>
        </div>

        {/* Teks Hero Utama */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto -mt-20 md:-mt-12">
          <span className="inline-block py-1 px-3 rounded-full bg-secondary/20 border border-secondary/50 text-secondary text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-sm shadow-sm">
            Destinasi Eksklusif Nusa Penida
          </span>
          <h1 className="font-heading font-extrabold text-4xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight drop-shadow-lg">
            Temukan Surga Tersembunyi di <span className="text-secondary">Bali</span>
          </h1>
          <p className="text-lg md:text-xl text-tertiary/90 max-w-2xl mx-auto font-light drop-shadow-md">
            Pesan tiket masuk resmi dan nikmati keindahan tebing karst serta pasir putih berkilau di Wonderful Diamond Beach tanpa antre.
          </p>
        </div>
      </section>

      {/* 2. Floating Booking Widget (Kotak Pemesanan Melayang) */}
      <div className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-28 md:-mt-32">
        
        <div className="bg-white rounded-2xl shadow-xl shadow-primary-dark/10 border border-slate-100 p-6 md:p-8 transition-transform duration-300 hover:shadow-2xl">
          
          {/* Header Widget */}
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
            <div className="bg-primary/10 p-2 rounded-lg">
              <TicketIcon className="w-6 h-6 text-primary" />
            </div>
            <h2 className="font-heading font-bold text-2xl text-primary-dark">Pesan Tiket Kunjungan</h2>
          </div>

          {/* Form Pemesanan Grid */}
          <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-end">
            
            {/* Field 1: Tanggal Kunjungan */}
            <div className="relative">
              <Input 
                type="date" 
                label="Tanggal Kunjungan" 
                className="pl-11 cursor-pointer"
                required
              />
              <CalendarIcon className="w-5 h-5 text-neutral-brand absolute left-4 bottom-3.5 pointer-events-none" />
            </div>

            {/* Field 2: Tipe Tiket */}
            <div className="w-full flex flex-col gap-1.5 relative">
              <label className="text-sm font-bold text-primary">Tipe Tiket</label>
              <select className="flex w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pl-11 text-sm font-medium text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary appearance-none cursor-pointer">
                <option value="reguler">Reguler (WNI)</option>
                <option value="wna">Reguler (WNA)</option>
                <option value="vip">VIP Access</option>
              </select>
              <TicketIcon className="w-5 h-5 text-neutral-brand absolute left-4 bottom-3.5 pointer-events-none" />
              {/* Custom panah dropdown */}
              <div className="absolute right-4 bottom-4 pointer-events-none">
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>

            {/* Field 3: Jumlah Orang */}
            <div className="relative">
              <Input 
                type="number" 
                min="1"
                defaultValue="1"
                label="Jumlah Pengunjung" 
                className="pl-11"
                required
              />
              <UserGroupIcon className="w-5 h-5 text-neutral-brand absolute left-4 bottom-3.5 pointer-events-none" />
            </div>

            {/* Tombol Aksi */}
            <div className="w-full h-full flex items-end pt-2 lg:pt-0">
              <Button 
                type="button"
                variant="primary" 
                size="lg" 
                className="w-full h-11.5 text-base"
              >
                Cari Tiket
              </Button>
            </div>

          </form>

        </div>
        
      </div>
      
    </div>
  );
};
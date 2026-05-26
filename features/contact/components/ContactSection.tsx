"use client";

import React from 'react';
import { 
  MapPinIcon, 
  PhoneIcon, 
  EnvelopeIcon, 
  PaperAirplaneIcon 
} from '@heroicons/react/24/outline';
import { Input } from '@/components/elements/Input';
import { Button } from '@/components/elements/Button';

export const ContactSection = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Pesan Anda telah berhasil dikirim! Tim kami akan segera menghubungi Anda.");
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-tertiary/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 bg-white rounded-3xl shadow-xl shadow-primary-dark/5 border border-slate-100 overflow-hidden">
          
          {/* KOLOM KIRI: Informasi Kontak & Minimap */}
          <div className="bg-primary-dark p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary/20 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col h-full">
              <div>
                <h2 className="font-heading font-extrabold text-3xl md:text-4xl mb-4 text-white">
                  Mari Terhubung!
                </h2>
                <p className="text-tertiary/80 font-light mb-10 text-lg">
                  Punya pertanyaan tentang rute, pemesanan tiket rombongan, atau fasilitas? Jangan ragu untuk menghubungi tim layanan pelanggan kami.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4 group">
                    <div className="bg-secondary/20 p-3 rounded-xl group-hover:bg-secondary/40 transition-colors shrink-0">
                      <MapPinIcon className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Lokasi Kami</h4>
                      <p className="text-tertiary/70 text-sm leading-relaxed">
                        Jalan Pelilit - Tanglad, Pejukutan,<br />
                        Nusa Penida, Kab. Klungkung,<br />
                        Bali 80771, Indonesia
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="bg-secondary/20 p-3 rounded-xl group-hover:bg-secondary/40 transition-colors shrink-0">
                      <PhoneIcon className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Telepon / WhatsApp</h4>
                      <p className="text-tertiary/70 text-sm leading-relaxed">
                        +62 812-3456-7890<br />
                        <span className="text-xs text-tertiary/50">(Senin - Minggu: 07.00 - 18.00 WITA)</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="bg-secondary/20 p-3 rounded-xl group-hover:bg-secondary/40 transition-colors shrink-0">
                      <EnvelopeIcon className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Email</h4>
                      <p className="text-tertiary/70 text-sm leading-relaxed">
                        info@wonderfuldiamondbeach.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 🔥 MINIMAP GOOGLE MAPS */}
              <div className="mt-10 w-full h-48 md:h-56 rounded-2xl overflow-hidden border-2 border-white/10 shadow-inner relative z-10 group bg-slate-200 shrink-0">
                <iframe 
                  src="https://maps.google.com/maps?q=Diamond%20Beach%20Nusa%20Penida&t=&z=13&ie=UTF8&iwloc=&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full grayscale-30 opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-in-out"
                ></iframe>
              </div>

            </div>
          </div>

          {/* KOLOM KANAN: Form Pesan */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <h3 className="font-heading font-bold text-2xl text-primary-dark mb-6">
              Kirim Pesan Langsung
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Input 
                  label="Nama Lengkap" 
                  placeholder="John Doe" 
                  required 
                />
                <Input 
                  label="Alamat Email" 
                  type="email" 
                  placeholder="john@example.com" 
                  required 
                />
              </div>

              <div className="w-full flex flex-col gap-1.5">
                <label className="text-sm font-bold text-primary">Subjek Pertanyaan</label>
                <div className="relative">
                  <select 
                    className="flex w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary appearance-none cursor-pointer transition-colors"
                    required
                    defaultValue="" 
                  >
                    <option value="" disabled>Pilih Topik...</option>
                    <option value="tiket">Informasi Tiket & Harga</option>
                    <option value="rombongan">Pemesanan Rombongan / Tour Agent</option>
                    <option value="fasilitas">Fasilitas & Wahana</option>
                    <option value="lainnya">Pertanyaan Lainnya</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              <div className="w-full flex flex-col gap-1.5">
                <label className="text-sm font-bold text-primary">Pesan Anda</label>
                <textarea 
                  rows={4}
                  className="flex w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-primary-dark placeholder:text-neutral-brand/60 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors resize-none"
                  placeholder="Tuliskan detail pertanyaan Anda di sini..."
                  required
                ></textarea>
              </div>

              <div className="pt-2">
                <Button 
                  type="submit" 
                  variant="primary" 
                  size="lg" 
                  className="w-full md:w-auto px-8 shadow-md"
                  rightIcon={<PaperAirplaneIcon className="w-5 h-5 ml-2" />}
                >
                  Kirim Pesan
                </Button>
              </div>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};
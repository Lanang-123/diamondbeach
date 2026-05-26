"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  MapPinIcon, 
  PhoneIcon, 
  EnvelopeIcon, 
  PaperAirplaneIcon,
  ChevronDownIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';
import { Input } from '@/components/elements/Input';
import { Button } from '@/components/elements/Button';

// Dummy Data FAQ
const FAQS = [
  {
    q: "Apakah Diamond Beach buka setiap hari?",
    a: "Ya, Diamond Beach buka setiap hari dari pukul 06.00 hingga 18.00 WITA. Namun, kami sangat menyarankan untuk datang pagi hari (sebelum pukul 09.00) untuk menghindari keramaian dan mendapatkan cuaca serta pencahayaan terbaik untuk berfoto."
  },
  {
    q: "Apakah tiket yang dibeli secara online bisa di-refund (dikembalikan)?",
    a: "Tiket yang sudah dibeli bersifat non-refundable (tidak dapat diuangkan kembali). Namun, Anda dapat melakukan reschedule (perubahan jadwal) maksimal 1x24 jam sebelum tanggal kedatangan dengan menghubungi layanan pelanggan kami."
  },
  {
    q: "Apakah akses turun ke pantai aman untuk anak-anak atau lansia?",
    a: "Akses menuju bibir pantai Diamond Beach mengharuskan Anda menuruni anak tangga yang cukup curam dan menempel pada tebing karang. Oleh karena itu, kami tidak merekomendasikan anak di bawah 10 tahun atau lansia dengan kondisi fisik tertentu untuk turun hingga ke bawah. Anda tetap bisa menikmati pemandangan menakjubkan dari area atas tebing."
  },
  {
    q: "Apakah ada fasilitas toilet dan tempat makan di lokasi?",
    a: "Ya, terdapat fasilitas toilet umum dan beberapa warung kecil yang menjual makanan ringan serta minuman di area pintu masuk sebelum Anda menuruni tebing. Namun, tidak ada fasilitas komersial di area bawah pantai."
  }
];

export default function ContactPage() {
  // State untuk mengontrol Accordion FAQ
  const [openFaq, setOpenFaq] = useState<number | null>(0); 

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Pesan Anda telah berhasil dikirim! Tim kami akan segera menghubungi Anda.");
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] pb-24">
      
      {/* 1. HEADER BANNER */}
      <section className="relative w-full h-62.5 md:h-75 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full bg-primary-dark">
           {/* Gambar latar belakang yang lebih tenang, seperti ombak atau pasir */}
           <Image 
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop"
              alt="Hubungi Kami"
              fill
              className="object-cover opacity-30 mix-blend-overlay grayscale"
              priority
           />
           <div className="absolute inset-0 bg-linear-to-b from-primary-dark/80 to-[#F8FAFC]"></div>
        </div>
        <div className="relative z-10 text-center px-4 mt-8">
          <div className="inline-flex items-center justify-center p-3 bg-secondary/10 rounded-full mb-4">
             <ChatBubbleLeftRightIcon className="w-8 h-8 text-secondary" />
          </div>
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-white mb-4 drop-shadow-lg">
            Pusat <span className="text-secondary">Bantuan</span>
          </h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        
        {/* 2. KONTAK & FORM SECTION */}
        <div className="bg-white rounded-3xl shadow-xl shadow-primary-dark/5 border border-slate-100 overflow-hidden mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Kolom Kiri: Info Kontak */}
            <div className="bg-primary-dark p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
              {/* Efek Lingkaran Estetik */}
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary/20 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="relative z-10">
                <h2 className="font-heading font-extrabold text-3xl mb-4 text-white">
                  Kami Siap Membantu
                </h2>
                <p className="text-tertiary/80 font-light mb-12 text-lg">
                  Butuh bantuan mengenai tiket, kerjasama, atau informasi lainnya? Hubungi kami melalui saluran di bawah ini atau isi formulir yang tersedia.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start gap-4 group">
                    <div className="bg-white/10 p-3 rounded-xl group-hover:bg-secondary/40 group-hover:text-primary-dark transition-colors shrink-0 backdrop-blur-sm">
                      <MapPinIcon className="w-6 h-6 text-secondary group-hover:text-primary-dark transition-colors" />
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
                    <div className="bg-white/10 p-3 rounded-xl group-hover:bg-secondary/40 group-hover:text-primary-dark transition-colors shrink-0 backdrop-blur-sm">
                      <PhoneIcon className="w-6 h-6 text-secondary group-hover:text-primary-dark transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Telepon / WhatsApp</h4>
                      <p className="text-tertiary/70 text-sm leading-relaxed">
                        +62 812-3456-7890<br />
                        <span className="text-xs text-tertiary/50">(Setiap Hari: 07.00 - 18.00 WITA)</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="bg-white/10 p-3 rounded-xl group-hover:bg-secondary/40 group-hover:text-primary-dark transition-colors shrink-0 backdrop-blur-sm">
                      <EnvelopeIcon className="w-6 h-6 text-secondary group-hover:text-primary-dark transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Email</h4>
                      <p className="text-tertiary/70 text-sm leading-relaxed">
                        support@wonderfuldiamondbeach.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Kolom Kanan: Form */}
            <div className="p-8 md:p-12">
              <h3 className="font-heading font-bold text-2xl text-primary-dark mb-6">
                Kirim Pesan
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Input label="Nama Lengkap" placeholder="John Doe" required />
                  <Input label="Alamat Email" type="email" placeholder="john@example.com" required />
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
                      <option value="tiket">Kendala Tiket / Reschedule</option>
                      <option value="rombongan">Pemesanan Rombongan / Tour Agent</option>
                      <option value="fasilitas">Kerjasama Bisnis</option>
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
                    rows={5}
                    className="flex w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-primary-dark placeholder:text-neutral-brand/60 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors resize-none"
                    placeholder="Tuliskan detail pertanyaan atau keluhan Anda di sini..."
                    required
                  ></textarea>
                </div>

                <div className="pt-2">
                  <Button 
                    type="submit" 
                    variant="primary" 
                    size="lg" 
                    className="w-full shadow-md"
                    rightIcon={<PaperAirplaneIcon className="w-5 h-5 ml-2" />}
                  >
                    Kirim Pesan Sekarang
                  </Button>
                </div>
              </form>
            </div>

          </div>
        </div>

        {/* 3. FAQ SECTION (Pertanyaan yang Sering Diajukan) */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-heading font-extrabold text-3xl text-primary-dark mb-4">Pertanyaan yang Sering Diajukan</h2>
            <p className="text-neutral-brand">Temukan jawaban cepat untuk pertanyaan-pertanyaan umum seputar layanan kami.</p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div 
                  key={index} 
                  className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                    isOpen ? 'border-primary shadow-md bg-white' : 'border-slate-200 bg-white/50 hover:bg-white'
                  }`}
                >
                  {/* Header/Tombol Accordion */}
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className={`font-bold text-lg pr-4 transition-colors ${isOpen ? 'text-primary' : 'text-primary-dark'}`}>
                      {faq.q}
                    </span>
                    <div className={`p-1.5 rounded-full shrink-0 transition-transform duration-300 ${isOpen ? 'bg-primary/10 rotate-180' : 'bg-slate-100'}`}>
                      <ChevronDownIcon className={`w-5 h-5 ${isOpen ? 'text-primary' : 'text-slate-500'}`} />
                    </div>
                  </button>
                  
                  {/* Konten Jawaban (Dianimasikan) */}
                  <div 
                    className={`px-6 transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-96 opacity-100 pb-5' : 'max-h-0 opacity-0 pb-0'
                    }`}
                  >
                    <div className="pt-2 border-t border-slate-100 text-neutral-brand leading-relaxed text-sm">
                      {faq.a}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </main>
  );
}
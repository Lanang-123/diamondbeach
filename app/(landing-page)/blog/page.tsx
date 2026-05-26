"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  CalendarIcon, 
  UserIcon,
  ArrowRightIcon,
  TagIcon
} from '@heroicons/react/24/outline';

// Dummy Data
const FEATURED_ARTICLE = {
  title: "Panduan Lengkap Liburan ke Nusa Penida: Rute, Biaya, dan Waktu Terbaik",
  excerpt: "Nusa Penida menyimpan pesona alam yang tak tertandingi. Dari tebing karang ikonik hingga pantai tersembunyi berpasir putih. Simak panduan lengkap dari tim lokal kami agar liburan Anda semakin maksimal dan hemat budget.",
  image: "https://images.unsplash.com/photo-1559628233-eb1b1a45564b?q=80&w=1200&auto=format&fit=crop",
  category: "Panduan Wisata",
  date: "10 Mei 2026",
  author: "Tim Redaksi",
  slug: "panduan-lengkap-liburan-nusa-penida"
};

// Daftar Kategori Dinamis
const CATEGORIES = ["Semua", "Panduan Wisata", "Fotografi", "Keluarga", "Sejarah & Budaya", "Kuliner"];

const ARTICLES = [
  {
    id: 1,
    title: "5 Spot Foto Rahasia di Diamond Beach yang Wajib Dikunjungi",
    excerpt: "Selain tangga ikonik, Diamond Beach menyimpan sudut-sudut tersembunyi yang akan membuat feed media sosial Anda semakin memukau.",
    image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=800&auto=format&fit=crop",
    category: "Fotografi",
    date: "08 Mei 2026",
    slug: "5-spot-foto-rahasia"
  },
  {
    id: 2,
    title: "Tips Aman Membawa Anak Kecil Bermain di Pantai",
    excerpt: "Liburan keluarga memang menyenangkan. Berikut hal-hal yang wajib dipersiapkan sebelum membawa si kecil mengeksplorasi alam.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
    category: "Keluarga",
    date: "05 Mei 2026",
    slug: "tips-aman-bawa-anak"
  },
  {
    id: 3,
    title: "Mengenal Sejarah Tebing Karst di Kawasan Pejukutan",
    excerpt: "Keindahan alam Diamond Beach tidak lepas dari proses geologis ribuan tahun. Mari menilik sejarah terbentuknya lanskap epik ini.",
    image: "https://images.unsplash.com/photo-1512100356956-c12872638f59?q=80&w=800&auto=format&fit=crop",
    category: "Sejarah & Budaya",
    date: "01 Mei 2026",
    slug: "sejarah-tebing-karst"
  },
  {
    id: 4,
    title: "Rekomendasi Kuliner Lokal di Sekitar Klungkung",
    excerpt: "Lelah setelah seharian berenang? Waktunya mengisi tenaga dengan sajian khas Bali yang autentik dan menggugah selera.",
    image: "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?q=80&w=800&auto=format&fit=crop",
    category: "Kuliner",
    date: "28 April 2026",
    slug: "rekomendasi-kuliner-lokal"
  },
  {
    id: 5,
    title: "Cara Memilih Jasa Travel yang Aman di Nusa Penida",
    excerpt: "Jangan sampai liburan rusak karena salah pilih agen. Ini kriteria travel agent terpercaya yang wajib Anda perhatikan.",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800&auto=format&fit=crop",
    category: "Panduan Wisata",
    date: "20 April 2026",
    slug: "cara-memilih-jasa-travel"
  }
];

export default function BlogPage() {
  // State untuk melacak kategori yang sedang aktif
  const [activeCategory, setActiveCategory] = useState("Semua");

  // Logika Filter: Jika "Semua", tampilkan semua. Jika bukan, filter berdasarkan kategori.
  const filteredArticles = activeCategory === "Semua" 
    ? ARTICLES 
    : ARTICLES.filter(article => article.category === activeCategory);

  return (
    <main className="min-h-screen bg-[#F8FAFC] pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-primary-dark mb-6">
            Info Terbaru <span className="text-secondary">Diamond Beach</span>
          </h1>
          <p className="text-neutral-brand text-lg leading-relaxed">
            Temukan cerita perjalanan, panduan eksklusif, dan tips terbaik untuk merencanakan petualangan tak terlupakan di Wonderful Diamond Beach.
          </p>
        </div>

        {/* FEATURED ARTICLE (Artikel Utama) */}
        <Link href={`/blog/${FEATURED_ARTICLE.slug}`} className="block group mb-20">
          <div className="relative w-full rounded-[2.5rem] bg-white shadow-xl shadow-slate-200/50 overflow-hidden flex flex-col lg:flex-row border border-slate-100 transition-transform duration-500 hover:-translate-y-2">
            
            {/* Image Section */}
            <div className="relative w-full lg:w-3/5 h-72 lg:h-112.5 overflow-hidden bg-slate-100">
              <Image 
                src={FEATURED_ARTICLE.image} 
                alt={FEATURED_ARTICLE.title}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                <TagIcon className="w-4 h-4 text-secondary" />
                <span className="text-xs font-bold text-primary-dark uppercase tracking-wider">{FEATURED_ARTICLE.category}</span>
              </div>
            </div>

            {/* Content Section */}
            <div className="w-full lg:w-2/5 p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-sm text-neutral-brand font-medium mb-6">
                <div className="flex items-center gap-1.5">
                  <CalendarIcon className="w-5 h-5 text-secondary" />
                  {FEATURED_ARTICLE.date}
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                <div className="flex items-center gap-1.5">
                  <UserIcon className="w-5 h-5 text-secondary" />
                  {FEATURED_ARTICLE.author}
                </div>
              </div>
              
              <h2 className="font-heading font-extrabold text-3xl lg:text-4xl text-primary-dark mb-6 leading-tight group-hover:text-primary transition-colors">
                {FEATURED_ARTICLE.title}
              </h2>
              <p className="text-neutral-brand leading-relaxed mb-8 line-clamp-4">
                {FEATURED_ARTICLE.excerpt}
              </p>
              
              <div className="mt-auto inline-flex items-center gap-2 text-primary font-bold group-hover:text-secondary transition-colors">
                Baca Selengkapnya 
                <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </div>
            </div>

          </div>
        </Link>

        {/* FILTER KATEGORI */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 pb-4 border-b border-slate-200 gap-6">
          <h3 className="font-heading font-bold text-2xl text-primary-dark shrink-0">
            Jelajahi Artikel
          </h3>
          
          {/* Tombol-tombol Kategori (Bisa di-scroll horizontal di HP) */}
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-primary text-white shadow-md shadow-primary/20' // Jika Aktif
                    : 'bg-white border border-slate-200 text-neutral-brand hover:border-primary hover:text-primary' // Jika Tidak Aktif
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* GRID ARTIKEL TERBARU (Ter-Filter) */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredArticles.map((article) => (
              <Link key={article.id} href={`/blog/${article.slug}`} className="block group">
                <div className="h-full flex flex-col bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-primary-dark/5 hover:-translate-y-1">
                  
                  {/* Image */}
                  <div className="relative w-full h-48 overflow-hidden bg-slate-100">
                    <Image 
                      src={article.image} 
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                    <div className="absolute top-4 left-4 bg-white/95 px-3 py-1.5 rounded-full shadow-sm">
                      <span className="text-[10px] font-bold text-primary-dark uppercase tracking-wider">{article.category}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col grow">
                    <div className="flex items-center text-xs text-neutral-brand font-medium mb-3">
                      <CalendarIcon className="w-4 h-4 mr-1.5 text-secondary" />
                      {article.date}
                    </div>
                    
                    <h4 className="font-bold text-lg text-primary-dark mb-3 line-clamp-2 leading-snug group-hover:text-primary transition-colors">
                      {article.title}
                    </h4>
                    
                    <p className="text-sm text-neutral-brand leading-relaxed line-clamp-3 mb-6 grow">
                      {article.excerpt}
                    </p>
                    
                    <div className="mt-auto pt-4 border-t border-slate-50 flex items-center text-sm font-bold text-primary group-hover:text-secondary transition-colors">
                      Mulai Membaca
                      <ArrowRightIcon className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                </div>
              </Link>
            ))}
          </div>
        ) : (
          // Pesan Kosong jika tidak ada artikel di kategori tersebut
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
             <div className="inline-flex p-4 bg-slate-50 rounded-full mb-4">
                <TagIcon className="w-8 h-8 text-slate-400" />
             </div>
             <h3 className="font-heading font-bold text-xl text-primary-dark mb-2">Artikel Belum Tersedia</h3>
             <p className="text-neutral-brand">Belum ada artikel untuk kategori {activeCategory} saat ini.</p>
             <button 
               onClick={() => setActiveCategory("Semua")}
               className="mt-6 text-primary font-bold hover:underline"
             >
               Kembali ke Semua Artikel
             </button>
          </div>
        )}

      </div>
    </main>
  );
}
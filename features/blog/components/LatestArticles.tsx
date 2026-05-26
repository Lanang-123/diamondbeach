import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  CalendarIcon, 
  ArrowRightIcon,
  BookOpenIcon
} from '@heroicons/react/24/outline';
import { Card, CardContent } from '@/components/elements/Card';
import { Button } from '@/components/elements/Button';

// Dummy data Artikel
const DUMMY_ARTICLES = [
  {
    id: 1,
    title: "Panduan Lengkap Liburan ke Nusa Penida untuk Pemula",
    excerpt: "Baru pertama kali ke Nusa Penida? Simak panduan lengkap mulai dari cara menyeberang, transportasi lokal, hingga itinerary ideal.",
    image: "https://images.unsplash.com/photo-1559628233-eb1b1a45564b?q=80&w=800&auto=format&fit=crop",
    date: "12 Mei 2026",
    category: "Panduan Wisata",
    slug: "panduan-lengkap-nusa-penida"
  },
  {
    id: 2,
    title: "5 Spot Foto Rahasia di Diamond Beach yang Wajib Dikunjungi",
    excerpt: "Selain tangga ikonik, Diamond Beach menyimpan sudut-sudut tersembunyi yang akan membuat feed Instagram Anda semakin memukau.",
    image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=800&auto=format&fit=crop",
    date: "08 Mei 2026",
    category: "Tips Fotografi",
    slug: "spot-foto-rahasia-diamond-beach"
  },
  {
    id: 3,
    title: "Waktu Terbaik Mengunjungi Pantai agar Terhindar dari Keramaian",
    excerpt: "Ingin menikmati pantai seperti milik sendiri? Ketahui jam-jam krusial dan musim terbaik untuk menghindari antrean panjang.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
    date: "01 Mei 2026",
    category: "Tips & Trik",
    slug: "waktu-terbaik-mengunjungi-pantai"
  }
];

export const LatestArticles = () => {
  return (
    <section className="py-20 bg-tertiary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-2">
              <BookOpenIcon className="w-6 h-6 text-secondary" />
              <span className="text-secondary font-bold tracking-widest text-sm uppercase">Blog & Berita</span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-primary mb-3">
              Yuk Ikuti Kegiatan Kami !
            </h2>
            <p className="text-neutral-brand font-medium">
              Temukan inspirasi, panduan wisata, dan update terbaru seputar keindahan Wonderful Diamond Beach.
            </p>
          </div>
          
          <Button 
            variant="outline" 
            className="hidden md:inline-flex group border-slate-200 hover:border-primary hover:bg-primary hover:text-white"
            rightIcon={<ArrowRightIcon className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />}
          >
            Lihat Semua Artikel
          </Button>
        </div>

        {/* Grid Artikel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DUMMY_ARTICLES.map((article) => (
            <Link key={article.id} href={`/blog/${article.slug}`} className="block group">
              <Card className="h-full flex flex-col border-slate-200 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300">
                
                {/* Bagian Gambar */}
                <div className="relative w-full h-52 overflow-hidden bg-slate-100 rounded-t-xl">
                  <Image 
                    src={article.image} 
                    alt={article.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  
                  {/* Badge Kategori */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-primary-dark text-xs font-bold px-3 py-1.5 rounded-md shadow-sm">
                    {article.category}
                  </div>
                </div>
                
                <CardContent className="grow flex flex-col p-6">
                  {/* Meta Info (Tanggal) */}
                  <div className="flex items-center text-xs text-neutral-brand mb-3 font-semibold">
                    <CalendarIcon className="w-4 h-4 mr-1.5 text-secondary" />
                    {article.date}
                  </div>
                  
                  {/* Judul Artikel */}
                  <h3 className="font-bold text-xl text-primary mb-3 line-clamp-2 leading-snug group-hover:text-secondary transition-colors">
                    {article.title}
                  </h3>
                  
                  {/* Cuplikan/Excerpt */}
                  <p className="text-sm text-neutral-brand mb-6 line-clamp-3 leading-relaxed grow">
                    {article.excerpt}
                  </p>
                  
                  {/* Link Baca Selengkapnya */}
                  <div className="mt-auto pt-4 border-t border-slate-100">
                    <span className="inline-flex items-center text-sm font-bold text-primary group-hover:text-secondary transition-colors">
                      Baca Selengkapnya
                      <ArrowRightIcon className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </CardContent>

              </Card>
            </Link>
          ))}
        </div>

        {/* Tombol Lihat Semua untuk tampilan Mobile */}
        <div className="mt-8 flex justify-center md:hidden">
          <Button 
            variant="outline" 
            className="w-full border-slate-200"
            rightIcon={<ArrowRightIcon className="w-5 h-5 ml-1" />}
          >
            Lihat Semua Artikel
          </Button>
        </div>

      </div>
    </section>
  );
};
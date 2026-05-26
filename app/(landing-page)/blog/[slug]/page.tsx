import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  CalendarIcon, 
  UserIcon,
  ArrowLeftIcon,
  ShareIcon,
  BookmarkIcon
} from '@heroicons/react/24/outline';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const getArticleData = (slug: string) => {
  return {
    title: "Panduan Lengkap Liburan ke Nusa Penida: Rute, Biaya, dan Waktu Terbaik",
    category: "Panduan Wisata",
    date: "10 Mei 2026",
    author: "Tim Redaksi",
    readTime: "5 Menit Baca",
    image: "https://images.unsplash.com/photo-1559628233-eb1b1a45564b?q=80&w=2000&auto=format&fit=crop",
    tags: ["Nusa Penida", "Tips Liburan", "Diamond Beach", "Bali"]
  };
};

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  // Mengambil data artikel berdasarkan parameter slug dari URL
  const article = getArticleData(params.slug);

  return (
    <main className="min-h-screen bg-white pb-24">
      
      {/* 1. HERO SECTION ARTIKEL */}
      <section className="relative w-full h-125 md:h-150 flex items-end justify-center pb-16">
        <div className="absolute inset-0 w-full h-full bg-slate-500">
           <Image 
              src={article.image}
              alt={article.title}
              fill
              className="object-cover opacity-60 mix-blend-overlay"
              priority
           />
           <div className="absolute inset-0 bg-linear-to-t from-primary-dark via-primary-dark/40 to-transparent"></div>
        </div>

        {/* Tombol Kembali (Absolute di Kiri Atas) */}
        <div className="absolute top-8 left-4 md:left-8 z-20">
          <Link href="/blog" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-black/20 hover:bg-black/40 backdrop-blur-md px-4 py-2 rounded-full text-sm font-bold border border-white/10">
            <ArrowLeftIcon className="w-4 h-4" /> Semua Artikel
          </Link>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block bg-secondary text-primary-dark text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6 shadow-lg">
            {article.category}
          </div>
          <h1 className="font-heading font-extrabold text-3xl md:text-5xl lg:text-6xl text-white mb-8 leading-tight drop-shadow-lg">
            {article.title}
          </h1>
          
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/80 font-medium">
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-secondary" />
              {article.date}
            </div>
            <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-white/30"></div>
            <div className="flex items-center gap-2">
              <UserIcon className="w-5 h-5 text-secondary" />
              Oleh {article.author}
            </div>
            <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-white/30"></div>
            <div className="flex items-center gap-2 text-secondary font-bold">
              {article.readTime}
            </div>
          </div>
        </div>
      </section>

      {/* 2. BODY KONTEN ARTIKEL */}
      {/* Menggunakan max-w-3xl agar lebar teks ideal dan nyaman dibaca (tidak terlalu melebar) */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 bg-white pt-12 md:pt-16 rounded-t-[3rem]">
        
        {/* Action Bar (Share & Bookmark) */}
        <div className="flex items-center justify-between py-4 border-y border-slate-100 mb-10">
          <span className="text-sm font-bold text-neutral-brand">Bagikan artikel ini</span>
          <div className="flex gap-2">
            <button className="p-2.5 rounded-full bg-slate-50 border border-slate-200 text-neutral-brand hover:text-primary hover:border-primary transition-all shadow-sm">
              <ShareIcon className="w-5 h-5" />
            </button>
            <button className="p-2.5 rounded-full bg-slate-50 border border-slate-200 text-neutral-brand hover:text-primary hover:border-primary transition-all shadow-sm">
              <BookmarkIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Paragraf & Konten (Simulasi Styling Editorial) */}
        <div className="text-lg text-primary-dark/80 leading-relaxed space-y-8 font-light">
          
          {/* Drop Cap styling (Huruf pertama dibesarkan) */}
          <p className="first-letter:text-7xl first-letter:font-heading first-letter:font-extrabold first-letter:text-primary first-letter:mr-3 first-letter:float-left first-line:uppercase first-line:tracking-widest">
            Nusa Penida telah menjelma menjadi salah satu destinasi wisata paling diminati di Indonesia, bahkan dunia. Pulau eksotis yang terletak di sebelah tenggara Pulau Bali ini menawarkan pesona alam yang masih perawan dan begitu menakjubkan.
          </p>

          <p>
            Dari deretan tebing karang raksasa yang membentengi samudra, hingga pasir putih berkilau di Diamond Beach, setiap sudut pulau ini adalah mahakarya alam. Namun, karena medannya yang masih cukup menantang, liburan ke Nusa Penida membutuhkan perencanaan yang sedikit berbeda dibandingkan liburan ke area Bali Selatan (seperti Kuta atau Seminyak).
          </p>

          <h2 className="font-heading font-extrabold text-3xl text-primary-dark pt-6 pb-2">1. Cara Terbaik Menuju Nusa Penida</h2>
          <p>
            Satu-satunya jalur akses menuju pulau ini adalah melalui jalur laut. Titik keberangkatan paling populer dan mudah diakses oleh wisatawan adalah <strong>Pelabuhan Sanur</strong>. Di sini, Anda bisa menemukan puluhan operator <em>fast boat</em> yang beroperasi dari pagi hingga sore hari.
          </p>

          {/* Blockquote / Kutipan ala Majalah */}
          <blockquote className="my-10 p-8 bg-[#F8FAFC] border-l-4 border-secondary rounded-r-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 text-9xl text-slate-200 font-heading font-black opacity-50"></div>
            <p className="relative z-10 text-xl font-medium text-primary-dark italic leading-relaxed">
              Jangan pernah membeli tiket fast boat secara mendadak di pelabuhan pada musim liburan. Selalu pesan secara online 1-2 minggu sebelumnya agar Anda tidak kehabisan kursi dan merusak jadwal itinerary.
            </p>
          </blockquote>

          <h2 className="font-heading font-extrabold text-3xl text-primary-dark pt-6 pb-2">2. Menentukan Waktu Kunjungan (Golden Hour)</h2>
          <p>
            Kawasan tebing seperti Diamond Beach dan Atuh Beach sangat bergantung pada cahaya matahari untuk memunculkan warna biru toska dari air laut. Waktu paling ideal untuk turun ke pantai adalah antara pukul <strong>08.00 - 10.00 WITA</strong> atau pada sore hari pukul <strong>16.00 WITA</strong> hingga menjelang matahari terbenam.
          </p>

          {/* Inline Image / Gambar sisipan */}
          <div className="my-12">
            <div className="relative w-full h-100 rounded-3xl overflow-hidden shadow-xl">
              <Image 
                src="https://images.unsplash.com/photo-1506477331477-33d5d8b3dc85?q=80&w=1200&auto=format&fit=crop" 
                alt="Turun ke Diamond Beach" 
                fill 
                className="object-cover"
              />
            </div>
            <p className="text-center text-sm text-neutral-brand mt-4 italic">Jalur tangga berbatu menuju bibir pantai Diamond Beach.</p>
          </div>

          <p>
            Jika Anda berkunjung di siang bolong, bersiaplah menghadapi sengatan matahari tropis yang sangat kuat. Pastikan untuk membawa tabir surya (sunblock), topi, dan air minum yang cukup, karena warung di bawah tebing sangat terbatas.
          </p>
        </div>

        {/* 3. FOOTER ARTIKEL (Tags) */}
        <div className="mt-16 pt-8 border-t border-slate-200">
          <h4 className="text-sm font-bold text-primary-dark mb-4">Topik Terkait:</h4>
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag, index) => (
              <span key={index} className="px-4 py-2 bg-slate-100 text-neutral-brand text-sm font-medium rounded-full hover:bg-primary/10 hover:text-primary cursor-pointer transition-colors">
                #{tag}
              </span>
            ))}
          </div>
        </div>

      </article>
    </main>
  );
}
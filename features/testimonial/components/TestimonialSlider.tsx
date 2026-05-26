"use client";

import Image from 'next/image';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import { ChatBubbleBottomCenterTextIcon } from '@heroicons/react/24/outline';

// Dummy data Testimonial
const DUMMY_TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Wijayanto",
    role: "Wisatawan Domestik",
    review: "Pemandangannya luar biasa! Pembelian tiket lewat website ini sangat membantu karena kita tidak perlu antre panjang di bawah terik matahari. Flying fox-nya wajib dicoba!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    rating: 5
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Travel Blogger",
    review: "One of the most breathtaking beaches in Bali. The online booking process was seamless, and the VIP access saved us so much time. Highly recommended!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    rating: 5
  },
  {
    id: 3,
    name: "Budi Santoso",
    role: "Fotografer",
    review: "Akses jalannya memang cukup menantang, tapi terbayar lunas saat melihat pasir putihnya. Beli tiket bundle sekalian swing sangat worth it untuk konten foto.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop",
    rating: 4
  },
  {
    id: 4,
    name: "Elena Rodriguez",
    role: "Wisatawan Mancanegara",
    review: "Beautiful place! The ocean swing gave me goosebumps but the pictures turned out amazing. The staff handling the online tickets were very helpful.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop",
    rating: 5
  },
  {
    id: 5,
    name: "Dinda Kirana",
    role: "Solo Traveler",
    review: "Website resminya sangat informatif. Saya pakai kupon diskon WONDER50 dan beneran dapet potongan. Fasilitas di pantainya juga bersih dan terawat.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
    rating: 5
  }
];

export const TestimonialSlider = () => {
  return (
    // Kita gunakan warna biru gelap (primary-dark) agar menjadi jeda visual yang tegas
    <section className="py-20 bg-primary-dark overflow-hidden relative">
      
      {/* Inject Custom CSS Animation untuk Marquee */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
          display: flex;
          width: max-content;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}} />

      {/* Dekorasi Background */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-primary-light/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 relative z-10 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <ChatBubbleBottomCenterTextIcon className="w-6 h-6 text-secondary" />
          <span className="text-secondary font-bold tracking-widest text-sm uppercase">Kata Mereka</span>
        </div>
        <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white mb-4">
          Pengalaman Mengesankan
        </h2>
        <p className="text-tertiary/80 max-w-2xl mx-auto font-light text-lg">
          Ribuan wisatawan telah membuktikan keindahan dan kemudahan akses ke Wonderful Diamond Beach bersama kami.
        </p>
      </div>

      {/* Container Slider (Efek Auto Jalan / Marquee) */}
      <div className="relative w-full flex overflow-x-hidden group">
        
        {/* Gradient Blur di Kiri dan Kanan agar efek munculnya halus */}
        <div className="absolute top-0 left-0 w-16 md:w-32 h-full bg-gradient-to-r from-primary-dark to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-16 md:w-32 h-full bg-gradient-to-l from-primary-dark to-transparent z-10 pointer-events-none"></div>

        {/* Track Animasi: Kita render datanya 2 kali (didalam array) agar loop tidak pernah putus */}
        <div className="animate-marquee gap-6 px-3">
          {[...DUMMY_TESTIMONIALS, ...DUMMY_TESTIMONIALS].map((testimonial, index) => (
            <div 
              key={`${testimonial.id}-${index}`} 
              className="w-[300px] md:w-[400px] flex-shrink-0 bg-white rounded-2xl p-6 shadow-xl transition-transform duration-300 hover:scale-[1.02] cursor-pointer border-b-4 border-secondary/0 hover:border-secondary"
            >
              {/* Bintang Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <StarIconSolid 
                    key={i} 
                    className={`w-5 h-5 ${i < testimonial.rating ? 'text-[#F59E0B]' : 'text-slate-200'}`} 
                  />
                ))}
              </div>

              {/* Teks Review */}
              <p className="text-neutral-brand text-sm leading-relaxed mb-6 italic line-clamp-4">
                &quot;{testimonial.review}&quot;
              </p>

              {/* Info Profil */}
              <div className="flex items-center gap-4 mt-auto pt-4 border-t border-slate-100">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-slate-100 shrink-0">
                  <Image 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-primary text-sm">{testimonial.name}</h4>
                  <p className="text-xs text-neutral-brand/70">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
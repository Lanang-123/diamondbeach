import React from 'react';
import Image from 'next/image';
import { 
  FireIcon,
  TagIcon
} from '@heroicons/react/24/outline';
import { Card, CardContent } from '@/components/elements/Card';
import { Button } from '@/components/elements/Button';

// Dummy data Wahana (Bisa dari database Laravel/Golang nanti)
const DUMMY_RIDES = [
  {
    id: 1,
    title: "Extreme Flying Fox",
    desc: "Meluncur melintasi tebing karang dengan pemandangan Samudra Hindia yang memukau dari ketinggian.",
    image: "/fliying-fox.webp", // Gambar ilustrasi zipline
    originalPrice: 150000,
    promoPrice: 120000, // Ada harga promo
    badge: "Paling Diminati"
  },
  {
    id: 2,
    title: "Diamond Ocean Swing",
    desc: "Ayunan ikonik di tepi jurang pantai. Sangat sempurna untuk mengabadikan momen estetik liburan Anda.",
    image: "/swing.webp",
    originalPrice: 100000,
    promoPrice: null, 
    badge: "Spot Foto"
  },
 {
    id: 3,
    title: "Akses Eksklusif Diamond Beach",
    desc: "Nikmati akses penuh menuju hamparan pasir putih berkilau dan pemandangan tebing karst ikonik yang mendunia di Nusa Penida.",
    image: "/pantai.webp",
    originalPrice: 50000,
    promoPrice: 35000,
    badge: "Wajib Dikunjungi"
  }
];

// Fungsi format Rupiah
const formatRupiah = (angka: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
};

export const AttractionList = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-2">
              <FireIcon className="w-6 h-6 text-secondary" />
              <span className="text-secondary font-bold tracking-widest text-sm uppercase">Aktivitas Seru</span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-primary mb-3">
              Wahana & Pengalaman
            </h2>
            <p className="text-neutral-brand font-medium">
              Jadikan liburanmu lebih memacu adrenalin dengan berbagai pilihan aktivitas eksklusif di Diamond Beach.
            </p>
          </div>
        </div>

        {/* Grid Wahana */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DUMMY_RIDES.map((ride) => (
            <Card key={ride.id} className="group flex flex-col h-full border-slate-200 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300">
              
              {/* Gambar Wahana */}
              <div className="relative w-full h-56 overflow-hidden bg-slate-100 rounded-t-xl">
                <Image 
                  src={ride.image} 
                  alt={ride.title}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-primary-dark/80 via-transparent to-transparent opacity-80"></div>
                
                {/* Badge Label */}
                <div className="absolute top-4 left-4 bg-secondary text-primary-dark text-xs font-extrabold px-3 py-1.5 rounded-full shadow-md">
                  {ride.badge}
                </div>

                {/* Judul Mengambang di atas gambar */}
                <h3 className="absolute bottom-4 left-4 right-4 font-heading font-bold text-2xl text-white drop-shadow-md leading-tight">
                  {ride.title}
                </h3>
              </div>
              
              <CardContent className="grow flex flex-col p-6">
                <p className="text-sm text-neutral-brand mb-6 line-clamp-3 leading-relaxed grow">
                  {ride.desc}
                </p>
                
                <div className="flex items-end justify-between mt-auto">
                  {/* Bagian Harga (Menampilkan Promo jika ada) */}
                  <div className="flex flex-col">
                    <span className="text-[11px] text-neutral-brand font-bold uppercase tracking-wider mb-1">Mulai Dari</span>
                    
                    {ride.promoPrice ? (
                      // Tampilan jika ADA PROMO (Harga coret + Harga Diskon)
                      <>
                        <span className="text-xs text-slate-400 line-through decoration-red-500 mb-0.5">
                          {formatRupiah(ride.originalPrice)}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <TagIcon className="w-4 h-4 text-secondary" />
                          <span className="font-extrabold text-lg text-primary">
                            {formatRupiah(ride.promoPrice)}
                          </span>
                        </div>
                      </>
                    ) : (
                      // Tampilan Normal
                      <span className="font-extrabold text-lg text-primary">
                        {formatRupiah(ride.originalPrice)}
                      </span>
                    )}
                  </div>
                  
                  {/* Tombol Beli */}
                  <Button variant="primary" size="sm" className="px-5 rounded-lg h-10 shadow-md">
                    Pesan
                  </Button>
                </div>
              </CardContent>

            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};
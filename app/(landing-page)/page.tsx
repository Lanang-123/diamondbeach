import { HeroSection } from '@/components/layouts/HeroSection';
import { PromoList } from '@/features/promos';
import { AttractionList } from '@/features/attractions';
import { LatestArticles } from '@/features/blog';
import { TestimonialSlider } from '@/features/testimonial';
import { ContactSection } from '@/features/contact';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-tertiary">
      
      {/* 1. Jumbotron & Widget Pemesanan ala Traveloka */}
      <HeroSection />

      {/* 2. Segmen Banner Promo Spesial */}
      <PromoList />

      {/* 3. Segmen Katalog Wahana (Flying Fox, Swing, dll) */}
      <AttractionList />

      <TestimonialSlider />

      {/* 5. Segmen Artikel & Berita Terbaru */}
      <LatestArticles />

      {/* 6. Segmen Hubungi Kami */}
      <ContactSection />

    </main>
  );
}
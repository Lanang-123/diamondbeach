import Link from 'next/link';
import Image from 'next/image'; // Import Image dari Next.js
import { MapPinIcon, PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline'; // TicketIcon dihapus

export const Footer = () => {
  return (
    <footer className="bg-primary-dark text-tertiary pt-16 pb-8 border-t border-primary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Kolom 1: Brand Info */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6  group">
              {/* Wrapper Logo Bulat */}
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary-light/30 group-hover:border-secondary transition-colors shrink-0 bg-white">
                <Image 
                  src="/logo.webp" 
                  alt="Logo Wonderful Diamond Beach" 
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="font-heading font-extrabold text-2xl text-tertiary leading-none tracking-tight mb-1">
                  Wonderful
                </span>
                <span className="font-heading font-bold text-[10px] text-secondary tracking-[0.25em] uppercase">
                  Diamond Beach
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-6 text-tertiary/70 font-light">
              Rasakan keindahan pesona pantai tak terlupakan. Kami menyediakan akses tiket resmi, cepat, dan aman untuk melengkapi perjalanan liburan Anda.
            </p>
            <div className="flex space-x-4">
              {/* Instagram Native SVG */}
              <a href="#" className="text-tertiary/60 hover:text-secondary transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
              </a>
              {/* Facebook Native SVG */}
              <a href="#" className="text-tertiary/60 hover:text-secondary transition-colors" aria-label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Kolom 2: Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 text-tertiary">Jelajahi</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="/" className="text-tertiary/70 hover:text-secondary transition-colors">Beranda</Link></li>
              <li><Link href="/tickets" className="text-tertiary/70 hover:text-secondary transition-colors">Katalog Tiket</Link></li>
              <li><Link href="/promo" className="text-tertiary/70 hover:text-secondary transition-colors">Promo Spesial</Link></li>
              <li><Link href="/blog" className="text-tertiary/70 hover:text-secondary transition-colors">Artikel & Berita</Link></li>
            </ul>
          </div>

          {/* Kolom 3: Layanan Pelanggan */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 text-tertiary">Bantuan</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="/contact" className="text-tertiary/70 hover:text-secondary transition-colors">Hubungi Kami</Link></li>
              <li><Link href="/faq" className="text-tertiary/70 hover:text-secondary transition-colors">FAQ</Link></li>
              <li><Link href="/terms" className="text-tertiary/70 hover:text-secondary transition-colors">Syarat & Ketentuan</Link></li>
              <li><Link href="/privacy" className="text-tertiary/70 hover:text-secondary transition-colors">Kebijakan Privasi</Link></li>
            </ul>
          </div>

          {/* Kolom 4: Kontak */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 text-tertiary">Hubungi Kami</h3>
            <ul className="space-y-4 text-sm text-tertiary/70">
              <li className="flex items-start gap-3 group">
                <MapPinIcon className="w-5 h-5 text-secondary shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-tertiary transition-colors">Nusa Penida, Klungkung, Bali</span>
              </li>
              <li className="flex items-center gap-3 group">
                <PhoneIcon className="w-5 h-5 text-secondary shrink-0 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-tertiary transition-colors">+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3 group">
                <EnvelopeIcon className="w-5 h-5 text-secondary shrink-0 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-tertiary transition-colors">info@wonderfuldiamondbeach.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-tertiary/10 text-center flex flex-col md:flex-row justify-center items-center gap-4">
          <p className="text-sm text-tertiary/50">
            &copy; {new Date().getFullYear()} Wonderful Diamond Beach.
          </p>
          {/* <div className="flex gap-4 text-sm text-tertiary/50">
            <span>Ditenagai oleh <span className="text-secondary font-medium">Digital Engineering & Build Solutions</span></span>
          </div> */}
        </div>
      </div>
    </footer>
  );
};
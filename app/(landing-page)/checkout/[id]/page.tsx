"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { 
  CalendarDaysIcon, 
  UserCircleIcon, 
  CreditCardIcon,
  ShieldCheckIcon,
  ArrowLeftIcon,
} from '@heroicons/react/24/outline';
import { Input } from '@/components/elements/Input';
import { Button } from '@/components/elements/Button';

// Dummy Data Database (Nanti ambil dari API berdasarkan parameter [id])
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TICKET_DB: Record<string, any> = {
  "reguler-non-fee": { name: "Reguler Non Fee", price: 45000, image: "/regular-nonfee.jpg" },
  "reguler-fee": { name: "Reguler Fee", price: 45000, image: "/regular-fee.jpg" },
};

export default function CheckoutPage() {
  const params = useParams();
  const router = useRouter();
  
  // Ambil ID tiket dari URL
  const ticketId = params.id as string;
  const ticket = TICKET_DB[ticketId];

  // State Form Checkout
  const [quantity, setQuantity] = useState(1);
  const [visitDate, setVisitDate] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("gopay");

  // Jika tiket tidak ditemukan, arahkan kembali (Fallback)
  useEffect(() => {
    if (!ticket) router.push('/tickets');
  }, [ticket, router]);

  if (!ticket) return null; // Mencegah render error sebelum redirect

  // Kalkulasi Harga
  const subtotal = ticket.price * quantity;
  const platformFee = 2500; // Biaya layanan standar
  const total = subtotal + platformFee;

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  // Fungsi Simulasi Pembayaran
  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    // Di sini nantinya kita panggil API Backend untuk generate Snap Token Midtrans
    // Untuk sekarang, kita buat simulasi alert lalu redirect ke Dashboard User
    alert(`Membuka Pop-up Midtrans untuk pembayaran sebesar ${formatRupiah(total)} menggunakan ${paymentMethod.toUpperCase()}... \n\n(Simulasi Berhasil! Mengarahkan ke Dashboard)`);
    
    // Redirect ke dashboard (Kita akan buat halamannya setelah ini)
    router.push('/dashboard/tickets');
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Tombol Kembali */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-neutral-brand hover:text-primary font-bold mb-8 transition-colors"
        >
          <ArrowLeftIcon className="w-5 h-5" />
          Kembali ke Katalog
        </button>

        <h1 className="font-heading font-extrabold text-3xl text-primary-dark mb-8">Penyelesaian Pemesanan</h1>

        <form onSubmit={handlePayment} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* KOLOM KIRI: FORM DATA & PEMBAYARAN */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* 1. Form Tanggal & Jumlah */}
            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
                <CalendarDaysIcon className="w-6 h-6 text-primary" />
                <h2 className="font-heading font-bold text-xl text-primary-dark">Rincian Kunjungan</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-primary-dark">Tanggal Kunjungan</label>
                  <input 
                    type="date" 
                    required
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="flex w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                  />
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-primary-dark">Jumlah Tiket</label>
                  <div className="flex items-center h-11.5 border border-slate-200 rounded-xl overflow-hidden">
                    <button 
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-12 h-full bg-slate-50 hover:bg-slate-100 text-primary-dark font-extrabold flex items-center justify-center transition-colors"
                    >-</button>
                    <div className="flex-1 h-full flex items-center justify-center font-extrabold text-primary-dark border-x border-slate-200">
                      {quantity}
                    </div>
                    <button 
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-12 h-full bg-slate-50 hover:bg-slate-100 text-primary-dark font-extrabold flex items-center justify-center transition-colors"
                    >+</button>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Informasi Pemesan (Diasumsikan User Sudah Login) */}
            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
                <UserCircleIcon className="w-6 h-6 text-primary" />
                <h2 className="font-heading font-bold text-xl text-primary-dark">Detail Pemesan</h2>
              </div>
              
              <div className="bg-blue-50/50 p-4 rounded-xl mb-6 border border-blue-100">
                <p className="text-sm text-primary">Informasi di bawah ini diambil dari profil akun Anda. Tiket elektronik akan dikirimkan ke email ini.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Input label="Nama Lengkap" defaultValue="Lanang Surya Darma" disabled />
                <Input label="Nomor Telepon / WA" defaultValue="+62 812-3456-7890" disabled />
                <div className="md:col-span-2">
                  <Input label="Email Aktif" defaultValue="lanang@debs-system.com" disabled />
                </div>
              </div>
            </div>

            {/* 3. Metode Pembayaran (Simulasi Midtrans) */}
            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <CreditCardIcon className="w-6 h-6 text-primary" />
                  <h2 className="font-heading font-bold text-xl text-primary-dark">Metode Pembayaran</h2>
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md">
                  <ShieldCheckIcon className="w-4 h-4" /> SSL Secured
                </div>
              </div>

              <div className="space-y-3">
                {/* Opsi GoPay */}
                <label className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${paymentMethod === 'gopay' ? 'border-primary bg-primary/5' : 'border-slate-200 hover:border-primary/50'}`}>
                  <div className="flex items-center gap-4">
                    <input type="radio" name="payment" value="gopay" checked={paymentMethod === 'gopay'} onChange={() => setPaymentMethod('gopay')} className="w-4 h-4 text-primary focus:ring-primary" />
                    <span className="font-bold text-primary-dark">GoPay / QRIS</span>
                  </div>
                  <span className="text-xs font-extrabold bg-green-500 text-white px-2 py-1 rounded">PROMO</span>
                </label>

                {/* Opsi BCA VA */}
                <label className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${paymentMethod === 'bca' ? 'border-primary bg-primary/5' : 'border-slate-200 hover:border-primary/50'}`}>
                  <div className="flex items-center gap-4">
                    <input type="radio" name="payment" value="bca" checked={paymentMethod === 'bca'} onChange={() => setPaymentMethod('bca')} className="w-4 h-4 text-primary focus:ring-primary" />
                    <span className="font-bold text-primary-dark">BCA Virtual Account</span>
                  </div>
                </label>

                {/* Opsi Credit Card */}
                <label className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${paymentMethod === 'cc' ? 'border-primary bg-primary/5' : 'border-slate-200 hover:border-primary/50'}`}>
                  <div className="flex items-center gap-4">
                    <input type="radio" name="payment" value="cc" checked={paymentMethod === 'cc'} onChange={() => setPaymentMethod('cc')} className="w-4 h-4 text-primary focus:ring-primary" />
                    <span className="font-bold text-primary-dark">Kartu Kredit / Debit</span>
                  </div>
                </label>
              </div>
            </div>

          </div>

          {/* KOLOM KANAN: RINGKASAN PESANAN (STICKY) */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl shadow-primary-dark/5 border border-slate-100 overflow-hidden sticky top-28">
              
              {/* Gambar Tiket */}
              <div className="relative w-full h-32 bg-slate-100">
                <Image src={ticket.image} alt={ticket.name} fill className="object-cover" />
                <div className="absolute inset-0 bg-primary-dark/40"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="text-xs font-bold uppercase tracking-widest opacity-80">Tiket Terpilih</span>
                  <h3 className="font-heading font-extrabold text-xl">{ticket.name}</h3>
                </div>
              </div>

              {/* Rincian Biaya */}
              <div className="p-6">
                <h4 className="font-bold text-primary-dark mb-4 border-b border-slate-100 pb-2">Ringkasan Pembayaran</h4>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-brand">Harga Tiket</span>
                    <span className="font-semibold text-primary-dark">{formatRupiah(ticket.price)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-brand">Jumlah</span>
                    <span className="font-semibold text-primary-dark">x {quantity}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-brand">Biaya Layanan</span>
                    <span className="font-semibold text-primary-dark">{formatRupiah(platformFee)}</span>
                  </div>
                </div>

                <div className="border-t border-dashed border-slate-200 pt-4 mb-6">
                  <div className="flex justify-between items-end">
                    <span className="font-bold text-primary-dark">Total Bayar</span>
                    <span className="font-extrabold text-2xl text-primary">{formatRupiah(total)}</span>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  variant="primary" 
                  size="lg" 
                  className="w-full rounded-xl h-14 font-bold text-lg shadow-lg shadow-primary/30"
                >
                  Bayar Sekarang
                </Button>
                <p className="text-center text-[11px] text-neutral-brand mt-4">
                  Dengan menekan tombol bayar, Anda menyetujui Syarat & Ketentuan yang berlaku.
                </p>
              </div>

            </div>
          </div>

        </form>
      </div>
    </main>
  );
}
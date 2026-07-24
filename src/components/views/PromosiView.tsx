import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Tag,
  Gift,
  Calendar,
  Clock,
  Copy,
  Check,
  ArrowRight,
  MessageCircle,
  Sparkles
} from 'lucide-react';

export const PromosiView: React.FC = () => {
  const { promos, setActiveTab, getWhatsAppOrderUrl } = useApp();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleClaimPromo = (title: string, code?: string) => {
    const text = `Halo Admin Koperasi Desa Merah Putih Karangnunggal, saya ingin mengklaim Program Promo: "${title}"${code ? ` dengan Kode Voucher: [${code}]` : ''}. Mohon info ketentuannya.`;
    const url = `https://wa.me/6281234567890?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Title Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
          Program & Keuntungan Anggota
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
          Promosi & Event Desa Karangnunggal
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Nikmati diskon khusus beras organik, voucher sembako hemat, serta info festival bazar UMKM Koperasi Desa Merah Putih Karangnunggal.
        </p>
      </div>

      {/* Hero Banner Promo */}
      <div className="bg-gradient-to-r from-[#D62828] via-red-600 to-amber-600 text-white rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur rounded-full text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Promo Musiman Panen Raya 2026</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black leading-tight">
            Diskon 15% Beras Pandan Wangi Organik Karangnunggal
          </h2>

          <p className="text-xs sm:text-sm text-red-100 leading-relaxed max-w-xl">
            Khusus pembelian minimal 10 kg beras organik panen segar. Terbatas untuk 100 transaksi pertama bulan ini!
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="px-4 py-2 bg-slate-900 text-white font-mono text-sm font-bold rounded-xl border border-white/20 flex items-center gap-2">
              <span>PANENRAYA15</span>
              <button
                onClick={() => handleCopyCode('PANENRAYA15')}
                className="p-1 hover:bg-slate-800 rounded text-amber-400"
                title="Salin Kode Voucher"
              >
                {copiedCode === 'PANENRAYA15' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <button
              onClick={() => handleClaimPromo('Diskon Panen Raya 15%', 'PANENRAYA15')}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Gunakan Kode via WA</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-4 hidden lg:block relative z-10">
          <div className="bg-white/10 backdrop-blur rounded-2xl p-4 border border-white/20 text-center space-y-2">
            <Gift className="w-12 h-12 text-amber-300 mx-auto" />
            <h4 className="font-bold text-sm text-white">Voucher Anggota</h4>
            <p className="text-xs text-red-100">
              Gunakan saat konfirmasi pemesanan di WhatsApp Official Koperasi.
            </p>
          </div>
        </div>
      </div>

      {/* Promo Cards Grid */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Tag className="w-5 h-5 text-[#D62828]" />
          <span>Daftar Promo & Voucher Aktif</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {promos.map((p) => (
            <div
              key={p.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 bg-[#D62828] text-white text-xs font-black rounded-full shadow">
                    {p.discount}
                  </span>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                    <Clock className="w-3.5 h-3.5 text-amber-500" />
                    <span>Berlaku s.d. {p.validUntil}</span>
                  </div>

                  <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
                    {p.title}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {p.description}
                  </p>

                  {p.code && (
                    <div className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">Kode Voucher:</span>
                      <span className="font-mono font-bold text-[#D62828]">{p.code}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => handleClaimPromo(p.title, p.code)}
                  className="w-full py-2.5 bg-[#2E7D32] hover:bg-[#256629] text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{p.ctaText}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Event & Festival Desa Calendar */}
      <section className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-emerald-600" />
            <span>Agenda Bazar & Festival Desa Karangnunggal</span>
          </h2>
          <button
            onClick={() => setActiveTab('kontak')}
            className="text-xs font-bold text-[#2E7D32] hover:underline hidden sm:inline"
          >
            Info Stan Bazar »
          </button>
        </div>

        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-red-50 dark:bg-red-950/40 text-[#D62828] rounded-2xl flex flex-col items-center justify-center font-bold text-center shrink-0">
                <span className="text-xs uppercase">AGU</span>
                <span className="text-lg leading-none">17</span>
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  Bazar UMKM & Festival Manggis Karangnunggal 2026
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Lokasi: Lapangan Desa Karangnunggal • Jam 08.00 - 17.00 WIB
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Pameran produk organik, lomba olahan pangan lokal, serta panggung seni calung sunda.
                </p>
              </div>
            </div>

            <button
              onClick={() => handleClaimPromo('Registrasi Stan Bazar Manggis 2026')}
              className="px-4 py-2 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 font-bold text-xs rounded-xl hover:bg-slate-800 shrink-0"
            >
              Daftar Stan UMKM
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-950/40 text-[#2E7D32] rounded-2xl flex flex-col items-center justify-center font-bold text-center shrink-0">
                <span className="text-xs uppercase">SEP</span>
                <span className="text-lg leading-none">05</span>
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  Pelatihan Pembuatan Pupuk Kompos Kasut untuk Petani Binaan
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Lokasi: Gazebo Kelompok Tani Sukasari • Gratis bagi Anggota
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Pelatihan teknis pengolahan cacing tanah & limbah ternak menjadi pupuk organik super.
                </p>
              </div>
            </div>

            <button
              onClick={() => handleClaimPromo('Pendaftaran Pelatihan Kompos Kasut')}
              className="px-4 py-2 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 font-bold text-xs rounded-xl hover:bg-slate-800 shrink-0"
            >
              Ikut Pelatihan
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

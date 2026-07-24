import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Logo } from './Logo';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Send,
  Code,
  Heart,
  ExternalLink
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveTab, setIsSeoOpen } = useApp();
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setEmailInput('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand & Address Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <Logo size="lg" showSubtitle={true} />
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Pusat Informasi Digital & Pemberdayaan Ekonomi Pedesaan Berbasis Gotong Royong. Wadah pemasaran komoditas pertanian, peternakan, perikanan, dan produk UMKM Karangnunggal.
            </p>

            <div className="space-y-2 text-xs text-slate-300 pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D62828] shrink-0 mt-0.5" />
                <span>
                  Jl. Raya Karangnunggal No. 45, Desa Karangnunggal, Kec. Karangnunggal, Kab. Tasikmalaya, Jawa Barat 46186
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#2E7D32] shrink-0" />
                <span>Hotline / WhatsApp Official: +62 812-3456-7890</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Email: kontak@koperasikarangnunggal.id</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Operasional Kantor: Senin - Sabtu (08.00 - 16.00 WIB)</span>
              </div>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase border-b border-slate-800 pb-2">
              Navigasi Utama
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab('profil')} className="hover:text-white transition-colors">
                  Profil & Pengurus
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('potensi')} className="hover:text-white transition-colors">
                  Potensi Desa Karangnunggal
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('produk')} className="hover:text-white transition-colors">
                  Katalog Produk Unggulan
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('artikel')} className="hover:text-white transition-colors">
                  Artikel & Berita Desa
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('promosi')} className="hover:text-white transition-colors">
                  Program & Promo Anggota
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('galeri')} className="hover:text-white transition-colors">
                  Dokumentasi & Galeri
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('kontak')} className="hover:text-white transition-colors">
                  Kontak & FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Business & Legality */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase border-b border-slate-800 pb-2">
              Layanan & Legalitas
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5 text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                AHU Kemenkop RI No. 0012/BH/KDMP/2024
              </li>
              <li className="flex items-center gap-1.5 text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Izin Usaha Simpan Pinjam Syariah
              </li>
              <li className="flex items-center gap-1.5 text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Sertifikasi Organik Beras Pandan Wangi
              </li>
              <li className="flex items-center gap-1.5 text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Izin P-IRT & Halal Gula Aren
              </li>
              <li className="pt-2">
                <button
                  onClick={() => setIsSeoOpen(true)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-400 font-semibold rounded text-xs flex items-center gap-1.5 border border-slate-700"
                >
                  <Code className="w-3.5 h-3.5" />
                  Sitemap & Open Graph SEO
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase border-b border-slate-800 pb-2">
              Buletin Desa Digital
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Dapatkan info berkala mengenai diskon beras organik, kabar panen desa, dan jadwal pembagian SHU Koperasi.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Masukkan email Anda..."
                required
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D62828]"
              />
              <button
                type="submit"
                className="w-full py-2 bg-[#D62828] hover:bg-[#b82020] text-white font-semibold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Berlangganan</span>
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-emerald-400 font-medium animate-in fade-in">
                ✓ Terima kasih! Email Anda telah terdaftar dalam Warta Koperasi.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            © 2026 Koperasi Desa Merah Putih Karangnunggal. Hak Cipta Dilindungi Undang-Undang.
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              Dibuat dengan <Heart className="w-3 h-3 text-red-500 fill-red-500" /> untuk Karangnunggal Mandiri
            </span>
            <button onClick={() => setActiveTab('cms')} className="hover:text-slate-300 flex items-center gap-1">
              Portal Admin <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

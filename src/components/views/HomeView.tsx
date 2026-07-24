import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  ShoppingBag,
  Store,
  FileText,
  Compass,
  ArrowRight,
  ShieldCheck,
  Star,
  CheckCircle,
  MessageCircle,
  Sparkles,
  MapPin,
  TrendingUp,
  Award
} from 'lucide-react';

export const HomeView: React.FC = () => {
  const {
    setActiveTab,
    products,
    potensiList,
    articles,
    members,
    setSelectedProduct,
    setSelectedPotensi,
    setSelectedArticle,
    setIsRegisterMemberOpen,
    getWhatsAppOrderUrl
  } = useApp();

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);
  const featuredPotensi = potensiList.filter((p) => p.isFeatured).slice(0, 3);
  const recentArticles = articles.slice(0, 3);

  const stats = [
    { label: 'Anggota Aktif', value: `${members.length + 450}+`, icon: Users, color: 'text-[#D62828] bg-red-50 dark:bg-red-950/40' },
    { label: 'Produk Unggulan', value: `${products.length * 10}+`, icon: ShoppingBag, color: 'text-[#2E7D32] bg-emerald-50 dark:bg-emerald-950/40' },
    { label: 'UMKM Binaan', value: '35+', icon: Store, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
    { label: 'Artikel & Warta', value: `${articles.length * 5}+`, icon: FileText, color: 'text-sky-600 bg-sky-50 dark:bg-sky-950/40' },
    { label: 'Sektor Potensi', value: '9 Sektor', icon: Compass, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40' }
  ];

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-6 shadow-2xl border border-slate-800">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=80"
            alt="Persawahan Karangnunggal Tasikmalaya"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/15 text-xs font-semibold text-emerald-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Pusat Digitalisasi Ekonomi Desa Karangnunggal</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
              Koperasi Desa Merah Putih <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-300 to-emerald-400">
                Karangnunggal Tasikmalaya
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-light">
              Membangun ekonomi desa mandiri dan sejahtera berbasis gotong royong. Wadah pemasaran komoditas beras organik, gula aren, kerajinan bambu, serta layanan simpan pinjam transparan bagi warga.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setIsRegisterMemberOpen(true)}
                className="px-6 py-3 bg-[#D62828] hover:bg-[#be2121] text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg transition-all flex items-center gap-2"
              >
                <Users className="w-4 h-4" />
                <span>Gabung Anggota Koperasi</span>
              </button>
              <button
                onClick={() => setActiveTab('produk')}
                className="px-6 py-3 bg-[#2E7D32] hover:bg-[#256629] text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg transition-all flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Lihat Katalog Produk</span>
              </button>
              <button
                onClick={() => setActiveTab('profil')}
                className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm rounded-xl backdrop-blur transition-colors border border-white/20"
              >
                Profil Koperasi
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs text-slate-400 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Badan Hukum Resmi AHU Kemenkop RI</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D62828]" />
                <span>Karangnunggal, Kab. Tasikmalaya</span>
              </div>
            </div>
          </div>

          {/* Quick Highlight Card */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/15 shadow-2xl space-y-4 text-slate-100">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  Komoditas Unggulan Pekan Ini
                </span>
                <span className="px-2 py-0.5 bg-red-500 text-white font-bold text-[10px] rounded">
                  100% Organik
                </span>
              </div>

              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80"
                  alt="Beras Organik Karangnunggal"
                  className="w-20 h-20 object-cover rounded-xl border border-white/20 shadow"
                />
                <div>
                  <h4 className="font-bold text-sm text-white">
                    Beras Pandan Wangi Organik
                  </h4>
                  <p className="text-xs text-slate-300">
                    Hasil Panen Kelompok Tani Binaan Desa Karangnunggal
                  </p>
                  <p className="text-emerald-300 font-bold text-sm mt-1">
                    Rp 16.500 / kg
                  </p>
                </div>
              </div>

              <button
                onClick={() => setActiveTab('produk')}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Pesan Langsung via WA</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Counter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all text-center space-y-2"
              >
                <div className={`w-10 h-10 mx-auto rounded-xl flex items-center justify-center ${item.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  {item.value}
                </div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tentang Singkat */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-emerald-900 via-slate-900 to-slate-950 text-white rounded-3xl p-8 lg:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-xs font-bold uppercase tracking-wider">
              Tentang Koperasi Desa
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Koperasi Desa Merah Putih Karangnunggal
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Didirikan untuk memperkuat kedaulatan ekonomi warga Desa Karangnunggal, Kecamatan Karangnunggal, Kabupaten Tasikmalaya. Koperasi hadir mengelola usaha simpan pinjam syariah, penyerapan hasil tani, fasilitasi pemasaran UMKM, hingga penyediaan sarana produksi pertanian (pupuk & bibit).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Transparansi Pengelolaan SHU</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Bebas Tengkulak & Spekulan</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Pinjaman Modal Usaha Tani Tepat Sasaran</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Sistem Informasi Desa Digital</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/10 space-y-4">
            <h4 className="font-bold text-sm text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Motto Koperasi</span>
            </h4>
            <blockquote className="text-sm italic text-slate-200 border-l-2 border-[#D62828] pl-3 leading-relaxed">
              "Dari Warga, Oleh Warga, Untuk Kesejahteraan Bersama Desa Karangnunggal."
            </blockquote>
            <button
              onClick={() => setActiveTab('profil')}
              className="w-full py-2.5 bg-white text-slate-900 font-bold text-xs rounded-xl hover:bg-slate-100 transition-colors"
            >
              Selengkapnya Mengenai Profil Koperasi »
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#D62828]">
              Katalog Unggulan
            </span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              Produk Tani & UMKM Karangnunggal
            </h2>
          </div>
          <button
            onClick={() => setActiveTab('produk')}
            className="text-xs font-bold text-[#D62828] hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span>Lihat Semua Produk ({products.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col group"
            >
              <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#D62828] text-white text-[10px] font-bold rounded-full">
                  {p.category}
                </span>
                {p.isBestSeller && (
                  <span className="absolute top-3 right-3 px-2 py-0.5 bg-amber-400 text-slate-900 text-[10px] font-bold rounded">
                    Best Seller
                  </span>
                )}
              </div>

              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-2 group-hover:text-[#D62828] transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    {p.sellerName}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Harga:</span>
                    <span className="text-sm font-black text-[#D62828] dark:text-red-400">
                      Rp {p.price.toLocaleString('id-ID')}
                    </span>
                    <span className="text-[10px] text-slate-500">/{p.unit}</span>
                  </div>

                  <button
                    onClick={() => setSelectedProduct(p)}
                    className="p-2 bg-[#2E7D32] hover:bg-[#256629] text-white rounded-lg text-xs font-bold transition-colors"
                    title="Pesan via WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Village Potentials Highlight */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-12 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">
                Sektor Unggulan
              </span>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                Potensi Ekonomi Desa Karangnunggal
              </h2>
            </div>
            <button
              onClick={() => setActiveTab('potensi')}
              className="text-xs font-bold text-[#2E7D32] hover:underline flex items-center gap-1 self-start sm:self-auto"
            >
              <span>Jelajahi Potensi Lengkap</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPotensi.map((pot) => (
              <div
                key={pot.id}
                onClick={() => setSelectedPotensi(pot)}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={pot.image}
                    alt={pot.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-slate-900/80 backdrop-blur text-white text-[10px] font-bold rounded-full">
                    {pot.category}
                  </span>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#2E7D32] transition-colors line-clamp-1">
                    {pot.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {pot.description}
                  </p>
                  <div className="pt-2 flex items-center justify-between text-xs border-t border-slate-100 dark:border-slate-800">
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5" />
                      {pot.economicValue}
                    </span>
                    <span className="text-slate-400 text-[11px]">Detail »</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
              Warta & Informasi
            </span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              Artikel Terbaru Koperasi & Desa
            </h2>
          </div>
          <button
            onClick={() => setActiveTab('artikel')}
            className="text-xs font-bold text-sky-600 hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span>Baca Semua Artikel</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentArticles.map((art) => (
            <div
              key={art.id}
              onClick={() => setSelectedArticle(art)}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={art.thumbnail}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#D62828] text-white text-[10px] font-bold rounded-full">
                    {art.category}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[11px] text-slate-400 font-medium">
                    {art.date} • {art.readTime}
                  </span>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#D62828] transition-colors line-clamp-2">
                    {art.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {art.summary}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 text-xs font-bold text-[#D62828] flex items-center gap-1">
                <span>Baca Selengkapnya</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#D62828] via-red-700 to-emerald-800 text-white rounded-3xl p-8 lg:p-12 shadow-2xl text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black max-w-2xl mx-auto leading-tight">
            Mari Bergabung Menjadi Anggota Koperasi Desa Merah Putih Karangnunggal
          </h2>
          <p className="text-xs sm:text-sm text-red-100 max-w-xl mx-auto leading-relaxed">
            Dapatkan berbagai manfaat mulai dari simpanan berhadiah, keringanan pinjaman modal usaha tani, hingga akses prioritas penjualan produk komoditas Anda.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setIsRegisterMemberOpen(true)}
              className="px-6 py-3 bg-white text-slate-900 font-bold text-xs sm:text-sm rounded-xl shadow hover:bg-slate-100 transition-colors"
            >
              Daftar Sekarang Secara Online
            </button>
            <button
              onClick={() => {
                const url = getWhatsAppOrderUrl({ id: 'general', name: 'Info Anggota', price: 0, category: 'Beras', description: '', benefits: [], stock: 0, unit: '', image: '', sellerName: '', rating: 5, soldCount: 0 });
                window.open(url, '_blank');
              }}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm rounded-xl shadow transition-colors flex items-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Konsultasi WA Official</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

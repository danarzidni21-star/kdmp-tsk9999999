import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ArticleCategory } from '../../types';
import { Search, Calendar, User, Clock, ArrowRight, FileText } from 'lucide-react';

export const ArtikelView: React.FC = () => {
  const { articles, setSelectedArticle } = useApp();
  const [selectedCat, setSelectedCat] = useState<ArticleCategory>('Semua');
  const [search, setSearch] = useState('');

  const categories: ArticleCategory[] = [
    'Semua',
    'Berita',
    'Edukasi',
    'Pertanian',
    'UMKM',
    'Koperasi',
    'Desa',
    'Teknologi'
  ];

  const filtered = articles.filter((a) => {
    const matchCat = selectedCat === 'Semua' || a.category === selectedCat;
    const matchSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.summary.toLowerCase().includes(search.toLowerCase()) ||
      a.content.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const featuredArticle = filtered.length > 0 ? filtered[0] : null;
  const remainingArticles = filtered.length > 0 ? filtered.slice(1) : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Title */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300">
          Warta & Kabar Desa
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
          Artikel & Edukasi Karangnunggal
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Kumpulan berita resmi perkembangan Koperasi, panduan teknik budidaya pertanian organik, pelatihan UMKM, serta kabar kegiatan Desa Karangnunggal.
        </p>
      </div>

      {/* Search & Categories Bar */}
      <div className="space-y-4">
        <div className="relative max-w-md mx-auto">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari artikel digitalisasi, panen, pupuk, SHU..."
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#D62828]"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-1.5 overflow-x-auto pb-2 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3.5 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
                selectedCat === cat
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Article Card */}
      {featuredArticle && (
        <div
          onClick={() => setSelectedArticle(featuredArticle)}
          className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-6 group"
        >
          <div className="lg:col-span-6 relative aspect-video lg:aspect-auto overflow-hidden bg-slate-100 dark:bg-slate-800">
            <img
              src={featuredArticle.thumbnail}
              alt={featuredArticle.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <span className="absolute top-4 left-4 px-3 py-1 bg-[#D62828] text-white text-xs font-bold rounded-full shadow">
              UTAMA • {featuredArticle.category}
            </span>
          </div>

          <div className="lg:col-span-6 p-6 lg:p-8 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-[#2E7D32]" />
                  {featuredArticle.author}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {featuredArticle.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {featuredArticle.readTime}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white group-hover:text-[#D62828] transition-colors leading-snug">
                {featuredArticle.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                {featuredArticle.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 text-xs font-bold text-[#D62828]">
              <span>Baca Selengkapnya</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      )}

      {/* Grid Remaining Articles */}
      {remainingArticles.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {remainingArticles.map((art) => (
            <div
              key={art.id}
              onClick={() => setSelectedArticle(art)}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={art.thumbnail}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-slate-900/80 backdrop-blur text-white text-[10px] font-bold rounded-full">
                    {art.category}
                  </span>
                </div>

                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-3 text-[11px] text-slate-400 font-medium">
                    <span>{art.date}</span>
                    <span>• {art.readTime}</span>
                  </div>

                  <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#D62828] transition-colors line-clamp-2">
                    {art.title}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {art.summary}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 text-xs font-bold text-[#D62828] flex items-center gap-1 border-t border-slate-100 dark:border-slate-800/80 mt-2 pt-3">
                <span>Baca Selengkapnya</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      )}

      {filtered.length === 0 && (
        <div className="text-center py-16 space-y-3">
          <FileText className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">
            Artikel tidak ditemukan
          </h3>
          <p className="text-xs text-slate-500">
            Coba ganti kata kunci pencarian atau pilih kategori warta lainnya.
          </p>
        </div>
      )}
    </div>
  );
};

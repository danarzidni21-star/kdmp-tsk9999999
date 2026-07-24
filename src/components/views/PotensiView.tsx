import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PotensiCategory } from '../../types';
import { Search, MapPin, TrendingUp, Compass, ArrowUpRight } from 'lucide-react';

export const PotensiView: React.FC = () => {
  const { potensiList, setSelectedPotensi } = useApp();
  const [selectedCat, setSelectedCat] = useState<PotensiCategory>('Semua');
  const [search, setSearch] = useState('');

  const categories: PotensiCategory[] = [
    'Semua',
    'Pertanian',
    'Perkebunan',
    'Peternakan',
    'Perikanan',
    'UMKM',
    'Wisata',
    'Budaya',
    'Kuliner',
    'Sumber Daya Alam'
  ];

  const filtered = potensiList.filter((pot) => {
    const matchesCat = selectedCat === 'Semua' || pot.category === selectedCat;
    const matchesSearch =
      pot.name.toLowerCase().includes(search.toLowerCase()) ||
      pot.description.toLowerCase().includes(search.toLowerCase()) ||
      pot.location.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
          Infrastruktur & Sumber Daya
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
          Potensi Ekonomi Desa Karangnunggal
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Pemetaan kekayaan alam, sektor pertanian, peternakan, perikanan, serta UMKM kreatif Desa Karangnunggal, Kabupaten Tasikmalaya.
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
            placeholder="Cari potensi pertanian, wisata, aren, ternak..."
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#2E7D32]"
          />
        </div>

        {/* Categories Tabs */}
        <div className="flex items-center justify-center gap-1.5 overflow-x-auto pb-2 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3.5 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
                selectedCat === cat
                  ? 'bg-[#2E7D32] text-white shadow'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((pot) => (
          <div
            key={pot.id}
            onClick={() => setSelectedPotensi(pot)}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={pot.image}
                  alt={pot.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-slate-900/80 backdrop-blur text-white text-[10px] font-bold rounded-full">
                  {pot.category}
                </span>
              </div>

              <div className="p-5 space-y-3">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#D62828] shrink-0" />
                  <span className="truncate">{pot.location}</span>
                </div>

                <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-[#2E7D32] transition-colors line-clamp-2">
                  {pot.name}
                </h3>

                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {pot.description}
                </p>

                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200 dark:border-emerald-800/60 space-y-0.5">
                  <span className="text-[10px] text-emerald-800 dark:text-emerald-300 font-bold block">
                    Nilai Ekonomi / Tahun:
                  </span>
                  <span className="text-sm font-black text-emerald-900 dark:text-emerald-100 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                    {pot.economicValue}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-5 pt-0 text-xs font-bold text-[#2E7D32] flex items-center justify-between border-t border-slate-100 dark:border-slate-800/80 mt-2">
              <span>Detail Peluang Usaha & Kemitraan</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 space-y-3">
          <Compass className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">
            Potensi tidak ditemukan
          </h3>
          <p className="text-xs text-slate-500">
            Coba pilih kategori lain atau kata kunci pencarian yang berbeda.
          </p>
        </div>
      )}
    </div>
  );
};

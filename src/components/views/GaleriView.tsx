import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { GalleryItem } from '../../types';
import { Image, Video, Calendar, X, Eye } from 'lucide-react';

export const GaleriView: React.FC = () => {
  const { gallery } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [activeMedia, setActiveMedia] = useState<GalleryItem | null>(null);

  const categories = ['Semua', 'Panen', 'Pelatihan', 'Musyawarah', 'Kegiatan'];

  const filtered = gallery.filter(
    (item) => selectedCategory === 'Semua' || item.category === selectedCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Title Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300">
          Arsip Dokumentasi
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
          Galeri Kegiatan Koperasi Desa
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Dokumentasi momen penting Musyawarah Anggota Tahunan (RAT), panen raya beras organik, pelatihan UMKM, dan kegiatan sosial warga Karangnunggal.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center justify-center gap-1.5 overflow-x-auto pb-2 text-xs">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-[#D62828] text-white shadow'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveMedia(item)}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-slate-900/80 backdrop-blur text-white text-[10px] font-bold rounded-full">
                {item.category}
              </span>
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white gap-2 font-bold text-xs">
                <Eye className="w-5 h-5" />
                <span>Lihat Foto</span>
              </div>
            </div>

            <div className="p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
                <Calendar className="w-3.5 h-3.5 text-[#2E7D32]" />
                <span>{item.date}</span>
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-2 group-hover:text-[#D62828] transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeMedia && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-3xl bg-slate-900 text-white rounded-2xl overflow-hidden shadow-2xl border border-slate-800 animate-in zoom-in-95 duration-150">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <div>
                <span className="px-2 py-0.5 bg-[#D62828] text-white font-bold text-[10px] rounded">
                  {activeMedia.category}
                </span>
                <h3 className="font-bold text-sm text-white mt-1">
                  {activeMedia.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveMedia(null)}
                className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video bg-black flex items-center justify-center overflow-hidden">
              <img
                src={activeMedia.url}
                alt={activeMedia.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="p-4 space-y-1 text-xs text-slate-300">
              <p>{activeMedia.description}</p>
              <p className="text-[11px] text-slate-500">Tanggal: {activeMedia.date}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

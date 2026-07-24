import React from 'react';
import { useApp } from '../context/AppContext';
import { X, MapPin, TrendingUp, Briefcase, MessageCircle } from 'lucide-react';

export const PotensiDetailModal: React.FC = () => {
  const { selectedPotensi, setSelectedPotensi } = useApp();

  if (!selectedPotensi) return null;

  const handleConsultInvest = () => {
    const msg = `Halo Admin Koperasi Desa Merah Putih Karangnunggal, saya tertarik berkonsultasi mengenai Peluang Usaha / Kerjasama Potensi Desa: ${selectedPotensi.name}. Mohon info kemitraan.`;
    const url = `https://wa.me/6281234567890?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]">
        {/* Header Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            Kategori Potensi: {selectedPotensi.category}
          </span>
          <button
            onClick={() => setSelectedPotensi(null)}
            className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          <div className="relative rounded-xl overflow-hidden aspect-video border border-slate-200 dark:border-slate-800">
            <img
              src={selectedPotensi.image}
              alt={selectedPotensi.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur text-white px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#D62828]" />
              <span>{selectedPotensi.location}</span>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
              {selectedPotensi.name}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
              {selectedPotensi.description}
            </p>
          </div>

          {/* Economic Value & Opportunity Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                <TrendingUp className="w-4 h-4" />
                <span>Estimasi Nilai Ekonomi</span>
              </div>
              <p className="text-lg font-black text-emerald-900 dark:text-emerald-100">
                {selectedPotensi.economicValue}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Omzet potensial kelompok tani & perajin Karangnunggal per tahun.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-blue-300">
                <Briefcase className="w-4 h-4" />
                <span>Peluang Kerjasama / Investasi</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {selectedPotensi.businessOpportunity}
              </p>
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <span className="text-xs text-slate-500">
            Dikelola Koperasi Desa Merah Putih
          </span>
          <button
            onClick={handleConsultInvest}
            className="px-5 py-2.5 bg-[#2E7D32] hover:bg-[#256629] text-white font-bold text-xs rounded-xl shadow transition-all flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Konsultasi Peluang Kerjasama</span>
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { MessageCircle, X, ChevronRight, PhoneCall, HelpCircle, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const WhatsAppButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { setActiveTab } = useApp();

  const officialNumber = '6281234567890';

  const quickMessages = [
    {
      title: 'Tanya Katalog Produk & Stok',
      desc: 'Beras Pandan Wangi, Gula Aren, Kopi, Manggis, dll.',
      msg: 'Halo Admin Koperasi Desa Merah Putih Karangnunggal, saya ingin menanyakan informasi katalog dan stok komoditas produk unggulan desa.',
      icon: ShoppingBag,
      color: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
    },
    {
      title: 'Informasi Pendaftaran Anggota',
      desc: 'Syarat simpanan pokok, simpanan wajib, dan keuntungan',
      msg: 'Halo Admin, saya bermaksud untuk mendaftar menjadi Anggota Koperasi Desa Merah Putih Karangnunggal. Mohon informasi syarat dan prosedurnya.',
      icon: PhoneCall,
      color: 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
    },
    {
      title: 'Pengajuan Modal UMKM / Simpan Pinjam',
      desc: 'Informasi fasilitas pinjaman modal tani & perajin',
      msg: 'Halo Admin, saya ingin berkonsultasi mengenai pengajuan modal usaha tani/UMKM melalui fasilitas Koperasi Desa.',
      icon: HelpCircle,
      color: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
    }
  ];

  const handleOpenWA = (customMessage: string) => {
    const url = `https://wa.me/${officialNumber}?text=${encodeURIComponent(customMessage)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-3">
      {/* Popover Window */}
      {isOpen && (
        <div className="w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#2E7D32] to-[#1E5622] p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-white">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Layanan WhatsApp Official</h4>
                <p className="text-xs text-emerald-100 font-medium">
                  Koperasi Desa Merah Putih Karangnunggal
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/20 rounded-lg text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Options Body */}
          <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Pilih topik layanan WhatsApp langsung ke petugas Koperasi:
            </p>

            {quickMessages.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={index}
                  onClick={() => handleOpenWA(item.msg)}
                  className="w-full text-left p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-[#2E7D32] hover:bg-emerald-50/50 dark:hover:bg-slate-800 transition-all flex items-start gap-3 group"
                >
                  <div className={`p-2 rounded-lg ${item.color} shrink-0`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-[#2E7D32] transition-colors truncate">
                      {item.title}
                    </h5>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#2E7D32] shrink-0 self-center" />
                </button>
              );
            })}

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <button
                onClick={() => {
                  setIsOpen(false);
                  setActiveTab('produk');
                }}
                className="text-xs text-[#D62828] font-bold hover:underline"
              >
                Lihat Katalog Produk »
              </button>
              <span className="text-[10px] text-slate-400">Respon cepat 08.00-16.00</span>
            </div>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-4 py-3 bg-[#2E7D32] hover:bg-[#256629] text-white rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 active:scale-95 group font-bold text-xs"
        aria-label="Chat WhatsApp Official"
      >
        <div className="relative">
          <MessageCircle className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full" />
        </div>
        <span className="hidden sm:inline font-semibold">WhatsApp Koperasi</span>
      </button>
    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Star, ShoppingBag, ShieldCheck, Check, MessageCircle, Truck } from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const { selectedProduct, setSelectedProduct, getWhatsAppOrderUrl } = useApp();
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');

  if (!selectedProduct) return null;

  const handleOrderWA = () => {
    const url = getWhatsAppOrderUrl(selectedProduct, qty, note);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]">
        {/* Header Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#D62828]/10 text-[#D62828] dark:bg-[#D62828]/20 dark:text-red-400">
              {selectedProduct.category}
            </span>
            {selectedProduct.isBestSeller && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                Terlaris
              </span>
            )}
          </div>
          <button
            onClick={() => setSelectedProduct(null)}
            className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Image Box */}
            <div className="relative rounded-xl overflow-hidden aspect-square border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur text-white px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span>{selectedProduct.rating} ({selectedProduct.soldCount} Terjual)</span>
              </div>
            </div>

            {/* Main Information */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  {selectedProduct.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Produsen: <span className="font-semibold text-[#2E7D32]">{selectedProduct.sellerName}</span>
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                <span className="text-xs text-slate-500 dark:text-slate-400 block">Harga Resmi Koperasi:</span>
                <span className="text-2xl font-black text-[#D62828] dark:text-red-400">
                  Rp {selectedProduct.price.toLocaleString('id-ID')}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-normal ml-1">
                  / {selectedProduct.unit}
                </span>
              </div>

              <div className="space-y-1 text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-300">Status Stok:</span>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold text-[11px]">
                    Tersedia {selectedProduct.stock} {selectedProduct.unit}
                  </span>
                  <span className="text-slate-400">• Siap dikirim ke seluruh Indonesia</span>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Jumlah Pesanan ({selectedProduct.unit}):
                </label>
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-slate-300 dark:border-slate-700 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 font-bold text-slate-700 dark:text-slate-300 text-sm"
                    >
                      -
                    </button>
                    <span className="px-4 py-1.5 font-bold text-xs text-slate-900 dark:text-white">
                      {qty}
                    </span>
                    <button
                      onClick={() => setQty(qty + 1)}
                      className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 font-bold text-slate-700 dark:text-slate-300 text-sm"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                    Estimasi: Rp {(selectedProduct.price * qty).toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              {/* Optional Note */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Catatan Khusus (Opsional):
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Contoh: Alamat Dusun Cikadu RT 02..."
                  className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs focus:outline-none focus:border-[#D62828]"
                />
              </div>
            </div>
          </div>

          {/* Description & Benefits */}
          <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">
              Deskripsi Produk:
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {selectedProduct.description}
            </p>

            {selectedProduct.benefits && selectedProduct.benefits.length > 0 && (
              <div className="space-y-2 pt-2">
                <h5 className="font-bold text-xs text-slate-800 dark:text-slate-200">
                  Keunggulan Kualitas Desa Karangnunggal:
                </h5>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {selectedProduct.benefits.map((b, i) => (
                    <li key={i} className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Guarantee Badges */}
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-800 dark:text-emerald-300 flex items-center justify-around gap-2 text-center">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100% Produk Asli Desa</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShoppingBag className="w-4 h-4 text-emerald-600" />
              <span>Dukung Petani Karangnunggal</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-emerald-600" />
              <span>Pengiriman Cepat</span>
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div>
            <span className="text-[11px] text-slate-500 block">Total Pembayaran:</span>
            <span className="text-lg font-black text-[#D62828] dark:text-red-400">
              Rp {(selectedProduct.price * qty).toLocaleString('id-ID')}
            </span>
          </div>

          <button
            onClick={handleOrderWA}
            className="px-6 py-2.5 bg-[#2E7D32] hover:bg-[#256629] text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Pesan via WhatsApp Official</span>
          </button>
        </div>
      </div>
    </div>
  );
};

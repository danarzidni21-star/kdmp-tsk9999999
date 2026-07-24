import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCategory, Product } from '../../types';
import {
  Search,
  SlidersHorizontal,
  Star,
  MessageCircle,
  Eye,
  ShoppingBag,
  Check
} from 'lucide-react';

export const ProdukView: React.FC = () => {
  const { products, setSelectedProduct, getWhatsAppOrderUrl } = useApp();

  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState<ProductCategory>('Semua');
  const [sortBy, setSortBy] = useState<'terbaru' | 'terlaris' | 'termurah' | 'termahal'>('terlaris');

  const categories: ProductCategory[] = [
    'Semua',
    'Beras',
    'Sayuran',
    'Buah',
    'Produk UMKM',
    'Kerajinan',
    'Makanan',
    'Minuman',
    'Peternakan',
    'Perikanan',
    'Pupuk',
    'Bibit'
  ];

  const filtered = products
    .filter((p) => {
      const matchCat = selectedCat === 'Semua' || p.category === selectedCat;
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.sellerName.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'terlaris') return b.soldCount - a.soldCount;
      if (sortBy === 'termurah') return a.price - b.price;
      if (sortBy === 'termahal') return b.price - a.price;
      return 0;
    });

  const handleQuickWA = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    const url = getWhatsAppOrderUrl(product, 1);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Title */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#D62828]/10 text-[#D62828] dark:bg-[#D62828]/20 dark:text-red-400">
          Katalog Digital Koperasi
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
          Produk Unggulan Desa Karangnunggal
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Belanja langsung hasil bumi petani, peternak, dan perajin UMKM Karangnunggal. Beras organik, gula aren murni, kopi gunung sawal, hingga kerajinan anyaman bambu.
        </p>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Search Bar */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari beras, gula aren, kopi, pupuk..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#D62828]"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end text-xs">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            <span className="text-slate-500 font-medium">Urutkan:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-xs text-slate-900 dark:text-white focus:outline-none"
            >
              <option value="terlaris">Paling Terlaris</option>
              <option value="terbatu">Terbaru</option>
              <option value="termurah">Harga Termurah</option>
              <option value="termahal">Harga Termahal</option>
            </select>
          </div>
        </div>

        {/* Categories Tabs Scrollable */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                selectedCat === cat
                  ? 'bg-[#D62828] text-white shadow'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <div
            key={product.id}
            onClick={() => setSelectedProduct(product)}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              {/* Image & Badges */}
              <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#D62828] text-white text-[10px] font-bold rounded-full shadow">
                  {product.category}
                </span>
                {product.isBestSeller && (
                  <span className="absolute top-3 right-3 px-2 py-0.5 bg-amber-400 text-slate-900 text-[10px] font-bold rounded shadow">
                    Terlaris
                  </span>
                )}
                <div className="absolute bottom-2 right-2 bg-slate-900/80 backdrop-blur text-white px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  <span>{product.rating} ({product.soldCount})</span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4 space-y-2">
                <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold block truncate">
                  {product.sellerName}
                </span>

                <h3 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-2 group-hover:text-[#D62828] transition-colors">
                  {product.name}
                </h3>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                <div className="flex items-center gap-1 text-[10px] text-slate-400 pt-1">
                  <Check className="w-3 h-3 text-emerald-500" />
                  <span>Stok: {product.stock} {product.unit} tersedia</span>
                </div>
              </div>
            </div>

            {/* Pricing & WA Action */}
            <div className="p-4 pt-0">
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] text-slate-400 block">Harga Resmi:</span>
                  <span className="text-base font-black text-[#D62828] dark:text-red-400">
                    Rp {product.price.toLocaleString('id-ID')}
                  </span>
                  <span className="text-[10px] text-slate-500">/{product.unit}</span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProduct(product);
                    }}
                    className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-bold"
                    title="Detail Produk"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => handleQuickWA(product, e)}
                    className="px-3 py-2 bg-[#2E7D32] hover:bg-[#256629] text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow"
                    title="Pesan via WhatsApp"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Pesan WA</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 space-y-3">
          <ShoppingBag className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">
            Produk tidak ditemukan
          </h3>
          <p className="text-xs text-slate-500">
            Coba kata kunci lain atau pilih kategori komoditas yang berbeda.
          </p>
        </div>
      )}
    </div>
  );
};

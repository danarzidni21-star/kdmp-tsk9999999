import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, X, ShoppingBag, FileText, Compass, ChevronRight } from 'lucide-react';

export const GlobalSearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    products,
    articles,
    potensiList,
    setSelectedProduct,
    setSelectedArticle,
    setSelectedPotensi,
    setActiveTab
  } = useApp();

  const [query, setQuery] = useState('');

  // Cmd+K keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(!isSearchOpen);
      }
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const qLower = query.trim().toLowerCase();

  const filteredProducts = qLower
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(qLower) ||
          p.category.toLowerCase().includes(qLower) ||
          p.description.toLowerCase().includes(qLower)
      )
    : products.slice(0, 3);

  const filteredArticles = qLower
    ? articles.filter(
        (a) =>
          a.title.toLowerCase().includes(qLower) ||
          a.category.toLowerCase().includes(qLower) ||
          a.summary.toLowerCase().includes(qLower)
      )
    : articles.slice(0, 3);

  const filteredPotensi = qLower
    ? potensiList.filter(
        (pot) =>
          pot.name.toLowerCase().includes(qLower) ||
          pot.category.toLowerCase().includes(qLower) ||
          pot.description.toLowerCase().includes(qLower)
      )
    : potensiList.slice(0, 2);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari beras organik, gula aren, artikel, potensi desa..."
            autoFocus
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              Clear
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Box */}
        <div className="p-4 max-h-[60vh] overflow-y-auto space-y-6">
          {/* Products Group */}
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
              <span className="flex items-center gap-1.5">
                <ShoppingBag className="w-3.5 h-3.5 text-[#D62828]" />
                Katalog Produk ({filteredProducts.length})
              </span>
              <button
                onClick={() => {
                  setActiveTab('produk');
                  setIsSearchOpen(false);
                }}
                className="text-[#D62828] hover:underline"
              >
                Lihat Semua »
              </button>
            </div>
            {filteredProducts.length === 0 ? (
              <p className="text-xs text-slate-400 py-1">Tidak ada produk ditemukan.</p>
            ) : (
              <div className="space-y-1.5">
                {filteredProducts.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setSelectedProduct(p);
                      setIsSearchOpen(false);
                    }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded-lg" />
                      <div>
                        <h5 className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-[#D62828]">
                          {p.name}
                        </h5>
                        <p className="text-[11px] text-slate-500">
                          Rp {p.price.toLocaleString('id-ID')} • {p.category}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#D62828]" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Articles Group */}
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
              <span className="flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[#2E7D32]" />
                Artikel & Berita Desa ({filteredArticles.length})
              </span>
              <button
                onClick={() => {
                  setActiveTab('artikel');
                  setIsSearchOpen(false);
                }}
                className="text-[#2E7D32] hover:underline"
              >
                Lihat Semua »
              </button>
            </div>
            {filteredArticles.length === 0 ? (
              <p className="text-xs text-slate-400 py-1">Tidak ada artikel ditemukan.</p>
            ) : (
              <div className="space-y-1.5">
                {filteredArticles.map((art) => (
                  <button
                    key={art.id}
                    onClick={() => {
                      setSelectedArticle(art);
                      setIsSearchOpen(false);
                    }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <img src={art.thumbnail} alt={art.title} className="w-10 h-10 object-cover rounded-lg" />
                      <div>
                        <h5 className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-[#2E7D32] line-clamp-1">
                          {art.title}
                        </h5>
                        <p className="text-[11px] text-slate-500">
                          {art.category} • {art.readTime}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#2E7D32]" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Village Potential Group */}
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
              <span className="flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-sky-500" />
                Potensi Desa Karangnunggal ({filteredPotensi.length})
              </span>
            </div>
            {filteredPotensi.map((pot) => (
              <button
                key={pot.id}
                onClick={() => {
                  setSelectedPotensi(pot);
                  setIsSearchOpen(false);
                }}
                className="w-full text-left p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-between group"
              >
                <div>
                  <h5 className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-sky-500">
                    {pot.name}
                  </h5>
                  <p className="text-[11px] text-slate-500">
                    {pot.category} • Value: {pot.economicValue}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-sky-500" />
              </button>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">
          Tekan <kbd className="px-1.5 py-0.5 bg-white dark:bg-slate-700 border rounded text-[10px] font-mono">ESC</kbd> untuk menutup
        </div>
      </div>
    </div>
  );
};

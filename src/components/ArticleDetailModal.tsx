import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Calendar, Clock, User, Eye, Share2, Check, MessageCircle } from 'lucide-react';

export const ArticleDetailModal: React.FC = () => {
  const { selectedArticle, setSelectedArticle } = useApp();
  const [copied, setCopied] = useState(false);

  if (!selectedArticle) return null;

  const handleShareWA = () => {
    const text = `Baca Artikel Koperasi Desa Merah Putih Karangnunggal:\n"${selectedArticle.title}"\nhttps://koperasikarangnunggal.id/artikel/${selectedArticle.slug}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://koperasikarangnunggal.id/artikel/${selectedArticle.slug}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]">
        {/* Header Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#D62828]/10 text-[#D62828] dark:bg-[#D62828]/20 dark:text-red-400">
            {selectedArticle.category}
          </span>
          <button
            onClick={() => setSelectedArticle(null)}
            className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-tight">
              {selectedArticle.title}
            </h2>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mt-3 pb-3 border-b border-slate-200 dark:border-slate-800">
              <span className="flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-[#2E7D32]" />
                {selectedArticle.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                {selectedArticle.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {selectedArticle.readTime}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5 text-slate-400" />
                {selectedArticle.views} Dibaca
              </span>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden aspect-video border border-slate-200 dark:border-slate-800">
            <img
              src={selectedArticle.thumbnail}
              alt={selectedArticle.title}
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 italic p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border-l-4 border-[#D62828]">
            "{selectedArticle.summary}"
          </p>

          <div className="prose dark:prose-invert max-w-none text-xs leading-relaxed text-slate-700 dark:text-slate-300 space-y-3 whitespace-pre-line">
            {selectedArticle.content}
          </div>

          {selectedArticle.tags && (
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-400 font-bold self-center">Tags:</span>
              {selectedArticle.tags.map((t, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded text-[11px] font-medium"
                >
                  #{t}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Share Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <span className="text-xs text-slate-500 font-medium hidden sm:inline">
            Bagikan Berita Desa:
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleShareWA}
              className="px-3 py-1.5 bg-[#2E7D32] text-white rounded-lg text-xs font-bold flex items-center gap-1.5 hover:bg-[#256629]"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Share WA</span>
            </button>
            <button
              onClick={handleCopyLink}
              className="px-3 py-1.5 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-xs font-bold flex items-center gap-1.5 hover:bg-slate-300"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Tercopy' : 'Salin Link'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

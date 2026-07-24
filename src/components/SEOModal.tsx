import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Code, Check, Copy, Globe, FileCode, SearchCheck } from 'lucide-react';

export const SEOModal: React.FC = () => {
  const { isSeoOpen, setIsSeoOpen } = useApp();
  const [activeTab, setActiveTab] = useState<'jsonld' | 'sitemap' | 'robots' | 'meta'>('jsonld');
  const [copied, setCopied] = useState(false);

  if (!isSeoOpen) return null;

  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "Cooperative",
    "name": "Koperasi Desa Merah Putih Karangnunggal",
    "url": "https://koperasikarangnunggal.id",
    "logo": "https://koperasikarangnunggal.id/logo.png",
    "description": "Koperasi Desa Merah Putih Karangnunggal Tasikmalaya - Pusat Informasi Digital, Katalog Produk Unggulan Tani, & Pengelolaan Simpan Pinjam Desa.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Raya Karangnunggal No. 45",
      "addressLocality": "Karangnunggal",
      "addressRegion": "Kabupaten Tasikmalaya",
      "postalCode": "46186",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -7.6358,
      "longitude": 108.1482
    },
    "telephone": "+62-812-3456-7890",
    "openingHours": "Mo,Tu,We,Th,Fr,Sa 08:00-16:00",
    "keywords": [
      "Koperasi Desa Merah Putih",
      "Koperasi Desa Karangnunggal",
      "Produk Desa Karangnunggal",
      "UMKM Karangnunggal",
      "Potensi Desa Karangnunggal",
      "Beras Organik Pandan Wangi",
      "Gula Aren Tasikmalaya"
    ]
  };

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://koperasikarangnunggal.id/</loc>
    <lastmod>2026-07-23</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://koperasikarangnunggal.id/profil</loc>
    <lastmod>2026-07-20</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://koperasikarangnunggal.id/potensi</loc>
    <lastmod>2026-07-20</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://koperasikarangnunggal.id/produk</loc>
    <lastmod>2026-07-23</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://koperasikarangnunggal.id/artikel</loc>
    <lastmod>2026-07-20</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;

  const robotsTxt = `User-agent: *
Allow: /
Sitemap: https://koperasikarangnunggal.id/sitemap.xml`;

  const metaDataInfo = {
    title: "Koperasi Desa Merah Putih Karangnunggal | Tasikmalaya Jawa Barat",
    description: "Microsite & Pusat Informasi Digital Koperasi Desa Merah Putih Karangnunggal. Katalog Beras Organik, Gula Aren, Potensi Desa, & Simpan Pinjam.",
    canonical: "https://koperasikarangnunggal.id",
    ogImage: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80"
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getCurrentText = () => {
    if (activeTab === 'jsonld') return JSON.stringify(jsonLdSchema, null, 2);
    if (activeTab === 'sitemap') return sitemapXml;
    if (activeTab === 'robots') return robotsTxt;
    return JSON.stringify(metaDataInfo, null, 2);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <SearchCheck className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="font-bold text-sm">SEO, Schema.org & Meta Inspector</h3>
              <p className="text-xs text-slate-400">
                Koperasi Desa Merah Putih Karangnunggal
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsSeoOpen(false)}
            className="p-1 hover:bg-slate-800 rounded-lg text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub Navigation */}
        <div className="p-3 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 overflow-x-auto text-xs">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('jsonld')}
              className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 ${
                activeTab === 'jsonld'
                  ? 'bg-[#D62828] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              JSON-LD Schema
            </button>
            <button
              onClick={() => setActiveTab('sitemap')}
              className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 ${
                activeTab === 'sitemap'
                  ? 'bg-[#D62828] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              Sitemap.xml
            </button>
            <button
              onClick={() => setActiveTab('robots')}
              className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 ${
                activeTab === 'robots'
                  ? 'bg-[#D62828] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              Robots.txt
            </button>
            <button
              onClick={() => setActiveTab('meta')}
              className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 ${
                activeTab === 'meta'
                  ? 'bg-[#D62828] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <SearchCheck className="w-3.5 h-3.5" />
              Meta Tags
            </button>
          </div>

          <button
            onClick={() => handleCopy(getCurrentText())}
            className="px-3 py-1.5 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors flex items-center gap-1.5 shrink-0"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Tercopy' : 'Copy Code'}</span>
          </button>
        </div>

        {/* Code Content */}
        <div className="p-4 max-h-[50vh] overflow-y-auto bg-slate-950 font-mono text-xs text-emerald-400">
          <pre className="whitespace-pre-wrap leading-relaxed">{getCurrentText()}</pre>
        </div>

        {/* Info Footer */}
        <div className="p-3 bg-slate-50 dark:bg-slate-800 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
          Target Keywords: Koperasi Desa Merah Putih Karangnunggal, Beras Organik Tasikmalaya, Potensi Desa Karangnunggal, UMKM Tasik Selatan.
        </div>
      </div>
    </div>
  );
};

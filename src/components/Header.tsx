import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageTab } from '../types';
import { Logo } from './Logo';
import {
  Search,
  Moon,
  Sun,
  Menu,
  X,
  UserPlus,
  ShieldCheck,
  ChevronRight,
  Code
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    darkMode,
    setDarkMode,
    setIsSearchOpen,
    setIsSeoOpen,
    setIsRegisterMemberOpen
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageTab; label: string }[] = [
    { id: 'home', label: 'Beranda' },
    { id: 'profil', label: 'Profil' },
    { id: 'potensi', label: 'Potensi Desa' },
    { id: 'produk', label: 'Katalog Produk' },
    { id: 'artikel', label: 'Artikel & Berita' },
    { id: 'promosi', label: 'Promosi' },
    { id: 'galeri', label: 'Galeri' },
    { id: 'kontak', label: 'Kontak' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors shadow-sm">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-[#D62828] to-[#9E1B1B] text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-white/20 text-white font-medium px-2 py-0.5 rounded text-[10px] uppercase tracking-wider">
              Resmi
            </span>
            <span className="font-medium truncate">
              Koperasi Desa Merah Putih Karangnunggal — Kab. Tasikmalaya, Jawa Barat
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-xs">
            <span> Jam Operasional: Sen - Sab (08:00 - 16:00 WIB)</span>
            <button
              onClick={() => setIsSeoOpen(true)}
              className="hover:underline flex items-center gap-1 font-semibold text-emerald-200"
              title="Lihat SEO Schema, Sitemap & JSON-LD"
            >
              <Code className="w-3.5 h-3.5" />
              SEO & Schema.org
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Brand Logo */}
          <button
            onClick={() => {
              setActiveTab('home');
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-2.5 text-left group hover:opacity-90 transition-opacity"
            title="Koperasi Merah Putih Desa Karangnunggal"
          >
            <Logo size="md" showSubtitle={true} />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === item.id
                    ? 'bg-[#D62828]/10 text-[#D62828] dark:bg-[#D62828]/20 dark:text-red-400 font-bold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action Icons & Buttons */}
          <div className="flex items-center space-x-2">
            {/* Quick Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-1.5 text-xs"
              title="Cari produk, artikel, atau potensi..."
            >
              <Search className="w-4 h-4 text-slate-500" />
              <span className="hidden sm:inline-block text-slate-400 dark:text-slate-500 text-xs font-mono bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                ⌘K
              </span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              title={darkMode ? 'Mode Terang' : 'Mode Gelap'}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            {/* Member Register Action Button */}
            <button
              onClick={() => setIsRegisterMemberOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-[#2E7D32] hover:bg-[#256629] text-white text-xs font-semibold rounded-lg transition-colors shadow-sm"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Daftar Anggota</span>
            </button>

            {/* CMS Dashboard Toggle Button */}
            <button
              onClick={() => setActiveTab('cms')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                activeTab === 'cms'
                  ? 'bg-[#D62828] text-white border-[#D62828]'
                  : 'bg-slate-900 text-white dark:bg-slate-800 hover:bg-slate-800 border-transparent'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Portal CMS</span>
              <span className="md:hidden">CMS</span>
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-2 pb-6 space-y-1 shadow-lg animate-in slide-in-from-top duration-200">
          <div className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase px-3 py-1 tracking-wider">
            Navigasi Utama
          </div>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between ${
                activeTab === item.id
                  ? 'bg-[#D62828]/10 text-[#D62828] font-bold'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span>{item.label}</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          ))}

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <button
              onClick={() => {
                setIsRegisterMemberOpen(true);
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#2E7D32] text-white text-sm font-semibold rounded-lg"
            >
              <UserPlus className="w-4 h-4" />
              <span>Daftar Anggota Baru</span>
            </button>
            <button
              onClick={() => {
                setIsSeoOpen(true);
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg"
            >
              <Code className="w-4 h-4 text-emerald-600" />
              <span>Lihat Metadata SEO & Sitemap</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

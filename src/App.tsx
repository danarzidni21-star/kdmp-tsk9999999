import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { SEOModal } from './components/SEOModal';
import { MemberRegisterModal } from './components/MemberRegisterModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PotensiDetailModal } from './components/PotensiDetailModal';
import { ArticleDetailModal } from './components/ArticleDetailModal';

// Views
import { HomeView } from './components/views/HomeView';
import { ProfilView } from './components/views/ProfilView';
import { PotensiView } from './components/views/PotensiView';
import { ProdukView } from './components/views/ProdukView';
import { ArtikelView } from './components/views/ArtikelView';
import { PromosiView } from './components/views/PromosiView';
import { GaleriView } from './components/views/GaleriView';
import { KontakView } from './components/views/KontakView';
import { AdminCMSView } from './components/views/AdminCMSView';

const MainContent: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      <Header />

      <main className="flex-1">
        {activeTab === 'home' && <HomeView />}
        {activeTab === 'profil' && <ProfilView />}
        {activeTab === 'potensi' && <PotensiView />}
        {activeTab === 'produk' && <ProdukView />}
        {activeTab === 'artikel' && <ArtikelView />}
        {activeTab === 'promosi' && <PromosiView />}
        {activeTab === 'galeri' && <GaleriView />}
        {activeTab === 'kontak' && <KontakView />}
        {activeTab === 'cms' && <AdminCMSView />}
      </main>

      <Footer />

      {/* Floating Widgets & Modals */}
      <WhatsAppButton />
      <GlobalSearchModal />
      <SEOModal />
      <MemberRegisterModal />
      <ProductDetailModal />
      <PotensiDetailModal />
      <ArticleDetailModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

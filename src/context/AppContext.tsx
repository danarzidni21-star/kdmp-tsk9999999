import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  PageTab,
  Product,
  PotensiDesa,
  Article,
  PromoItem,
  GalleryItem,
  KoperasiMember,
  SimpanPinjamTransaction,
  FAQItem
} from '../types';
import {
  INITIAL_PRODUCTS,
  INITIAL_POTENSI,
  INITIAL_ARTICLES,
  INITIAL_PROMOS,
  INITIAL_GALLERY,
  INITIAL_FAQS,
  INITIAL_MEMBERS,
  INITIAL_TRANSACTIONS
} from '../data/mockData';

interface AppContextType {
  activeTab: PageTab;
  setActiveTab: (tab: PageTab) => void;
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  
  // Data State
  products: Product[];
  potensiList: PotensiDesa[];
  articles: Article[];
  promos: PromoItem[];
  gallery: GalleryItem[];
  faqs: FAQItem[];
  members: KoperasiMember[];
  transactions: SimpanPinjamTransaction[];

  // Selected Detail Modal states
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  selectedPotensi: PotensiDesa | null;
  setSelectedPotensi: (potensi: PotensiDesa | null) => void;
  selectedArticle: Article | null;
  setSelectedArticle: (article: Article | null) => void;

  // Global Search Modal
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;

  // SEO Modal
  isSeoOpen: boolean;
  setIsSeoOpen: (open: boolean) => void;

  // Member Registration Modal
  isRegisterMemberOpen: boolean;
  setIsRegisterMemberOpen: (open: boolean) => void;

  // Actions
  addProduct: (product: Omit<Product, 'id' | 'rating' | 'soldCount'>) => void;
  editProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;

  addArticle: (article: Omit<Article, 'id' | 'views'>) => void;
  deleteArticle: (id: string) => void;

  addPotensi: (potensi: Omit<PotensiDesa, 'id'>) => void;
  deletePotensi: (id: string) => void;

  addMember: (member: Omit<KoperasiMember, 'id' | 'memberNo' | 'joinDate' | 'simpananPokok' | 'simpananWajib' | 'simpananSukarela' | 'totalPinjaman'>) => void;
  addTransaction: (trx: Omit<SimpanPinjamTransaction, 'id' | 'date'>) => void;

  getWhatsAppOrderUrl: (product: Product, quantity?: number, note?: string) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTabState] = useState<PageTab>('home');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('kdmp_theme') === 'dark';
  });

  // State initialization with localStorage fallback
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('kdmp_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [potensiList, setPotensiList] = useState<PotensiDesa[]>(() => {
    const saved = localStorage.getItem('kdmp_potensi');
    return saved ? JSON.parse(saved) : INITIAL_POTENSI;
  });

  const [articles, setArticles] = useState<Article[]>(() => {
    const saved = localStorage.getItem('kdmp_articles');
    return saved ? JSON.parse(saved) : INITIAL_ARTICLES;
  });

  const [promos] = useState<PromoItem[]>(INITIAL_PROMOS);
  const [gallery] = useState<GalleryItem[]>(INITIAL_GALLERY);
  const [faqs] = useState<FAQItem[]>(INITIAL_FAQS);

  const [members, setMembers] = useState<KoperasiMember[]>(() => {
    const saved = localStorage.getItem('kdmp_members');
    return saved ? JSON.parse(saved) : INITIAL_MEMBERS;
  });

  const [transactions, setTransactions] = useState<SimpanPinjamTransaction[]>(() => {
    const saved = localStorage.getItem('kdmp_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  // Modals
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedPotensi, setSelectedPotensi] = useState<PotensiDesa | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [isSeoOpen, setIsSeoOpen] = useState<boolean>(false);
  const [isRegisterMemberOpen, setIsRegisterMemberOpen] = useState<boolean>(false);

  // Sync dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('kdmp_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('kdmp_theme', 'light');
    }
  }, [darkMode]);

  // Persist edits
  useEffect(() => {
    localStorage.setItem('kdmp_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('kdmp_potensi', JSON.stringify(potensiList));
  }, [potensiList]);

  useEffect(() => {
    localStorage.setItem('kdmp_articles', JSON.stringify(articles));
  }, [articles]);

  useEffect(() => {
    localStorage.setItem('kdmp_members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('kdmp_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const setActiveTab = (tab: PageTab) => {
    setActiveTabState(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Product CRUD
  const addProduct = (prodData: Omit<Product, 'id' | 'rating' | 'soldCount'>) => {
    const newProd: Product = {
      ...prodData,
      id: `prod-${Date.now()}`,
      rating: 5.0,
      soldCount: 0
    };
    setProducts((prev) => [newProd, ...prev]);
  };

  const editProduct = (updatedProd: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updatedProd.id ? updatedProd : p)));
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // Article CRUD
  const addArticle = (artData: Omit<Article, 'id' | 'views'>) => {
    const newArt: Article = {
      ...artData,
      id: `art-${Date.now()}`,
      views: 1
    };
    setArticles((prev) => [newArt, ...prev]);
  };

  const deleteArticle = (id: string) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
  };

  // Potensi CRUD
  const addPotensi = (potData: Omit<PotensiDesa, 'id'>) => {
    const newPot: PotensiDesa = {
      ...potData,
      id: `pot-${Date.now()}`
    };
    setPotensiList((prev) => [newPot, ...prev]);
  };

  const deletePotensi = (id: string) => {
    setPotensiList((prev) => prev.filter((p) => p.id !== id));
  };

  // Member & Simpan Pinjam
  const addMember = (mbrData: Omit<KoperasiMember, 'id' | 'memberNo' | 'joinDate' | 'simpananPokok' | 'simpananWajib' | 'simpananSukarela' | 'totalPinjaman'>) => {
    const nextSeq = members.length + 1;
    const memberNo = `KDMP-2026-${String(nextSeq).padStart(3, '0')}`;
    const today = new Date().toISOString().split('T')[0];
    const newMbr: KoperasiMember = {
      ...mbrData,
      id: `mbr-${Date.now()}`,
      memberNo,
      joinDate: today,
      simpananPokok: 100000,
      simpananWajib: 20000,
      simpananSukarela: 0,
      totalPinjaman: 0
    };
    setMembers((prev) => [newMbr, ...prev]);
  };

  const addTransaction = (trxData: Omit<SimpanPinjamTransaction, 'id' | 'date'>) => {
    const today = new Date().toISOString().split('T')[0];
    const newTrx: SimpanPinjamTransaction = {
      ...trxData,
      id: `trx-${Date.now()}`,
      date: today
    };

    setTransactions((prev) => [newTrx, ...prev]);

    // Update member balances
    setMembers((prev) =>
      prev.map((m) => {
        if (m.id === trxData.memberId) {
          let updated = { ...m };
          if (trxData.type === 'Simpanan Pokok') updated.simpananPokok += trxData.amount;
          if (trxData.type === 'Simpanan Wajib') updated.simpananWajib += trxData.amount;
          if (trxData.type === 'Simpanan Sukarela') updated.simpananSukarela += trxData.amount;
          if (trxData.type === 'Pinjaman') updated.totalPinjaman += trxData.amount;
          if (trxData.type === 'Angsuran') updated.totalPinjaman = Math.max(0, updated.totalPinjaman - trxData.amount);
          return updated;
        }
        return m;
      })
    );
  };

  const getWhatsAppOrderUrl = (product: Product, quantity = 1, note = '') => {
    const adminPhone = '6281234567890'; // Official Koperasi Karangnunggal WA
    const message = `Halo Admin Koperasi Desa Merah Putih Karangnunggal,\n\nSaya ingin memesan produk unggulan berikut:\n📌 *Nama Produk:* ${product.name}\n🏷️ *Kategori:* ${product.category}\n💰 *Harga:* Rp ${product.price.toLocaleString('id-ID')} / ${product.unit}\n📦 *Jumlah:* ${quantity} ${product.unit}\n💵 *Total Estimasi:* Rp ${(product.price * quantity).toLocaleString('id-ID')}\n${note ? `📝 *Catatan:* ${note}\n` : ''}\nMohon info ketersediaan stok dan ongkos kirim ke alamat saya. Terima kasih!`;
    return `https://wa.me/${adminPhone}?text=${encodeURIComponent(message)}`;
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        darkMode,
        setDarkMode,
        products,
        potensiList,
        articles,
        promos,
        gallery,
        faqs,
        members,
        transactions,
        selectedProduct,
        setSelectedProduct,
        selectedPotensi,
        setSelectedPotensi,
        selectedArticle,
        setSelectedArticle,
        isSearchOpen,
        setIsSearchOpen,
        searchQuery,
        setSearchQuery,
        isSeoOpen,
        setIsSeoOpen,
        isRegisterMemberOpen,
        setIsRegisterMemberOpen,
        addProduct,
        editProduct,
        deleteProduct,
        addArticle,
        deleteArticle,
        addPotensi,
        deletePotensi,
        addMember,
        addTransaction,
        getWhatsAppOrderUrl
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCategory, ArticleCategory, PotensiCategory } from '../../types';
import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  FileText,
  Compass,
  Plus,
  Trash2,
  DollarSign,
  TrendingUp,
  CreditCard,
  CheckCircle,
  Search,
  Code
} from 'lucide-react';

export const AdminCMSView: React.FC = () => {
  const {
    products,
    addProduct,
    deleteProduct,
    articles,
    addArticle,
    deleteArticle,
    potensiList,
    addPotensi,
    deletePotensi,
    members,
    transactions,
    addTransaction,
    setIsSeoOpen
  } = useApp();

  const [activeCmsTab, setActiveCmsTab] = useState<'overview' | 'members' | 'products' | 'articles' | 'potensi'>('overview');

  // Search in CMS
  const [cmsSearch, setCmsSearch] = useState('');

  // Modals for Adding items
  const [showAddProd, setShowAddProd] = useState(false);
  const [showAddArticle, setShowAddArticle] = useState(false);
  const [showAddPotensi, setShowAddPotensi] = useState(false);
  const [showAddTransaction, setShowAddTransaction] = useState(false);

  // New Product state
  const [newProd, setNewProd] = useState({
    name: '',
    price: 25000,
    category: 'Beras' as ProductCategory,
    description: '',
    benefits: ['Tanpa bahan kimia', 'Kualitas unggul desa'],
    stock: 100,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    sellerName: 'Kelompok Tani Karangnunggal'
  });

  // New Article state
  const [newArt, setNewArt] = useState({
    title: '',
    slug: '',
    category: 'Berita' as ArticleCategory,
    author: 'Pengurus Koperasi',
    date: new Date().toISOString().split('T')[0],
    readTime: '4 menit',
    summary: '',
    content: '',
    thumbnail: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    tags: ['Karangnunggal', 'Koperasi']
  });

  // New Potensi state
  const [newPot, setNewPot] = useState({
    name: '',
    category: 'Pertanian' as PotensiCategory,
    description: '',
    economicValue: 'Rp 1,5 Miliar / Tahun',
    businessOpportunity: 'Kemitraan pasokan & pemasaran digital.',
    location: 'Desa Karangnunggal',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80'
  });

  // New Transaction state
  const [newTrx, setNewTrx] = useState({
    memberId: members[0]?.id || 'mbr-1',
    type: 'Simpanan Wajib' as any,
    amount: 20000,
    notes: 'Pembayaran Simpanan Wajib Bulan Ini'
  });

  // Summary Metrics
  const totalSimpanan = members.reduce(
    (acc, m) => acc + m.simpananPokok + m.simpananWajib + m.simpananSukarela,
    0
  );
  const totalPinjaman = members.reduce((acc, m) => acc + m.totalPinjaman, 0);

  // Submit Handlers
  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProd.name && newProd.price) {
      addProduct(newProd);
      setShowAddProd(false);
      setNewProd({
        name: '',
        price: 25000,
        category: 'Beras',
        description: '',
        benefits: ['Tanpa bahan kimia', 'Kualitas unggul desa'],
        stock: 100,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
        sellerName: 'Kelompok Tani Karangnunggal'
      });
    }
  };

  const handleCreateArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (newArt.title) {
      addArticle({
        ...newArt,
        slug: newArt.title.toLowerCase().replace(/ /g, '-')
      });
      setShowAddArticle(false);
    }
  };

  const handleCreatePotensi = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPot.name) {
      addPotensi(newPot);
      setShowAddPotensi(false);
    }
  };

  const handleCreateTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const targetMember = members.find((m) => m.id === newTrx.memberId);
    if (targetMember) {
      addTransaction({
        memberId: targetMember.id,
        memberName: targetMember.name,
        type: newTrx.type,
        amount: Number(newTrx.amount),
        status: 'Disetujui',
        notes: newTrx.notes
      });
      setShowAddTransaction(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Admin Bar */}
      <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/20 text-red-300 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            Portal Administrasi Koperasi
          </div>
          <h1 className="text-2xl font-black">
            Dashboard CMS Koperasi Merah Putih Karangnunggal
          </h1>
          <p className="text-xs text-slate-400">
            Pengelolaan Data Anggota, Simpan Pinjam, Katalog Produk, Warta Desa, & Metadata SEO.
          </p>
        </div>

        <button
          onClick={() => setIsSeoOpen(true)}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition-colors flex items-center gap-2"
        >
          <Code className="w-4 h-4" />
          <span>Lihat JSON-LD & Sitemap XML</span>
        </button>
      </div>

      {/* CMS Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto pb-2 text-xs font-bold">
        <button
          onClick={() => setActiveCmsTab('overview')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 whitespace-nowrap transition-all ${
            activeCmsTab === 'overview'
              ? 'bg-[#D62828] text-white'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          Ringkasan Dashboard
        </button>

        <button
          onClick={() => setActiveCmsTab('members')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 whitespace-nowrap transition-all ${
            activeCmsTab === 'members'
              ? 'bg-[#D62828] text-white'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Users className="w-4 h-4" />
          Anggota & Simpan Pinjam ({members.length})
        </button>

        <button
          onClick={() => setActiveCmsTab('products')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 whitespace-nowrap transition-all ${
            activeCmsTab === 'products'
              ? 'bg-[#D62828] text-white'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          Katalog Produk ({products.length})
        </button>

        <button
          onClick={() => setActiveCmsTab('articles')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 whitespace-nowrap transition-all ${
            activeCmsTab === 'articles'
              ? 'bg-[#D62828] text-white'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <FileText className="w-4 h-4" />
          Kelola Artikel ({articles.length})
        </button>

        <button
          onClick={() => setActiveCmsTab('potensi')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 whitespace-nowrap transition-all ${
            activeCmsTab === 'potensi'
              ? 'bg-[#D62828] text-white'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Compass className="w-4 h-4" />
          Potensi Desa ({potensiList.length})
        </button>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeCmsTab === 'overview' && (
        <div className="space-y-8">
          {/* Top Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 font-bold uppercase">
                <span>Total Anggota Terdaftar</span>
                <Users className="w-4 h-4 text-[#D62828]" />
              </div>
              <p className="text-2xl font-black text-slate-900 dark:text-white">
                {members.length + 450} Orang
              </p>
              <p className="text-[11px] text-emerald-600 font-bold">
                +12 Anggota Baru Bulan Ini
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 font-bold uppercase">
                <span>Total Simpanan Anggota</span>
                <DollarSign className="w-4 h-4 text-[#2E7D32]" />
              </div>
              <p className="text-2xl font-black text-[#2E7D32] dark:text-emerald-400">
                Rp {(totalSimpanan + 450000000).toLocaleString('id-ID')}
              </p>
              <p className="text-[11px] text-slate-400">
                Pokok, Wajib, & Sukarela
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 font-bold uppercase">
                <span>Total Pinjaman Usaha Tani</span>
                <CreditCard className="w-4 h-4 text-amber-500" />
              </div>
              <p className="text-2xl font-black text-amber-600 dark:text-amber-400">
                Rp {(totalPinjaman + 120000000).toLocaleString('id-ID')}
              </p>
              <p className="text-[11px] text-slate-400">
                Aktif berjalan (NPL 0%)
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 font-bold uppercase">
                <span>Produk Di Katalog</span>
                <ShoppingBag className="w-4 h-4 text-sky-500" />
              </div>
              <p className="text-2xl font-black text-slate-900 dark:text-white">
                {products.length} Komoditas
              </p>
              <p className="text-[11px] text-slate-400">
                Beras, Gula Aren, Manggis, dll.
              </p>
            </div>
          </div>

          {/* Recent Simpan Pinjam Transactions Table */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#2E7D32]" />
                <span>Transaksi Simpan Pinjam Terbaru</span>
              </h3>
              <button
                onClick={() => setShowAddTransaction(true)}
                className="px-3 py-1.5 bg-[#2E7D32] hover:bg-[#256629] text-white text-xs font-bold rounded-lg flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Catat Transaksi</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
                <thead className="bg-slate-50 dark:bg-slate-800 uppercase text-[10px] text-slate-400 font-bold">
                  <tr>
                    <th className="p-3">ID Transaksi</th>
                    <th className="p-3">Nama Anggota</th>
                    <th className="p-3">Jenis Transaksi</th>
                    <th className="p-3">Jumlah (Rp)</th>
                    <th className="p-3">Tanggal</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {transactions.map((trx) => (
                    <tr key={trx.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                      <td className="p-3 font-mono text-slate-400">{trx.id}</td>
                      <td className="p-3 font-bold text-slate-900 dark:text-white">{trx.memberName}</td>
                      <td className="p-3 font-semibold text-emerald-700 dark:text-emerald-400">{trx.type}</td>
                      <td className="p-3 font-bold text-slate-900 dark:text-white">
                        Rp {trx.amount.toLocaleString('id-ID')}
                      </td>
                      <td className="p-3">{trx.date}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold text-[10px]">
                          ✓ {trx.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MEMBERS MANAGEMENT */}
      {activeCmsTab === 'members' && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Daftar Anggota & Tabungan Koperasi
              </h2>
              <p className="text-xs text-slate-500">
                Simpanan Pokok (Rp 100k), Simpanan Wajib (Rp 20k/bln), dan Pinjaman Tani.
              </p>
            </div>

            <button
              onClick={() => setShowAddTransaction(true)}
              className="px-4 py-2 bg-[#2E7D32] text-white font-bold text-xs rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Input Simpanan / Pinjaman</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-800 uppercase text-[10px] text-slate-400 font-bold">
                <tr>
                  <th className="p-3">No. Anggota</th>
                  <th className="p-3">Nama Lengkap</th>
                  <th className="p-3">Dusun / RT RW</th>
                  <th className="p-3">Simp. Pokok</th>
                  <th className="p-3">Simp. Wajib</th>
                  <th className="p-3">Simp. Sukarela</th>
                  <th className="p-3">Pinjaman Modal</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {members.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                    <td className="p-3 font-mono font-bold text-[#D62828]">{m.memberNo}</td>
                    <td className="p-3 font-bold text-slate-900 dark:text-white">{m.name}</td>
                    <td className="p-3 text-slate-500">{m.rtRw}</td>
                    <td className="p-3">Rp {m.simpananPokok.toLocaleString('id-ID')}</td>
                    <td className="p-3 font-bold text-emerald-600">Rp {m.simpananWajib.toLocaleString('id-ID')}</td>
                    <td className="p-3">Rp {m.simpananSukarela.toLocaleString('id-ID')}</td>
                    <td className="p-3 font-bold text-amber-600">Rp {m.totalPinjaman.toLocaleString('id-ID')}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold text-[10px]">
                        {m.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: PRODUCTS MANAGEMENT */}
      {activeCmsTab === 'products' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Pengelolaan Katalog Produk
              </h2>
              <p className="text-xs text-slate-500">
                Tambah, edit harga, dan update stok komoditas desa.
              </p>
            </div>

            <button
              onClick={() => setShowAddProd(true)}
              className="px-4 py-2 bg-[#D62828] text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Produk Baru</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <div
                key={p.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3 flex items-start gap-4"
              >
                <img src={p.image} alt={p.name} className="w-20 h-20 object-cover rounded-xl shrink-0" />
                <div className="flex-1 min-w-0 space-y-1">
                  <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-[10px] rounded">
                    {p.category}
                  </span>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white truncate">
                    {p.name}
                  </h4>
                  <p className="text-xs font-bold text-[#D62828]">
                    Rp {p.price.toLocaleString('id-ID')} / {p.unit}
                  </p>
                  <p className="text-[11px] text-slate-400">Stok: {p.stock} {p.unit}</p>

                  <button
                    onClick={() => deleteProduct(p.id)}
                    className="pt-1 text-[11px] text-red-500 hover:underline flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Hapus Produk</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: ARTICLES MANAGEMENT */}
      {activeCmsTab === 'articles' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Kelola Artikel & Berita Desa
              </h2>
              <p className="text-xs text-slate-500">
                Publikasi kabar terbaru panen, kegiatan musyawarah, dan edukasi tani.
              </p>
            </div>

            <button
              onClick={() => setShowAddArticle(true)}
              className="px-4 py-2 bg-sky-600 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Tulis Artikel Baru</span>
            </button>
          </div>

          <div className="space-y-3">
            {articles.map((art) => (
              <div
                key={art.id}
                className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <img src={art.thumbnail} alt={art.title} className="w-16 h-12 object-cover rounded-xl" />
                  <div>
                    <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-[10px] rounded">
                      {art.category}
                    </span>
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white">
                      {art.title}
                    </h4>
                    <p className="text-[11px] text-slate-400">{art.author} • {art.date}</p>
                  </div>
                </div>

                <button
                  onClick={() => deleteArticle(art.id)}
                  className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg text-xs"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: POTENSI DESA MANAGEMENT */}
      {activeCmsTab === 'potensi' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Kelola Potensi Ekonomi Desa
              </h2>
              <p className="text-xs text-slate-500">
                Pencatatan sektor pertanian, aren, peternakan, dan UMKM.
              </p>
            </div>

            <button
              onClick={() => setShowAddPotensi(true)}
              className="px-4 py-2 bg-[#2E7D32] text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Potensi Desa</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {potensiList.map((pot) => (
              <div
                key={pot.id}
                className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between gap-4"
              >
                <div>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold text-[10px] rounded">
                    {pot.category}
                  </span>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white mt-1">
                    {pot.name}
                  </h4>
                  <p className="text-[11px] text-emerald-600 font-bold">{pot.economicValue}</p>
                </div>

                <button
                  onClick={() => deletePotensi(pot.id)}
                  className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg text-xs"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ADD PRODUCT MODAL */}
      {showAddProd && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateProduct}
            className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 text-xs"
          >
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Tambah Produk Komoditas Baru
            </h3>

            <div className="space-y-1">
              <label className="font-bold">Nama Produk</label>
              <input
                type="text"
                required
                value={newProd.name}
                onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                placeholder="Contoh: Beras Organik Pandan Wangi"
                className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold">Harga (Rp)</label>
                <input
                  type="number"
                  required
                  value={newProd.price}
                  onChange={(e) => setNewProd({ ...newProd, price: Number(e.target.value) })}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold">Satuan</label>
                <input
                  type="text"
                  required
                  value={newProd.unit}
                  onChange={(e) => setNewProd({ ...newProd, unit: e.target.value })}
                  placeholder="kg / pack / botol"
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold">Deskripsi Singkat</label>
              <textarea
                required
                value={newProd.description}
                onChange={(e) => setNewProd({ ...newProd, description: e.target.value })}
                className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-lg"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddProd(false)}
                className="px-4 py-2 bg-slate-200 text-slate-800 font-bold rounded-lg"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#D62828] text-white font-bold rounded-lg"
              >
                Simpan Produk
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ADD TRANSACTION MODAL */}
      {showAddTransaction && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateTransaction}
            className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 text-xs"
          >
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Catat Transaksi Simpan Pinjam
            </h3>

            <div className="space-y-1">
              <label className="font-bold">Pilih Anggota</label>
              <select
                value={newTrx.memberId}
                onChange={(e) => setNewTrx({ ...newTrx, memberId: e.target.value })}
                className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-lg"
              >
                {members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.memberNo} - {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold">Jenis Transaksi</label>
              <select
                value={newTrx.type}
                onChange={(e) => setNewTrx({ ...newTrx, type: e.target.value as any })}
                className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-lg font-bold"
              >
                <option value="Simpanan Wajib">Simpanan Wajib (Rp 20.000/bln)</option>
                <option value="Simpanan Pokok">Simpanan Pokok (Rp 100.000)</option>
                <option value="Simpanan Sukarela">Simpanan Sukarela</option>
                <option value="Pinjaman">Pinjaman Modal Usaha</option>
                <option value="Angsuran">Angsuran Pinjaman</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold">Jumlah Transaksi (Rp)</label>
              <input
                type="number"
                required
                value={newTrx.amount}
                onChange={(e) => setNewTrx({ ...newTrx, amount: Number(e.target.value) })}
                className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-lg font-bold"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold">Catatan Transaksi</label>
              <input
                type="text"
                value={newTrx.notes}
                onChange={(e) => setNewTrx({ ...newTrx, notes: e.target.value })}
                className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-lg"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddTransaction(false)}
                className="px-4 py-2 bg-slate-200 text-slate-800 font-bold rounded-lg"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#2E7D32] text-white font-bold rounded-lg"
              >
                Simpan Transaksi
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ADD ARTICLE MODAL */}
      {showAddArticle && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateArticle}
            className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 text-xs"
          >
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Tulis Artikel / Warta Desa Baru
            </h3>

            <div className="space-y-1">
              <label className="font-bold">Judul Artikel</label>
              <input
                type="text"
                required
                value={newArt.title}
                onChange={(e) => setNewArt({ ...newArt, title: e.target.value })}
                placeholder="Panen Raya Padi Organik Karangnunggal..."
                className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-lg"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold">Ringkasan Singkat</label>
              <input
                type="text"
                required
                value={newArt.summary}
                onChange={(e) => setNewArt({ ...newArt, summary: e.target.value })}
                className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-lg"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold">Isi Konten Artikel</label>
              <textarea
                rows={4}
                required
                value={newArt.content}
                onChange={(e) => setNewArt({ ...newArt, content: e.target.value })}
                className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-lg"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddArticle(false)}
                className="px-4 py-2 bg-slate-200 text-slate-800 font-bold rounded-lg"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-sky-600 text-white font-bold rounded-lg"
              >
                Terbitkan Artikel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ADD POTENSI MODAL */}
      {showAddPotensi && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreatePotensi}
            className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 text-xs"
          >
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Tambah Potensi Ekonomi Desa
            </h3>

            <div className="space-y-1">
              <label className="font-bold">Nama Potensi / Komoditas</label>
              <input
                type="text"
                required
                value={newPot.name}
                onChange={(e) => setNewPot({ ...newPot, name: e.target.value })}
                placeholder="Budidaya Ikan Gurame Air Deras"
                className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-lg"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold">Estimasi Nilai Ekonomi</label>
              <input
                type="text"
                required
                value={newPot.economicValue}
                onChange={(e) => setNewPot({ ...newPot, economicValue: e.target.value })}
                className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-lg"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold">Deskripsi Deskriptif</label>
              <textarea
                required
                value={newPot.description}
                onChange={(e) => setNewPot({ ...newPot, description: e.target.value })}
                className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-lg"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddPotensi(false)}
                className="px-4 py-2 bg-slate-200 text-slate-800 font-bold rounded-lg"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#2E7D32] text-white font-bold rounded-lg"
              >
                Simpan Potensi
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

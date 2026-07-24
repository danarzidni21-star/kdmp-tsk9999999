import {
  Product,
  PotensiDesa,
  Article,
  PromoItem,
  GalleryItem,
  BoardMember,
  FAQItem,
  KoperasiMember,
  SimpanPinjamTransaction,
  Testimonial,
  Partner
} from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Beras Pandan Wangi Organik Karangnunggal',
    price: 16500,
    category: 'Beras',
    description: 'Beras wangi organik hasil budidaya petani binaan Koperasi Desa Merah Putih Karangnunggal. Diproses tanpa bahan kimia sintetis, menghasilkan nasi pulen dan harum khas tanah Karangnunggal.',
    benefits: [
      '100% Organik sertifikasi lokal',
      'Aroma alami pandan wangi',
      'Indeks glikemik lebih rendah',
      'Langsung dari petani lokal'
    ],
    stock: 250,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isBestSeller: true,
    sellerName: 'Kelompok Tani Sri Rejeki Karangnunggal',
    rating: 4.9,
    soldCount: 1420
  },
  {
    id: 'prod-2',
    name: 'Gula Aren Asli Cetak Karangnunggal',
    price: 28000,
    category: 'Produk UMKM',
    description: 'Gula merah aren murni diproduksi oleh perajin Nira Aren Desa Karangnunggal. Aromatis, manis alami tanpa campuran gula pasir atau bahan pengawet.',
    benefits: [
      'Nira aren murni pilihan',
      'Tanpa pengawet & tanpa kimia',
      'Kaya mineral alami (kalium & zat besi)',
      'Cocok untuk kuliner, kopi, dan jamu'
    ],
    stock: 120,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isBestSeller: true,
    sellerName: 'UMKM Aren Sejahtera',
    rating: 5.0,
    soldCount: 980
  },
  {
    id: 'prod-3',
    name: 'Manggis Super Priangan Timur',
    price: 32000,
    category: 'Buah',
    description: 'Manggis kualitas ekspor dari perkebunan warga Karangnunggal. Daging buah putih bersih, manis segar dengan kadar serat tinggi dan kaya antioksidan xanthone.',
    benefits: [
      'Dipetik segar saat matang pohon',
      'Kaya antioksidan alami',
      'Bebas pestisida berlebih',
      'Sortir standar kualitas super'
    ],
    stock: 80,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1596368708356-6e1e1025ee73?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isBestSeller: false,
    sellerName: 'KWT Mekar Wangi',
    rating: 4.8,
    soldCount: 610
  },
  {
    id: 'prod-4',
    name: 'Kerajinan Anyaman Bambu Tasik',
    price: 85000,
    category: 'Kerajinan',
    description: 'Set wadah anyaman bambu multifungsi buatan tangan pengrajin seni tradisional Karangnunggal. Kuat, ramah lingkungan, dan estetik untuk dekorasi rumah atau tempat makanan.',
    benefits: [
      'Bambu tua pilihan tahan rayap',
      'Handmade buatan warga desa',
      'Ramah lingkungan & ramah daur ulang',
      'Finishing natural non-toxic'
    ],
    stock: 45,
    unit: 'set',
    image: 'https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isBestSeller: true,
    sellerName: 'Sanggar Seni Bambu Karang',
    rating: 4.9,
    soldCount: 340
  },
  {
    id: 'prod-5',
    name: 'Kopi Robusta Gunung Sawal Karangnunggal',
    price: 45000,
    category: 'Minuman',
    description: 'Biji kopi robusta sangrai medium-dark dipanen dari lereng pegunungan Karangnunggal Tasikmalaya Selatan. Karakter body tebal, aroma cokelat dan karamel alami.',
    benefits: [
      'Single origin Karangnunggal',
      'Petik merah 100%',
      'Roasting fresh weekly',
      'Kemasan zipper dengan valve'
    ],
    stock: 90,
    unit: 'pack (250g)',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isBestSeller: false,
    sellerName: 'Kelompok Tani Kopi Sawal',
    rating: 4.7,
    soldCount: 420
  },
  {
    id: 'prod-6',
    name: 'Pupuk Kompos Organik Kasut (Cacing Tanah)',
    price: 25000,
    category: 'Pupuk',
    description: 'Pupuk kandang dan bekas cacing tanah (kasut) olahan unit usaha peternakan Koperasi. Memperbaiki struktur tanah dan mempercepat pertumbuhan tanaman hortikultura.',
    benefits: [
      'Mengandung mikroba baik penghasil humus',
      'Tidaks berbau dan siap pakai',
      'Meningkatkan daya simpan air tanah',
      'Sangat cocok untuk sayur & buah'
    ],
    stock: 500,
    unit: 'karung (10kg)',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isBestSeller: false,
    sellerName: 'Unit Usaha Pupuk Koperasi',
    rating: 4.9,
    soldCount: 1850
  },
  {
    id: 'prod-7',
    name: 'Madu Hutan Murni Tasik Selatan',
    price: 110000,
    category: 'Minuman',
    description: 'Madu liar Apis Dorsata hasil perburuan lestari di kawasan hutan Karangnunggal. Kadar air rendah, rasa manis sedikit asam herbal alami.',
    benefits: [
      '100% Madu murni tanpa pasteurisasi',
      'Meningkatkan daya tahan tubuh',
      'Mengandung enzim & bee pollen',
      'Sertifikasi halal & uji lab'
    ],
    stock: 35,
    unit: 'botol (500ml)',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isBestSeller: true,
    sellerName: 'Keltan Pemburu Madu Karang',
    rating: 5.0,
    soldCount: 730
  },
  {
    id: 'prod-8',
    name: 'Keripik Pisang Sale Gulung Manis',
    price: 18000,
    category: 'Makanan',
    description: 'Olahan pisang nangka khas Tasikmalaya yang diasap dan digulung dengan tepung crispy renyah. Camilan favorit keluarga dan oleh-oleh khas Karangnunggal.',
    benefits: [
      'Pisang pilihan matang pohon',
      'Minyak goreng bersih berkualitas',
      'Kemasan kedap udara pouch',
      'Tanpa pemanis buatan'
    ],
    stock: 150,
    unit: 'pouch (250g)',
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6288102?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isBestSeller: true,
    sellerName: 'KWT Saluyu Karangnunggal',
    rating: 4.8,
    soldCount: 2100
  },
  {
    id: 'prod-9',
    name: 'Bibit Alpukat Miki Unggul',
    price: 35000,
    category: 'Bibit',
    description: 'Bibit alpukat Miki okulasi tinggi 60-80cm, cepat berbuah (2-3 tahun), tahan hama ulat daun, daging tebal dan gurih.',
    benefits: [
      'Hasil sambung pucuk berkualitas',
      'Bebas penyakit penyakit tanaman',
      'Siap tanam di pekarangan / kebun',
      'Dilengkapi panduan penanaman'
    ],
    stock: 200,
    unit: 'pohon',
    image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isBestSeller: false,
    sellerName: 'Penangkar Bibit Desa Karang',
    rating: 4.9,
    soldCount: 520
  }
];

export const INITIAL_POTENSI: PotensiDesa[] = [
  {
    id: 'pot-1',
    name: 'Lahan Padi Organik Hamparan Cipatujuh-Karangnunggal',
    category: 'Pertanian',
    description: 'Desa Karangnunggal memiliki lebih dari 350 hektar sawah irigasi teknis yang sebagian besar difokuskan pada pola tanam padi organik unggulan (Pandan Wangi & Sintanur).',
    economicValue: 'Rp 4,8 Miliar / Tahun',
    businessOpportunity: 'Kemitraan pasokan beras rantai dingin, sertifikasi organik internasional, kemasan retail modern, dan agrowisata edukasi tanam padi.',
    location: 'Blok Sawah Tengah, RT 04/RW 02 Desa Karangnunggal',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
    isFeatured: true
  },
  {
    id: 'pot-2',
    name: 'Sentra Penderes Nira & Produksi Gula Aren',
    category: 'Perkebunan',
    description: 'Lebih dari 80 KK di Karangnunggal menggantungkan mata pencaharian pada pohon aren alami. Koperasi memfasilitasi pengolahan gula aren cair, gula semut, dan gula cetak higienis.',
    economicValue: 'Rp 2,2 Miliar / Tahun',
    businessOpportunity: 'Penyediaan mesin pengering gula semut, ekspor bahan pemanis alami, kemasan stick sachet untuk kafe modern.',
    location: 'Dusun Karanganyar & Dusun Pasirpanjang',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    isFeatured: true
  },
  {
    id: 'pot-3',
    name: 'Peternakan Sapi Pasundan & Kambing Etawa',
    category: 'Peternakan',
    description: 'Pengembangan kelompok ternak sapi potong Pasundan lokal dan budidaya kambing Etawa pemerah susu yang dikelola secara komunal dengan sistem bagi hasil kurban dan simpanan ternak.',
    economicValue: 'Rp 3,5 Miliar / Tahun',
    businessOpportunity: 'Investasi tabungan kurban berkala, pabrik olahan susu kambing etawa bubuk, dan pengolahan biogas pupuk organik.',
    location: 'Kawasan Ternak Terpadu Dusun Sukasari',
    image: 'https://images.unsplash.com/photo-1546445317-29f4545f9d52?auto=format&fit=crop&w=800&q=80',
    isFeatured: true
  },
  {
    id: 'pot-4',
    name: 'Sentra Kerajinan Anyaman Bambu & Tikar Pandan',
    category: 'UMKM',
    description: 'Warisan kerajinan tangan khas Tasik Selatan yang memadukan nilai seni tradisional dengan desain fungsional modern seperti tas ecoprint, tempat tisu, dan kap lampu estetik.',
    economicValue: 'Rp 1,1 Miliar / Tahun',
    businessOpportunity: 'Pemasaran marketplace ekspor, pasokan souvenir hotel/resort, dan workshop pelatihan souvenir wedding.',
    location: 'Kampung Pengrajin Dusun Cikadu',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    isFeatured: false
  },
  {
    id: 'pot-5',
    name: 'Agrowisata Petik Manggis & Edukasi Koperasi Desa',
    category: 'Wisata',
    description: 'Destinasi wisata kebun manggis seluas 25 hektar yang memungkinkan wisatawan memetik buah langsung dari pohon sambil mempelajari sistem koperasi tani modern.',
    economicValue: 'Rp 850 Juta / Tahun',
    businessOpportunity: 'Pembangunan homestay bertema pedesaan, fasilitas camping ground, dan paket wisata edukasi sekolah/kampus.',
    location: 'Perbukitan Manggis Dusun Mekarsari',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    isFeatured: true
  },
  {
    id: 'pot-6',
    name: 'Budidaya Ikan Gurame & Nila Kolam Terpal Air Deras',
    category: 'Perikanan',
    description: 'Manfaat sumber air bersih pegunungan dimanfaatkan warga untuk 120 unit kolam perikanan air tawar yang menyuplai rumah makan dan pasar Tasikmalaya.',
    economicValue: 'Rp 1,9 Miliar / Tahun',
    businessOpportunity: 'Pabrik olahan fillet ikan pembekuan cepat, pasokan warung lesehan, dan pembuatan pakan mandiri berbasis azolla.',
    location: 'Bantaran Sungai Cimedang Karangnunggal',
    image: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=800&q=80',
    isFeatured: false
  }
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'Digitalisasi Koperasi Desa Merah Putih Karangnunggal Membuka Akses Pasar Pasar Nasional',
    slug: 'digitalisasi-koperasi-desa-merah-putih-karangnunggal',
    category: 'Koperasi',
    author: 'Ahmad Hidayat, S.P. (Ketua Koperasi)',
    date: '2026-07-20',
    readTime: '4 menit',
    summary: 'Melalui integrasi platform microsite dan katalog digital, Koperasi Desa Merah Putih Karangnunggal kini mampu memasarkan produk unggulan petani desa secara langsung tanpa perantara.',
    content: `
Desa Karangnunggal di Kecamatan Karangnunggal, Kabupaten Tasikmalaya kini memasuki era baru digitalisasi ekonomi. Koperasi Desa Merah Putih Karangnunggal meluncurkan platform digital terpadu yang memadukan katalog produk komoditas lokal, informasi potensi ekonomi desa, hingga portal simpan pinjam transparan bagi seluruh anggota.

### Mengapa Digitalisasi Koperasi Penting?

Selama bertahun-tahun, petani dan pengrajin di Karangnunggal menghadapi kendala panjangnya rantai distribusi. Dengan masuknya sistem digitalisasi koperasi:
1. **Harga Adil Bagi Petani:** Hasil panen beras organik dan gula aren dibeli koperasi dengan harga layak di atas tengkulak.
2. **Konektivitas Konsumen Direct:** Pembeli dari Bandung, Jakarta, hingga luar Jawa dapat memesan produk asli desa secara langsung via WhatsApp terintegrasi.
3. **Transparansi Keuangan Koperasi:** Anggota dapat memantau simpanan pokok, simpanan wajib, dan sisa hasil usaha (SHU) secara aktual.

> "Target kami adalah menjadikan Koperasi Desa Merah Putih Karangnunggal sebagai pilar ketahanan pangan dan kesejahteraan warga berbasis gotong royong modern," tegas Ahmad Hidayat.
    `,
    thumbnail: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    tags: ['Koperasi', 'Digitalisasi Desa', 'Karangnunggal', 'Ekonomi Rakyat'],
    views: 1240
  },
  {
    id: 'art-2',
    title: 'Panduan Budidaya Padi Organik Ramah Lingkungan untuk Hasil Panen Melimpah',
    slug: 'panduan-budidaya-padi-organik-ramah-lingkungan',
    category: 'Pertanian',
    author: 'Ir. Dede Suhendar (Konsultan Pertanian)',
    date: '2026-07-15',
    readTime: '6 menit',
    summary: 'Simak langkah teknis pembuatan pupuk organik, pengelolaan air irigasi, dan pengendalian hama hayati untuk meningkatkan produktivitas sawah Karangnunggal.',
    content: `
Pertanian organik kini bukan sekadar tren, melainkan kebutuhan menjaga kesuburan tanah jangka panjang. Kelompok Tani Binaan Koperasi Desa Merah Putih Karangnunggal telah membuktikan bahwa pertanian tanpa bahan kimia sintetis mampu menghasilkan beras super yang bernilai jual tinggi.

### Langkah Utama Budidaya Organik:
- **Penyiapan Lahan:** Aplikasikan pupuk kompos cacing (kasut) 2 ton per hektar sebelum pembajakan.
- **Pemilihan Seed Superior:** Gunakan varietas Pandan Wangi murni yang tahan terhadap serangan wereng.
- **Pengendalian Hama Hayati:** Tanam bunga refugia (seperti kenikir dan bunga matahari) di pematang sawah untuk menarik musuh alami hama.

Dengan menerapkan prinsip ini, rata-rata hasil panen petani naik dari 5,2 ton menjadi 6,8 ton per hektar beras kelas premium.
    `,
    thumbnail: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80',
    tags: ['Pertanian', 'Padi Organik', 'Edukasi Petani', 'Tasikmalaya'],
    views: 980
  },
  {
    id: 'art-3',
    title: 'Pemberdayaan UMKM Perempuan Desa Melalui Kerajinan Anyaman Bambu dan Gula Aren',
    slug: 'pemberdayaan-umkm-perempuan-desa-karangnunggal',
    category: 'UMKM',
    author: 'Siti Nurjanah (Ketua KWT Mekar Wangi)',
    date: '2026-07-10',
    readTime: '5 menit',
    summary: 'KWT (Kelompok Wanita Tani) Karangnunggal membuktikan peran kunci perempuan dalam menggerakkan ekonomi keluarga melalui inovasi kemasan olahan gula aren dan souvenir bambu.',
    content: `
Keterlibatan kaum perempuan dalam usaha produktif desa memberi dampak signifikan bagi pendapatan rumah tangga di Karangnunggal. Koperasi memfasilitasi pendampingan desain packaging, pelatihan sanitasi pangan, hingga akses permodalan tanpa agunan rumit.

Kini produk gula aren semut buatan KWT telah mengantongi izin P-IRT dan sertifikat Halal, serta siap dipasarkan ke berbagai minimarket dan toko oleh-oleh di Jawa Barat.
    `,
    thumbnail: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    tags: ['UMKM', 'KWT', 'Gula Aren', 'Pemberdayaan Wanita'],
    views: 850
  }
];

export const INITIAL_PROMOS: PromoItem[] = [
  {
    id: 'prm-1',
    title: 'Diskon Panen Raya Beras Organik Karangnunggal 15%',
    code: 'PANENRAYA15',
    discount: '15% OFF',
    description: 'Nikmati potongan harga khusus pembelian Beras Pandan Wangi Organik minimal 10 kg khusus untuk Anggota Koperasi & Konsumen Setia.',
    validUntil: '2026-08-31',
    image: 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?auto=format&fit=crop&w=800&q=80',
    type: 'voucher',
    ctaText: 'Gunakan Kode Voucher'
  },
  {
    id: 'prm-2',
    title: 'Flash Sale Sembako Murah Warga Desa',
    discount: 'Hemat S.d 30%',
    description: 'Paket sembako hemat berisi Minyak Goreng, Beras Organik, Gula Aren, dan Kopi Sawal dengan harga subsidi khusus anggota terdaftar.',
    validUntil: '2026-07-30',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
    type: 'flash_sale',
    ctaText: 'Pesan Paket Sembako'
  },
  {
    id: 'prm-3',
    title: 'Bazar UMKM & Festival Panen Manggis Karangnunggal 2026',
    discount: 'Gratis Masuk',
    description: 'Pameran 50+ stan UMKM desa, lomba olahan pangan lokal, pertunjukan seni calung & pencak silat, serta sarasehan petani bersama Pemerintah Kabupaten Tasikmalaya.',
    validUntil: '2026-08-17',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    type: 'event',
    ctaText: 'Lihat Jadwal Event'
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Musyawarah Anggota Tahunan (RAT) Koperasi Desa Merah Putih',
    category: 'Musyawarah',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    date: '15 Januari 2026',
    description: 'Pelaksanaan RAT ke-5 di Balai Desa Karangnunggal dihadiri 300+ perwakilan anggota.'
  },
  {
    id: 'gal-2',
    title: 'Panen Raya Padi Organik Bersama Bupati Tasikmalaya',
    category: 'Panen',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80',
    date: '12 Mei 2026',
    description: 'Kegiatan panen bersama menggunakan alat modern alsintan kebanggaan warga desa.'
  },
  {
    id: 'gal-3',
    title: 'Pelatihan Sanitasi & Sertifikasi Halal UMKM Olahan Aren',
    category: 'Pelatihan',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    date: '04 Juni 2026',
    description: 'Pendampingan sertifikasi halal gratis bekerja sama dengan Dinas Koperasi & UMKM.'
  },
  {
    id: 'gal-4',
    title: 'Penyaluran Sisa Hasil Usaha (SHU) & Modal Usaha Tani',
    category: 'Kegiatan',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1556742049-0a67fa69a0d7?auto=format&fit=crop&w=800&q=80',
    date: '20 Februari 2026',
    description: 'Pembagian SHU secara transparan via transfer bank dan tunai untuk anggota Koperasi.'
  }
];

export const BOARD_MEMBERS: BoardMember[] = [
  {
    id: 'bm-1',
    name: 'Ahmad Hidayat, S.P.',
    role: 'Ketua Koperasi',
    department: 'Pengurus Harian',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    phone: '0812-3456-7890',
    bio: 'Tokoh pemuda tani Karangnunggal, alumni Institut Pertanian Bogor, berdedikasi memodernisasi ekonomi pedesaan.'
  },
  {
    id: 'bm-2',
    name: 'Dede Kurniawan, S.E.',
    role: 'Sekretaris',
    department: 'Pengurus Harian',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    phone: '0813-9876-5432',
    bio: 'Praktisi administrasi dan digitalisasi sistem informasi desa dengan pengalaman 10+ tahun.'
  },
  {
    id: 'bm-3',
    name: 'Hj. Nenden Rustini',
    role: 'Bendahara',
    department: 'Pengurus Harian',
    photo: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80',
    phone: '0852-1122-3344',
    bio: 'Pengusaha UMKM Kuliner senior Karangnunggal, mengelola tata kelola keuangan simpan pinjam yang amanah.'
  },
  {
    id: 'bm-4',
    name: 'H. Sutisna, M.Si.',
    role: 'Ketua Pengawas',
    department: 'Dewan Pengawas',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    phone: '0811-2233-4455',
    bio: 'Pensiunan Dinas Koperasi & UMKM Kabupaten Tasikmalaya yang aktif membina ketaatan aturan hukum.'
  }
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Keanggotaan',
    question: 'Bagaimana cara mendaftar menjadi Anggota Koperasi Desa Merah Putih Karangnunggal?',
    answer: 'Anda cukup mengisi formulir pendaftaran di kantor Koperasi atau melalui portal online ini di menu Pendaftaran Anggota. Syaratnya adalah warga ber-KTP/domisili Kabupaten Tasikmalaya dan membayar Simpanan Pokok sebesar Rp 100.000 (satu kali) serta Simpanan Wajib Rp 20.000/bulan.'
  },
  {
    id: 'faq-2',
    category: 'Simpan Pinjam',
    question: 'Apa saja fasilitas pinjaman modal usaha yang disediakan Koperasi?',
    answer: 'Koperasi menyediakan Pinjaman Usaha Tani, Pinjaman Modal UMKM, dan Pinjaman Darurat Anggota dengan nisbah bagi hasil / imbal jasa sangat ringan (mulai 0.8% per bulan) tanpa potongan administrasi siluman.'
  },
  {
    id: 'faq-3',
    category: 'Produk & Pembelian',
    question: 'Bagaimana cara memesan produk unggulan desa seperti beras organik dan gula aren?',
    answer: 'Klik tombol "Pesan via WhatsApp" pada produk yang Anda inginkan di katalog online. Sistem akan otomatis memformat pesan pemesanan ke nomor admin official Koperasi untuk konfirmasi alamat dan metode pengiriman.'
  },
  {
    id: 'faq-4',
    category: 'Umum',
    question: 'Di mana lokasi alamat kantor pusat Koperasi Desa Merah Putih Karangnunggal?',
    answer: 'Alamat kami berlokasi di Jl. Raya Karangnunggal No. 45, Desa Karangnunggal, Kecamatan Karangnunggal, Kabupaten Tasikmalaya, Jawa Barat 46186 (Dekat Kantor Balai Desa Karangnunggal).'
  }
];

export const INITIAL_MEMBERS: KoperasiMember[] = [
  {
    id: 'mbr-1',
    memberNo: 'KDMP-2024-001',
    name: 'Asep Supriatna',
    nik: '3206121508820001',
    rtRw: 'RT 02 / RW 01 Dusun Karanganyar',
    phone: '081234561111',
    joinDate: '2024-01-10',
    status: 'Aktif',
    simpananPokok: 100000,
    simpananWajib: 480000,
    simpananSukarela: 1250000,
    totalPinjaman: 0
  },
  {
    id: 'mbr-2',
    memberNo: 'KDMP-2024-002',
    name: 'Mimi Sumarni',
    nik: '3206125203850003',
    rtRw: 'RT 04 / RW 02 Dusun Pasirpanjang',
    phone: '081398762222',
    joinDate: '2024-02-15',
    status: 'Aktif',
    simpananPokok: 100000,
    simpananWajib: 460000,
    simpananSukarela: 800000,
    totalPinjaman: 3000000
  },
  {
    id: 'mbr-3',
    memberNo: 'KDMP-2024-003',
    name: 'Cucu Hermawan',
    nik: '3206121811900005',
    rtRw: 'RT 01 / RW 03 Dusun Cikadu',
    phone: '085211223333',
    joinDate: '2024-03-01',
    status: 'Aktif',
    simpananPokok: 100000,
    simpananWajib: 440000,
    simpananSukarela: 500000,
    totalPinjaman: 1500000
  }
];

export const INITIAL_TRANSACTIONS: SimpanPinjamTransaction[] = [
  {
    id: 'trx-101',
    memberId: 'mbr-1',
    memberName: 'Asep Supriatna',
    type: 'Simpanan Wajib',
    amount: 20000,
    date: '2026-07-01',
    status: 'Disetujui',
    notes: 'Pembayaran Simpanan Wajib Bulan Juli 2026'
  },
  {
    id: 'trx-102',
    memberId: 'mbr-2',
    memberName: 'Mimi Sumarni',
    type: 'Pinjaman',
    amount: 3000000,
    date: '2026-06-15',
    status: 'Disetujui',
    notes: 'Pinjaman Modal Kerja Usaha Olahan Gula Aren'
  },
  {
    id: 'trx-103',
    memberId: 'mbr-3',
    memberName: 'Cucu Hermawan',
    type: 'Simpanan Sukarela',
    amount: 150000,
    date: '2026-07-12',
    status: 'Disetujui',
    notes: 'Setoran Tambahan Tabungan Kurban'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'tst-1',
    name: 'Pak Dadang',
    role: 'Petani Padi Organik Desa Karangnunggal',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    content: 'Sejak bergabung dengan Koperasi Desa Merah Putih Karangnunggal, panen padi organik kami langsung diserap dengan harga pasti. Tidak perlu risau lagi dimainkan harga oleh spekulan.',
    rating: 5
  },
  {
    id: 'tst-2',
    name: 'Ibu Narsih',
    role: 'Pelaku UMKM Kerajinan Anyaman',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    content: 'Akses pinjaman modal usaha tanpa bunga mencekik sangat membantu kami membeli bahan baku bambu. Produk anyaman kami juga dipasarkan di katalog online ini!',
    rating: 5
  },
  {
    id: 'tst-3',
    name: 'Bpk. Hendra Gunawan',
    role: 'Pembeli Ekspedisi dari Bandung',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    content: 'Beras Pandan Wangi Karangnunggal rasanya luar biasa wangi dan pulen. Pelayanan pesan via WhatsApp resmi Koperasi sangat cepat dan komunikatif!',
    rating: 5
  }
];

export const PARTNERS: Partner[] = [
  { id: 'p-1', name: 'Kementerian Koperasi & UKM RI', category: 'Pemerintah', logoText: 'KEMENKOP UKM' },
  { id: 'p-2', name: 'Dinas Koperasi & UMKM Kab. Tasikmalaya', category: 'Pemerintah', logoText: 'DISKOPIUKM TASIK' },
  { id: 'p-3', name: 'Pemerintah Desa Karangnunggal', category: 'Pemerintah', logoText: 'PEMDES KARANGNUNGGAL' },
  { id: 'p-4', name: 'Bank BRI Unit Karangnunggal', category: 'Perbankan', logoText: 'BANK BRI' },
  { id: 'p-5', name: 'Universitas Siliwangi Tasikmalaya', category: 'Akademisi', logoText: 'UNSIL TASIK' },
  { id: 'p-6', name: 'Asosiasi Organik Indonesia', category: 'Mitra Usaha', logoText: 'AOI ORGANIK' }
];

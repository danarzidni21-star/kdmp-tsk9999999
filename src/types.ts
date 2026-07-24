export type PageTab =
  | 'home'
  | 'profil'
  | 'potensi'
  | 'produk'
  | 'artikel'
  | 'promosi'
  | 'galeri'
  | 'kontak'
  | 'cms';

export type ProductCategory =
  | 'Semua'
  | 'Beras'
  | 'Sayuran'
  | 'Buah'
  | 'Produk UMKM'
  | 'Kerajinan'
  | 'Makanan'
  | 'Minuman'
  | 'Peternakan'
  | 'Perikanan'
  | 'Pupuk'
  | 'Bibit';

export type PotensiCategory =
  | 'Semua'
  | 'Pertanian'
  | 'Perkebunan'
  | 'Peternakan'
  | 'Perikanan'
  | 'UMKM'
  | 'Wisata'
  | 'Budaya'
  | 'Kuliner'
  | 'Sumber Daya Alam';

export type ArticleCategory =
  | 'Semua'
  | 'Berita'
  | 'Edukasi'
  | 'Pertanian'
  | 'UMKM'
  | 'Koperasi'
  | 'Desa'
  | 'Teknologi';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  description: string;
  benefits: string[];
  stock: number;
  unit: string;
  image: string;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  sellerName: string;
  rating: number;
  soldCount: number;
}

export interface PotensiDesa {
  id: string;
  name: string;
  category: PotensiCategory;
  description: string;
  economicValue: string;
  businessOpportunity: string;
  location: string;
  image: string;
  isFeatured?: boolean;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  category: ArticleCategory;
  author: string;
  date: string;
  readTime: string;
  summary: string;
  content: string;
  thumbnail: string;
  tags: string[];
  views: number;
}

export interface PromoItem {
  id: string;
  title: string;
  code?: string;
  discount: string;
  description: string;
  validUntil: string;
  image: string;
  type: 'voucher' | 'flash_sale' | 'event' | 'program';
  ctaText: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Panen' | 'Pelatihan' | 'Musyawarah' | 'Kegiatan' | 'Dokumentasi';
  type: 'image' | 'video';
  url: string;
  date: string;
  description: string;
}

export interface BoardMember {
  id: string;
  name: string;
  role: string;
  department: string;
  photo: string;
  phone?: string;
  bio: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Keanggotaan' | 'Simpan Pinjam' | 'Produk & Pembelian' | 'Umum';
}

export interface KoperasiMember {
  id: string;
  memberNo: string;
  name: string;
  nik: string;
  rtRw: string;
  phone: string;
  joinDate: string;
  status: 'Aktif' | 'Proses' | 'Non-Aktif';
  simpananPokok: number;
  simpananWajib: number;
  simpananSukarela: number;
  totalPinjaman: number;
}

export interface SimpanPinjamTransaction {
  id: string;
  memberId: string;
  memberName: string;
  type: 'Simpanan Pokok' | 'Simpanan Wajib' | 'Simpanan Sukarela' | 'Pinjaman' | 'Angsuran';
  amount: number;
  date: string;
  status: 'Disetujui' | 'Pending' | 'Selesai';
  notes: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface Partner {
  id: string;
  name: string;
  category: string;
  logoText: string;
}

import React from 'react';
import { BOARD_MEMBERS } from '../../data/mockData';
import { Logo } from '../Logo';
import {
  ShieldCheck,
  Target,
  Award,
  Users,
  MapPin,
  Clock,
  Phone,
  Mail,
  FileText
} from 'lucide-react';

export const ProfilView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Page Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto flex flex-col items-center">
        <Logo size="xl" showSubtitle={false} className="justify-center mb-1" />
        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#D62828]/10 text-[#D62828] dark:bg-[#D62828]/20 dark:text-red-400">
          Profil Lembaga
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
          Koperasi Desa Merah Putih Karangnunggal
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Pusat Pemberdayaan Ekonomi Masyarakat Pedesaan di Kecamatan Karangnunggal, Kabupaten Tasikmalaya, Jawa Barat.
        </p>
      </div>

      {/* Sejarah & Latar Belakang */}
      <section className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#D62828]" />
          <span>Sejarah Pendirian</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Koperasi Desa Merah Putih Karangnunggal didirikan berdasarkan aspirasi para kelompok tani, penderes gula aren, pengrajin anyaman bambu, serta tokoh masyarakat Desa Karangnunggal pada awal tahun 2024. Bertujuan untuk melepaskan ketergantungan warga dari praktik tengkulak dan pinjaman tidak resmi yang merugikan.
        </p>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Dengan dukungan Pemerintah Desa Karangnunggal dan Dinas Koperasi Kabupaten Tasikmalaya, Koperasi berkembang menjadi lembaga ekonomi terpadu yang memadukan unit usaha simpan pinjam, penyerapan komoditas lokal (beras organik, gula aren, manggis), serta pemasaran digital nasional.
        </p>
      </section>

      {/* Visi, Misi & Nilai */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-[#2E7D32] to-emerald-900 text-white p-8 rounded-3xl shadow-lg space-y-4">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center font-bold">
            <Target className="w-5 h-5 text-emerald-200" />
          </div>
          <h3 className="text-lg font-bold">Visi Koperasi</h3>
          <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
            "Menjadi Koperasi Desa Percontohan Nasional yang Mandiri, Sejahtera, Transparan, dan Berdaya Saing Tinggi Berbasis Gotong Royong Digital pada Tahun 2030."
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950/40 text-[#D62828] flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Misi Utama</h3>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <span className="font-bold text-[#D62828]">•</span>
              Mengembangkan unit usaha simpan pinjam syariah yang amanah dan terjangkau.
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-[#D62828]">•</span>
              Menjamin kepastian pasar dan harga layak untuk hasil panen tani Karangnunggal.
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-[#D62828]">•</span>
              Mendorong digitalisasi pemasaran produk UMKM desa hingga tingkat nasional.
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-[#D62828]">•</span>
              Mewujudkan transparansi laporan keuangan dan pembagian SHU adil bagi anggota.
            </li>
          </ul>
        </div>
      </section>

      {/* Pengurus & Pengawas */}
      <section className="space-y-6">
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Struktur Pengurus & Dewan Pengawas
          </h2>
          <p className="text-xs text-slate-500">
            Amanah kepemimpinan Koperasi Desa Merah Putih Karangnunggal
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BOARD_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm text-center space-y-3"
            >
              <img
                src={member.photo}
                alt={member.name}
                className="w-24 h-24 rounded-full object-cover mx-auto border-2 border-[#D62828]"
              />
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  {member.name}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-bold inline-block mt-1">
                  {member.role}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Legalitas & Sertifikasi */}
      <section className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <span>Legalitas & Sertifikasi Resmi</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="font-bold text-slate-900 dark:text-white block">Badan Hukum AHU</span>
            <span className="text-slate-500">No. 0012/BH/KDMP/2024</span>
          </div>
          <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="font-bold text-slate-900 dark:text-white block">NIB Koperasi</span>
            <span className="text-slate-500">9120301928301</span>
          </div>
          <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="font-bold text-slate-900 dark:text-white block">Izin Simpan Pinjam</span>
            <span className="text-slate-500">Dinas Koperasi Kab. Tasikmalaya</span>
          </div>
          <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="font-bold text-slate-900 dark:text-white block">Sertifikat Organik</span>
            <span className="text-slate-500">Komoditas Beras Pandan Wangi</span>
          </div>
        </div>
      </section>

      {/* Alamat, Kontak & Maps Embed */}
      <section className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Alamat Kantor & Kontak
          </h2>
          <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#D62828] shrink-0 mt-0.5" />
              <span>
                Jl. Raya Karangnunggal No. 45, Desa Karangnunggal, Kecamatan Karangnunggal, Kabupaten Tasikmalaya, Jawa Barat 46186
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#2E7D32] shrink-0" />
              <span>Hotline WhatsApp: +62 812-3456-7890</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Email: kontak@koperasikarangnunggal.id</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-sky-500 shrink-0" />
              <span>Jam Buka: Senin - Sabtu (08.00 - 16.00 WIB)</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 h-64 bg-slate-100 dark:bg-slate-800 relative">
          {/* Mock Interactive Map for Karangnunggal */}
          <iframe
            title="Google Maps Karangnunggal Tasikmalaya"
            src="https://maps.google.com/maps?q=Karangnunggal,%20Tasikmalaya,%20Jawa%20Barat&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
};

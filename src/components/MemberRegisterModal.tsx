import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, UserPlus, CheckCircle, ShieldCheck } from 'lucide-react';

export const MemberRegisterModal: React.FC = () => {
  const { isRegisterMemberOpen, setIsRegisterMemberOpen, addMember } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    nik: '',
    rtRw: 'RT 01 / RW 01 Dusun Karanganyar',
    phone: ''
  });

  const [success, setSuccess] = useState(false);

  if (!isRegisterMemberOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.nik && formData.phone) {
      addMember({
        name: formData.name,
        nik: formData.nik,
        rtRw: formData.rtRw,
        phone: formData.phone,
        status: 'Proses'
      });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setIsRegisterMemberOpen(false);
        setFormData({ name: '', nik: '', rtRw: 'RT 01 / RW 01 Dusun Karanganyar', phone: '' });
      }, 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-[#2E7D32] to-[#1E5622] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <UserPlus className="w-5 h-5 text-emerald-200" />
            <div>
              <h3 className="font-bold text-sm">Formulir Pendaftaran Anggota Koperasi</h3>
              <p className="text-xs text-emerald-100">
                Koperasi Desa Merah Putih Karangnunggal
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsRegisterMemberOpen(false)}
            className="p-1 hover:bg-white/20 rounded-lg text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {success ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-300 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h4 className="font-bold text-lg text-slate-900 dark:text-white">
              Pendaftaran Berhasil Dikirim!
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">
              Pengajuan Anda telah tercatat dalam sistem portal Koperasi Desa Merah Putih Karangnunggal. Petugas Koperasi akan menghubungi nomor WhatsApp Anda.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-800 dark:text-emerald-300 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Dengan mendaftar, Anda berhak menikmati simpanan berhadiah, diskon khusus beras & pupuk, serta akses pinjaman modal usaha tani/UMKM.
              </span>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Nama Lengkap Sesuai KTP *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Contoh: Asep Supriatna"
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#2E7D32]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                NIK (16 Digit) *
              </label>
              <input
                type="text"
                required
                maxLength={16}
                value={formData.nik}
                onChange={(e) => setFormData({ ...formData, nik: e.target.value })}
                placeholder="320612xxxxxxxxxx"
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#2E7D32]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Alamat RT / RW & Dusun di Karangnunggal *
              </label>
              <input
                type="text"
                required
                value={formData.rtRw}
                onChange={(e) => setFormData({ ...formData, rtRw: e.target.value })}
                placeholder="RT 02 / RW 01 Dusun Karanganyar"
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#2E7D32]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Nomor WhatsApp Aktif *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="081234567890"
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#2E7D32]"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsRegisterMemberOpen(false)}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-lg hover:bg-slate-200"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#2E7D32] hover:bg-[#256629] text-white text-xs font-bold rounded-lg transition-colors shadow"
              >
                Kirim Pendaftaran
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

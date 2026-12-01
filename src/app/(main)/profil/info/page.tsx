'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export default function InformasiProfilPage() {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [profile, setProfile] = useState({
    nama: 'Wahyu Nugraha',
    telepon: '081325478965',
    nik: '',
    email: '',
    tanggalLahir: '',
    jenisKelamin: '',
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccessModal(true);
    setTimeout(() => {
      setShowSuccessModal(false);
      setIsEditing(false);
    }, 1500);
  };

  return (
    <div className="min-h-dvh md:min-h-[calc(100vh-64px)] bg-[#F7F7F7] flex flex-col">
      {/* Top Bar Putih */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
          <button
            type="button"
            onClick={() => (isEditing ? setIsEditing(false) : router.back())}
            className="p-1 -ml-1 text-gray-800 hover:opacity-75 cursor-pointer"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-[16px] font-bold text-gray-900">
            {isEditing ? 'Perbarui Profil' : 'Informasi Profil'}
          </h1>
        </div>
      </header>

      {/* Konten Utama (Pas di layar tanpa scroll berlebih) */}
      <div className="flex-1 max-w-3xl w-full mx-auto px-4 md:px-6 py-4 flex flex-col justify-between">
        {!isEditing ? (
          /* MODE 1: INFORMASI PROFIL (READ-ONLY) */
          <>
            <div className="space-y-2.5">
              <div className="bg-white rounded-xl px-4 py-2.5 border border-gray-100 shadow-2xs">
                <p className="text-[11px] text-gray-400">
                  Nama Lengkap Sesuai e-KTP
                </p>
                <p className="text-[13.5px] font-medium text-gray-900 mt-0.5">
                  {profile.nama || '-'}
                </p>
              </div>

              <div className="bg-white rounded-xl px-4 py-2.5 border border-gray-100 shadow-2xs">
                <p className="text-[11px] text-gray-400">NIK e-KTP</p>
                <p className="text-[13.5px] font-medium text-gray-900 mt-0.5">
                  {profile.nik || '-'}
                </p>
              </div>

              <div className="bg-white rounded-xl px-4 py-2.5 border border-gray-100 shadow-2xs">
                <p className="text-[11px] text-gray-400">Email</p>
                <p className="text-[13.5px] font-medium text-gray-900 mt-0.5">
                  {profile.email || '-'}
                </p>
              </div>

              <div className="bg-white rounded-xl px-4 py-2.5 border border-gray-100 shadow-2xs">
                <p className="text-[11px] text-gray-400">Tanggal Lahir</p>
                <p className="text-[13.5px] font-medium text-gray-900 mt-0.5">
                  {profile.tanggalLahir || '-'}
                </p>
              </div>

              <div className="bg-white rounded-xl px-4 py-2.5 border border-gray-100 shadow-2xs">
                <p className="text-[11px] text-gray-400">Jenis Kelamin</p>
                <p className="text-[13.5px] font-medium text-gray-900 mt-0.5">
                  {profile.jenisKelamin || '-'}
                </p>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="w-full bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14px] h-[46px] rounded-xl shadow-xs transition cursor-pointer"
              >
                Perbarui Profil
              </button>
            </div>
          </>
        ) : (
          /* MODE 2: FORM PERBARUI PROFIL */
          <form
            onSubmit={handleSave}
            className="flex-1 flex flex-col justify-between"
          >
            <div className="space-y-2.5">
              <div className="bg-white rounded-xl px-4 py-2 border border-gray-200">
                <label className="block text-[11px] text-gray-400">
                  Nama Lengkap Sesuai e-KTP
                </label>
                <input
                  type="text"
                  value={profile.nama}
                  onChange={(e) =>
                    setProfile({ ...profile, nama: e.target.value })
                  }
                  required
                  className="w-full text-[13.5px] font-medium text-gray-900 mt-0.5 focus:outline-none"
                />
              </div>

              <div className="bg-white rounded-xl px-4 py-2 border border-gray-200">
                <label className="block text-[11px] text-gray-400">
                  Nomor Telepon
                </label>
                <input
                  type="tel"
                  value={profile.telepon}
                  onChange={(e) =>
                    setProfile({ ...profile, telepon: e.target.value })
                  }
                  required
                  className="w-full text-[13.5px] font-medium text-gray-900 mt-0.5 focus:outline-none"
                />
              </div>

              <div className="bg-white rounded-xl px-4 py-2.5 border border-gray-200">
                {profile.nik && (
                  <label className="block text-[11px] text-gray-400 mb-0.5">
                    NIK e-KTP
                  </label>
                )}
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={16}
                  placeholder="NIK e-KTP"
                  value={profile.nik}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      nik: e.target.value.replace(/\D/g, ''),
                    })
                  }
                  className="w-full text-[13.5px] font-medium text-gray-900 placeholder:text-gray-400 placeholder:font-normal focus:outline-none"
                />
              </div>

              <div className="bg-white rounded-xl px-4 py-2.5 border border-gray-200">
                {profile.email && (
                  <label className="block text-[11px] text-gray-400 mb-0.5">
                    Email
                  </label>
                )}
                <input
                  type="email"
                  placeholder="Email"
                  value={profile.email}
                  onChange={(e) =>
                    setProfile({ ...profile, email: e.target.value })
                  }
                  className="w-full text-[13.5px] font-medium text-gray-900 placeholder:text-gray-400 placeholder:font-normal focus:outline-none"
                />
              </div>

              <div className="bg-white rounded-xl px-4 py-2.5 border border-gray-200">
                {profile.tanggalLahir && (
                  <label className="block text-[11px] text-gray-400 mb-0.5">
                    Tanggal Lahir
                  </label>
                )}
                <input
                  type="text"
                  onFocus={(e) => (e.target.type = 'date')}
                  onBlur={(e) => {
                    if (!e.target.value) e.target.type = 'text';
                  }}
                  placeholder="Tanggal Lahir"
                  value={profile.tanggalLahir}
                  onChange={(e) =>
                    setProfile({ ...profile, tanggalLahir: e.target.value })
                  }
                  className="w-full text-[13.5px] font-medium text-gray-900 placeholder:text-gray-400 placeholder:font-normal focus:outline-none"
                />
              </div>

              <div className="bg-white rounded-xl px-4 py-2.5 border border-gray-200">
                {profile.jenisKelamin && (
                  <label className="block text-[11px] text-gray-400 mb-0.5">
                    Jenis Kelamin
                  </label>
                )}
                <select
                  value={profile.jenisKelamin}
                  onChange={(e) =>
                    setProfile({ ...profile, jenisKelamin: e.target.value })
                  }
                  className={`w-full text-[13.5px] bg-transparent focus:outline-none ${
                    profile.jenisKelamin
                      ? 'font-medium text-gray-900'
                      : 'text-gray-400'
                  }`}
                >
                  <option value="">Jenis Kelamin</option>
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14px] h-[46px] rounded-xl shadow-xs transition cursor-pointer"
              >
                Simpan
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Modal Sukses dengan Aset notif-success.svg */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-5">
          <div className="w-full max-w-[310px] bg-white rounded-2xl py-9 px-6 flex flex-col items-center text-center shadow-xl">
            <img
              src="/images/notif-success.svg"
              alt="Profil Berhasil Diperbarui"
              className="w-[76px] h-[76px] object-contain mb-4"
            />
            <p className="text-[14.5px] font-semibold text-gray-900">
              Profil Berhasil Diperbarui
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
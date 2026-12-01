'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/');
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-10"
      style={{
        background:
          'linear-gradient(180deg, #830958 0%, #9E0E5B 55%, #B01260 100%)',
      }}
    >
      <div className="w-full max-w-[380px] flex flex-col items-center">
        {/* Header Teks di Atas Logo */}
        <div className="text-center text-white mb-16 px-2">
          <h1 className="text-[20px] font-bold tracking-tight mb-2">
            Proteksi Online
          </h1>
          <p className="text-[12.5px] text-white/95 leading-[1.45] font-normal">
            Lagi cari asuransi yang aman dan terjangkau?
            <br />
            cari dan bandingkan di sini!
          </p>
        </div>

        {/* Card Form Ungu Muda Mengambang */}
        <div className="w-full bg-[#C47BA3]/95 rounded-[20px] px-5 pt-14 pb-9 relative shadow-lg">
          {/* Logo Perisai asli menumpuk di garis atas card */}
          <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-[92px] h-[92px] flex items-center justify-center">
            <img
              src="/images/logo.svg"
              alt="Logo Proteksi Online"
              className="w-full h-full object-contain drop-shadow-sm"
            />
          </div>

          <div className="text-center text-white mb-7">
            <h2 className="text-[18px] font-semibold">Selamat Datang</h2>
            <p className="text-[12px] text-white/95 mt-1">
              Masuk dan jelajahi produk asuransi SignalProtect.id
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Input 1: Nomor Telepon */}
            <div className="bg-white rounded-[10px] px-4 h-[52px] flex items-center shadow-xs">
              <input
                type="tel"
                placeholder="Nomor Telepon"
                required
                className="w-full text-gray-900 placeholder:text-gray-400 text-[13.5px] focus:outline-none"
              />
            </div>

            {/* Input 2: Kata Sandi */}
            <div className="bg-white rounded-[10px] px-4 h-[52px] flex items-center justify-between shadow-xs">
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="Kata Sandi"
                required
                className="w-full text-gray-900 placeholder:text-gray-400 text-[13.5px] focus:outline-none pr-2"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="text-gray-800 hover:text-black focus:outline-none cursor-pointer"
              >
                {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Link Lupa Kata Sandi? */}
            <div className="flex justify-end pt-0.5 pb-2">
              <Link
                href="/forgot-password"
                className="text-[12px] text-white hover:underline font-normal transition"
              >
                Lupa Kata Sandi?
              </Link>
            </div>

            {/* Tombol Masuk */}
            <button
              type="submit"
              className="w-full bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14px] h-[50px] rounded-[10px] shadow-sm transition active:scale-[0.99] cursor-pointer"
            >
              Masuk
            </button>
          </form>
        </div>

        {/* Pemisah "atau" */}
        <p className="text-[12.5px] text-white my-5">atau</p>

        {/* Tombol Masuk dengan Akun Signal */}
        <button
          type="button"
          onClick={() => router.push('/')}
          className="w-full bg-[#C47BA3]/95 hover:bg-[#be6d9b] text-white font-normal text-[13.5px] h-[52px] px-6 rounded-full flex items-center justify-center gap-3 shadow-sm transition active:scale-[0.99] cursor-pointer"
        >
          <img
            src="/images/signal.svg"
            alt="Logo Signal"
            className="w-10 h-7 object-contain"
          />
          <span>Masuk dengan Akun Signal</span>
        </button>

        {/* Teks Daftar Disini di Paling Bawah */}
        <p className="text-center text-[12.5px] text-white mt-7 flex items-center justify-center gap-1.5">
          <span>Belum punya akun ?</span>
          <Link
            href="/register"
            className="text-[#F5A623] font-semibold hover:underline"
          >
            Daftar Disini
          </Link>
        </p>
      </div>
    </div>
  );
}
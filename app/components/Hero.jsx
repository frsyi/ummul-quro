"use client";
import { Clock } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center px-6 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/image.png"
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10 max-w-3xl text-white">
        <div className="mb-6 inline-block px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-[#D4AF37]/40">
          <span className="text-sm tracking-wide text-[#D4AF37] font-medium">
            Lembaga Dakwah • Pendidikan • Sosial
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
          Membangun Generasi
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-200">
            Qurani & Berakhlak
          </span>
        </h1>

        <p className="text-gray-100 text-base sm:text-lg mb-8 leading-relaxed">
          Yayasan Ummul Quro Al Islamy Grobogan berkomitmen dalam
          <strong> dakwah, pendidikan</strong>, dan
          <strong> pelayanan sosial masyarakat</strong> untuk menciptakan
          generasi Islami yang unggul.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#about"
            className="px-8 py-3 border-2 border-white rounded-lg font-semibold hover:bg-white hover:text-[#107082] transition-all duration-300"
          >
            Pelajari Lebih Lanjut
          </a>
        </div>
      </div>
    </section>
  );
}

"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-[#107082] text-white shadow-lg z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide">Yayasan Ummul Quro</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 font-medium">
          <a href="#about" className="hover:text-gray-200 transition">
            About
          </a>
          <a href="#visi" className="hover:text-gray-200 transition">
            Visi Misi
          </a>
          <a href="#dakwah" className="hover:text-gray-200 transition">
            Dakwah
          </a>
          <a href="#sosial" className="hover:text-gray-200 transition">
            Sosial
          </a>
          <a href="#pendidikan" className="hover:text-gray-200 transition">
            Pendidikan
          </a>
        </div>

        {/* Mobile Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0d5c6b] px-6 pb-6 space-y-4 font-medium">
          <a href="#about" className="block hover:text-gray-200">
            About
          </a>
          <a href="#visi" className="block hover:text-gray-200">
            Visi Misi
          </a>
          <a href="#dakwah" className="block hover:text-gray-200">
            Dakwah
          </a>
          <a href="#sosial" className="block hover:text-gray-200">
            Sosial
          </a>
          <a href="#pendidikan" className="block hover:text-gray-200">
            Pendidikan
          </a>
        </div>
      )}
    </nav>
  );
}

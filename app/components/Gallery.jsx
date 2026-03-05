"use client";

export default function Gallery() {
  const images = [
    "/galeri-1.jpg",
    "/galeri-2.jpg",
    "/galeri-3.jpg",
    "/galeri-4.jpg",
    "/galeri-5.jpg",
    "/galeri-6.jpg",
    "/galeri-7.jpg",
    "/galeri-8.jpg",
  ];

  return (
    <section id="galeri" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#107082] inline-block relative">
            Galeri Kegiatan
            <span className="block w-24 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full"></span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Dokumentasi kegiatan pendidikan, dakwah, dan sosial Yayasan Ummul
            Quro.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((src, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-md"
            >
              <img
                src={src}
                alt={`Gallery ${index + 1}`}
                className="w-full h-60 object-cover transform group-hover:scale-110 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#107082]/80 via-[#107082]/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

              {/* Text overlay */}
              <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition duration-500">
                <p className="text-sm font-semibold">Dokumentasi Kegiatan</p>
                <div className="w-8 h-1 bg-[#D4AF37] mt-1 rounded-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

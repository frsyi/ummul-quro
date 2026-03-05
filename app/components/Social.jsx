import { Heart } from "lucide-react";

export default function Social() {
  const programs = [
    "Santunan Anak Yatim",
    "Bakti Sosial",
    "Jumat Berkah",
    "Khitan Massal",
    "Donor Darah",
    "Tebar Mushaf",
    "Pipanisasi",
    "Pasar Sedang Murah",
    "Pasar Sembako",
    "Bantuan Air Bersih",
    "Tebar Sayur Gratis",
    "Wakaf Sumur Bor",
  ];

  return (
    <section
      id="sosial"
      className="py-24 px-6 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#107082] inline-block relative">
            Kegiatan Dakwah Sosial
            <span className="block w-24 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full"></span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Program kepedulian sosial untuk memberikan manfaat nyata bagi
            masyarakat dan mempererat ukhuwah Islamiyah.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {programs.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white p-6 rounded-2xl border border-gray-100 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Accent Border Top */}
              <div className="absolute top-0 left-0 w-full h-1 bg-[#D4AF37] rounded-t-2xl"></div>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-[#107082]/10 rounded-lg">
                  <Heart
                    size={18}
                    className="text-[#D4AF37] group-hover:text-[#107082] transition"
                  />
                </div>
                <h3 className="text-base font-semibold text-[#107082] group-hover:text-[#0d5c6b] transition">
                  {item}
                </h3>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed">
                Wujud kepedulian sosial terhadap masyarakat sekitar melalui
                kegiatan yang bermanfaat dan penuh keberkahan.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { GraduationCap } from "lucide-react";

export default function Education() {
  const programs = [
    {
      title: "PAUD",
      desc: "Pendidikan anak usia dini berbasis nilai Islam untuk membentuk karakter dan akhlak sejak awal.",
    },
    {
      title: "TK & KB",
      desc: "Membina tumbuh kembang anak dengan kurikulum Islami dan pembelajaran aktif yang menyenangkan.",
    },
    {
      title: "MI Tahfidzul Qur'an",
      desc: "Pendidikan dasar terpadu dengan program tahfidz dan penguatan akidah Ahlussunnah wal Jamaah.",
    },
  ];

  return (
    <section
      id="pendidikan"
      className="py-24 px-6 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#107082] inline-block relative">
            Program Pendidikan
            <span className="block w-24 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full"></span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Membina generasi Islami melalui pendidikan yang berlandaskan
            Al-Qur’an dan As-Sunnah dengan kualitas akademik unggulan.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {programs.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white p-8 rounded-3xl shadow-md border border-gray-100 hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-[#D4AF37] rounded-t-3xl"></div>

              <div className="mb-6 flex items-center justify-center">
                <div className="p-4 bg-[#107082]/10 rounded-2xl">
                  <GraduationCap
                    size={32}
                    className="text-[#107082] group-hover:text-[#D4AF37] transition"
                  />
                </div>
              </div>

              <h3 className="text-xl font-semibold text-[#107082] text-center mb-4 group-hover:text-[#0d5c6b] transition">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm text-center leading-relaxed">
                {item.desc}
              </p>

              <div className="mt-6 w-10 h-1 bg-[#D4AF37] mx-auto rounded-full opacity-70 group-hover:w-16 transition-all duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

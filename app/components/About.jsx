export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold text-[#107082] inline-block relative">
            Tentang Yayasan
            <span className="block w-24 h-1 bg-[#D4AF37] mt-4 rounded-full"></span>
          </h2>

          <p className="text-gray-600 leading-relaxed mt-8 text-base">
            Yayasan Ummul Quro Grobogan lahir dari cita-cita luhur Ustadz Joko
            Sukirno, S.H.I. untuk menyebarkan cahaya Islam yang murni di tanah
            kelahirannya. Berdiri sejak 29 November 2011, beliau memulai langkah
            dakwah dengan penuh kesabaran dan keistiqamahan.
          </p>

          <p className="text-gray-600 leading-relaxed mt-4 text-base">
            Fokus utama yayasan adalah membenahi akidah dan memberikan pemahaman
            agama yang lurus agar masyarakat dapat menjalankan ibadah sesuai
            tuntunan Al-Qur’an dan As-Sunnah.
          </p>

          {/* <div className="mt-8 w-16 h-1 bg-[#D4AF37] rounded-full"></div> */}
        </div>

        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#D4AF37] to-[#c9a227] rounded-3xl blur opacity-20"></div>

          <div className="relative bg-gradient-to-br from-[#107082] to-[#0d5c6b] text-white p-10 rounded-3xl shadow-2xl">
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3">
              <span className="w-3 h-3 bg-[#D4AF37] rounded-full"></span>
              Tujuan Kami
            </h3>

            <p className="text-gray-100 leading-relaxed text-sm">
              Kami berkomitmen memberikan bantuan bagi mereka yang membutuhkan
              dalam bidang pendidikan, kesehatan, dan sosial. Yayasan ini juga
              menjadi wadah untuk mengelola dan mengembangkan kegiatan dakwah,
              tarbiyah, serta aktivitas sosial lainnya yang dijalankan sesuai
              tuntunan Al-Qur’an dan Sunnah.
            </p>

            <div className="mt-8 w-20 h-1 bg-[#D4AF37] rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

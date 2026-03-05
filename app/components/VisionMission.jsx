export default function VisionMission() {
  return (
    <section id="visi" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#107082] inline-block relative">
            Visi & Misi
            <span className="block h-1 w-24 bg-[#D4AF37] mx-auto mt-4 rounded-full"></span>
          </h2>
        </div>

        {/* Visi Card Highlight */}
        <div className="bg-gradient-to-br from-[#107082] to-[#0d5c6b] text-white p-10 rounded-3xl shadow-xl mb-16">
          <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <span className="w-3 h-3 bg-[#D4AF37] rounded-full"></span>
            Visi
          </h3>
          <p className="leading-relaxed text-gray-100">
            Menjadi Lembaga Dakwah Pendidikan dan Sosial Islam yang berkualitas
            dalam membumikan paham Ahlussunnah Wal Jamaah berdasarkan Al-Qur’an
            dan As-Sunnah yang shahih dengan pemahaman serta pengamalan para
            sahabat radiallahu’anhum.
          </p>
        </div>

        {/* Misi Grid */}
        <div>
          <h3 className="text-2xl font-semibold text-[#107082] text-center mb-10">
            Misi Kami
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              "Menyebarkan dakwah Islamiyah melalui tashfiyah (pemurnian ajaran Islam) dan Tarbiyah (Pembinaan berkesinambungan). yang bermanhaj Ahlussunnah wal jamaah dalam berakidah, berakhlak, bermuamalah dan berdakwah",
              "Membentuk generasi muslim yang bekualitas, cerdas, mandiri serta bertanggungjawab, sebagai peran aktif dalam mewujudkan Negara Kesatuan Republik Indonesia",
              "Menyerukan pembinaan dan pendidikan kepada kaum muslimin untuk menghidupkan ilmu dan amal di atas manhaj Ahlussunah Wal Jama’ah",
              "Menyelenggarakan pendidikan Islam baik formal mau non formal,kajian Islam, seminar, pelatihan dan Membangun komunikasi dan kerjasama dalam kebaikan dan ketaqwaan dengan institusi dan orgoanisasi lainnya",
              "Menyelenggarakan program penyebaran dakwah dan kajian Islam melalui media massa, media elektronika, internet, radio dakwah atau fasilitas lainnya yang tidak bertentangan dengan hukum",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-2xl shadow-md hover:shadow-lg transition"
              >
                <div className="flex items-start gap-3">
                  <span className="text-[#D4AF37] font-bold text-xl">
                    0{index + 1}
                  </span>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {item}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

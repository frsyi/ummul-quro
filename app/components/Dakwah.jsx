export default function ProgramSection() {
  return (
    <section className="relative py-24 text-white">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/image.png"
          alt="Program Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#107082]/90"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold">PROGRAM DAKWAH</h2>
          <div className="w-32 h-1 bg-[#D4AF37] mt-4 rounded-full"></div>
        </div>

        {/* 3 Column Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {/* Pendidikan */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-[#D4AF37]">
              Program Pendidikan
            </h3>
            <p className="text-sm leading-relaxed text-gray-200">
              Menyelenggarakan PAUD, KB dan MI Tahfidzul Qur’an untuk membina
              tumbuh kembang anak di atas landasan akidah yang lurus. Program
              ini bertujuan membentuk karakter generasi yang mencintai
              Al-Qur’an, berakhlak mulia serta siap menyongsong masa depan.
            </p>
          </div>

          {/* Sosial */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-[#D4AF37]">
              Program Sosial
            </h3>
            <p className="text-sm leading-relaxed text-gray-200">
              Program sosial bertujuan menebar kemaslahatan melalui teladan dan
              kepedulian nyata. Meliputi santunan, bantuan ekonomi masyarakat,
              serta mempererat ukhuwah Islamiyah.
            </p>
          </div>

          {/* Dakwah */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-[#D4AF37]">
              Program Dakwah
            </h3>
            <p className="text-sm leading-relaxed text-gray-200">
              Menyelenggarakan kajian rutin dan kajian ilmiah sebagai sarana
              dakwah dalam menyebarkan aqidah sunnah yang murni sesuai ajaran
              Rasulullah Shallallahu ‘Alaihi Wasallam.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

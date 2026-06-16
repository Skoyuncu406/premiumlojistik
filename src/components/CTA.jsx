import Link from "next/link";

export default function CTA() {
  return (
    <section className="relative min-h-[550px] overflow-hidden">
      {/* Arka Plan Görseli */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/cta-bg.jpg')",
        }}
      />

      {/* Koyu Overlay */}
      <div className="absolute inset-0 z-10 bg-[#061A33]/80" />

      {/* Altın Işık Efekti */}
      <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_top_right,rgba(214,168,95,0.18),transparent_35%)]" />

      {/* İçerik */}
      <div className="container-custom relative z-20 flex min-h-[550px] flex-col items-center justify-center text-center">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-[#D6A85F]">
          Ücretsiz Ekspertiz
        </p>

        <h2 className="font-premium max-w-4xl text-5xl font-semibold text-white md:text-7xl">
          Taşınma Sürecinizi
          <br />
          Profesyonel Ellere Bırakın.
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
          Uzman ekibimiz taşınma sürecinizi planlasın,
          siz sadece yeni yaşam alanınıza odaklanın.
        </p>

        <Link
          href="/iletisim"
          className="mt-10 inline-flex items-center justify-center rounded-full bg-[#D6A85F] px-10 py-5 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#061A33]"
        >
          Teklif Al
        </Link>
      </div>
    </section>
  );
}
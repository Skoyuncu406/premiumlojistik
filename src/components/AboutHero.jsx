export default function AboutHero() {
  return (
    <section className="relative min-h-[75vh] overflow-hidden">
      {/* Arka Plan Görseli */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/hakkimizda.jpg')",
        }}
      />

      {/* Koyu Overlay */}
      <div className="absolute inset-0 bg-[#061A33]/75" />

      {/* Premium Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#061A33] via-[#061A33]/70 to-transparent" />

      {/* İçerik */}
      <div className="container-custom relative z-10 flex min-h-[75vh] items-center pt-24">
        <div className="max-w-3xl">
          <p className="mb-5 border-l border-[#D6A85F] pl-5 text-xs font-bold uppercase tracking-[0.35em] text-[#D6A85F]">
            Kurumsal Taşımacılık
          </p>

          <h1 className="font-premium text-6xl font-semibold leading-none text-white md:text-8xl">
            Hakkımızda
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/75">
            Ankara evden eve nakliyat hizmetlerinde güvenilir, hızlı ve
            profesyonel çözümler sunan Yaşam Nakliyat, yılların tecrübesiyle
            müşterilerine kaliteli taşımacılık hizmeti vermektedir.
          </p>
        </div>
      </div>
    </section>
  );
}
import Link from "next/link";
import { ArrowRight, ShieldCheck, Truck, Clock } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#061A33]">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100"
        style={{
          backgroundImage: "url('/hero-logistics.jpg')",
        }}
      />

      <div className="absolute inset-0 bg-[#061A33]/65" />

      <div className="container-custom relative z-10 flex min-h-screen items-center pt-32">
        <div className="max-w-3xl">
          <p className="mb-6 border-l border-[#D6A85F] pl-5 text-xs font-bold uppercase tracking-[0.35em] text-[#D6A85F]">
            Güvenli Taşımacılık
          </p>

          <h1 className="font-premium text-6xl font-semibold leading-[0.95] text-white md:text-8xl">
            Profesyonel
            <span className="block text-[#D6A85F]">Nakliyat</span>
            Çözümleri
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
            Evden eve, şehir içi ve şehirler arası taşımacılıkta eşyalarınızı
            güvenle taşıyan kurumsal ve premium hizmet anlayışı.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/hizmetler"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#D6A85F] px-8 py-4 text-sm font-bold text-white transition duration-300 hover:bg-white hover:text-[#0B2E59]"
            >
              Hizmetleri İncele
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/iletisim"
              className="inline-flex items-center justify-center rounded-full border border-white/35 px-8 py-4 text-sm font-bold text-white transition duration-300 hover:bg-white hover:text-[#0B2E59]"
            >
              Teklif Al
            </Link>
          </div>

          <div className="mt-14 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { icon: ShieldCheck, text: "Sigortalı Taşıma" },
              { icon: Truck, text: "Modern Araç Filosu" },
              { icon: Clock, text: "Zamanında Teslimat" },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.text}
                  className="border border-white/15 bg-white/10 p-5 backdrop-blur-md"
                >
                  <Icon className="mb-4 text-[#D6A85F]" size={25} />
                  <p className="text-sm font-semibold text-white">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
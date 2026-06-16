import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#061A33] text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/hero-logistics.jpg')",
        }}
      />

      <div className="absolute inset-0 bg-[#061A33]/85" />

      <div className="container-custom relative z-10 flex min-h-screen items-center justify-center pt-24 text-center">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.45em] text-[#D6A85F]">
            Sayfa Bulunamadı
          </p>

          <h1 className="font-premium text-8xl font-semibold md:text-9xl">
            404
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/70">
            Aradığınız sayfa taşınmış, kaldırılmış ya da geçici olarak
            kullanılamıyor olabilir.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#D6A85F] px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#061A33]"
            >
              <Home size={18} />
              Ana Sayfaya Dön
            </Link>

            <Link
              href="/iletisim"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/25 px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#061A33]"
            >
              <ArrowLeft size={18} />
              Teklif Al
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
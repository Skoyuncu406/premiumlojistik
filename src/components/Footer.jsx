import Link from "next/link";
import {
  Clock,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
} from "lucide-react";

const services = [
  "Evden Eve Nakliyat",
  "Şehirler Arası Nakliyat",
  "Ofis Taşımacılığı",
  "Asansörlü Nakliyat",
  "Eşya Depolama",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/footer-bg.jpg')",
        }}
      />

      <div className="absolute inset-0 bg-[#061A33]/92" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,168,95,0.15),transparent_35%)]" />

      <div className="container-custom relative z-10 py-20">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <h3 className="font-premium text-5xl font-semibold">
              Yaşam
              <span className="ml-2 text-[#D6A85F]">
                Nakliyat
              </span>
            </h3>

            <p className="mt-6 max-w-md text-sm leading-8 text-white/65">
              Taşınma sürecinizi güvenli, planlı ve profesyonel bir
              deneyime dönüştüren premium nakliyat çözümleri.
            </p>

            <Link
              href="/iletisim"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#D6A85F] transition hover:text-white"
            >
              Teklif Al
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.35em] text-[#D6A85F]">
              Menü
            </h4>

            <div className="flex flex-col gap-4 text-sm text-white/65">
              <Link href="/" className="transition hover:text-white">
                Anasayfa
              </Link>

              <Link
                href="/hakkimizda"
                className="transition hover:text-white"
              >
                Hakkımızda
              </Link>

              <Link
                href="/hizmetler"
                className="transition hover:text-white"
              >
                Hizmetler
              </Link>

              <Link
                href="/iletisim"
                className="transition hover:text-white"
              >
                İletişim
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.35em] text-[#D6A85F]">
              Hizmetler
            </h4>

            <div className="flex flex-col gap-4 text-sm text-white/65">
              {services.map((service) => (
                <Link
                  key={service}
                  href="/hizmetler"
                  className="transition hover:text-white"
                >
                  {service}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.35em] text-[#D6A85F]">
              İletişim
            </h4>

            <div className="space-y-5 text-sm text-white/65">
              <div className="flex gap-3">
                <Phone
                  size={18}
                  className="mt-1 text-[#D6A85F]"
                />

                <span>+90 500 000 00 00</span>
              </div>

              <div className="flex gap-3">
                <Mail
                  size={18}
                  className="mt-1 text-[#D6A85F]"
                />

                <span>info@yasamnakliyat.com</span>
              </div>

              <div className="flex gap-3">
                <MapPin
                  size={18}
                  className="mt-1 text-[#D6A85F]"
                />

                <span>
                  Ankara / Türkiye
                </span>
              </div>

              <div className="flex gap-3">
                <Clock
                  size={18}
                  className="mt-1 text-[#D6A85F]"
                />

                <span>
                  Haftanın 7 Günü Hizmet
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-3 text-sm text-white/40 md:flex-row md:items-center md:justify-between">
            <p>
              © 2026 Yaşam Nakliyat. Tüm hakları saklıdır.
            </p>

            <p>
              Premium Taşımacılık Deneyimi
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
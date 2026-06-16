import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Home,
  PackageCheck,
  Truck,
  Warehouse,
  Boxes,
} from "lucide-react";

const services = [
  {
    title: "Evden Eve Nakliyat",
    desc: "Eşyalarınız profesyonel ekip tarafından güvenle paketlenir ve yeni adresinize sorunsuz taşınır.",
    icon: Home,
  },
  {
    title: "Şehirler Arası Nakliyat",
    desc: "Türkiye geneline planlı, güvenli ve zamanında teslimat anlayışıyla taşımacılık hizmeti.",
    icon: Truck,
  },
  {
    title: "Ofis Taşımacılığı",
    desc: "İş akışınızı aksatmadan, ofis ekipmanlarınızı düzenli ve güvenli şekilde taşıyoruz.",
    icon: Building2,
  },
  {
    title: "Asansörlü Nakliyat",
    desc: "Yüksek katlı yapılarda hızlı, güvenli ve minimum riskle profesyonel taşıma çözümü.",
    icon: PackageCheck,
  },
  {
    title: "Eşya Depolama",
    desc: "Kısa veya uzun vadeli ihtiyaçlarınız için güvenli, temiz ve kontrollü depolama alanları.",
    icon: Warehouse,
  },
  {
    title: "Parça Eşya Taşıma",
    desc: "Az hacimli eşyalarınız için ekonomik, pratik ve güvenilir taşıma hizmeti.",
    icon: Boxes,
  },
];

export default function Services() {
  return (
    <section className="page-soft-bg py-24 md:py-32">
      <div className="container-custom">
        <div className="mb-16 max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-[#D6A85F]">
            Hizmetlerimiz
          </p>

          <h2 className="font-premium text-5xl font-semibold leading-tight text-[#0B2E59] md:text-7xl">
            Taşımacılığın Her Aşamasında Güven.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
            Sadece eşya taşımıyoruz; planlama, paketleme, güvenlik ve teslimat
            sürecini uçtan uca profesyonel şekilde yönetiyoruz.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                href="/hizmetler"
                key={service.title}
                className="group premium-card relative overflow-hidden p-8"
              >
                <div className="absolute right-6 top-6 text-slate-200 transition duration-300 group-hover:text-[#D6A85F]">
                  <ArrowUpRight size={24} />
                </div>

                <div className="mb-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#0B2E59] text-white transition duration-300 group-hover:bg-[#D6A85F]">
                  <Icon size={25} />
                </div>

                <h3 className="font-premium text-3xl font-semibold text-[#0B2E59]">
                  {service.title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-slate-600">
                  {service.desc}
                </p>

                <span className="mt-8 inline-flex text-xs font-bold uppercase tracking-[0.22em] text-[#D6A85F]">
                  Detayları İncele
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
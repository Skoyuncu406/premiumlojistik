import {
  Boxes,
  Building2,
  CheckCircle2,
  Home,
  PackageCheck,
  Truck,
  Warehouse,
} from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Evden Eve Nakliyat",
    desc: "Ankara evden eve nakliyat hizmetimizle eşyalarınızı güvenli paketleme, planlı taşıma ve zamanında teslimat anlayışıyla yeni adresinize ulaştırıyoruz.",
    items: ["Profesyonel paketleme", "Güvenli taşıma", "Planlı teslimat"],
  },
  {
    icon: Truck,
    title: "Şehirler Arası Nakliyat",
    desc: "Türkiye’nin farklı şehirlerine yapılacak taşımalarınızda rota planlaması, araç seçimi ve teslimat sürecini profesyonelce yönetiyoruz.",
    items: ["Türkiye geneli hizmet", "Rota planlama", "Zamanında teslimat"],
  },
  {
    icon: PackageCheck,
    title: "Asansörlü Nakliyat",
    desc: "Yüksek katlı binalarda eşyalarınızı daha hızlı ve güvenli taşımak için modern asansörlü nakliyat çözümleri sunuyoruz.",
    items: ["Yüksek kat avantajı", "Minimum risk", "Hızlı taşıma"],
  },
  {
    icon: Building2,
    title: "Ofis Taşımacılığı",
    desc: "Ofis mobilyaları, elektronik ekipmanlar ve kurumsal eşyalarınızı iş akışınızı aksatmadan yeni adresinize taşıyoruz.",
    items: ["Kurumsal planlama", "Ekipman güvenliği", "Hızlı kurulum"],
  },
  {
    icon: Warehouse,
    title: "Eşya Depolama",
    desc: "Kısa veya uzun süreli depolama ihtiyaçlarınız için temiz, kontrollü ve güvenli depolama çözümleri sağlıyoruz.",
    items: ["Güvenli alan", "Temiz depolama", "Esnek süre"],
  },
  {
    icon: Boxes,
    title: "Parça Eşya Taşıma",
    desc: "Az sayıdaki eşyanız için ekonomik, pratik ve güvenilir parça eşya taşıma hizmeti sunuyoruz.",
    items: ["Ekonomik çözüm", "Hızlı planlama", "Güvenli teslimat"],
  },
];

export default function ServicesDetail() {
  return (
    <section className="page-soft-bg py-24 md:py-32">
      <div className="container-custom">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-[#D6A85F]">
            Çözümlerimiz
          </p>

          <h2 className="font-premium text-5xl font-semibold leading-tight text-[#0B2E59] md:text-7xl">
            İhtiyacınıza Uygun Nakliyat Hizmeti.
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600">
            Her taşınma süreci farklıdır. Bu yüzden hizmetlerimizi planlı,
            güvenli ve ihtiyaca özel şekilde sunuyoruz.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="premium-card group overflow-hidden p-8 md:p-10"
              >
                <div className="mb-8 flex items-center justify-between gap-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0B2E59] text-white transition duration-300 group-hover:bg-[#D6A85F]">
                    <Icon size={28} />
                  </div>

                  <span className="h-px flex-1 bg-slate-200 transition duration-300 group-hover:bg-[#D6A85F]" />
                </div>

                <h3 className="font-premium text-4xl font-semibold text-[#0B2E59]">
                  {service.title}
                </h3>

                <p className="mt-5 text-sm leading-8 text-slate-600 md:text-base">
                  {service.desc}
                </p>

                <div className="mt-8 grid gap-3">
                  {service.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2 size={18} className="text-[#D6A85F]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
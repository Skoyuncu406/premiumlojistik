import { Award, Clock, ShieldCheck, Users } from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    title: "Güvenli Süreç",
    desc: "Eşyalarınız paketleme aşamasından teslimata kadar kontrollü şekilde taşınır.",
  },
  {
    icon: Users,
    title: "Profesyonel Ekip",
    desc: "Deneyimli taşıma ekibimiz, her projeyi planlı ve titiz şekilde yönetir.",
  },
  {
    icon: Clock,
    title: "Zamanında Teslimat",
    desc: "Taşıma süreci önceden planlanır ve söz verilen zamanda tamamlanır.",
  },
  {
    icon: Award,
    title: "Premium Hizmet",
    desc: "Standart nakliyat anlayışının ötesinde, kurumsal ve kaliteli hizmet sunarız.",
  },
];

export default function WhyUs() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="container-custom grid items-center gap-16 lg:grid-cols-2">
        <div className="relative overflow-hidden">
          <img
            src="/why-us.jpg"
            alt="Profesyonel nakliyat ekibi"
            className="h-[520px] w-full object-cover"
          />

          <div className="absolute inset-0 bg-[#061A33]/35" />

          <div className="absolute bottom-6 left-6 right-6 border border-white/20 bg-white/15 p-6 text-white backdrop-blur-xl">
            <p className="font-premium text-4xl font-semibold">Planlı</p>
            <p className="mt-2 text-sm leading-6 text-white/75">
              Her taşıma süreci, eşya analizi ve rota planlamasıyla başlar.
            </p>
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-[#D6A85F]">
            Neden Biz?
          </p>

          <h2 className="font-premium text-5xl font-semibold leading-tight text-[#0B2E59] md:text-7xl">
            Güven Veren, Sessiz ve Kaliteli Bir Taşıma Deneyimi.
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
            Taşınma sürecini karmaşık bir yük olmaktan çıkarıyor; planlı,
            güvenli ve profesyonel bir hizmet deneyimine dönüştürüyoruz.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:border-[#D6A85F] hover:bg-white hover:shadow-xl hover:shadow-slate-200/70"
                >
                  <Icon className="mb-5 text-[#D6A85F]" size={28} />

                  <h3 className="font-premium text-2xl font-semibold text-[#0B2E59]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.desc}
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
import { BadgeCheck, Clock, Users } from "lucide-react";

const sections = [
  {
    icon: BadgeCheck,
    title: "En İyi Ankara Evden Eve Nakliyat Hizmeti",
    text: [
      "En iyi Ankara evden eve nakliyat hizmetini almak için eğer en doğru adresi bulmak isterseniz, buldunuz bile. Şirketimiz senelerden beri sizlere en iyi hizmeti sunmak için çalışıyor.",
      "Verdiğimiz hizmetlerin kalitesini her geçen gün iyileştirmekteyiz. Hizmet verirken daha iyi olmak için bizlere vermiş olduğunuz geri bildirimleri dikkate alıyoruz.",
      "Asansörlü Ankara evden eve nakliyat gibi daha karmaşık görünen hizmetler de dahil olmak üzere, bütün hizmetlerde kolaylığı sağlıyoruz.",
    ],
  },
  {
    icon: Clock,
    title: "Ankara Evden Eve Nakliyatın En Hızlı Şekli",
    text: [
      "Hızlı Ankara evden eve nakliyat hizmeti alarak zaman tasarrufu yapmaya ne dersiniz? Zaman kazanmak için çok uzun zaman öncesinde taşınma planlaması yapmanız gerekmez.",
      "Artık işlerinizi yapmaya devam ederek ve sosyal hayatınızdan geri kalmak zorunda olmadan taşınmanın keyfini yaşayacaksınız.",
      "Bizimle taşının, sonradan taşınma işlerinizde pişmanlık duymayın.",
    ],
  },
  {
    icon: Users,
    title: "Uzman Ekip Üyeleriyle Çalışma Fırsatı",
    text: [
      "Yaşam Nakliyat, uzman ekip üyeleri ile sizlere hizmet vermekten gurur duyuyor. Bizim için şirket kalitesi demek, ekip üyelerinin sunduğu hizmet kalitesi demektir.",
      "Her bir üye yapmış olduğu işle ilgili özel hizmet sürecinden geçiyor. Gerekli eğitimleri alan kişiler bizimle çalışıyor.",
      "Bu nedenle Ankara evden eve nakliyat sektöründe güvenilir ve güçlü bir konuma ulaşmayı başardık.",
    ],
  },
];

export default function AboutContent() {
  return (
    <section className="page-soft-bg py-24 md:py-32">
      <div className="container-custom">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-[#D6A85F]">
            Yaşam Nakliyat
          </p>

          <h2 className="font-premium text-5xl font-semibold leading-tight text-[#0B2E59] md:text-7xl">
            Ankara’da Güvenilir Taşımacılık Deneyimi.
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600">
            Taşınma sürecini sizin için daha kolay, hızlı ve güvenli hale
            getiren kurumsal nakliyat çözümleri sunuyoruz.
          </p>
        </div>

        <div className="grid gap-8">
          {sections.map((section, index) => {
            const Icon = section.icon;

            return (
              <div
                key={section.title}
                className="premium-card grid gap-8 p-7 md:grid-cols-[220px_1fr] md:p-10"
              >
                <div>
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#0B2E59] text-white">
                    <Icon size={28} />
                  </div>

                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D6A85F]">
                    0{index + 1}
                  </span>
                </div>

                <div>
                  <h3 className="font-premium text-4xl font-semibold text-[#0B2E59]">
                    {section.title}
                  </h3>

                  <div className="mt-6 space-y-5 text-sm leading-8 text-slate-600 md:text-base">
                    {section.text.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
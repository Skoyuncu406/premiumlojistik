import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="page-soft-bg py-24 md:py-32">
      <div className="container-custom grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-[#D6A85F]">
            Bize Ulaşın
          </p>

          <h2 className="font-premium text-5xl font-semibold leading-tight text-[#0B2E59] md:text-7xl">
            Taşınma Planınızı Birlikte Oluşturalım.
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600">
            Telefon, WhatsApp veya iletişim formu üzerinden bize ulaşarak
            ücretsiz teklif talebinde bulunabilirsiniz.
          </p>

          <div className="mt-10 space-y-4">
            <a
              href="tel:+905000000000"
              className="flex items-center gap-4 border border-slate-200 bg-white p-5 transition hover:border-[#D6A85F]"
            >
              <Phone className="text-[#D6A85F]" />
              <span className="font-semibold text-[#0B2E59]">
                +90 500 000 00 00
              </span>
            </a>

            <a
              href="https://wa.me/905000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 border border-slate-200 bg-white p-5 transition hover:border-[#D6A85F]"
            >
              <MessageCircle className="text-[#D6A85F]" />
              <span className="font-semibold text-[#0B2E59]">
                WhatsApp ile Yazın
              </span>
            </a>

            <div className="flex items-center gap-4 border border-slate-200 bg-white p-5">
              <Mail className="text-[#D6A85F]" />
              <span className="font-semibold text-[#0B2E59]">
                info@yasamnakliyat.com
              </span>
            </div>

            <div className="flex items-center gap-4 border border-slate-200 bg-white p-5">
              <MapPin className="text-[#D6A85F]" />
              <span className="font-semibold text-[#0B2E59]">
                Ankara / Türkiye
              </span>
            </div>
          </div>
        </div>

        <form className="premium-card p-7 md:p-10">
          <div className="grid gap-5 md:grid-cols-2">
            <input
              type="text"
              placeholder="Adınız"
              className="border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-[#D6A85F]"
            />

            <input
              type="text"
              placeholder="Soyadınız"
              className="border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-[#D6A85F]"
            />
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <input
              type="tel"
              placeholder="Telefon"
              className="border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-[#D6A85F]"
            />

            <input
              type="email"
              placeholder="E-posta"
              className="border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-[#D6A85F]"
            />
          </div>

          <select className="mt-5 w-full border border-slate-200 bg-white px-5 py-4 text-slate-500 outline-none transition focus:border-[#D6A85F]">
            <option>Hizmet Seçiniz</option>
            <option>Evden Eve Nakliyat</option>
            <option>Şehirler Arası Nakliyat</option>
            <option>Asansörlü Nakliyat</option>
            <option>Ofis Taşımacılığı</option>
            <option>Eşya Depolama</option>
          </select>

          <textarea
            rows="6"
            placeholder="Mesajınız"
            className="mt-5 w-full resize-none border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-[#D6A85F]"
          />

          <button
            type="button"
            className="mt-6 w-full rounded-full bg-[#0B2E59] px-8 py-5 font-semibold text-white transition hover:bg-[#D6A85F]"
          >
            Teklif Talebi Gönder
          </button>
        </form>
      </div>
    </section>
  );
}
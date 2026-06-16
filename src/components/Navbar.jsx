"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Anasayfa", href: "/" },
  { name: "Hakkımızda", href: "/hakkimizda" },
  { name: "Hizmetler", href: "/hizmetler" },
  { name: "İletişim", href: "/iletisim" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "border-b border-white/30 bg-white/90 py-4 shadow-sm backdrop-blur-xl"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container-custom flex items-center justify-between">
          <Link href="/" onClick={() => setMobileOpen(false)}>
            <div className="font-premium text-3xl font-semibold tracking-wide">
              <span className={scrolled ? "text-[#0B2E59]" : "text-white"}>
                Yaşam
              </span>

              <span className="ml-2 text-[#D6A85F]">
                Nakliyat
              </span>
            </div>

            <p
              className={`mt-1 text-[10px] font-semibold tracking-[0.35em] ${
                scrolled ? "text-slate-500" : "text-white/70"
              }`}
            >
              PREMIUM TAŞIMACILIK
            </p>
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`premium-link text-sm font-semibold tracking-wide transition ${
                  scrolled ? "text-slate-800" : "text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/iletisim"
              className={`rounded-full px-7 py-3 text-sm font-semibold transition-all duration-300 ${
                scrolled
                  ? "bg-[#0B2E59] text-white hover:bg-[#D6A85F]"
                  : "bg-white text-[#0B2E59] hover:bg-[#D6A85F] hover:text-white"
              }`}
            >
              Teklif Al
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            className={`lg:hidden ${
              scrolled ? "text-[#0B2E59]" : "text-white"
            }`}
            aria-label="Mobil Menü"
          >
            <Menu size={30} />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[70] bg-[#061A33] transition duration-500 lg:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(214,168,95,0.2),transparent_35%)]" />

        <div className="relative z-10 flex h-full flex-col px-6 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              <div className="font-premium text-3xl font-semibold text-white">
                Yaşam
                <span className="ml-2 text-[#D6A85F]">
                  Nakliyat
                </span>
              </div>

              <p className="mt-1 text-[10px] font-semibold tracking-[0.35em] text-white/60">
                PREMIUM TAŞIMACILIK
              </p>
            </Link>

            <button
              onClick={() => setMobileOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="mt-16 flex flex-col gap-7">
            {links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="group flex items-center justify-between border-b border-white/10 pb-5"
              >
                <span className="font-premium text-4xl font-semibold text-white transition duration-300 group-hover:text-[#D6A85F]">
                  {link.name}
                </span>

                <span className="text-xs font-bold text-white/35">
                  0{index + 1}
                </span>
              </Link>
            ))}
          </nav>

          <div className="mt-auto pb-3">
            <Link
              href="/iletisim"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center rounded-full bg-[#D6A85F] px-6 py-4 text-sm font-bold text-white transition duration-300 hover:bg-white hover:text-[#0B2E59]"
            >
              Teklif Al
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
"use client";

import { Phone, MessageCircle } from "lucide-react";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 md:bottom-7 md:right-7">
      <a
        href="tel:+905442030662"
        aria-label="Telefon ile ara"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-[#0B2E59] text-white shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:bg-[#D6A85F] md:h-14 md:w-14"
      >
        <Phone size={22} />
      </a>

      <a
        href="https://wa.me/905442030662"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ile iletişime geç"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:brightness-110 md:h-14 md:w-14"
      >
        <MessageCircle size={23} />
      </a>
    </div>
  );
}
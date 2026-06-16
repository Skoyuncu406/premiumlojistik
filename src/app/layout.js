import "./globals.css";
import PageLoader from "@/components/PageLoader";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

export const metadata = {
  title: {
    default: "Yaşam Nakliyat | Ankara Evden Eve Nakliyat",
    template: "%s | Yaşam Nakliyat",
  },
  description:
    "Ankara evden eve nakliyat, şehirler arası taşımacılık, asansörlü nakliyat ve eşya depolama hizmetlerinde güvenilir çözümler.",
  keywords: [
    "Ankara evden eve nakliyat",
    "Ankara nakliyat",
    "asansörlü nakliyat",
    "şehirler arası nakliyat",
    "eşya depolama",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        <PageLoader />
        <Navbar />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}

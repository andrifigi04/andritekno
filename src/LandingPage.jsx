import React, { useEffect, useMemo, useRef, useState } from "react";
/**
 * AndriTechno — Landing Page (React + Tailwind)
 * — Framework: React
 * — Styling: Tailwind CSS (utility-first)
 * — Interaksi: Vanilla JS via React hooks (auto slider + small animations)
 * — SEO: runtime <Seo/> injector adds essential meta tags
 *
 * Catatan penggunaan:
 * 1) Ganti PHONE_NUMBER dan MARKETPLACE_LINKS sesuai kebutuhan.
 * 2) Ganti daftar produk dan layanan di konstanta di bawah.
 * 3) Tailwind perlu sudah ter-setup di proyek Anda.
 */

// ====== Konfigurasi dasar yang mudah diganti ======
const PHONE_NUMBER = "6289514549553"; // ganti ke nomor WhatsApp Anda (format internasional tanpa +)
const WA_MESSAGE = "Halo Andri Tekno";
const COMPANY = {
  name: "Andri Tekno",
  slogan: "Solusi Roda Gerobak untuk Bisnis UMKM Anda",
  description:
    "Kami menjual beragam jenis roda gerobak yang Anda butuhkan dengan kualitas terbaik dan harga terjangkau.",
};

const MARKETPLACE_LINKS = {
  shopee: "https://shopee.co.id/",
  tokopedia: "https://www.tokopedia.com/",
  tiktokshop: "https://www.tiktok.com/shop",
};

const PRODUCTS = [
  { name: "Roda Gerobak Full Set + Ass", img: "/images/Produk1.jpg" },
  { name: "Roda Single", img: "/images/Produk2.jpg" },
  { name: "Roda Gerobak Depan", img: "/images/Produk3.jpg" },
  { name: "Roda Gerobak Depan Jari-Jari", img: "/images/Produk4.jpg" },
  { name: "Roda Single Variasi Ukuran", img: "/images/Produk5.jpg" },
  { name: "Roda Single Jari-Jari", img: "/images/Produk6.jpg" },
];

const SERVICES = [
  {
    icon: (
      <svg
        className="w-[36px] h-[36px] text-white"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="24" height="24" fill="none" viewBox="0 0 24 24"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M21 13v-2a1 1 0 0 0-1-1h-.757l-.707-1.707.535-.536a1 1 0 0 0 0-1.414l-1.414-1.414a1 1 0 0 0-1.414 0l-.536.535L14 4.757V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v.757l-1.707.707-.536-.535a1 1 0 0 0-1.414 0L4.929 6.343a1 1 0 0 0 0 1.414l.536.536L4.757 10H4a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h.757l.707 1.707-.535.536a1 1 0 0 0 0 1.414l1.414 1.414a1 1 0 0 0 1.414 0l.536-.535 1.707.707V20a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-.757l1.707-.708.536.536a1 1 0 0 0 1.414 0l1.414-1.414a1 1 0 0 0 0-1.414l-.535-.536.707-1.707H20a1 1 0 0 0 1-1Z"
        />
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
        />
      </svg>
    ),
    title: "Kualitas Terbaik",
    desc: "Roda Gerobak dengan material yang kuat dan tahan lama serta memiliki ukuran dan tipe yang sesuai dengan gerobak Anda.",
  },
  {
    icon: (
      <svg
        className="w-[36px] h-[36px] text-white"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="24" height="24" fill="none" viewBox="0 0 24 24"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z"
        />
      </svg>
    ),
    title: "Online Store",
    desc: "Kami hadir dengan toko online yang memudahkan Anda berbelanja kapan saja dan di mana saja. Terpercaya dan pengiriman cepat.",
  },
  {
    icon: (
      <svg
        className="w-[36px] h-[36px] text-white"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="24" height="24" fill="none" viewBox="0 0 24 24"
      >
        <path
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M7.58209 8.96025 9.8136 11.1917l-1.61782 1.6178c-1.08305-.1811-2.23623.1454-3.07364.9828-1.1208 1.1208-1.32697 2.8069-.62368 4.1363.14842.2806.42122.474.73509.5213.06726.0101.1347.0133.20136.0098-.00351.0666-.00036.1341.00977.2013.04724.3139.24069.5867.52125.7351 1.32944.7033 3.01552.4971 4.13627-.6237.8375-.8374 1.1639-1.9906.9829-3.0736l4.8107-4.8108c1.0831.1811 2.2363-.1454 3.0737-.9828 1.1208-1.1208 1.3269-2.80688.6237-4.13632-.1485-.28056-.4213-.474-.7351-.52125-.0673-.01012-.1347-.01327-.2014-.00977.0035-.06666.0004-.13409-.0098-.20136-.0472-.31386-.2406-.58666-.5212-.73508-1.3294-.70329-3.0155-.49713-4.1363.62367-.8374.83741-1.1639 1.9906-.9828 3.07365l-1.7788 1.77875-2.23152-2.23148-1.41419 1.41424Zm1.31056-3.1394c-.04235-.32684-.24303-.61183-.53647-.76186l-1.98183-1.0133c-.38619-.19746-.85564-.12345-1.16234.18326l-.86321.8632c-.3067.3067-.38072.77616-.18326 1.16235l1.0133 1.98182c.15004.29345.43503.49412.76187.53647l1.1127.14418c.3076.03985.61628-.06528.8356-.28461l.86321-.8632c.21932-.21932.32446-.52801.2846-.83561l-.14417-1.1127ZM19.4448 16.4052l-3.1186-3.1187c-.7811-.781-2.0474-.781-2.8285 0l-.1719.172c-.7811.781-.7811 2.0474 0 2.8284l3.1186 3.1187c.7811.781 2.0474.781 2.8285 0l.1719-.172c.7811-.781.7811-2.0474 0-2.8284Z"
        />
      </svg>
    ),
    title: "Aksesoris dan Spare Part Lengkap",
    desc: "Kami juga menyediakan berbagai aksesoris dan spare part pendukung gerobak, seperti baut, mur, klem dan komponen lainnya.",
  },
];


// ====== Utilitas SEO sederhana (runtime injector) ======
function Seo({ title, description }) {
  useEffect(() => {
    if (title) document.title = title;
    const ensure = (selector, create) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = create();
        document.head.appendChild(el);
      }
      return el;
    };

    ensure('meta[name="description"]', () => {
      const m = document.createElement("meta");
      m.setAttribute("name", "description");
      return m;
    }).setAttribute("content", description || "");

    ensure('meta[property="og:title"]', () => {
      const m = document.createElement("meta");
      m.setAttribute("property", "og:title");
      return m;
    }).setAttribute("content", title || "");

    ensure('meta[property="og:description"]', () => {
      const m = document.createElement("meta");
      m.setAttribute("property", "og:description");
      return m;
    }).setAttribute("content", description || "");

    ensure('meta[name="viewport"]', () => {
      const m = document.createElement("meta");
      m.setAttribute("name", "viewport");
      return m;
    }).setAttribute("content", "width=device-width, initial-scale=1");
  }, [title, description]);
  return null;
}

// ====== Komponen kecil ======
function BrandLogo() {
  return (
    <div className="flex items-center gap-2">
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl overflow-hidden">
        <img
        src="/images/logo.png"
        alt="Roda Gerobak"
        className="h-full w-full object-cover rounded-full"
      />
      </span>
  <span className="font-semibold tracking-tight text-white">
    {COMPANY.name}
  </span>
</div>
  );
}

function WhatsAppButton({ className = "" }) {
  const href = useMemo(
    () => `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`,
    []
  );
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        "group inline-flex items-center gap-3 rounded-2xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 " +
        className
      }
    >
      {/* WhatsApp Icon */}
      <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden>
        <path
          fill="currentColor"
          d="M16 3C9.37 3 4 8.37 4 15c0 2.12.53 4.12 1.47 5.9L4 29l8.3-1.37C13.96 28.51 14.96 29 16 29c6.63 0 12-5.37 12-12S22.63 3 16 3zm6.62 17.23c-.28.79-1.64 1.5-2.26 1.6-.58.1-1.31.14-2.11-.13-.49-.16-1.13-.37-1.95-.72-3.43-1.48-5.66-4.95-5.84-5.18-.17-.23-1.39-1.85-1.39-3.52 0-1.67.88-2.48 1.19-2.82.31-.34.68-.42.91-.42.23 0 .45 0 .64.01.2.01.48-.08.75.57.28.68.96 2.35 1.05 2.53.08.18.14.39.02.62-.12.23-.18.37-.35.58-.18.2-.37.46-.52.62-.17.17-.35.36-.15.69.2.34.88 1.46 1.89 2.37 1.3 1.16 2.39 1.52 2.72 1.69.34.17.54.14.74-.08.2-.23.85-.99 1.08-1.33.23-.34.46-.28.76-.17.31.11 1.96.93 2.3 1.1.34.17.57.25.65.4.09.14.09.83-.19 1.62z"
        />
      </svg>
      <span>Hubungi Kami (WhatsApp)</span>
      {/* Online badge */}
      <span className="relative ml-2 inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-xs">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
        </span>
        <span className="tracking-wide">ONLINE</span>
      </span>
    </a>
  );
}

// ====== Auto Slider (vanilla-ish) ======
function AutoCarousel({ items }) {
  const ref = useRef(null);
  const [isHover, setIsHover] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const step = () => {
      if (!el) return;
      const firstChild = el.children[0];
      if (!firstChild) return;
      const style = getComputedStyle(el);
      const gap = parseFloat(style.gap || style.columnGap || "16");
      const cardWidth = firstChild.getBoundingClientRect().width + gap;

      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
    };

    const interval = setInterval(() => {
      if (!isHover) step();
    }, 3000);
    return () => clearInterval(interval);
  }, [isHover]);

  return (
    <div
      ref={ref}
      className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto scroll-p-4 rounded-2xl p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      aria-label="Carousel produk"
    >
      {items.map((p, i) => (
        <div
          key={i}
          className="group relative min-w-[75%] sm:min-w-[55%] md:min-w-[40%] lg:min-w-[30%] xl:min-w-[24%] snap-start rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="aspect-square overflow-hidden rounded-xl bg-white/5">
            <img
              src={p.img}
              alt={p.name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="mt-3 text-center text-sm font-medium text-white/90">{p.name}</div>
        </div>
      ))}
    </div>
  );
}

// ====== Halaman Utama ======
export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Tambahkan scroll-smooth di root
    document.documentElement.classList.add("scroll-smooth");
  }, []);

  const heroImage = "/images/brand-image.png";
  const aboutImage = "/images/produk.png";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased">
      <Seo title={`${COMPANY.name} — ${COMPANY.slogan}`} description={COMPANY.description} />

      {/* ===== Header ===== */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:py-4">
          <BrandLogo />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 md:flex">
            <a href="#tentang-kami" className="text-sm text-white/80 hover:text-white transition-colors">Tentang Kami</a>
            <a href="#produk" className="text-sm text-white/80 hover:text-white transition-colors">Produk</a>
            <a href="#layanan" className="text-sm text-white/80 hover:text-white transition-colors">Layanan</a>
            <a href="#kontak" className="text-sm text-white/80 hover:text-white transition-colors">Hubungi Kami</a>
            <WhatsAppButton className="ml-2" />
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden inline-flex items-center justify-center rounded-xl border border-white/10 p-2 text-white/90 hover:bg-white/10"
            onClick={() => setMenuOpen((s) => !s)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
              <path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" />
            </svg>
          </button>
        </div>
        {/* Mobile drawer */}
        {menuOpen && (
          <div id="mobile-menu" className="md:hidden border-t border-white/10 bg-slate-950/95">
            <nav className="mx-auto flex max-w-7xl flex-col px-4 py-3">
              {[
                { href: "#tentang-kami", label: "Tentang Kami" },
                { href: "#produk", label: "Produk" },
                { href: "#layanan", label: "Layanan" },
                { href: "#kontak", label: "Hubungi Kami" },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-2 text-white/80 hover:bg-white/10 hover:text-white"
                >
                  {l.label}
                </a>
              ))}
              <div className="px-3 py-2">
                <WhatsAppButton className="w-full justify-center" />
              </div>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* ===== Hero ===== */}
        <section id="hero" className="relative">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-900 to-slate-950" />
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-16 md:grid-cols-2 md:py-24 lg:gap-12">
            <div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                {COMPANY.name}
                <span className="block bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                  {COMPANY.slogan}
                </span>
              </h1>
              <h2 className="mt-4 max-w-2xl text-lg text-white/80">{COMPANY.description}</h2>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <WhatsAppButton />
                <a
                  href="#produk"
                  className="inline-flex items-center rounded-2xl border border-white/10 px-5 py-3 text-sm font-medium text-white/80 backdrop-blur transition-colors hover:bg-white/10 hover:text-white"
                >
                  Lihat Produk
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl">
                <img
                  src={heroImage}
                  alt={`Ilustrasi produk ${COMPANY.name}`}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ===== Tentang Kami ===== */}
        <section id="tentang-kami" className="border-t border-white/10">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 md:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <img
                src={aboutImage}
                alt="Tim AndriTechno sedang berdiskusi"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Tentang Kami</h2>
              <p className="mt-4 text-white/80">
                Kami fokus pada penjualan beragam roda gerobak dari berbagai ukuran dan dimensi yang sesuai dengan ukuran gerobak Anda. Kami melayani pembelian satuan atau borongan untuk Perusahaan. Pelanggan kami sudah tersebar mulai dari pedagang hingga pengadaan perusahaan yang membutuhkan Roda Gerobak Kami dengan kualitas terbaik dan harga yang terjangkau.
              </p>
              <p className="mt-3 text-white/80">
                Mengapa memilih {COMPANY.name}? Kami adalah penjual roda gerobak yang sangat strategis dalam memenuhi kebutuhan Anda, khususnya bagi wilayah JABODETABEK, Anda juga bisa langsung datang ke toko kami untuk mengecek dan membelinya secara langsung.
              </p>
              <div className="mt-6">
                <WhatsAppButton />
              </div>
            </div>
          </div>
        </section>

        {/* ===== Produk ===== */}
        <section id="produk" className="border-t border-white/10 py-16">
          <div className="mx-auto max-w-7xl px-4">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">Produk</h2>
                <p className="mt-2 text-white/70">
                  Rangkaian produk roda gerobak untuk mendukung kebutuhan gerobak dan bisnis UMKM Anda.
                </p>
              </div>
              <div className="hidden md:block text-sm text-white/50">Geser untuk melihat lainnya →</div>
            </div>
            <AutoCarousel items={PRODUCTS} />
          </div>
        </section>

        {/* ===== Layanan ===== */}
        <section id="layanan" className="border-t border-white/10 py-16">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="text-3xl font-bold tracking-tight">Layanan</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s, i) => (
                <div
                  key={i}
                  className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
                    {s.icon}
                  </div>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-white/75">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Kontak ===== */}
        <section id="kontak" className="border-t border-white/10 py-16">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="text-3xl font-bold tracking-tight">Hubungi Kami</h2>
            <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="space-y-3">
                <p className="text-white/80">
                  Email: <a href="mailto:xandri.tech@gmail.com" className="underline decoration-white/30 underline-offset-4 hover:text-white">xandri.tech@gmail.com</a>
                </p>
                <p className="text-white/80">
                  Handphone: <a href={`https://wa.me/${PHONE_NUMBER}`} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-4 hover:text-white">+{PHONE_NUMBER}</a>
                </p>
                <p className="text-white/80">
                Lokasi: Jakarta Timur
                </p>
                <WhatsAppButton />
              </div>

              {/* Marketplace CTA */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <a
                  href={MARKETPLACE_LINKS.shopee}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* Shopee-ish icon */}
                  <img
                    src="/images/shopee.png"
                    alt="Shopee"
                    className="h-20 w-20 object-contain"
                  />

                  <span className="text-sm font-medium">Shopee</span>
                </a>
                <a
                  href={MARKETPLACE_LINKS.tokopedia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* Tokopedia-ish icon */}
                  <img
                    src="/images/tokopedia.png"
                    alt="Tokopedia"
                    className="h-20 w-20 object-contain"
                  />
                  <span className="text-sm font-medium">Tokopedia</span>
                </a>
                <a
                  href={MARKETPLACE_LINKS.tiktokshop}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* TikTok-ish icon */}
                  <img
                    src="/images/tiktokshop.png"
                    alt="TiktokShop"
                    className="h-20 w-20 object-contain"
                  />
                  <span className="text-sm font-medium">TikTok Shop</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ===== Footer ===== */}
      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center md:flex-row md:text-left">
          <div className="flex items-center gap-3">
            <BrandLogo />
            <span className="text-white/60">© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

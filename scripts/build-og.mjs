// scripts/build-og.mjs
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

// ====== Konfigurasi mudah diubah ======
const SITE = {
  name: "Andri Tekno",
  tagline: "Jual Roda Gerobak UMKM",
  // Set false kalau mau TANPA teks judul/tagline
  withText: true,
};

const OUT_JPG = "public/og-cover.jpg";
const OUT_WEBP = "public/og-cover.webp";
const LOGO_PATH = "public/images/logo.png"; // logo kamu 500x500
const WIDTH = 1200;
const HEIGHT = 630;

// ====== Util ======
const ensure = async (file) => {
  try {
    await fs.access(file);
  } catch {
    throw new Error(`File tidak ditemukan: ${file}`);
  }
};

const gradientSvg = (w, h) => `
<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#111827"/>
    </linearGradient>
    <radialGradient id="r" cx="50%" cy="30%" r="65%">
      <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <circle cx="${w/2}" cy="${h*0.3}" r="${Math.min(w,h)*0.5}" fill="url(#r)"/>
</svg>
`;

const titleSvg = (w, h, name, tagline) => `
<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
  <style>
    .title { fill:#e5e7eb; font-size:64px; font-weight:800; font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto;}
    .sub   { fill:#9ca3af; font-size:32px; font-weight:600; font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto;}
  </style>
  <text x="50%" y="${Math.round(h*0.82)}" text-anchor="middle" class="title">${name}</text>
  <text x="50%" y="${Math.round(h*0.90)}" text-anchor="middle" class="sub">${tagline}</text>
</svg>
`;

async function build() {
  console.log("🔧 Generate OG cover...");

  // 1) pastikan logo ada
  await ensure(LOGO_PATH);

  // 2) siapkan background
  const bg = await sharp(Buffer.from(gradientSvg(WIDTH, HEIGHT)))
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer();

  // 3) resize logo (maks 460px supaya ada ruang napas)
  const logo = await sharp(LOGO_PATH)
    .resize({ width: 460, height: 460, fit: "inside" })
    .png()
    .toBuffer();

  // 4) composite: logo center
  let canvas = await sharp(bg)
    .composite([{ input: logo, gravity: "center" }])
    .toBuffer();

  // 5) composite teks (opsional)
  if (SITE.withText) {
    const textLayer = Buffer.from(titleSvg(WIDTH, HEIGHT, SITE.name, SITE.tagline));
    canvas = await sharp(canvas)
      .composite([{ input: textLayer, gravity: "northwest" }]) // posisi pakai koordinat di SVG
      .toBuffer();
  }

  // 6) simpan JPG + WEBP (opsional)
  const jpg = await sharp(canvas).jpeg({ quality: 86, mozjpeg: true }).toBuffer();
  await fs.writeFile(OUT_JPG, jpg);
  console.log(`✅ ${OUT_JPG}`);

  const webp = await sharp(canvas).webp({ quality: 82 }).toBuffer();
  await fs.writeFile(OUT_WEBP, webp);
  console.log(`✅ ${OUT_WEBP} (opsional)`);

  console.log("🚀 Selesai.");
}

build().catch((e) => {
  console.error("❌ Gagal generate og-cover:", e.message);
  process.exit(1);
});

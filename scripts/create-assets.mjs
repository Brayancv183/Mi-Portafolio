import sharp from "sharp";
import { readFileSync } from "fs";

const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0d1117"/>
      <stop offset="100%" stop-color="#161b22"/>
    </linearGradient>
    <linearGradient id="green" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#3fb950"/>
      <stop offset="100%" stop-color="#56d364"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="0" y="0" width="1200" height="48" fill="#161b22" opacity="0.8"/>
  <circle cx="20" cy="24" r="6" fill="#ff5f56"/>
  <circle cx="40" cy="24" r="6" fill="#ffbd2e"/>
  <circle cx="60" cy="24" r="6" fill="#27c93f"/>
  <text x="540" y="32" font-family="monospace" font-size="12" fill="#8b949e" text-anchor="middle">portafolio ~ brayan-chaux</text>
  <text x="600" y="280" font-family="monospace" font-size="72" font-weight="bold" fill="url(#green)" text-anchor="middle">&gt;_ Brayan Chaux</text>
  <text x="600" y="340" font-family="monospace" font-size="24" fill="#8b949e" text-anchor="middle">Desarrollador Full Stack | Ingenieria de Software</text>
  <text x="600" y="400" font-family="monospace" font-size="18" fill="#30363d" text-anchor="middle">React | Next.js | Node.js | Flutter | Laravel</text>
  <rect x="480" y="450" width="240" height="40" rx="8" fill="none" stroke="#3fb950" stroke-width="2"/>
  <text x="600" y="476" font-family="monospace" font-size="16" fill="#3fb950" text-anchor="middle">portafolio-brayan.vercel.app</text>
</svg>`;

async function main() {
  // og-image.png (1200x630)
  await sharp(Buffer.from(svg)).png().toFile("public/og-image.png");
  console.log("og-image.png created");

  // favicon.ico (48x48)
  await sharp("public/Logo_personal.png").resize(48, 48).png().toFile("public/favicon.ico");
  console.log("favicon.ico created");

  // apple-touch-icon.png (180x180)
  await sharp("public/Logo_personal.png").resize(180, 180).png().toFile("public/apple-touch-icon.png");
  console.log("apple-touch-icon.png created");
}

main().catch(console.error);

import { mkdir, writeFile } from "node:fs/promises";

// Curated Wikimedia Commons files. Each file's own author and license are
// read from its description page before the JPEG is saved.
const sources = {
  "bmw-m4": [
    "2021 BMW M4 Competition Automatic 3.0 Front.jpg",
    "2021 BMW M4 Competition Automatic 3.0 Rear.jpg",
  ],
  "bmw-x5": ["BMW X5 xDrive50e M Sport (G05, 2023) (54537284146).jpg"],
  "bmw-i4": [
    "BMW i4 eDrive40 M Sport (G26) front.jpg",
    "BMW i4 eDrive40 M Sport (G26) rear.jpg",
  ],
  "mb-c": [
    "Mercedes-Benz C-Klasse (W206) C 300 e 4MATIC (2022) (52576969672).jpg",
  ],
  "mb-g": ["Mercedes-AMG G 63 W465 (54904411961).jpg"],
  "mb-eqs": ["2023 Mercedes-Benz EQS 580 grey front three quarter.jpg"],
  "audi-rs7": [
    "Audi RS 7 Sportback (C8) – f 06082021.jpg",
    "Audi RS 7 Sportback (C8) – h 06082021.jpg",
  ],
  "audi-q7": ["2024 Audi Q7 50 TDI quattro, front left, 05-18-2024.jpg"],
  "audi-etron": ["Audi RS e-tron GT quattro (infobox).jpg"],
  "porsche-911": ["Porsche 992 Crillon.jpg"],
  "porsche-taycan": ["2024 Porsche Taycan GTS IAA 2025 DSC 1988.jpg"],
  "tesla-3": [
    "Tesla Model 3 (Highland, facelift) (front three-quarter view) at Tesla Osaka Ibaraki.jpg",
  ],
  "tesla-y": [
    "Tesla Model Y (Juniper, facelift) (front three-quarter view) at Tesla Osaka Ibaraki.jpg",
  ],
  "toyota-lc": ["Toyota LAND CRUISER ZX (3DA-FJA300W-GMUZY) front.jpg"],
  "rr-sport": [
    "Range Rover Sport SV Edition One L461 Carbon Bronze Matte (31).jpg",
  ],
  "lexus-rx": [
    "2024 Lexus RX 500h F Sport Performance AWD in White Nova Glass Flake, front right, 06-23-2024.jpg",
  ],
};

const output = new URL("../public/images/vehicles/", import.meta.url);
const manifest = new URL("../src/data/vehicle-photos.json", import.meta.url);
const headers = {
  "User-Agent": "AutoLuxPortfolio/1.0 (local photo attribution import)",
};
const decode = (value) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)));
const plain = (value) =>
  decode(value.replace(/<[^>]*>/g, ""))
    .replace(/\s+/g, " ")
    .trim();

async function importPhoto(id, title, index) {
  const source =
    "https://commons.wikimedia.org/wiki/File:" +
    encodeURIComponent(title.replaceAll(" ", "_"));
  const response = await fetch(source, {
    headers,
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`file page returned ${response.status}`);
  const html = await response.text();
  const artist = plain(
    html.match(/>Author\s*<\/td>\s*<td[^>]*>([\s\S]+?)<\/td>/i)?.[1] ?? "",
  );
  const license = plain(
    html.match(/class="licensetpl(?:_|&#95;)short"[^>]*>([^<]+)/i)?.[1] ?? "",
  );
  const licenseUrl =
    html
      .match(/class="licensetpl(?:_|&#95;)link"[^>]*>([^<]+)/i)?.[1]
      ?.trim() ??
    html.match(
      /rel="license" href="(https:\/\/creativecommons\.org\/[^"]+)"/i,
    )?.[1];
  const preview = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  const original = html.match(
    /class="fullImageLink"[^>]*><a href="([^"]+)"/,
  )?.[1];
  if (!artist || !license || !licenseUrl || !preview || !original) {
    throw new Error(
      `incomplete credit or source metadata (${artist}, ${license}, ${licenseUrl})`,
    );
  }
  const file = `${id}${index ? "-rear" : ""}.jpg`;
  for (const candidate of [preview, original]) {
    const url = new URL(decode(candidate));
    url.search = "";
    const image = await fetch(url, {
      headers,
      signal: AbortSignal.timeout(25000),
    });
    if (!image.ok) continue;
    const bytes = Buffer.from(await image.arrayBuffer());
    if (bytes[0] !== 255 || bytes[1] !== 216) continue;
    await writeFile(new URL(file, output), bytes);
    return {
      file,
      title: title.replace(/\.jpg$/i, ""),
      artist,
      license,
      licenseUrl,
      source,
      view: index ? "Rear view" : "Exterior view",
    };
  }
  throw new Error("JPEG download failed");
}

await mkdir(output, { recursive: true });
const records = {};
let failed = false;
for (const [id, titles] of Object.entries(sources)) {
  records[id] = [];
  for (const [index, title] of titles.entries()) {
    try {
      const photo = await importPhoto(id, title, index);
      records[id].push(photo);
      console.log(id, photo.artist, photo.license);
    } catch (error) {
      failed = true;
      console.error(id, title, error.message);
    }
  }
}
if (failed) process.exitCode = 1;
else await writeFile(manifest, JSON.stringify(records, null, 2) + "\n");

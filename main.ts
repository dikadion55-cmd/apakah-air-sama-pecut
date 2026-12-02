// apakah-air-sama / pecut — one-line answer, written fresh in this session.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDirAirPecut = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const lineAirPecut =
  "Tidak, air mineral sok premium itu cuma air keran yang kursus bahasa Inggris lalu naik kasta.";
mkdirSync(outDirAirPecut, { recursive: true });
writeFileSync(join(outDirAirPecut, "entry.txt"), lineAirPecut, "utf8");
console.log(`wrote ${lineAirPecut.length} chars`);

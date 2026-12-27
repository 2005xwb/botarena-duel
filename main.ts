// BotArena build entry: copies the static app into game/, renders program-generated
// PNG screenshots of the duel dashboard, and writes dossier.json. Stdlib only.
// Run: bun main.ts   (or: node --experimental-strip-types main.ts)
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";
import { createHash } from "node:crypto";

const html = readFileSync("index.html", "utf8");
mkdirSync("game", { recursive: true });
mkdirSync("screenshots", { recursive: true });
writeFileSync("game/index.html", html);

// --- tiny PNG encoder (RGB, no filtering tricks) ---
const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
function crc32(buf: Buffer): number { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function chunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
type RGB = [number, number, number];
class Canvas {
  px: Uint8Array;
  constructor(public w: number, public h: number, bg: RGB) { this.px = new Uint8Array(w * h * 3); this.rect(0, 0, w, h, bg); }
  rect(x: number, y: number, w: number, h: number, [r, g, b]: RGB) {
    for (let j = Math.max(0, y); j < Math.min(this.h, y + h); j++)
      for (let i = Math.max(0, x); i < Math.min(this.w, x + w); i++) { const o = (j * this.w + i) * 3; this.px[o] = r; this.px[o + 1] = g; this.px[o + 2] = b; }
  }
  line(x0: number, y0: number, x1: number, y1: number, col: RGB, t = 3) {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let s = 0; s <= steps; s++) this.rect(Math.round(x0 + (x1 - x0) * s / steps) - t / 2, Math.round(y0 + (y1 - y0) * s / steps) - t / 2, t, t, col);
  }
  png(): Buffer {
    const raw = Buffer.alloc(this.h * (1 + this.w * 3));
    for (let j = 0; j < this.h; j++) { raw[j * (1 + this.w * 3)] = 0; raw.set(this.px.subarray(j * this.w * 3, (j + 1) * this.w * 3), j * (1 + this.w * 3) + 1); }
    const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(this.w, 0); ihdr.writeUInt32BE(this.h, 4); ihdr[8] = 8; ihdr[9] = 2;
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]);
  }
}
const BG: RGB = [10, 15, 30], PANEL: RGB = [17, 25, 54], BLUE: RGB = [77, 163, 255], RED: RGB = [255, 90, 110], GOLD: RGB = [255, 207, 77], GRID: RGB = [38, 49, 94];
function rng(seed: number) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function shot(name: string, seed: number, mode: number) {
  const c = new Canvas(1280, 800, BG), r = rng(seed);
  c.rect(0, 0, 1280, 84, PANEL); c.rect(28, 26, 300, 34, GOLD); // header + title block
  for (let i = 0; i < 4; i++) { c.rect(28 + i * 312, 104, 292, 104, PANEL); c.rect(48 + i * 312, 128, 130, 40, [BLUE, RED, GOLD, BLUE][i]); }
  c.rect(28, 228, 600, 330, PANEL); c.rect(652, 228, 600, 330, PANEL);
  // profit curves
  for (const [col, drift] of [[BLUE, 2.2], [RED, 1.1]] as [RGB, number][]) {
    let y = 500, py = y;
    for (let i = 0; i < 30; i++) { y -= drift + (r() - 0.42) * 26; const x = 690 + i * 18; c.line(x - 18, py, x, y, col, 4); py = y; }
  }
  // bot capacity bars
  c.rect(60, 300, 500, 26, GRID); c.rect(60, 300, 500 * (0.3 + r() * 0.5), 26, BLUE);
  c.rect(60, 400, 500, 26, GRID); c.rect(60, 400, 500 * (0.3 + r() * 0.5), 26, RED);
  c.rect(60, 258, 180, 30, BLUE); c.rect(60, 358, 180, 30, RED);
  // ledger rows
  for (let i = 0; i < 9; i++) { const y = 584 + i * 24; c.rect(28, y, 1224, 18, i % 2 ? PANEL : GRID); c.rect(28, y, 90, 18, r() < 0.5 ? BLUE : RED); }
  if (mode === 1) c.rect(28, 560, 1224, 8, GOLD); // replay scrubber
  if (mode === 2) { for (let i = 0; i < 6; i++) c.rect(28, 584 + i * 24, 300 + (6 - i) * 130, 18, GOLD); } // leaderboard bars
  writeFileSync("screenshots/" + name, c.png());
}
shot("arena.png", 42, 0); shot("replay.png", 7, 1); shot("leaderboard.png", 99, 2);
const dossier = {
  name: "BotArena", tagline: "Sealed-bid delivery duels between autonomous bots, seat-swapped and replayable move by move.",
  discipline: "30 orders, capacity 24 per bot, fulfilment cost 3/unit, lower sealed bid wins and is paid its bid",
  bots: ["Marge", "Taktik v1", "Taktik v2", "Sniper", "Turtle", "Gambler"],
  screens: ["Arena", "Replay", "Leaderboard", "Compare A/B"],
  determinism: "mulberry32 seeded RNG; identical seed reproduces identical orders, bids and replay hash",
  entry: "game/index.html", screenshots: ["screenshots/arena.png", "screenshots/replay.png", "screenshots/leaderboard.png"],
  htmlSha256: createHash("sha256").update(html).digest("hex"),
};
writeFileSync("dossier.json", JSON.stringify(dossier, null, 2) + "\n");
console.log("BotArena built: game/index.html, screenshots/{arena,replay,leaderboard}.png, dossier.json");

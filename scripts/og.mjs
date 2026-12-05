// Photograph the link previews and the app icons: start the dev server with the card route on (OG_CARD=1), render
// each in headless Chrome at its size and save it into public/. See app/routes/og.tsx for what each one shows.
// Run it after changing a hero or the logo: npm run og   (CHROME=/path/to/chrome if it is not in the default
// macOS location)
import { spawn, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const PORT = 5199;
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const shots = [
  { file: "og.png", query: "page=home", width: 1200, height: 630 },
  { file: "og-consultations.png", query: "page=consultations", width: 1200, height: 630 },
  { file: "og-contact.png", query: "page=contact", width: 1200, height: 630 },
  { file: "icon-512.png", query: "page=icon&size=512", width: 512, height: 512 },
  { file: "icon-192.png", query: "page=icon&size=192", width: 192, height: 192 },
  { file: "apple-touch-icon.png", query: "page=icon&size=180", width: 180, height: 180 },
];

const server = spawn("npx", ["react-router", "dev", "--port", String(PORT), "--strictPort"], {
  env: { ...process.env, OG_CARD: "1" },
  stdio: "ignore",
  detached: true,
});
const profile = mkdtempSync(path.join(tmpdir(), "og-chrome-"));

try {
  for (let i = 0; ; i++) {
    try {
      if ((await fetch(`http://localhost:${PORT}/og`)).ok) break;
    } catch {}
    if (i > 150) throw new Error("The dev server did not start");
    await sleep(200);
  }
  // A first visit lets Vite finish optimising dependencies, so the photographed one renders at once.
  await fetch(`http://localhost:${PORT}/og`);
  for (const shot of shots) {
    const result = spawnSync(
      CHROME,
      [
        "--headless=new",
        `--user-data-dir=${profile}`,
        "--hide-scrollbars",
        "--force-device-scale-factor=1",
        `--window-size=${shot.width},${shot.height}`,
        "--virtual-time-budget=8000",
        `--screenshot=${path.resolve("public", shot.file)}`,
        `http://localhost:${PORT}/og?${shot.query}`,
      ],
      { stdio: "inherit" },
    );
    if (result.status !== 0) throw new Error(`Chrome failed on ${shot.file}`);
    console.log(`Saved public/${shot.file}`);
  }
} finally {
  process.kill(-server.pid);
  rmSync(profile, { recursive: true, force: true });
}

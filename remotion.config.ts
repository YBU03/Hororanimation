import { existsSync } from "node:fs";
import { Config } from "@remotion/cli/config";

// Di sesi cloud, Remotion tidak bisa mengunduh browser sendiri; pakai yang sudah terpasang.
const candidates = [
  "/opt/pw-browsers/chromium_headless_shell",
  "/opt/pw-browsers/chromium",
];
const browser = candidates.find((p) => existsSync(p));
if (browser) {
  Config.setBrowserExecutable(browser);
}

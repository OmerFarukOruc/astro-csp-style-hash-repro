import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const hash = (text) => `'sha256-${createHash("sha256").update(text).digest("base64")}'`;

for (const file of process.argv.slice(2)) {
  const html = readFileSync(file, "utf8");
  const policy = html.match(/http-equiv="content-security-policy" content="([^"]*)"/i)[1];
  const listed = policy.match(/style-src [^;]*/)[0].match(/'sha256-[^']+'/g) ?? [];
  const emitted = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]);
  const emittedHashes = emitted.map(hash);
  console.log(file);
  console.log("  emitted <style>:", emitted.length, emitted.map((s) => JSON.stringify(s)));
  console.log("  style-src hashes:", listed.length);
  for (const h of listed) console.log("   ", h, emittedHashes.includes(h) ? "matches an emitted <style>" : "matches no <style>");
}

/**
 * Post-build fix for the static export.
 *
 * Next.js writes route-segment prefetch files as nested folders
 * (e.g. out/about/__next.about/__PAGE__.txt), while the client router requests
 * them with dots (out/about/__next.about.__PAGE__.txt). Copying each nested
 * file to its dotted name stops the 404s and keeps link prefetching working.
 */
import { copyFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = fileURLToPath(new URL("../out/", import.meta.url));
let copied = 0;

function flatten(dir, prefix, parent) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const dotted = `${prefix}.${name}`;
    if (statSync(full).isDirectory()) flatten(full, dotted, parent);
    else {
      copyFileSync(full, join(parent, dotted));
      copied++;
    }
  }
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory() || name === "_next" || name === "img") continue;
    if (name.startsWith("__next.")) flatten(full, name, dir);
    else walk(full);
  }
}

walk(OUT);
console.log(`flatten-prefetch: copied ${copied} prefetch file(s)`);

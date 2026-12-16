// Generates one Chrome theme extension per flavour (themes/<flavour>/) from @nebruma/palette.
import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { theme, flavorList, version, mix } from "@nebruma/palette";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const rgb = (hex) => {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};

/**
 * Chrome theme colours. Every key must be in Chromium's kOverwritableColorTable
 * (chrome/browser/themes/browser_theme_pack.cc).
 */
export function themeColors(f) {
  const c = f.colors;
  // Incognito windows get a faint nebula tint so they stay recognisable.
  const incognito = mix(c.crust, c.nebula, f.dark ? 0.1 : 0.08);
  return {
    frame: c.crust,
    frame_inactive: c.mantle,
    frame_incognito: incognito,
    frame_incognito_inactive: mix(incognito, c.mantle, 0.5),
    background_tab: c.crust,
    background_tab_inactive: c.mantle,
    background_tab_incognito: incognito,
    background_tab_incognito_inactive: mix(incognito, c.mantle, 0.5),
    tab_text: c.text,
    tab_background_text: c.subtext,
    tab_background_text_inactive: c.comment,
    tab_background_text_incognito: c.subtext,
    tab_background_text_incognito_inactive: c.comment,
    toolbar: f.dark ? c.surface0 : c.base,
    toolbar_text: c.text,
    toolbar_button_icon: c.subtext,
    bookmark_text: c.subtext,
    omnibox_background: f.dark ? c.base : c.surface0,
    omnibox_text: c.text,
    ntp_background: c.base,
    ntp_header: f.dark ? c.surface0 : c.base,
    ntp_text: c.text,
    ntp_link: c.sky,
  };
}

export function manifest(f) {
  const colors = Object.fromEntries(Object.entries(themeColors(f)).map(([k, v]) => [k, rgb(v)]));
  return {
    manifest_version: 3,
    name: `${theme.name} ${f.name}`,
    version: "0.1.0",
    description: `${theme.name} ${f.name}: a space colour scheme for Chrome. Generated from @nebruma/palette v${version}.`,
    icons: { 16: "icon.png", 48: "icon.png", 128: "icon.png" },
    theme: {
      colors,
      properties: { ntp_logo_alternate: f.dark ? 1 : 0 },
    },
  };
}

for (const f of flavorList) {
  const dir = join(root, "themes", f.id);
  mkdirSync(dir, { recursive: true });
  // Keep each [r, g, b] on one line.
  const json = JSON.stringify(manifest(f), null, 2).replace(/\[\s+(\d+),\s+(\d+),\s+(\d+)\s+\]/g, "[$1, $2, $3]");
  writeFileSync(join(dir, "manifest.json"), json + "\n");
  copyFileSync(join(root, "assets", "icon-128.png"), join(dir, "icon.png"));
  console.log(`chrome: wrote themes/${f.id}/manifest.json (palette v${version})`);
}

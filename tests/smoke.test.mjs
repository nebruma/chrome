import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { theme, flavorList } from "@nebruma/palette";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// Chromium's kOverwritableColorTable (chrome/browser/themes/browser_theme_pack.cc).
// Chrome ignores any other key without an error, so a typo would fail silently.
const CHROME_COLOR_KEYS = new Set([
  "background_tab", "background_tab_inactive", "background_tab_incognito", "background_tab_incognito_inactive",
  "bookmark_text", "button_background", "frame", "frame_inactive", "frame_incognito", "frame_incognito_inactive",
  "ntp_background", "ntp_header", "ntp_link", "ntp_text", "omnibox_background", "omnibox_text",
  "tab_background_text", "tab_background_text_inactive", "tab_background_text_incognito",
  "tab_background_text_incognito_inactive", "tab_text", "toolbar", "toolbar_button_icon", "toolbar_text",
]);

const hex = ([r, g, b]) => "#" + [r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("");

describe("chrome themes", () => {
  for (const f of flavorList) {
    const dir = join(root, "themes", f.id);
    const m = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8"));

    it(`${f.id}: is a Manifest V3 theme with name, version and icon`, () => {
      assert.equal(m.manifest_version, 3);
      assert.equal(m.name, `${theme.name} ${f.name}`);
      assert.match(m.version, /^\d+\.\d+\.\d+$/);
      assert.ok(m.description.length <= 132, "Chrome Web Store limits descriptions to 132 characters");
      for (const file of Object.values(m.icons)) assert.ok(existsSync(join(dir, file)), `missing ${file}`);
    });

    it(`${f.id}: uses only known colour keys with valid RGB values`, () => {
      const colors = m.theme.colors;
      assert.ok(Object.keys(colors).length >= 20);
      for (const [key, value] of Object.entries(colors)) {
        assert.ok(CHROME_COLOR_KEYS.has(key), `unknown Chrome colour key: ${key}`);
        assert.equal(value.length, 3, `${key} must be [r, g, b]`);
        for (const n of value) assert.ok(Number.isInteger(n) && n >= 0 && n <= 255, `${key} out of range`);
      }
    });

    it(`${f.id}: maps the frame, tabs and new tab page to the palette`, () => {
      const c = m.theme.colors;
      assert.equal(hex(c.frame), f.colors.crust);
      assert.equal(hex(c.tab_text), f.colors.text);
      assert.equal(hex(c.ntp_background), f.colors.base);
      assert.equal(hex(c.ntp_link), f.colors.sky);
      assert.equal(m.theme.properties.ntp_logo_alternate, f.dark ? 1 : 0);
    });
  }
});

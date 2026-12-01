/**
 * The README offers its screenshots and its demo animation as AVIF first, keeping the PNG or GIF as the fallback:
 * GitHub keeps <picture>, so browsers that read AVIF (all current ones) get the much smaller file.
 * Make the AVIF versions with:  python3 scripts/make-avif.py
 */
import { existsSync, readFileSync } from "fs";
import { join } from "path";

const root = join(__dirname, "..", "..");
const readme = readFileSync(join(root, "README.md"), "utf8");
const avif = (src: string) => src.replace(/\.(png|gif)$/, ".avif");

describe("README pictures", () => {
  it("uses no markdown images for screenshots, which cannot offer AVIF", () => {
    expect(readme).not.toMatch(/!\[[^\]]*\]\((docs|public)\/[^)]+\.(png|gif)\)/);
  });

  it("offers every screenshot and the demo animation as AVIF first", () => {
    const imgs = [...readme.matchAll(/<img[^>]*src="((?:docs|public)\/[^"]+\.(?:png|gif))"/g)];
    expect(imgs.length).toBeGreaterThanOrEqual(4);
    for (const m of imgs) {
      const before = readme.slice(Math.max(0, m.index! - 200), m.index);
      expect(before.endsWith(`<source type="image/avif" srcset="${avif(m[1])}">`)).toBe(true);
      expect(existsSync(join(root, avif(m[1])))).toBe(true);
    }
  });
});

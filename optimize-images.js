/* One-off: recompress public/images (PNG -> WebP, JPG -> mozjpeg q80). */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const dir = path.join(__dirname, "public", "images");
const files = fs.readdirSync(dir);

(async () => {
  let saved = 0;
  for (const f of files) {
    const p = path.join(dir, f);
    const before = fs.statSync(p).size;
    const ext = path.extname(f).toLowerCase();
    if (ext === ".png") {
      const out = p.replace(/\.png$/, ".webp");
      await sharp(p).webp({ quality: 80, effort: 6 }).toFile(out);
      const after = fs.statSync(out).size;
      saved += before - after;
      console.log(`${f} -> ${path.basename(out)}  ${Math.round(before / 1024)}KB -> ${Math.round(after / 1024)}KB`);
    } else if (ext === ".jpg" || ext === ".jpeg") {
      const tmp = p + ".tmp.jpg";
      await sharp(p).jpeg({ quality: 80, mozjpeg: true }).toFile(tmp);
      const after = fs.statSync(tmp).size;
      if (after < before) {
        fs.renameSync(tmp, p);
        saved += before - after;
        console.log(`${f}  ${Math.round(before / 1024)}KB -> ${Math.round(after / 1024)}KB`);
      } else {
        fs.unlinkSync(tmp);
        console.log(`${f} kept (already small)`);
      }
    }
  }
  console.log(`\nTotal saved: ${Math.round(saved / 1024)}KB`);

  /* Rewrite references in src: /images/x.png -> /images/x.webp */
  const srcDir = path.join(__dirname, "src");
  const walk = (d) =>
    fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
      const full = path.join(d, e.name);
      return e.isDirectory() ? walk(full) : [full];
    });
  let refs = 0;
  for (const file of walk(srcDir)) {
    if (!/\.(tsx?|css)$/.test(file)) continue;
    const text = fs.readFileSync(file, "utf8");
    const next = text.replace(/\/images\/([a-z0-9-]+)\.png/g, (m, name) => {
      const webp = path.join(dir, name + ".webp");
      if (fs.existsSync(webp)) {
        refs++;
        return `/images/${name}.webp`;
      }
      return m;
    });
    if (next !== text) fs.writeFileSync(file, next, "utf8");
  }
  console.log(`Rewrote ${refs} references.`);

  /* Delete the now-unused PNG originals */
  for (const f of fs.readdirSync(dir)) {
    if (f.endsWith(".png")) {
      const base = f.replace(/\.png$/, "");
      if (fs.existsSync(path.join(dir, base + ".webp"))) fs.unlinkSync(path.join(dir, f));
    }
  }
  console.log("Done.");
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

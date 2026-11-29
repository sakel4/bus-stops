// Renders the home-screen icons (apple-touch-icon.png, icon-maskable-512.png) from the original artwork,
// scripts/icon-source.png: `node scripts/generate-icons.mjs`. icon-192/512.png are the artwork as is.
//
// The artwork is a rounded tile with a transparent margin and corners. Phones apply their own rounded
// mask and paint anything transparent in a default colour, which showed as a frame around the icon.
// So these icons are trimmed until the tile reaches the edges; the corners left uncovered are always
// hidden by the phone's mask, and are filled with the surrounding blue just in case.
import sharp from 'sharp';

const SIZE = 512;
// The tile starts 4px in with a ~106px corner radius: trimming 8px puts it past every edge, and the
// tile's corners then lie outside iOS's (22% radius) and Android's masks.
const TRIM = 8;

/** Fills the transparent parts of a PNG with a smooth continuation of its own opaque colours. */
async function fillTransparent(png) {
  const { data, info } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  // Grow the fill only from pixels well inside the artwork, so its anti-aliased edge and the thin
  // highlight along it don't streak outwards.
  const inside = await sharp(png).ensureAlpha().extractChannel(3).blur(4).threshold(254).raw().toBuffer();
  const rgb = new Float32Array(w * h * 3);
  const done = new Uint8Array(w * h);
  let left = 0;
  for (let p = 0; p < w * h; p++) {
    rgb.set([data[p * 4], data[p * 4 + 1], data[p * 4 + 2]], p * 3);
    done[p] = inside[p] && data[p * 4 + 3] === 255 ? 1 : 0;
    left += 1 - done[p];
  }
  // Ring by ring: each pixel takes the average of its already-filled neighbours.
  while (left > 0) {
    const next = done.slice();
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const p = y * w + x;
        if (done[p]) continue;
        let r = 0, g = 0, b = 0, n = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const q = p + dy * w + dx;
            if (x + dx < 0 || x + dx >= w || y + dy < 0 || y + dy >= h || !done[q]) continue;
            r += rgb[q * 3]; g += rgb[q * 3 + 1]; b += rgb[q * 3 + 2]; n++;
          }
        }
        if (!n) continue;
        rgb.set([r / n, g / n, b / n], p * 3);
        next[p] = 1;
        left--;
      }
    }
    done.set(next);
  }
  const fill = await sharp(Buffer.from(Uint8Array.from(rgb, Math.round)), { raw: { width: w, height: h, channels: 3 } })
    .blur(12)
    .png()
    .toBuffer();
  // The artwork, with its own edge, drawn over the smooth fill.
  return sharp(fill).composite([{ input: png }]).flatten().png().toBuffer();
}

const assertOpaque = async (png) => {
  if (!(await sharp(png).stats()).isOpaque) throw new Error('icon must be fully opaque');
  return png;
};

const trimmed = await sharp('scripts/icon-source.png')
  .resize(SIZE, SIZE)
  .extract({ left: TRIM, top: TRIM, width: SIZE - 2 * TRIM, height: SIZE - 2 * TRIM })
  .png()
  .toBuffer();
const full = await assertOpaque(await fillTransparent(trimmed));
await sharp(full).resize(180, 180).png().toFile('public/apple-touch-icon.png');

// Maskable: Android shows at least the centered circle of 80% diameter (the safe zone). The tile is
// shrunk to 88% so the pin stays inside it, and the margin around it is filled the same way.
const inner = Math.round(SIZE * 0.88);
const pad = (SIZE - inner) / 2;
const shrunk = await sharp(full)
  .resize(inner, inner)
  .ensureAlpha()
  .extend({
    top: Math.floor(pad), bottom: Math.ceil(pad), left: Math.floor(pad), right: Math.ceil(pad),
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png()
  .toBuffer();
await sharp(await assertOpaque(await fillTransparent(shrunk))).toFile('public/icon-maskable-512.png');
